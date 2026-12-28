# 道路を「まっすぐ伸ばした帯」にして写真を読む
import numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter1d,uniform_filter1d,maximum_filter1d
from geo import RG
ORT=np.load('work/ort.npy',mmap_mode='r');GSI=np.load('work/gsi.npy',mmap_mode='r')
def dense(p,ds=.5,sig=4.):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];k=np.r_[True,np.diff(d)>1e-6];p=p[k];d=d[k];n=max(2,int(round(d[-1]/ds))+1);s=np.linspace(0,d[-1],n);q=np.c_[np.interp(s,d,p[:,0]),np.interp(s,d,p[:,1])]
    if sig and n>8:
        g=min(sig/ds,n/6);a=q.copy();e=int(4*g)+1
        pad=np.r_[2*q[0]-q[1:e+1][::-1],q,2*q[-1]-q[-e-1:-1][::-1]] if n>e+1 else None
        if pad is not None: q=gaussian_filter1d(pad,g,axis=0)[e:e+n]
        q[0]=a[0];q[-1]=a[-1]
    t=np.gradient(q,axis=0);t/=np.hypot(*t.T)[:,None]+1e-9
    return s,q,t
def samp(img,x,z):
    H,W=img.shape[:2];u=(x-RG['x0'])/(RG['x1']-RG['x0'])*W-.5;v=(z-RG['z0'])/(RG['z1']-RG['z0'])*H-.5
    a,b=max(0,int(u.min())-2),max(0,int(v.min())-2);c,d=min(W,int(u.max())+3),min(H,int(v.max())+3)
    if c<=a or d<=b: return np.zeros(x.shape+(3,),'f4')
    q=np.asarray(img[b:d,a:c]).astype('f4');return np.stack([map_coordinates(q[:,:,k],[v-b,u-a],order=1,mode='nearest') for k in range(3)],-1)
def strip(p,hw=16,dt=.2,ds=.5,sig=4.):
    s,q,t=dense(p,ds,sig);o=np.arange(-hw,hw+1e-6,dt);n=np.c_[-t[:,1],t[:,0]] # n: 進行方向の右 (+t=右)
    x=q[:,0][:,None]+n[:,0][:,None]*o;z=q[:,1][:,None]+n[:,1][:,None]*o
    return s,o,q,n,samp(ORT,x,z),samp(GSI,x,z)
