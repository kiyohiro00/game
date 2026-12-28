import json,urllib.request as U,sys,concurrent.futures as CF,os,io
from PIL import Image,ImageDraw
H={'User-Agent':'tex-fetch/1.0'};g=lambda u:U.urlopen(U.Request(u,headers=H),timeout=30).read()
def dl(n,m,r='1k'):
    p=f'{n}_{m}.jpg'
    if not os.path.exists(p):
        F=json.loads(g(f'https://api.polyhaven.com/files/{n}'));k=next((a for a in F if a.lower()==m.lower()),None)
        if not k: return None
        open(p,'wb').write(g(F[k][r]['jpg']['url']))
    return p
if __name__=='__main__':
    L=sys.argv[2:]
    with CF.ThreadPoolExecutor(6) as e: P=list(e.map(lambda n:dl(n,'Diffuse'),L))
    o=Image.new('RGB',(6*300,((len(L)+5)//6)*320));d=ImageDraw.Draw(o)
    for i,(n,p) in enumerate(zip(L,P)):
        if p: o.paste(Image.open(p).convert('RGB').resize((296,296)),((i%6)*300,(i//6)*320));d.text(((i%6)*300+4,(i//6)*320+300),n,fill=(255,255,0))
    o.save(sys.argv[1])