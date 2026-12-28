import json,math,os
import numpy as np
# 緯度経度 <-> ゲーム座標
A=6378137.0;F=1/298.257222101;E2=F*(2-F)
DATA=os.environ.get('GAME_DATA',os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../data'))+'/'
def mpd(lat):
    s=math.sin(math.radians(lat));w=1-E2*s*s
    return math.radians(1)*A/math.sqrt(w)*math.cos(math.radians(lat)), math.radians(1)*A*(1-E2)/w**1.5
LON0,LAT0=139.7245,35.898
KX=90284.534;KZ=110957.031
def l2x(lon,lat): return (np.asarray(lon)-LON0)*KX, -(np.asarray(lat)-LAT0)*KZ
def x2l(x,z): return np.asarray(x)/KX+LON0, LAT0-np.asarray(z)/KZ
RG=dict(x0=-1211.5354538783104,z0=-1302.491822945784,x1=1392.0494698954594,z1=1413.0809471866232)
