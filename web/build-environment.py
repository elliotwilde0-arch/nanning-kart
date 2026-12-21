# Run after node extract-environment.mjs ../../env-data, from web/
import bpy, numpy as np, struct, math, random
from pathlib import Path
from mathutils import Quaternion
base=Path(__file__).resolve().parent
data=base.parent.parent/'env-data'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
def mesh(name,v,f):
    m=bpy.data.meshes.new(name)
    m.from_pydata(v.tolist(),[],f.tolist())
    m.update()
    obj=bpy.data.objects.new(name,m)
    scene.collection.objects.link(obj)
    return m
def nks(b):
    n,k=struct.unpack_from('<II',b,4)
    a=np.frombuffer(b,'<f4',10,12)
    v=np.frombuffer(b,'<u2',3*n,52).reshape(-1,3)
    v=a[:3]+(v^32768).astype('f')/65535*(a[3:6]-a[:3])
    uv=np.frombuffer(b,'<u2',2*n,52+9*n).reshape(-1,2)
    uv=a[6:8]+uv.astype('f')/65535*a[8:]
    f=np.frombuffer(b,'<u4',k,52+13*n).reshape(-1,3)
    return v,uv,f
for path in sorted(data.glob('*.bin')):
    b=path.read_bytes()
    if path.stem=='tyre':
        count,num=struct.unpack_from('<II',b,4)
        p=16+count*4
        templates=[]
        for size in struct.unpack_from('<%dI'%count,b,16):
            templates.append(nks(b[p:p+size]))
            p+=size
        verts=[];uvs=[];faces=[];off=0
        for i in range(num):
            idx,x,y,z,qx,qy,qz,qw,s,u,w=struct.unpack_from('<I10f',b,p+i*44)
            v,uv,f=templates[idx & 65535]
            rot=np.array(Quaternion((qw,qx,qy,qz)).to_matrix())
            verts.append((v@rot.T)*s+[x,y,z])
            uvs.append(uv+[u,w]);faces.append(f+off);off+=len(v)
        v,uv,f=map(np.concatenate,(verts,uvs,faces))
    else:
        v,uv,f=nks(b)
    m=mesh(path.stem,v[:,[0,2,1]]*[1,-1,1],f)
    tex=path.with_suffix('.webp')
    if tex.exists():
        # Three TextureLoader and Blender both use bottom-left UV origin.
        m.uv_layers.new().data.foreach_set('uv',np.ascontiguousarray(uv[f.flatten()],dtype='f').ravel())
        mat=bpy.data.materials.new(path.stem)
        mat.use_nodes=True
        t=mat.node_tree.nodes.new('ShaderNodeTexImage')
        t.image=bpy.data.images.load(str(tex));t.image.pack()
        mat.node_tree.links.new(t.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs[0])
        if path.stem=='foliage':
            alpha=mat.node_tree.nodes.new('ShaderNodeTexImage')
            alpha.image=bpy.data.images.load(str(data/'foliage-alpha.webp'))
            alpha.image.colorspace_settings.name='Non-Color'
            alpha.image.pack()
            alpha.location=(-500,-340)
            clip=mat.node_tree.nodes.new('ShaderNodeMath')
            clip.operation='GREATER_THAN'
            clip.inputs[1].default_value=.36
            mat.node_tree.links.new(alpha.outputs[0],clip.inputs[0])
            mat.node_tree.links.new(clip.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs['Alpha'])
        t.location=(-500,160)
        m.materials.append(mat)
# Two overlapping terrain layers outside the measured bounds. Bake linear vertex colours.
rng=random.Random(739)
out=bytearray()
for layer,(rx,ry,n) in enumerate([(430,535,480),(185,321,1800)]):
    vs=[];cs=[];fs=[]
    for i in range(n):
        t=i*math.tau/n
        x,y=math.cos(t),math.sin(t)
        r=(x**8+y**8)**(-1/8)
        h=(42+16*math.sin(7*t)+9*math.sin(13*t)+4*math.cos(26*t)+rng.uniform(-2,2) if not layer else
            13+2.6*math.sin(12*t)+1.5*math.cos(39*t)+1.3*math.sin(114*t)+rng.uniform(-1.2,1.2))
        for j,(scale,z) in enumerate([(1,-18),(1.012,h*.68),(1.023,h)]):
            vs.append((rx*x*r*scale,ry*y*r*scale+26,z))
            color=([.075,.148,.175] if not layer else [.047,.105,.041])
            cs.append(np.array(color)*[.35,.83,1.21][j]*rng.uniform(.74,1.22))
        a=i*3;b=(i+1)%n*3
        for j in range(2):
            fs.extend([(a+j,b+j,a+j+1),(a+j+1,b+j,b+j+1)])
    m=mesh(['Distant hills','Forest edge'][layer],np.array(vs),np.array(fs))
    colors=m.color_attributes.new(name='Canopy',type='FLOAT_COLOR',domain='POINT')
    colors.data.foreach_set('color',np.array([(*c,1) for c in cs],dtype='f').ravel())
    mat=bpy.data.materials.new(m.name);mat.use_nodes=True
    attr=mat.node_tree.nodes.new('ShaderNodeVertexColor');attr.layer_name='Canopy'
    mat.node_tree.links.new(attr.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs[0])
    m.materials.append(mat)
    for tri in m.polygons:
        for i in tri.vertices:
            x,y,z=m.vertices[i].co
            out.extend(struct.pack('<3h3Bx',round(x*48),round(z*48),round(-y*48),*[round(v*900) for v in cs[i]]))
(base.parent.parent/'env-data/horizon.bin').write_bytes(out)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        area.spaces.active.region_3d.view_distance=410
        area.spaces.active.clip_end=3000
        area.spaces.active.shading.color_type='TEXTURE'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(base.parents[2]/'outputs/Nanning-environment.blend'),compress=True)


