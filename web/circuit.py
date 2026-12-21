"""Blender background build from the first environment .blend. Coordinates in game metres."""
import bpy, numpy as np, math, random, gzip, struct, json
from pathlib import Path
from mathutils import Vector
from math import sin,cos,pi
base=Path(__file__).resolve().parent
assets=base/'public/assets/track'
output=base.parents[2]/'outputs'
bpy.ops.wm.open_mainfile(filepath=str(output/'Nanning-environment.blend'))
rng=random.Random(246)
U=rng.uniform
lane=np.array(json.loads((assets/'track.json').read_text())['routes']['fast_lane'])
def route(s):
    return np.array([np.interp(s,lane[:,3],a) for a in lane.T[:3]])
def vertices(name):
    m=bpy.data.objects[name].data
    v=np.empty(len(m.vertices)*3,'f')
    m.vertices.foreach_get('co',v)
    return v.reshape(-1,3)[:,[0,2,1]]*[1,1,-1]
m=bpy.data.objects['foliage'].data
idx=np.empty(len(m.loops),'i')
m.loops.foreach_get('vertex_index',idx)
trees=vertices('foliage')[idx].reshape(-1,36,3)
for name in ('foliage','Forest edge','Distant hills'):
    bpy.data.objects.remove(bpy.data.objects[name],do_unlink=True)
shade=np.zeros((2048,1024),'f')
def shadow(x,z,rx,rz,strength):
    i,j=(x+144)*4-.5,(z+288)*4-.5
    l,r=max(0,int(i-rx*4-1)),min(1024,int(i+rx*4+2))
    t,b=max(0,int(j-rz*4-1)),min(2048,int(j+rz*4+2))
    if l>=r or t>=b:return
    y,x=np.ogrid[t:b,l:r]
    d=((x-i)/(rx*4))**2+((y-j)/(rz*4))**2
    shade[t:b,l:r]=np.maximum(shade[t:b,l:r],strength*np.clip((1-d)*1.65,0,1))
V=[];C=[];F=[];blob=bytearray()
def add(v,c,f):
    n=len(V)
    V.extend(v); C.extend(c); F.extend(tuple(n+i for i in face) for face in f)
def finish(name):
    v=np.array(V); c=np.clip(np.array(C),0,1); f=np.array(F)
    m=bpy.data.meshes.new(name)
    m.from_pydata((v[:,[0,2,1]]*[1,-1,1]).tolist(),[],F)
    m.update()
    obj=bpy.data.objects.new(name,m);bpy.context.scene.collection.objects.link(obj)
    attr=m.color_attributes.new(name='Baked',type='FLOAT_COLOR',domain='POINT')
    attr.data.foreach_set('color',np.column_stack((c,np.ones(len(v)))).astype('f').ravel())
    mat=bpy.data.materials.new(name);mat.use_nodes=True
    a=mat.node_tree.nodes.new('ShaderNodeVertexColor');a.layer_name='Baked';a.location=(-450,100)
    mat.node_tree.links.new(a.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs[0])
    m.materials.append(mat)
    blob.extend(struct.pack('<II',len(v),f.size))
    blob.extend(np.rint(v*96).astype('<i2').tobytes())
    blob.extend(np.rint(np.sqrt(c)*255).astype('u1').tobytes())
    blob.extend(f.astype('<u4').tobytes())
    print(name,len(f))
    V.clear();C.clear();F.clear()
def beam(a,b,w,color,depth=None):
    a,b=Vector(a),Vector(b)
    d=(b-a).normalized()
    e=d.cross(Vector((0,1,0)) if abs(d.y)<.95 else Vector((1,0,0))).normalized()
    g=d.cross(e)*(depth or w)*.5;e*=w*.5
    pts=[tuple(p+e*i+g*j) for p in (a,b) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    faces=[]
    for i,j,k,l in [(0,1,2,3),(7,6,5,4)]+[(i,i+4,(i+1)%4+4,(i+1)%4) for i in range(4)]:
        faces.extend([(i,j,k),(i,k,l)])
    add(pts,[np.array(color)*(.72 if p[1]<(a.y+b.y)*.5 else 1) for p in pts],faces)
# Sun direction matches main.js. Opaque overlapping volumes have no alpha mip thresholds.
for tree in trees:
    x,y,z=tree.mean(0);ground=tree[:,1].min()
    if rng.random()<.35:continue
    h=(y-ground)*U(1.12,1.81);r=h*U(.21,.38)
    beam((x,ground-.45,z),(x,ground+h*.78,z),h*.039,[.075,.049,.032])
    shadow(x,z,r*.92,r*.87,.48)
    shadow(x-h*.84,z+h*.27,r*1.48,r*1.13,.42)
    tint=np.array(rng.choice([[.074,.139,.041],[.066,.118,.055],[.133,.164,.052],[.054,.105,.043]]))*U(.8,1.22)
    for k in range(6):
        a=k*2.4
        cx=x+(0 if not k else r*.58*cos(a));cz=z+(0 if not k else r*.58*sin(a))
        cy=ground+h*(.69 if not k else U(.47,.74))
        rad=r*(.84 if not k else U(.4,.68));ry=h*(.34 if not k else U(.14,.27))
        vs=[];cs=[];fs=[]
        for j in range(5):
            for i in range(7):
                angle=i*2*pi/7+j*.43
                q=pi*(.03+.235*j)
                dx,dz=sin(q)*cos(angle),sin(q)*sin(angle)
                s=U(.78,1.18)
                vs.append((cx+dx*s*rad,cy+cos(q)*ry*U(.89,1.09),cz+dz*s*rad))
                cs.append(tint*U(.71,1.24)*(.59+.28*cos(q)+.59*max(0,dx*.77+cos(q)*.59-dz*.25)))
                if j:
                    b=(j-1)*7+i;c=(j-1)*7+(i+1)%7
                    fs.extend([(b,c,b+7),(b+7,c,c+7)])
        for i in range(1,6):fs.extend([(0,i,i+1),(28,29+i,28+i)])
        add(vs,cs,fs)
finish('Orchard')
# Low uninterrupted horizon behind the original perimeter fence
for i in range(1300):
    a=i*2*pi/1300;r=(sin(a)**8+cos(a)**8)**(-1/8)
    x=176*r*cos(a);z=302*r*sin(a)-26
    h=10+3*sin(7*a)+1.5*cos(26*a)+U(-1,1)
    b=2*i;j=(b+2)%2600
    V.extend([(x,-12,z),(x,h,z)])
    C.extend([(.04,.065,.03),(.094,.142,.069)])
    F.extend([(b,j,b+1),(j,j+1,b+1)])
finish('Low tree line')
steel=[.062,.067,.071];silver=[.28,.29,.27]
# 00:08 pit balcony, upper guard rails, angled canopy braces, corrugated fascia
for x,z,length,top,low in [(-65.7,-72.7,20.55,13,8.35),(-53,-34.5,31.6,15.14,6.72)]:
    def p(s,y,w=0):return (x+.265*s+.964*w,y,z+.964*s-.265*w)
    for y in [top+.12,top+.63,top+1.13]:beam(p(0,y),p(length,y),.055,steel)
    for s in np.arange(0,length,.85):beam(p(s,top),p(s,top+1.15),.042,steel)
    canopy=low+4.15
    beam(p(0,canopy,.68),p(length,canopy,.68),1.54,steel,.22)
    beam(p(0,canopy,1.46),p(length,canopy,1.46),.1,[.036,.033,.031],.36)
    for s in np.arange(.18,length,3):
        beam(p(s,low-.3,.14),p(s,canopy,.14),.116,steel)
        beam(p(s,low+.9,.14),p(s,canopy,1.41),.1,steel)
        beam(p(s,canopy-.17,.1),p(s,canopy-.17,1.4),.092,silver)
    for s in np.arange(0,length,.23):
        px,_,pz=p(s,0,.2);shadow(px,pz,2.15,2.5,.58)
    for s in np.arange(.1,length,.38):
        beam(p(s,canopy-.1,1.51),p(s,canopy+.12,1.51),.028,silver)
# 00:39 back straight. Set posts outside the runoff, on either side of tyre stacks.
last=None
for s in range(449,522,9):
    pos=route(s);cross=np.array([.798,0,.603])
    a=pos-cross*8.3;b=pos+cross*6.6
    for foot in [a,b]:
        beam(foot-[0,.55,0],foot+[0,5.9,0],.108,steel)
        shadow(foot[0],foot[2],.64,.6,.5)
    for y in [5.56,5.9]:beam(a+[0,y,0],b+[0,y,0],.062,steel)
    for q in np.linspace(.04,.96,13):
        c=a*(1-q)+b*q
        beam(c+[0,5.56,0],c+[0,5.9,0],.037,steel)
    if last is not None:
        for h in [-3,3]:beam(last+cross*h+[0,5.6,0],pos+cross*h+[0,5.6,0],.039,steel)
    last=pos
# Trackside light clusters and solar lamps, by the straight and outer turns.
for distance,offset,solar in [(1096,13,False),(65,16,False),(579,16,True),(604,16,True),(664,-16,False),(797,17,False),(969,-18,False)]:
    pos=route(distance)
    tangent=route(distance+2)-route(distance-2)
    across=np.array([tangent[2],0,-tangent[0]])
    across/=np.linalg.norm(across)
    foot=pos+across*offset
    if np.min(np.linalg.norm(lane[:,[0,2]]-foot[[0,2]],axis=1))<10:continue
    up=np.array([0,1,0])
    tip=foot+up*(6.6 if solar else 12.5)
    beam(foot-up*2,tip,.13,silver)
    shadow(foot[0],foot[2],.8,.8,.4)
    if solar:
        beam(tip-across*.8,tip+across*.8+up*.26,.9,[.068,.081,.103],.07)
        beam(tip-up*.52,tip-up*.52-across*1.4,.09,silver)
        beam(tip-up*.52-across,tip-up*.52-across*1.55,.27,steel,.12)
    else:
        side=np.cross(up,across)
        beam(tip-side*1.45,tip+side*1.45,.12,steel)
        for k in range(-2,3):
            center=tip+side*k*.57+up*.26
            beam(center-up*.23,center+up*.23,.45,steel)
            beam(center-up*.17-across*np.sign(offset)*.22,center+up*.17-across*np.sign(offset)*.22,.3,[.72,.69,.53])
finish('Pit terraces and back straight')
with gzip.open(assets/'landscape.bin','wb',compresslevel=7) as file:
    file.write(blob);file.write(np.rint(shade*255).astype('u1').tobytes())
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(output/'Nanning-Circuit.blend'),compress=True)

