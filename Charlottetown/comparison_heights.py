"""Recover relative capture heights from repeated architectural and utility details.

Only adjusts the eye used for comparison frames. No absolute elevations or
camera metadata are available. The two ends of the same ridge are assumed
level, as are the two fascia returns. Original measurements are unchanged.
"""
from pathlib import Path
import argparse, json
import numpy as np
from scipy.optimize import least_squares

ROOT = Path(__file__).resolve().parent

def read(path):
    return json.loads((ROOT/path).read_text())

def sample(file, report):
    data = read(f'survey/{file}.json')
    x0,z0,a = data['basis']
    for name,rows in data['facades'].items():
        X,_,Z,_ = report[file+'/'+name]['metres']
        for i,h,_,__,y in rows:
            x,z,pid = data['stations'][i]
            dx = X - ((x-x0)*np.cos(a) - (z-z0)*np.sin(a))
            dz = Z - ((x-x0)*np.sin(a) + (z-z0)*np.cos(a))
            angle = a + np.deg2rad(h-245)
            depth = dx*np.sin(angle) - dz*np.cos(angle)
            yield pid, name.split(' • ')[1], depth*(242.5-y)/264.63

def solve():
    report = read('fit-report.json')
    # Entry, roof and window trim form independent baselines. Do not
    # conflate the windows facing the two streets.
    same = {'Gable toward number 161':'Peak of the grey-blue flank',
            'Back verge above gutter':'Ends of the rake'}
    obs = [(p,same.get(n,n),y) for f in ('fitzroyCorner','cumberland165','cumberlandRear')
           for p,n,y in sample(f,report)]
    pids = sorted(set(p for p,_,_ in obs))
    items = sorted(set(n for _,n,_ in obs))
    station = np.array([pids.index(p) for p,_,_ in obs])
    subject = np.array([items.index(n) for _,n,_ in obs])
    heights = np.array([y for _,_,y in obs])
    # Last common station in front of both facades. Keep Fitzroy at its
    # original datum to avoid shifting the earlier, independently fit block.
    lock = pids.index('HzExHrZ_ecJ_LvdqBobLlw')
    def residual(x):
        offset = x[:len(pids)]
        h = x[len(pids):]
        return np.r_[heights+offset[station]-h[subject], offset[lock]*10]
    init = np.zeros(len(pids)+len(items))
    opt = least_squares(residual,init,loss='soft_l1',f_scale=.024)
    assert opt.success and np.linalg.matrix_rank(opt.jac)==len(init)
    # Check the improvement on repeated trim in the same fitted photos.
    # These are internal residuals, not a measure of real-world accuracy.
    baseline = np.array([np.median(heights[subject==i]) for i in range(len(items))])
    raw = np.median(abs(heights-baseline[subject]))
    adjusted = np.median(abs(opt.fun[:-1]))
    if adjusted >= raw:
        raise ValueError('Fitted comparison heights do not improve the repeated observations')
    print(f'{len(obs)} observations, median absolute residual {raw:.3f} to {adjusted:.3f} m')
    offset = dict(zip(pids,opt.x[:len(pids)]))
    # Only use the six cameras beyond the intersection in this calibration.
    stations = read('survey/fitzroyCorner.json')['stations']
    selected = stations[15:21]
    assert len(selected)==6 and all(abs(offset[p])<.7 for _,_,p in selected)
    return {pid:round(float(2.55+offset[pid]),3) for _,_,pid in selected}

def extend(heights, file, first, count):
    from tiepoints import solve as triangulate
    d=read(f"measurements/{file}.json")
    stations=d["stations"]
    targets=stations[first:first+count]
    assert len(targets)==count
    # Leave all new cameras out of triangulation. Use at most
    # one elevation offset per physical feature and station.
    offsets=[[] for _ in targets]
    grade=read("assets/fitzroy-grade.json")
    # Station 25 is at the edge of the current road profile. Compute
    # the same smoothed datum that Three.js applies to its camera.
    x0,z0,angle=grade['origin']
    def datum(x,z):
        u=(x-x0)*np.cos(angle)-(z-z0)*np.sin(angle)
        v=(x-x0)*np.sin(angle)+(z-z0)*np.cos(angle)
        f=min(1.,max(0.,(v-15)/69))
        return grade['gradient']*(max(grade['start'],min(u,grade['end']))-grade['start'])*f*f*(3-2*f)
    for name,obs in d["points"].items():
        base=[o for o in obs if o[0]<first]
        if len(set(o[0] for o in base))<3: continue
        report=triangulate(d,base,heights)
        if report["rmsPowerPx"]>6.: continue
        X,Y,Z=report["position"]
        for j,(x,z,pid) in enumerate(targets):
            estimates=[]
            for i,h,u,v,k,pitch in obs:
                if i!=j+first: continue
                a=np.radians(h-245)
                b=np.radians(pitch)
                depth=(X-x)*np.sin(a)+(Y+z)*np.cos(a)
                elev=b+np.arctan((242.5-v)/(264.63*2**(k-.4)))
                estimates.append(Z-datum(x,z)-depth*np.tan(elev))
            if estimates:
                offsets[j].append(np.median(estimates))
    for (_,_,pid),samples in zip(targets,offsets):
        if len(samples)<5 or np.percentile(samples,75)-np.percentile(samples,25)>.24:
            raise ValueError(f'Unstable camera height for {pid}')
        print(pid,len(samples),'reference features',round(float(np.median(samples)),3))
        heights[pid]=round(float(np.median(samples)),3)
    return heights

def height_samples(d):
    from math import radians, sin, cos, atan, tan
    x0,z0,angle=read('assets/fitzroy-grade.json')['origin']
    def local(x,z,pid):
        return [(x-x0)*cos(angle)-(z-z0)*sin(angle),
                (x-x0)*sin(angle)+(z-z0)*cos(angle)]
    stations=d['stations']
    coords=list(map(lambda row:local(*row),stations))
    samples=[]
    for n,name in enumerate(d['controls']):
        obs=d['points'][name]
        normals=[]
        for i,h,x,y,z,p in obs:
            a=radians(h-245)+angle
            b=radians(p)
            depth=264.63*2**(z-.4)*cos(b)-(242.5-y)*sin(b)
            normals.append([cos(a)*depth-sin(a)*(x-410),sin(a)*depth+cos(a)*(x-410)])
        rhs=np.sum(np.multiply([coords[o[0]] for o in obs],normals),axis=1)
        X,Z=np.linalg.lstsq(normals,rhs,rcond=None)[0]
        for i,h,x,y,z,p in obs:
            r,s=coords[i]
            a=radians(h-245)+angle
            depth=(X-r)*sin(a)-(Z-s)*cos(a)
            Y=depth*tan(radians(p)+atan((242.5-y)/(264.63*2**(z-.4))))
            samples.append((i,n,Y))
    return stations,coords,samples


def edward(heights):
    # Sight lines to the same brickwork and utility fittings separate
    # the height of the camera from the street underneath it. Hold the
    # approaches fixed. Reserve the park measurements as a check.
    from tiepoints import campus_drop
    controls=[]
    stations=None
    for name in ['kentResidence','edwardWorks']:
        survey=read(f'measurements/{name}.json')
        if stations is not None:
            assert stations==survey['stations']
        stations=survey['stations']
        for obs in survey['points'].values():
            ids={o[0] for o in obs}
            if len(ids)>=3 and ids.intersection(range(10,15)):
                controls.append(obs)
    assert stations[10:15]==read('cameras.json')['Kent Street'][30:35]
    points=dict(enumerate(controls))
    stations,coords,samples=height_samples(dict(stations=stations,points=points,controls=points))
    eyes=[heights.get(pid,2.55)-campus_drop(u,v) for (_,_,pid),(u,v) in zip(stations,coords)]
    # Use one vote per station per feature even when several directions
    # within a single panorama show the same object.
    values={}
    for i,n,y in samples:
        values.setdefault((i,n),[]).append(eyes[i]+y)
    obs=[(i,n,np.median(ys)) for (i,n),ys in values.items()]
    start=np.zeros(5+len(controls))
    for n in points:
        start[5+n]=np.median([y for i,k,y in obs if n==k])
    def cost(q):
        return np.array([y+(q[i-10] if 10<=i<=14 else 0)-q[5+n] for i,n,y in obs])
    fit=least_squares(cost,start,loss='soft_l1',f_scale=.045)
    assert fit.success and np.linalg.matrix_rank(fit.jac)==len(start)
    before=np.median(abs(cost(start)))
    after=np.median(abs(fit.fun))
    print(len(controls),'Edward controls, median residual',round(before,3),'to',round(after,3))
    assert after<before
    for i in range(10,15):
        eye=round(float(2.55+fit.x[i-10]),3)
        assert 2.1<eye<2.9
        heights[stations[i][2]]=eye
    return heights


def campus(heights,west=False):
    # The long brick elevation is visible from both streets. Intersect
    # horizontal bearings first, independently of camera elevation. Fit
    # one shared height per repeated feature with the first new eye fixed.
    from tiepoints import campus_drop
    d=read('measurements/kentWest.json' if west else 'measurements/montgomery.json')
    stations,coords,samples=height_samples(d)
    used=sorted(set(i for i,n,y in samples))
    anchor=used[0]
    if west:
        # Five fixed eyes on the previously solved block constrain the
        # absolute elevation. Fit each new eye relative to that datum.
        grade=read('assets/fitzroy-grade.json')
        def base(u):
            return grade['gradient']*(min(grade['end'],max(grade['start'],u))-grade['end'])
        eyes=[heights.get(pid,2.55)+base(u)-campus_drop(u,v)
              for (_,_,pid),(u,v) in zip(stations[:5],coords)]
        def west_cost(q):
            return [q[i]+y-q[len(coords)+n] for i,n,y in samples]+[
                (q[i]-e)*20 for i,e in enumerate(eyes)]
        init=np.full(len(coords)+len(d['controls']),2.55)
        fit=least_squares(west_cost,init,loss='soft_l1',f_scale=.055)
        assert fit.success and np.linalg.matrix_rank(fit.jac)==len(init)
        assert np.median(abs(fit.fun))<.08
        for i in range(5,len(coords)):
            eye=round(float(fit.x[i]+campus_drop(*coords[i])-base(coords[i][0])),3)
            assert 2.1<eye<2.9
            heights[stations[i][2]]=eye
        print(len(coords)-5,'west Kent eyes, median height residual',round(float(np.median(abs(fit.fun))),3))
        return heights
    def cost(q):
        return [q[used.index(i)]+y-q[len(used)+n] for i,n,y in samples]+[(q[0]-2.55)*10]
    init=np.full(len(used)+len(d['controls']),2.55)
    result=least_squares(cost,init,loss='soft_l1',f_scale=.055)
    assert result.success and np.linalg.matrix_rank(result.jac)==len(init)
    assert anchor==3 and np.median(abs(result.fun))<.10
    for j,i in enumerate(used):
        eye=round(float(result.x[j]+campus_drop(*coords[i])),3)
        assert 2.1<eye<2.9
        heights[stations[i][2]]=eye
    print(len(used),'campus eyes, median height residual',round(float(np.median(abs(result.fun))),3))
    return heights


def grafton(heights):
    # The lane imagery and the Grafton passes have different eye
    # heights. Constrain shared features in the rigid campus frame.
    # Keep both previously calibrated lane positions fixed.
    from tiepoints import campus_drop
    d=read('measurements/grafton.json')
    stations,coords,samples=height_samples(d)
    grade=read('assets/fitzroy-grade.json')
    base=np.array([2.56+grade['gradient']*min(u-grade['end'],0)-campus_drop(u,v)
                   for u,v in coords])
    anchor=[base[i]+heights.get(pid,2.55) for i,(_,_,pid) in enumerate(stations[:2])]
    i,j,y=np.array(samples).T
    i,j=i.astype(int),j.astype(int)
    n=len(stations)
    def cost(w):
        return np.r_[w[i]+y-w[n+j],(w[:2]-anchor)*10]
    init=np.r_[base+2.55,np.zeros(len(d['controls']))]
    fit=least_squares(cost,init,loss='soft_l1',f_scale=.055)
    err=np.median(abs(fit.fun))
    assert fit.success and np.linalg.matrix_rank(fit.jac)==len(init) and err<.10
    for k,(_,_,pid) in enumerate(stations[2:],2):
        eye=round(float(fit.x[k]-base[k]),3)
        if not 1.82<eye<2.93 or sum(i==k)<6:
            raise ValueError(f'Check Grafton comparison at {pid} ({eye})')
        heights[pid]=eye
    print(n-2,'Grafton eyes, median height residual',round(float(err),3))
    return heights

def weymouth(heights):
    # Close the photographic loop between west Kent and Grafton, using
    # shared sights through the college lawn. Keep the approach cameras
    # fixed. Each station has one adjustment across all its directions.
    from tiepoints import campus_drop
    names=['simmonsWest','graftonWest','graftonSignals','westLawn',
           'collegeWestWing','kentLoop','weymouth158','kentWellness']
    grade=read('assets/fitzroy-grade.json')
    ids,ground,eye,obs=[],[],[],[]
    for name in names:
        d=read('measurements/'+name+'.json')
        d['controls']=list(d['points'])
        stations,coords,samples=height_samples(d)
        if name=='simmonsWest':
            free={s[2] for s in stations if s[2] not in heights}
        mapping=[]
        for (_,_,pid),(u,v) in zip(stations,coords):
            if pid not in ids:
                ids.append(pid)
                t=min(grade['end'],max(grade['start'],u))
                ground.append(2.56+grade['gradient']*(t-grade['end'])-campus_drop(u,v))
                eye.append(heights.get(pid,2.55))
            mapping.append(ids.index(pid))
        start=obs[-1][1]+1 if obs else 0
        obs.extend((mapping[i],j+start,y) for i,j,y in samples)
    cameras=[k for k,pid in enumerate(ids) if pid in free]
    i,j,y=np.array(obs).T
    i,j=i.astype(int),j.astype(int)
    keys=np.unique(j[np.isin(i,cameras)])
    use=np.isin(j,keys)
    i,y=i[use],y[use]
    j=np.searchsorted(keys,j[use])
    initial=np.add(ground,eye)
    target=y+initial[i]
    # Alternating weighted linear systems for a smooth L1 loss at 4 cm.
    # Eliminate one height per feature before solving the camera system.
    count=len(ids)
    w=np.ones_like(y)
    for _ in range(240):
        total=np.bincount(j,w)
        avg=np.bincount(j,w*target)/total
        hits=np.zeros((count,len(keys)))
        np.add.at(hits,(i,j),w)
        A=np.diag(hits.sum(axis=1))-(hits/total)@hits.T
        rhs=np.bincount(i,w*(avg[j]-target),minlength=count)
        delta=np.zeros(count)
        delta[cameras]=np.linalg.solve(A[np.ix_(cameras,cameras)],rhs[cameras])
        moved=target+delta[i]
        error=moved-(np.bincount(j,w*moved)/total)[j]
        nxt=.04/np.hypot(error,.04)
        if max(abs(w-nxt))<1e-6:
            break
        w=nxt
    else:
        raise ValueError('Weymouth camera heights did not converge')
    for k in cameras:
        value=round(float(eye[k]+delta[k]),3)
        if not 2.1<value<2.9 or sum(i==k)<6 or np.median(abs(error[i==k]))>.085:
            raise ValueError(f'Check Weymouth comparison at {ids[k]} ({value})')
        heights[ids[k]]=value
    print(len(cameras),'Weymouth loop eyes,',len(keys),'features, median height residual',round(float(np.median(abs(error))),3))
    return heights


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    path=ROOT/'assets/comparison-heights.json'
    crossing=extend(solve(),'fitzroyJunction',21,3)
    northern=extend(crossing,'hashem',24,2)
    transformer=extend(northern,'cumberlandTransformer',26,3)
    # The glass corner ties the first four Weymouth stations to Fitzroy.
    # The north end is then constrained by the double stripe and ADL sign.
    # Never use an uncalibrated camera to infer its own correction.
    glass=extend(transformer,'adlGlass',29,4)
    bands=extend(glass,'adlBands',33,3)
    # Exclude W36 until the cap, row and stripe have been fit from W32–W35.
    west=campus(campus(extend(bands,'adlWestWing',4,1)),west=True)
    text=json.dumps(weymouth(grafton(edward(west))),indent=1)+'\n'
    if args.check:
        if path.read_text()!=text:
            raise SystemExit('Rebuild comparison heights using python comparison_heights.py')
    else:
        path.write_text(text)
