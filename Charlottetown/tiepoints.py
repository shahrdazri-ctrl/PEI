"""Triangulate individual details picked in the Street View comparison window.

Each observation is [station, bearing, image X, image Y, zoom, pitch].
Older measurements can omit zoom and/or pitch. The global result follows
the original [right, forward on Maloney, height] coordinate convention.
The optional Fitzroy result is [along, height above road, across].
"""
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares
import json
root=Path(__file__).resolve().parent


def campus_drop(u,v):
    # Match the local terrace and two street approaches in roadGrade.js.
    def ramp(t):
        t=min(1.,max(0.,t))
        return t*t*(3-2*t)
    drop=.019*min(80,max(0,v-181))+.013*min(45,max(0,v-216))
    street=drop+.027*min(64,max(0,u-307))*ramp((v-203)/38)
    pad=ramp((u-312)/22)*ramp((v-190)/17)*(1-ramp((v-219)/22))
    old=ramp((u-278)/23)*(street+(2.13-street)*pad)
    # Kent rises to the west. The two banks slope in opposite directions
    # between its sidewalk, the side entrance and the arched doorway.
    rise=lambda k:max(0,u-k)
    west=.36+.006*rise(198)+.006*rise(228)+.012*rise(278)+.005*rise(291)
    west+=1.72*ramp((u-272)/17)*ramp((v-256)/25)
    west+=.45*ramp((u-223)/13)*(1-ramp((u-250)/18))*ramp((v-257)/15)
    west-=.92*(1-ramp((u-205)/22))*ramp((v-257)/12)
    bank=(.93*ramp((240-v)/9)+.52*ramp((240-v)/3.7))*ramp((v-189)/24)*ramp((u-173)/17)*(1-ramp((u-296)/9))
    weight=ramp((u-145)/38)*(1-ramp((u-291)/12))*ramp((v-183)/57)
    well=.46*ramp((u-180)/8)*(1-ramp((u-205)/11))*ramp((v-203)/14)*ramp((240-v)/5.75)
    entry=.216*ramp((u-365)/7)*(1-ramp((u-378)/8))*ramp((v-208)/5)*(1-ramp((v-217)/9))
    lawn=old+(west-old)*weight-bank+well+entry
    mall=ramp((u-291.5)/10)*(1-ramp((u-317.5-19*ramp((v-281)/12))/9))*ramp((v-260)/14)*(1-ramp((v-346)/16))
    lawn+=mall*(3.143+.017*min(24,max(0,v-274))-lawn)
    lawn-=.331*ramp((u-287)/3)*(1-ramp((u-291.61)/5.77))*ramp((v-273)/9.9)*(1-ramp((v-285.5)/6.8))
    lawn+=.23*ramp((u-299)/4)*(1-ramp((u-309.6)/3.25))*ramp((v-299)/5.15)*(1-ramp((v-310)/35))
    lawn+=(3.556+.224*ramp((v-313)/22)-lawn)*ramp((u-276)/8)*(1-ramp((u-303)/3.12))*ramp((v-294)/11)*(1-ramp((v-346)/14))
    lawn+=(3.78+.199*ramp((v-336)/10)-.099*ramp((v-346)/14)-lawn)*ramp((u-276)/8)*(1-ramp((u-314)/10))*ramp((v-327)/8)*(1-ramp((v-363)/20))
    lawn+=(3.51-lawn)*ramp((u-276)/8)*(1-ramp((u-294.42)/6.79))*ramp((v-318)/10)*(1-ramp((v-342)/13))
    grafton=4.015+.022*(u-302.45)+.01*(v-360)
    approach=ramp((u-245)/26)*(1-ramp((u-346)/27))*max(ramp((v-346.1)/10.9),ramp((u-308)/5)*ramp((v-322)/27))*(1-ramp((v-412)/24))
    lawn+=(grafton-lawn)*approach
    if 99<u<274.8 and v>272.34:
        leg=3.918-.0203*min(63,v-272.34)-.0105*max(0,v-335.34)
        line=2.35+.005*min(0,u-152)-.014*max(0,u-160)-.0138*max(0,u-175)-.007*(v-365)
        local=leg+(line-leg)*ramp((v-335)/22)
        weight=ramp((u-99)/22)*(1-ramp((u-265)/9.8))*ramp((v-272.34)/9)
        weight*=(1-ramp((v-404)/32))*(1-ramp((u-169)/66)*(1-ramp((v-309)/34)))
        lawn+=weight*(2.56+.0112351*(302.974-max(188.12,u))-local-lawn)
    if 160.59<u<252 and 274<v<357.27:
        bank=ramp((u-160.59)/11.18)*(1-ramp((u-235)/17))*ramp((v-274)/11)*(1-ramp((v-351.48)/5.79))
        east=ramp((u-220.74)/2.57)*ramp((v-314)/17)
        cut=(1-ramp((abs(u-203.09)-1.35)/.94))*ramp((v-344.91)/2.18)*(.29+.84*ramp((v-350.14)/1.97))
        cheek=ramp((abs(u-203.09)-.92)/.74)*(1-ramp((abs(u-203.09)-1.58)/1.81))
        soil=cheek*(.128*ramp((v-349.7)/1.86)*(1-ramp((v-352.13)/1.34))+.732*ramp((v-352.71)/1.74)*(1-ramp((v-355.91)/1.36)))
        lip=4.56-.012*max(0,v-320)-.006*max(0,u-187)-1.54*east-.318*cut
        lawn+=bank*(2.56+.0112351*(302.974-max(188.12,u))-lip-lawn)-soil
    if 163<u<238 and 338<v<358.73:
        corner=.314*ramp((u-163)/5)*(1-ramp((u-168)/6))*ramp((v-338)/7)*(1-ramp((v-346)/6))
        crest=.116*ramp((u-169)/11)*(1-ramp((u-193)/8))*ramp((v-347)/3)*(1-ramp((v-352)/3))
        toe=ramp((u-170)/13)*(1-ramp((u-229)/9))*ramp((abs(u-203.09)-1.415)/2.31)
        lawn-=corner+crest+.702*toe*ramp((v-352.85)/3.23)*(1-ramp((v-357.166-.003*(u-190))/.71))
    # Kent and Grafton meet the same belt course on Weymouth.
    if 104<u<260 and 228<v<416:
        fall=.36+.22*(1-ramp((v-282)/52))
        start=ramp((v-228)/40)*(1-ramp((u-152)/36)*(1-ramp((v-249)/21)))
        east=ramp((u-170)/29)
        low=fall+(.18-fall)*east*ramp((v-319)/24)
        cap=low*(1-ramp((u-224)/36))*(1-ramp((u-189)/16)*(1-ramp((v-274)/40)))
        lawn+=start*cap*ramp((u-104)/20)*(1-ramp((v-396)/20))
        if 162<u<213 and 253<v<291:
            flat=ramp((u-162)/18)*(1-ramp((u-193)/20))*ramp((v-253)/12)*(1-ramp((v-279)/12))
            lawn+=flat*(2.56+.0112351*(302.974-max(188.12,u))-4.004-lawn)
    if 207.26<u<230.42 and 305<v<339:
        cut=ramp((u-207.26)/5.1)*(1-ramp((u-228.1)/2.32))*ramp((v-305)/10)*(1-ramp((v-335.055)/3.945))
        shelf=2.404-.0047*(v-318)-.0045*(u-218)+.169*(1-ramp(((u-222.13)**2+(v-326.42)**2)**.5/2.626))
        lawn+=cut*(2.56+.0112351*(302.974-u)-shelf-lawn)
    if 230<u<259 and 286<v<316:
        deck=ramp((u-230)/4.6)*(1-ramp((u-255.41)/3.59))*ramp((v-286)/6)*(1-ramp((v-311)/5))
        lawn+=deck*max(0,2.56+.0112351*(302.974-u)-2.718-lawn)
    if 223.6<u<266 and 306<v<361.43:
        # Path east of West Wing. Preserve the opposite sign of drop.
        def bend(delta,w):
            return max(0,delta)+max(0,w-abs(delta))**2/(4*w)
        side=u-241.56+.254*ramp((v-328)/21)+.149*ramp((v-350)/7)
        w=1.311-.086*ramp((v-351)/5.7)+.615*(1-ramp((v-326.63)/.73))
        high=1-ramp((-side-w-.05)/(.72+5.6*ramp((v-320)/13)))
        edge=ramp((u-223.6)/3.8)*(1-ramp((u-253.5)/12.5))*ramp((v-306)/10)*(1-ramp((v-359)/2.43))
        grass=2.318-.006*(v-330)-1.678*ramp((v-347.2)/11.93)
        shoulder=high+(1-high)*ramp((u-231.95)/7.7)
        bank=(.231+.178*ramp((v-327)/5))*(1-ramp((v-343)/7.9))*ramp((v-321)/5)*ramp((side-w-.04)/1.39)
        path=-.177-.136*ramp((v-320.6)/6.3)+.04881*bend(v-328.773,1.57)-.09116*bend(v-351.438,1.33)-.019*ramp((v-356.6)/2.348)
        fall=-.012*ramp((v-321)/6)+.0264*ramp((v-333)/16)+.0157*ramp((v-349)/8)
        lateral=min(1,max(-1,side/w))
        apron=path-fall*lateral+.0057*(1-abs(lateral))-.101+bank
        yard=.12-.02*(u-251)+.128*ramp((v-342)/8)-.32*ramp((v-353)/6.3)-.368*(1-ramp((v-327)/11))
        hollow=grass+(apron-grass)*shoulder
        toe=(.395*ramp((u-234.78)/1.94)*(1-ramp((u-237.07)/1.864))
             -.151*ramp((u-229.3)/2.65)*(1-ramp((u-233.78)/1.08)))
        hollow+=toe*ramp((v-315)/5.3)*(1-ramp((v-323.5)/10.8))
        hollow+=(yard-hollow)*ramp((u-244.23)/6.84)
        if 242.31<u<256.5 and 320.31<v<355.44:
            original=hollow
            left=ramp((side-w-.062)/(.626+.571*ramp((v-326.63)/.73)))
            strip=left*(1-ramp((u-244.44)/(1.277+1.051*ramp((v-327)/7))))*ramp((v-320.31)/1.25)
            ground=(-.051-.092*ramp((v-321.54)/4.32)+.097*ramp((v-326)/2.47)
                    +.453*ramp((v-328.36)/4.459)+.132*ramp((v-332.88)/8)-.055*ramp((v-341.75)/4.87))
            hollow+=(ground-hollow)*strip
            far=ramp((u-251.88)/1.712)*(1-ramp((u-253.87)/2.63))*ramp((v-345.07)/1.85)
            hollow+=(.247+.041*ramp((v-347)/2.4)-hollow)*far
            lip=left*(1-ramp((u-253.78)/2.72))*ramp((v-350.75)/1.73)
            edge_y=.485-.139*ramp((u-244)/3.83)-.04*ramp((u-247.5)/2.7)-.059*ramp((u-250.9)/2.66)
            hollow+=(edge_y-hollow)*lip
            hollow+=(original-hollow)*ramp((v-352.92)/2.52)
        kerb=2.35-.014*(u-160)-.0138*(u-175)-.007*(v-365)-.18*(1-ramp((u-224)/36))
        hollow+=(kerb+.089-hollow)*ramp((v-356.2)/2.84)
        lawn+=edge*(2.56+.0112351*(302.974-u)-hollow-lawn)
    if 253.78<u<276.8 and 338<v<356.2:
        east=ramp((u-261.19)/.65)
        spread=ramp((u-260.48)/2.96)
        weight=ramp((u-253.78)/1.16)*(1-ramp((u-271.8)/5))*ramp((v-338)/6)*(1-ramp((v-348-4.59*spread)/(7.5-3.89*spread)))
        ridge=.053+.02*ramp((u-261.83)/1.28)-.006*ramp((u-263.11)/1.05)+.012*ramp((u-264.16)/1.51)-.024*ramp((u-265.68)/1.29)-.024*ramp((u-267.32)/3.41)
        grass=ridge-.012*(v-347)-.223*spread*ramp((v-348)/7.41)
        foot=(1-east)*(.125-.018*(u-256)-.012*(v-347))+east*grass
        lawn+=weight*(2.56+.0112351*(302.974-u)-foot-lawn)
    if 153.58<u<178 and 253<v<284:
        shelf=ramp((u-153.58)/6.655)*(1-ramp((u-165)/6.8))*ramp((v-259.8)/5.28)*(1-ramp((v-274)/10))
        bed=3.202-.0147*(v-266)+.018*max(-2.26,u-162.72)+.033*max(0,160.46-u)+(.025+.076*ramp((v-268.39)/1.15))*ramp((u-162.55)/1.181)+.095*ramp((v-268.35)/2.46)*ramp((u-162.08)/.92)
        lawn+=shelf*(2.56+.0112351*(302.974-188.12)-bed-lawn)
        stand=ramp((u-164.61)/4.22)*(1-ramp((u-172)/6))*ramp((v-253)/5.52)*(1-ramp((v-262.5)/5.14))
        lawn+=stand*(2.56+.0112351*(302.974-188.12)-3.792-.006*(u-170)-lawn)

    # The forecourt dips between the two pairs of lamp bases.
    if 160.54<u<193.7 and 297<v<317:
        side=v-306.812-.01445*(u-166)
        edge=1.77+1.245*ramp((u-172.51)/2.54)*(1-ramp((u-180.44)/2.44))
        lip=(.433-.224*ramp((u-172)/9)-.012*side-.083*ramp((u-185)/5)*ramp(side/2))*ramp((abs(side)-edge)/1.115)*ramp((u-166)/4.6)
        apron=(.032-.01445*side)*(1-ramp((u-161.69)/4.31))
        strip=ramp((u-160.54)/1.09)*(1-ramp((u-191.7)/2))*(1-ramp((abs(side)-5.34)/3.56))
        walk=2.837+.0626*rise(166)-.0133*rise(175.7)+.014*rise(180)-.0303*rise(184)
        lawn+=strip*(2.56+.0112351*(302.974-max(188.12,u))-walk+.109-apron-lip-lawn)
    if 170<u<189 and 310.3<v<321:
        bed=ramp((u-170)/7)*(1-ramp((u-183)/6))*ramp((v-310.3)/2)*(1-ramp((v-316)/5))
        lawn+=bed*(2.56+.0112351*(302.974-max(188.12,u))-4.094-.068*(u-180.3)+.021*(v-313.56)-lawn)
    if 163<u<183 and 261<v<336:
        pads=1-ramp((abs(u-171.64)-1.36)/6.84)
        lawn+=pads*(.256*(1-ramp((abs(v-326.74)-1.04)/7.96))+.078*(1-ramp((abs(v-286.96)-1.04)/6.94)))
        lawn+=.063*(1-ramp(abs(u-175.98)/6.83))*(1-ramp(abs(v-269.07)/6))
    if 165.4<u<173 and 284<v<302.4:
        lawn-=.142*(1-ramp(((u-169.435)**2+(v-299.05)**2)**.5/3.27))
        lawn-=.119*(1-ramp(((u-168.641)**2+(v-287.953)**2)**.5/3.12))
    if 250<v<266 and 173<u<244:
        lawn-=(.162+.079*ramp((u-208)/14))*ramp((u-173)/9)*(1-ramp((u-225)/19))*ramp((v-250)/5.2)*(1-ramp((v-257)/9))
    if 236<v<247 and 203<u<240:
        lawn-=.136*ramp((u-203)/16)*(1-ramp((u-225)/15))*ramp((v-236)/5)*(1-ramp((v-242)/5))
    if u>377.42:
        descent=.026*min(u-377.42,54)+.014*min(rise(431.42),29)+.006*min(rise(460.42),31)
        apron=ramp((u-392)/9)*(1-ramp((u-421)/17))*ramp((v-198)/20)*(1-ramp((v-235)/6))
        lawn+=descent*max(ramp((u-392)/9),ramp((v-233)/7))*ramp((v-181)/19)
        lawn+=apron*(3.672+.021*rise(410)-lawn)
        court=ramp((u-386)/10)*(1-ramp((u-412)/8))*ramp((v-250.5)/14.18)*(1-ramp((v-280)/12))
        lawn+=court*(3.61-.014*min(10,max(0,v-262))-lawn)
        hall=ramp((u-410)/9.7)*(1-ramp((u-451)/13))*ramp((v-255.44)/7.5)*(1-ramp((v-345)/15))
        lawn+=hall*(4.568-.0013*min(72,max(0,v-266))-lawn)
        bed=ramp((u-410.45)/1.55)*(1-ramp((u-413.2)/2.87))*ramp((v-261)/6)*(1-ramp((v-273)/6))
        lawn+=bed*(4.226-.074*ramp((270.27-v)/1.92)-.071*ramp((412.98-u)/.98)-lawn)
        north=ramp((u-438)/13)*(1-ramp((u-470)/17))*ramp((v-165)/9)*(1-ramp((v-237.3)/4.2))
        t=min(52.767,max(0,241.58-v))
        lawn+=north*(5.008-.0025*t-.00047*t*t-.012*max(0,188.813-v)+.009*(u-459)-lawn)
        steps=ramp((u-437)/4.8)*(1-ramp((u-451.77)/2.55))*ramp((v-217.1)/2.63)*(1-ramp((v-234.38)/5.96))
        lawn+=steps*(3.881-lawn)
        yard=ramp((u-467)/4.36)*(1-ramp((u-488)/7))*ramp((v-202)/6)*(1-ramp((v-231.5)/6.43))
        lawn+=yard*(4.352+.16*ramp((v-216)/14)+.14*ramp((u-480)/5)*ramp((v-225)/5)-lawn)
        bank50=ramp((u-467.3)/5.18)*(1-ramp((u-481.2)/5.3))*ramp((v-202.2)/5.14)*(1-ramp((v-211.01)/3.31))
        lawn+=bank50*(3.725-lawn)
        bank52=ramp((u-467.313)/3.476)*(1-ramp((u-483)/5))*ramp((v-189)/5)*(1-ramp((v-205.44)/3.346))
        lawn+=bank52*(3.738-lawn)
        south=ramp((u-449.611+.012*(v-257.237))/1.67)*(1-ramp((u-469)/14))*ramp((v-250)/14)*(1-ramp((v-355)/19))
        along=min(83,max(0,v-265))
        across=min(11,max(0,u-453))
        lawn+=south*(4.974+.027*across+along*(.008-.00078*across)-lawn)
        park=ramp((u-466.15)/5.1)*ramp((v-252.3)/5.9)*(1-ramp((u-497)/14))*(1-ramp((v-292)/18))
        lawn+=park*(5.296-lawn)
    terrace=ramp((u-262)/11)*(1-ramp((u-295)/9))*ramp((v-192)/12)*(1-ramp((v-213)/12))
    if not terrace:
        return lawn
    grade=json.loads((root/'assets/fitzroy-grade.json').read_text())
    target=grade["gradient"]*(u-grade["end"])-1.786
    return lawn+(target-lawn)*terrace


def solve(data, obs, heights=None):
    profile = data.get('profile')
    if profile and profile != 'fitzroy':
        raise ValueError('Unknown reference frame')
    if profile:
        from math import cos, sin
        grade = json.loads((root/'assets/fitzroy-grade.json').read_text())
        if heights is None:
            heights = json.loads((root/'assets/comparison-heights.json').read_text())
        x0,z0,a = grade['origin']
        c,s = cos(a), sin(a)
        def local(x,z):
            u,v = (x-x0)*c-(z-z0)*s, (x-x0)*s+(z-z0)*c
            t = min(1.,max(0.,(v-15)/69))
            elevation = grade['gradient']*(min(grade['end'],max(grade['start'],u))-grade['start'])
            return u,v,elevation*t*t*(3-2*t)
        def pose(row):
            x,z,pid = data['stations'][row[0]]
            u,v,h=local(x,z)
            if data.get('campus'):
                h-=campus_drop(u,v)
            return [x,z,heights.get(pid,2.55)+h]
        pos = np.asarray([pose(row) for row in obs])
    else:
        pos = np.asarray([data["stations"][o[0]][:2]+[2.55] for o in obs])
    if len(set(o[0] for o in obs))<2:
        raise ValueError('A point needs two different stations')
    pos[:,1]*=-1
    A=np.radians([o[1]-245 for o in obs])
    P=np.radians([o[5] if len(o)>5 else 0 for o in obs])
    F=264.63*np.exp2([o[4]-.4 if len(o)>4 else 0 for o in obs])
    L=np.array([o[2]-410 for o in obs])
    U=np.array([242.5-o[3] for o in obs])
    co,si=np.cos(A),np.sin(A)
    cp,sp=np.cos(P),np.sin(P)
    # Undo camera pitch for the initial line intersection, then measure
    # residuals in the original photographed frame at the recorded zoom.
    ahead=F*cp-U*sp
    ray=np.stack((si*ahead+co*L,co*ahead-si*L,U*cp+F*sp),axis=1)
    ray/=np.linalg.norm(ray,axis=1)[:,None]
    M=np.eye(3)[None]-ray[:,:,None]*ray[:,None,:]
    p0=np.linalg.lstsq(M.sum(axis=0),np.einsum('nij,nj->i',M,pos),rcond=None)[0]
    def cost(q):
        x,s,y=(q[None]-pos).T
        depth=si*x+co*s
        scale=F/(depth*cp+y*sp)
        return np.stack((((co*x-si*s)*scale-L),(y*cp-depth*sp)*scale-U),axis=1).ravel()
    result=least_squares(cost,p0,loss='soft_l1',f_scale=5)
    q=result.x
    if not result.success or np.any(np.sum((q[None]-pos)*ray,axis=1)<=0):
        raise ValueError('The sight lines do not meet ahead of all cameras')
    record=dict(position=np.round(q,3).tolist(),rmsPowerPx=round(float(np.mean(result.fun**2)**.5),2),offsetsPx=result.fun.round(2).reshape(-1,2).tolist(),evaluations=result.nfev)
    if profile:
        u,v,h=local(q[0],-q[1])
        if data.get('campus'):
            h=grade["gradient"]*(grade["end"]-grade["start"])-2.56  # Rigid building datum in src/roadGrade.js
        record['fitzroy']=np.round([u,q[2]-h,v],3).tolist()
    return record

def main():
    records={}
    for name in sorted((root/'measurements').glob('*.json')):
        data=json.loads(name.read_text())
        for k,obs in data["points"].items():
            d=solve(data,obs)
            records[name.stem+'/'+k]=d
            print(k,d.get('fitzroy',d['position']),d['rmsPowerPx'])
    (root/'tiepoint-report.json').write_text(json.dumps(records,indent=2))
if __name__=='__main__':main()
