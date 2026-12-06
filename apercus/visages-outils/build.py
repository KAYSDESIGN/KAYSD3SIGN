# Construit les calques du visage animé d'un PetitsMoi à partir de :
# son image « parle », le visage vide (ChatGPT) recalé, la planche d'éléments (ChatGPT) et une config JSON.
import numpy as np, cv2, json, os, sys
from PIL import Image
C=json.load(open(sys.argv[1])); ID=C['id']
OUT=f'/home/user/petitsmoi/public/assets/characters/{ID}-face'; os.makedirs(OUT,exist_ok=True)
orig=np.array(Image.open(f'/home/user/petitsmoi/public/assets/characters/{ID}-parle.webp').convert('RGBA')).astype(np.float32)
H,W=orig.shape[:2]; rgb=orig[...,:3]
vide=np.array(Image.open(C['vide']).convert('RGBA')).astype(np.float32)
def feather(m,r): return np.clip(cv2.GaussianBlur(m.astype(np.float32),(0,0),r),0,1)
def blank(): return np.zeros((H,W),np.uint8)
# --- masques
M={}
for k in ('browL','browR'):
    if 'poly' in C[k]:
        m=blank(); cv2.fillPoly(m,[np.array(C[k]['poly'],np.int32)],1); M[k]=cv2.dilate(m,np.ones((3,3),np.uint8)); continue
    x0,y0,x1,y1=C[k]['box']; lo,hi=np.array(C[k]['lo']),np.array(C[k]['hi'])
    m=blank(); sel=np.all((rgb>=lo)&(rgb<=hi),-1)&(orig[...,3]>200); m[y0:y1,x0:x1]=sel[y0:y1,x0:x1]
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); n,lab,st,_=cv2.connectedComponentsWithStats(m); m=(lab==1+np.argmax(st[1:,4])).astype(np.uint8)
    M[k]=cv2.dilate(m,np.ones((5,5),np.uint8))
for k in ('eyeL','eyeR'):
    (cx,cy),(rx,ry),a=C[k]; m=blank(); cv2.ellipse(m,(cx,cy),(rx+6,ry+6),a,0,360,1,-1)
    if C.get('eyeFromColor'):
        # la vraie ouverture de l'œil (blanc, iris, contour), sans les cils ni la peau qui la recouvre
        far=(np.abs(rgb-np.array(C['skin'],np.float32)).sum(-1)>C.get('skinTol',150))&(orig[...,3]>200)
        if C.get('eyeRule')=='blue':  # peau bleue : le blanc de l'œil est bien moins bleu, l'iris et le contour plus sombres
            far=(((rgb[...,2]-rgb[...,0])<C.get('bMinusR',90))|(rgb.mean(-1)<C.get('darkLum2',110)))&(orig[...,3]>200)
        e=(far&(m>0)).astype(np.uint8)
        e=cv2.morphologyEx(e,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
        n,lab,st,_=cv2.connectedComponentsWithStats(e); e=(lab==1+np.argmax(st[1:,4])).astype(np.uint8)
        ff=e.copy(); mk=np.zeros((H+2,W+2),np.uint8); cv2.floodFill(ff,mk,(0,0),1); e=e|(1-ff)
        M[k]=cv2.dilate(e,np.ones((3,3),np.uint8))
    else:
        m=blank(); cv2.ellipse(m,(cx,cy),(rx,ry),a,0,360,1,-1); M[k]=m
for k in ('irisL','irisR'):
    (cx,cy),r=C[k]; m=blank(); cv2.circle(m,(cx,cy),r,1,-1); M[k]=m&M['eye'+k[-1]]
(cx,cy),(rx,ry)=C['mouth']; m=blank(); cv2.ellipse(m,(cx,cy),(rx,ry),0,0,360,1,-1); M['mouth']=m
def bbox(m,pad=3):
    ys,xs=np.nonzero(m>0.01); return [max(int(xs.min())-pad,0),max(int(ys.min())-pad,0),min(int(xs.max())+pad+1,W),min(int(ys.max())+pad+1,H)]
def save_layer(name,img,mask,pad=3):
    x0,y0,x1,y1=bbox(mask,pad); out=img.copy(); out[...,3]=out[...,3]*mask
    Image.fromarray(out[y0:y1,x0:x1].clip(0,255).astype(np.uint8)).save(f'{OUT}/{name}.webp',lossless=True); return [x0,y0,x1-x0,y1-y0]
cfg={}
# --- base : visage vide autour des sourcils et de la bouche
zone=cv2.dilate(M['browL']|M['browR']|M['mouth'],np.ones((C.get('zoneDil',15),)*2,np.uint8)).astype(np.float32)
zone=np.clip(cv2.GaussianBlur(zone,(0,0),4)*1.3,0,1)*(vide[...,3]/255)
ring=(cv2.dilate((zone>0.02).astype(np.uint8),np.ones((25,25),np.uint8))>0)&(zone<0.02)&(orig[...,3]>250)&~(M['eyeL']|M['eyeR']).astype(bool)&(vide[...,3]>250)
shift=np.median(orig[ring][:,:3],0)-np.median(vide[ring][:,:3],0); print('shift',shift)
v2=vide.copy(); v2[...,:3]+=shift
base=orig*(1-zone[...,None])+v2*zone[...,None]; base[...,3]=orig[...,3]
Image.fromarray(base.clip(0,255).astype(np.uint8)).save(f'{OUT}/base.webp',quality=92)
# --- sourcils d'origine, bouche d'origine
cfg['browL']=save_layer('browL',orig,feather(M['browL'],1)); cfg['browR']=save_layer('browR',orig,feather(M['browR'],1))
cfg['mouth']=save_layer('bouche-parle',orig,feather(cv2.dilate(M['mouth'],np.ones((3,3),np.uint8)),1))
# --- yeux : globe sans iris, iris, masque, paupière
skin=np.array(C['skin'],np.float32); edge=np.array(C['edge'],np.float32)
src_off=C.get('skinOffset',[0,-110])
for e,i in (('eyeL','irisL'),('eyeR','irisR')):
    em=M[e].astype(bool); lum=rgb.mean(-1)
    inner=cv2.erode(M[e],np.ones((C.get('rim',9),)*2,np.uint8)).astype(bool)
    hole=(cv2.dilate(M[i],np.ones((11,11),np.uint8)).astype(bool)|(em&(lum<C.get('darkLum',150))))&inner
    white=em&~hole&(lum>150)&inner; med=np.median(rgb[white],0)
    r=rgb.astype(np.uint8).copy()
    if C.get('eyeFromColor'):
        hole=cv2.dilate(M[i],np.ones((7,7),np.uint8)).astype(bool)&inner
        ring2=em&~hole&(lum>170); med=np.median(rgb[ring2],0)
        r[hole]=med; r=cv2.inpaint(r,hole.astype(np.uint8),7,cv2.INPAINT_TELEA).astype(np.float32)
        ball=np.dstack([r,np.full((H,W),255,np.float32)])
        cfg[e]=save_layer(e,ball,feather(M[e],0.6),pad=1)
    else:
        r[hole]=med; r[~inner]=med
        r=cv2.inpaint(r,(hole).astype(np.uint8),5,cv2.INPAINT_TELEA).astype(np.float32)
    if not C.get('eyeFromColor'):
        ys,xs=np.nonzero(em); cy,cx=ys.mean(),xs.mean(); ry,rx=(ys.max()-ys.min())/2,(xs.max()-xs.min())/2
        Y,X=np.mgrid[0:H,0:W]; d=np.sqrt(((X-cx)/rx)**2+((Y-cy)/ry)**2)
        r=r*(1-C.get('rimShade',0.3)*np.clip((d-0.72)/0.25,0,1)-0.15*np.clip((cy-Y)/ry,0,1))[...,None]
        t=np.clip((d-C.get('edgeAt',0.9))/0.06,0,1)[...,None]; r=r*(1-t)+edge*t
        ball=np.dstack([r,np.full((H,W),255,np.float32)])
        cfg[e]=save_layer(e,ball,feather(M[e],0.8),pad=1)
    x0,y0,w,h=cfg[e]
    mk=(feather(M[e],0.8)*255).astype(np.uint8)[y0:y0+h,x0:x0+w]
    Image.fromarray(np.dstack([np.zeros_like(mk)]*3+[mk])).save(f'{OUT}/{e}-mask.png')
    im_i=M[i]&cv2.erode(M[e],np.ones((C.get('irisInset',1),)*2,np.uint8)) if C.get('eyeFromColor') else M[i]
    cfg[i]=save_layer(i,orig,feather(im_i,0.8))
    # peau (texture fine prise ailleurs sur le corps, couleur de la peau autour de l'œil)
    sy,sx=y0+src_off[1],x0+src_off[0]
    pt=orig[sy:sy+h,sx:sx+w].copy()
    ringe=(cv2.dilate(M[e],np.ones((21,21),np.uint8))>0)&(cv2.dilate(M[e],np.ones((9,9),np.uint8))==0)&(np.abs(rgb-skin).sum(-1)<120)&(orig[...,3]>250)
    target=skin if C.get('skinFixed') else (np.median(rgb[ringe],0) if ringe.sum()>20 else skin)
    pt[...,:3]=(0 if C.get('flatSkin') else pt[...,:3]-cv2.GaussianBlur(pt[...,:3],(0,0),3))+target
    # œil fermé : posé par-dessus l'œil ET son contour (un peu plus grand que l'œil, bord adouci)
    pd=C.get('closedPad',6); X0,Y0,WW,HH=x0-pd,y0-pd,w+2*pd,h+2*pd
    pc=orig[Y0+src_off[1]:Y0+src_off[1]+HH, X0+src_off[0]:X0+src_off[0]+WW].copy()
    pc[...,:3]=(0 if C.get('flatSkin') else pc[...,:3]-cv2.GaussianBlur(pc[...,:3],(0,0),3))+target
    if C.get('inpaintSkin'):  # peau lisse : on reconstruit la peau sous l'œil à partir de ce qui l'entoure
        hm=cv2.dilate(M[e],np.ones((2*pd+5,)*2,np.uint8))
        ip=cv2.inpaint(base[...,:3].clip(0,255).astype(np.uint8),hm,25,cv2.INPAINT_NS).astype(np.float32)
        ip=cv2.GaussianBlur(ip,(0,0),4)*hm[...,None]+ip*(1-hm[...,None])
        pc[...,:3]=ip[Y0:Y0+HH,X0:X0+WW]
        pt[...,:3]=ip[y0:y0+h,x0:x0+w]
    yy2=np.mgrid[0:HH,0:WW][0]
    if not C.get('inpaintSkin'): pc[...,:3]*=(1.02-0.07*(yy2/HH))[...,None]
    am=feather(cv2.dilate(M[e],np.ones((2*pd-1,)*2,np.uint8)),1.5)[Y0:Y0+HH,X0:X0+WW]
    pc[...,3]=255*am
    yy,xx=np.mgrid[0:h,0:w]; ex=(xx-w/2)/(w/2)
    low=h*(1.0-0.2*(1-ex**2))
    lid=pt.copy(); lid[...,:3]*=(1.04-0.12*(yy/h))[...,None]; lid[...,3]=255*np.clip((low-yy)/1.6,0,1)
    line=np.exp(-((yy-(low-2.5))/2.0)**2); lc=np.array(C['lash'],np.float32)
    lid[...,:3]=lid[...,:3]*(1-0.95*line[...,None])+lc*0.95*line[...,None]
    Image.fromarray(lid.clip(0,255).astype(np.uint8)).save(f'{OUT}/lid{e[-1]}.webp',lossless=True)
    np.save(f'/tmp/claude-0/s/238060271257/scratchpad/faces/{ID}-closed{e[-1]}.npy',pc)
    cfg['closed'+e[-1]]=[X0,Y0,WW,HH]
# --- planche ChatGPT
sheet=np.array(Image.open(C['parts']).convert('RGBA'))
m=(sheet[...,3]>200).astype(np.uint8)
if C.get('partRule')=='pink':  # taches rouge pur sur la planche : garder le rose (avec du bleu) et les blancs
    sr=sheet[...,:3].astype(int); m=(((sr[...,2]>55)|(sr.mean(-1)>200))&(sheet[...,3]>200)).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
elif C.get('partRule')=='purple':  # planche avec des taches parasites (bleu vif, magenta) : ne garder que les teintes du personnage
    sr=sheet[...,:3].astype(int); m=(((np.abs(sr[...,0]-sr[...,2])<90)|(sr.mean(-1)>200))&(sheet[...,3]>200)).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
else: m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
lab=cv2.connectedComponentsWithStats(m)[1]
def part(i):
    sel=np.isin(lab,i if isinstance(i,list) else [i])
    ys,xs=np.nonzero(sel); x0,y0,x1,y1=xs.min()-3,ys.min()-3,xs.max()+4,ys.max()+4
    p=sheet[y0:y1,x0:x1].copy(); keep=feather(cv2.dilate(sel[y0:y1,x0:x1].astype(np.uint8),np.ones((3,3),np.uint8)),0.7)
    p[...,3]=(p[...,3]*keep).astype(np.uint8); return Image.fromarray(p)
def tint(img,target=None,mul=None):
    a=np.array(img).astype(np.float32); sel=a[...,3]>200
    if target is not None: a[...,:3]+=np.array(target,np.float32)-np.median(a[...,:3][sel],0)
    if mul is not None: a[...,:3]*=mul
    return Image.fromarray(a.clip(0,255).astype(np.uint8))
def place(name,img,width,center):
    if name.startswith('brow') and C.get('browTint'): img=tint(img,target=C['browTint'])
    if name.startswith('bouche') and C.get('mouthMul'): img=tint(img,mul=C['mouthMul'])
    s=width/img.width; im=img.resize((max(1,round(img.width*s)),max(1,round(img.height*s))),Image.LANCZOS); im.save(f'{OUT}/{name}.webp',lossless=True)
    return [round(center[0]-im.width/2),round(center[1]-im.height/2),im.width,im.height]
def ctr(m): ys,xs=np.nonzero(m); return [(xs.min()+xs.max())/2,(ys.min()+ys.max())/2]
P=C['sheet']; cL,cR=ctr(M['browL']),ctr(M['browR'])
out={'brows':{'neutre':[{'img':'browL','box':cfg['browL']},{'img':'browR','box':cfg['browR']}]}}
for nm in ('surpris','triste','furieux'):
    (l,r),(wl,wr),dy=P['brows'][nm]
    out['brows'][nm]=[{'img':f'brow-{nm}-g','box':place(f'brow-{nm}-g',part(l),wl,[cL[0],cL[1]+dy])},
                      {'img':f'brow-{nm}-d','box':place(f'brow-{nm}-d',part(r),wr,[cR[0],cR[1]+dy])}]
mc=C['mouth'][0]
out['mouths']={'parle':{'img':'bouche-parle','box':cfg['mouth']}}
for nm,(i,w,dy) in P['mouths'].items(): out['mouths'][nm]={'img':f'bouche-{nm}','box':place(f'bouche-{nm}',part(i),w,[mc[0],mc[1]+dy])}
for side in 'LR':
    cl=np.load(f'/tmp/claude-0/s/238060271257/scratchpad/faces/{ID}-closed{side}.npy'); h,w=cl.shape[:2]
    for kind in ('blink','doux'):
        arc=part(P['closed'][kind][0 if side=='L' else 1])
        if P['closed'].get('full'):  # paupières entières (dômes) : elles couvrent tout l'œil
            arc=arc.resize((w,h),Image.LANCZOS); aa=np.array(arc).astype(np.float32)
            sel=aa[...,3]>200; ref=cl[...,:3][cl[...,3]>200]
            aa[...,:3]+=(np.median(ref,0)-np.median(aa[...,:3][sel],0))*C.get('domeMatch',0.8)  # teinte accordée à la peau autour de l'œil
            arc=Image.fromarray(aa.clip(0,255).astype(np.uint8))
            im=Image.fromarray(cl.clip(0,255).astype(np.uint8)); im.alpha_composite(arc); im.save(f'{OUT}/closed{side}-{kind}.webp',lossless=True); continue
        s=(w*P['closed'].get('w',0.85))/arc.width; arc=arc.resize((round(arc.width*s),round(arc.height*s)),Image.LANCZOS)
        im=Image.fromarray(cl.clip(0,255).astype(np.uint8)); im.alpha_composite(arc,(round(w/2-arc.width/2),round(h*0.5-arc.height/2)))  # (w, h : taille avec la marge)
        im.save(f'{OUT}/closed{side}-{kind}.webp',lossless=True)
out['eyes']={e:cfg[e] for e in ('eyeL','eyeR','irisL','irisR','closedL','closedR')}
json.dump(out,open(f'/tmp/claude-0/s/238060271257/scratchpad/faces/{ID}-out.json','w'),indent=1)
vis=orig[...,:3].astype(np.uint8).copy()
for k,mm in M.items():
    cs,_=cv2.findContours(mm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); cv2.drawContours(vis,cs,-1,(0,90,255),1)
Image.fromarray(vis).save(f'/tmp/claude-0/s/238060271257/scratchpad/faces/{ID}-masks.png'); print('ok', ID)
