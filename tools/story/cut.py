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
    if H>W: # retrato: dois quadros largos 4:3, um em cima do outro
        g=im.convert('L'); mid=H//2; ys=[y for y in range(mid-60,mid+60) if sum(v>240 for v in g.crop((0,y,W,y+1)).getdata())/W>.97]; a,b=(min(ys),max(ys)) if ys else (mid,mid); print('  faixa h',a,b)
        for box,n in (((0,0,W,a-3),ns[0]),((0,b+4,W,H),ns[1])):
            q=im.crop(box); w,h=q.size; nh=int(w*3/4)
            if h>nh: q=q.crop((0,h-nh,w,h))
            else: nw=int(h*4/3); q=q.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
            q.convert('RGB').resize((1000,750),Image.LANCZOS).save(f'{D}/{n}.webp',quality=80,method=6); print(n,os.path.getsize(f'{D}/{n}.webp')//1024,'KB')
        continue
    g=im.convert('L'); mid=W//2; cols=[]
    for x in range(mid-60,mid+60):
        c=list(g.crop((x,0,x+1,H)).getdata()); cols.append(sum(v>240 for v in c)/H)
    xs=[mid-60+i for i,v in enumerate(cols) if v>.97]; a,b=(min(xs),max(xs)) if xs else (mid,mid); print('  faixa',a,b)
    save(im.crop((0,0,a-3,H)),ns[0]); save(im.crop((b+4,0,W,H)),ns[1])
