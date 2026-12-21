import bpy, numpy as np
from pathlib import Path
base=Path(__file__).resolve().parent
output=base.parents[2]/'outputs'
bpy.ops.wm.open_mainfile(filepath=str(output/'Nanning-Circuit.blend'))
prefs=bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type='OPTIX'
prefs.refresh_devices()
for d in prefs.devices:
    d.use=d.type=='OPTIX'
    print(d.name,d.type,d.use)
import math, time
from mathutils import Vector
sc=bpy.context.scene
sc.render.engine='CYCLES'
sc.cycles.device='GPU' if any(d.use for d in prefs.devices) else 'CPU'
sc.cycles.samples=128
sc.cycles.max_bounces=5
sc.cycles.diffuse_bounces=3
sc.cycles.use_adaptive_sampling=False
sc.cycles.sample_clamp_indirect=4
sc.world=bpy.data.worlds.new('Daylight')
sc.world.use_nodes=True
bg=sc.world.node_tree.nodes.get('Background')
bg.inputs[0].default_value=(.52,.68,.94,1)
bg.inputs[1].default_value=.57
# Closed procedural beams and canopy shells were exported for double-sided rendering.
for name in ['Pit terraces and back straight','Orchard']:
    import bmesh
    mesh=bpy.data.objects[name].data
    bm=bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
sun=bpy.data.lights.new('Circuit sun','SUN')
sun.energy=3.05
sun.color=(1,.776,.51)
sun.angle=math.radians(3)
obj=bpy.data.objects.new('Circuit sun',sun)
sc.collection.objects.link(obj)
obj.rotation_euler=Vector((.769,.25,.588)).to_track_quat('Z','Y').to_euler()
meshes=[o for o in sc.objects if o.type=='MESH']
bpy.ops.object.select_all(action='DESELECT')
for o in meshes:
    o.select_set(True)
    m=o.data
    attr=m.color_attributes.new(name='CyclesLight',type='FLOAT_COLOR',domain='POINT')
    m.color_attributes.active_color=attr
    print(o.name,len(attr.data),m.color_attributes.active_color.name,flush=True)
bpy.context.view_layer.objects.active=meshes[0]
sc.render.bake.target='VERTEX_COLORS'
sc.render.bake.use_pass_color=False
start=time.time()
print(bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},target='VERTEX_COLORS',use_clear=True),time.time()-start)
lighting={}
for o in meshes:
    attr=o.data.color_attributes['CyclesLight']
    values=np.empty(len(attr.data)*4,'f')
    attr.data.foreach_get('color',values)
    rgb=values.reshape(-1,4)[:,:3].copy()
    print(o.name,np.percentile(rgb,[0,10,50,90,100]),flush=True)
    lighting[o.name]=rgb
np.savez(base.parent.parent/'cycles.npz',**lighting)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(output/'Nanning-Cycles.blend'),compress=True)

# Reorder the flattened Blender tyre mesh to match Three's per-shape instancing.
import gzip, json, struct
def export_light(lighting,base):
    path=base.parent.parent/'env-data'/'tyre.bin'
    buf=path.read_bytes()
    n,count=struct.unpack_from('<II',buf,4)
    sizes=struct.unpack_from('<%dI'%n,buf,16)
    start=16+4*n
    vc=[]
    for size in sizes:
        vc.append(struct.unpack_from('<I',buf,start+4)[0])
        start+=size
    groups=[[] for _ in vc]
    p=0
    for i in range(count):
        shape=struct.unpack_from('<H',buf,start+i*44)[0]
        groups[shape].append(lighting['tyre'][p:p+vc[shape]])
        p+=vc[shape]
    assert p==len(lighting['tyre'])
    payload=bytearray()
    dictionary={}
    def pack(name,a):
        # Linear radiance in steps of 1/64, up to 3.98.
        assert np.isfinite(a).all()
        dictionary[name]=[len(payload),len(a)]
        payload.extend(np.rint(np.clip(a*64,0,255)).astype('u1').tobytes())
    for name,a in lighting.items():
        if name!='tyre':pack(name,a)
    for i,group in enumerate(groups):
        if group:pack('tyre_'+str(i),np.concatenate(group))
    header=json.dumps(dictionary,separators=(',',':')).encode()
    with gzip.open(base/'public/assets/track/cycles.bin','wb',compresslevel=7) as f:
        f.write(struct.pack('<I',len(header))+header+payload)
export_light(lighting,base)
