import numpy as np
from PIL import Image
S=760
L=lambda v:np.sqrt((v*v).sum(-1))
def box(p,b,r): q=np.abs(p)-b; return L(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def torus(p,R,r,ax=2):
    o=[i for i in range(3) if i!=ax]; return np.hypot(np.hypot(p[...,o[0]],p[...,o[1]])-R,p[...,ax])-r
def cap(p,h,r): q=p.copy(); q[...,0]-=np.clip(q[...,0],-h,h); return L(q)-r
def mn(*a): return np.minimum.reduce(a)
O=np.array
shapes={
'mail':lambda p:np.maximum(box(p,O([1.05,.68,.14]),.06),-(np.abs(p[...,1]-np.abs(p[...,0])*.6+.12)-.05)),
'code':lambda p:mn(torus(p-O([-.4,0,0]),.7,.17),torus(p-O([.4,0,0]),.7,.17,1)),
'clock':lambda p:mn(torus(p,1.0,.16),box(p-O([0,.3,0]),O([.05,.3,.05]),.04),box(p-O([.22,0,0]),O([.22,.05,.05]),.04),L(p)-.14),
'threat':lambda p:mn(L(p)-.55,torus(p,1.05,.09),torus(p,1.05,.09,0)),
'daa':lambda p:mn(*[box(p-O(c),.34,.09) for c in ([-.6,-.35,0],[.55,-.35,.2],[0,.55,-.1])]),
'cicd':lambda p:mn(torus(p-O([-.65,0,0]),.62,.19),torus(p,.62,.19,1),torus(p-O([.65,0,0]),.62,.19)),
'f1':lambda p:mn(torus(p,.92,.33),torus(p,.45,.09),L(p)-.22,box(p,O([.5,.05,.05]),.03),box(p,O([.05,.5,.05]),.03)),
'game':lambda p:mn(box(p-O([0,-.75,0]),O([.75,.18,.75]),.05),box(p-O([0,-.1,0]),O([.45,.45,.45]),.05),box(p-O([0,.6,0]),O([.62,.14,.62]),.04),*[box(p-O([x,.88,z]),.13,.02) for x in(-.45,.45) for z in(-.45,.45)]),
'pharmacy':lambda p:np.maximum(cap(p,.65,.5),-(np.abs(p[...,0])-.04)),
'texture':lambda p:mn(L(p-O([-.7,.2,0]))-.65,L(p-O([.6,-.3,.2]))-.8,L(p-O([.5,.8,-.3]))-.4)}
y,x=np.mgrid[1:-1:S*1j,-1:1:S*1j]
def rot(a,b):
    c,s=np.cos(a),np.sin(a); d,e=np.cos(b),np.sin(b)
    return O([[c,0,s],[0,1,0],[-s,0,c]])@O([[1,0,0],[0,d,-e],[0,e,d]])
M=rot(.6,-.45)
def mix(a,b,t): return a+(b-a)*t[...,None]
for name,f in shapes.items():
    F=lambda p:f(p@M)
    ro=O([0,0,5.]); rd=np.dstack([x*.36,y*.36,-np.ones_like(x)]); rd/=L(rd)[...,None]
    t=np.zeros((S,S)); near=np.full((S,S),9.)
    for i in range(70):
        d=F(ro+rd*t[...,None]); near=np.minimum(near,d); t=np.minimum(t+d*.9,9)
    p=ro+rd*t[...,None]; hit=(F(p)<.01).astype(float)
    n=np.dstack([F(p+e)-F(p-e) for e in np.eye(3)*.002]); n/=L(n)[...,None]+1e-9
    bg=mix(O([11,42,61.]),O([16,78,111.]),np.clip(1-np.hypot(x+.3,y-.4)/1.6,0,1))
    bg=mix(bg,O([255,159,104.]),np.clip(1-np.hypot(x-.75,y+.7)/1.1,0,1)**2*.8)
    dif=np.clip(n@O([-.5,.7,.5]),0,1); rim=(1-np.clip(-(n*rd).sum(-1),0,1))**2.5
    col=mix(O([16,78,111.]),O([169,228,247.]),dif)
    col=mix(col,O([255,159,104.]),np.clip(n@O([.8,-.5,.2]),0,1)*.85)
    col=mix(col,O([230,248,255.]),np.clip(rim+np.clip(n@O([-.3,.45,.84]),0,1)**40,0,1))
    img=mix(bg+(np.exp(-near*9)*.25)[...,None]*O([77,182,214.]),col,hit)
    Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((640,640),1).save(f'src/assets/{name}.jpg',quality=82)
