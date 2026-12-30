import glob,os,sys
from PIL import Image
D=sys.argv[1]; os.makedirs(D,exist_ok=True)  # pasta de saida, ex.: ../../stories/st2
def save(im,n):
    w,h=im.size; r=3/4
    if w/h>r: nw=int(h*r); x=(w-nw)//2; im=im.crop((x,0,x+nw,h))
    else: nh=int(w/r); im=im.crop((0,h-nh,w,h))
    im=im.convert('RGB').resize((900,1200),Image.LANCZOS); p=f'{D}/{n}.webp'; im.save(p,quality=80,method=6); print(n,os.path.getsize(p)//1024,'KB')
for f in sorted(glob.glob('raw_*.png')):
    ns=os.path.basename(f)[4:-4].split('_'); im=Image.open(f); W,H=im.size; print(f,im.size,im.mode)
    if len(ns)==1: save(im,ns[0]); continue
    g=im.convert('L'); mid=W//2; cols=[]
    for x in range(mid-60,mid+60):
        c=list(g.crop((x,0,x+1,H)).getdata()); cols.append(sum(v>240 for v in c)/H)
    xs=[mid-60+i for i,v in enumerate(cols) if v>.97]; a,b=(min(xs),max(xs)) if xs else (mid,mid); print('  faixa',a,b)
    save(im.crop((0,0,a-3,H)),ns[0]); save(im.crop((b+4,0,W,H)),ns[1])
