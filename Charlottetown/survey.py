"""Reproducible camera calibration, using hand-picked features from the visible Street View window.
No image downloads. Observations from the 800 x 465 view, inside a margin of 10 pixels.
"""
import json,math,numpy as np
# image columns of four points on the shop parapet, two viewing directions at 418 Queen
straight=np.array([407,447,460,657])-410
turned=np.array([142,209,229,399])-410
F=np.linspace(215,315,10001)
err=np.mean(((straight-F[:,None])/(1+straight/F[:,None])-turned)**2,axis=1)**.5
f=F[err.argmin()]
cams=np.array([[1.89,11.34],[-8.40,12.27],[-18.65,13.31],[0,0]])
def fit(cols):
 k=(np.array(cols)-410)/f
 a=np.column_stack((np.ones(len(k)),k))
 u=cams[:,0]+k*cams[:,1]
 x,z=np.linalg.lstsq(a,u,rcond=None)[0]
 return [round(x,3),round(z,3),round(np.mean((a@[x,z]-u)**2)**.5,3)]
result=dict(focalPx=float(f),candidates=len(F),reprojectionRMS=float(err.min()),left=fit([407,325,235,398]),logo=fit([447,365,277,426]),right=fit([657,581,502,584]))
print(result)
json.dump(result,open('survey.json','w'),indent=2)
