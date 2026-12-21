import * as T from 'three'

// Share vertex attributes between cells. Bounds include all triangle corners,
// so cropping cannot cut silhouettes, even from a shadow camera.
function cellsFor(mesh, span) {
  const g=mesh.geometry, p=g.attributes.position, buckets=new Map()
  const point=new T.Vector3(), matrix=new T.Matrix4()
  const box=new T.Box3(), source=mesh.isInstancedMesh
  const length=source ? mesh.count : (g.index?.count ?? p.count)/3
  if(source && length<100){
    mesh.computeBoundingSphere()
    mesh.frustumCulled=true
    return
  }
  for(let i=0;i<length;i++){
    const a=g.index ? g.index.array[3*i] : 3*i
    if(source){
      mesh.getMatrixAt(i,matrix)
      box.copy(g.boundingBox).applyMatrix4(matrix).getCenter(point)
    }else point.fromBufferAttribute(p,a)
    const key=Math.floor(point.x/span)*1000+Math.floor(point.z/span)
    if(!buckets.has(key)) buckets.set(key,{ids:[],bounds:new T.Box3()})
    const {ids,bounds}=buckets.get(key)
    if(source){
      ids.push(i)
      bounds.union(box)
    }else{
      for(let j=0;j<3;j++){
        const id=g.index ? g.index.array[i*3+j] : i*3+j
        ids.push(id)
        bounds.expandByPoint(point.fromBufferAttribute(p,id))
      }
    }
  }
  const parent=mesh.parent
  parent.remove(mesh)
  for(const {ids,bounds} of buckets.values()){
    const geo=new T.BufferGeometry()
    for(const [key,attr] of Object.entries(g.attributes)){
      if(!attr.isInstancedBufferAttribute)geo.setAttribute(key,attr)
    }
    const sphere=bounds.getBoundingSphere(new T.Sphere())
    let child
    if(source){
      geo.setIndex(g.index)
      child=new T.InstancedMesh(geo,mesh.material,ids.length)
      const uv=new T.InstancedBufferAttribute(new Float32Array(ids.length*2),2)
      const address=new T.InstancedBufferAttribute(new Float32Array(ids.length*2),2)
      const base=g.attributes.bakeAddress
      ids.forEach((id,j)=>{
        mesh.getMatrixAt(id,matrix)
        child.setMatrixAt(j,matrix)
        uv.copyAt(j,g.attributes.uvOffset,id)
        if(base)address.setXY(j,base.getX(0)+id*p.count,0)
      })
      geo.setAttribute('uvOffset',uv)
      if(base)geo.setAttribute('bakeAddress',address)
      child.boundingSphere=sphere
    }else{
      // Compact vertex ranges for drivers which transform the full index span.
      const local=new Map(), indices=new Uint32Array(ids.length)
      for(let j=0;j<ids.length;j++){
        const id=ids[j]
        if(!local.has(id)) local.set(id,local.size)
        indices[j]=local.get(id)
      }
      for(const [key,attr] of Object.entries(g.attributes)){
        const data=new attr.array.constructor(local.size*attr.itemSize)
        for(const [id,index] of local){
          for(let j=0;j<attr.itemSize;j++) data[index*attr.itemSize+j]=attr.array[id*attr.itemSize+j]
        }
        geo.setAttribute(key,new T.BufferAttribute(data,attr.itemSize,attr.normalized))
      }
      geo.setIndex(new T.BufferAttribute(indices,1))
      geo.boundingSphere=sphere
      child=new T.Mesh(geo,mesh.material)
    }
    child.name=mesh.name
    child.matrixAutoUpdate=false
    parent.add(child)
  }
}

export function partitionTrack(group){
  for(const mesh of [...group.children]){
    if(mesh.isInstancedMesh) cellsFor(mesh,60)
    else if(mesh.isMesh && /^(vis_(road|outer|runoff|white|kerb|fence)|grass)$/.test(mesh.name)) cellsFor(mesh,68)
  }
}
