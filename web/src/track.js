import {partitionTrack} from './partition.js';
import {applyLight,decodeLight} from './cycles-light.js';
import {readLandscape,tyreShade,grass} from './landscape.js';
import {loadDetails,detailSurface} from './surfaces.js';
// 浏览器端资产装载：manifest + 21 份压缩几何 + WebP 贴图 + 碰撞/赛道数据。
import * as THREE from 'three';
import { assetUrl } from './runtime-assets.js';
import { openPackage } from './asset-package.js';

const BASE = './assets/track/';

/** 解析 NKS1 几何二进制为 BufferGeometry（UV 以归一化 [0,1] 存储，经 texture.repeat/offset 还原） */
export function parseNksGeometry(buf, meta) {
  const dv = new DataView(buf);
  if (dv.getUint32(0, true) !== 0x31534b4e) throw new Error('NKS1 magic 不符: ' + meta.name);
  const vc = dv.getUint32(4, true);
  const ic = dv.getUint32(8, true);
  const posMin = [dv.getFloat32(12, true), dv.getFloat32(16, true), dv.getFloat32(20, true)];
  const posMax = [dv.getFloat32(24, true), dv.getFloat32(28, true), dv.getFloat32(32, true)];
  const uvMin = [dv.getFloat32(36, true), dv.getFloat32(40, true)];
  const uvRange = [dv.getFloat32(44, true), dv.getFloat32(48, true)];
  if (meta && (vc !== meta.vertices || ic !== meta.triangles * 3)) throw new Error('NKS1 计数不符: ' + meta.name);
  const pRange = [posMax[0] - posMin[0], posMax[1] - posMin[1], posMax[2] - posMin[2]];
  let off = 52;
  const pos = new Float32Array(vc * 3);
  for (let i = 0; i < vc; i++) {
    const o = off + i * 6;
    for (let k = 0; k < 3; k++) {
      const q = dv.getInt16(o + k * 2, true);
      pos[i * 3 + k] = posMin[k] + ((q + 32768) / 65535) * pRange[k];
    }
  }
  off += vc * 6;
  const nrm = new Int8Array(buf.slice(off, off + vc * 3));
  off += vc * 3;
  const uv = new Uint16Array(vc * 2);
  for (let i = 0; i < vc * 2; i++) uv[i] = dv.getUint16(off + i * 2, true);
  off += vc * 4;
  const idx = new Uint32Array(ic);
  for (let i = 0; i < ic; i++) idx[i] = dv.getUint32(off + i * 4, true);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3, true));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2, true));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeBoundingSphere();
  geo.computeBoundingBox();
  return geo;
}

// NKI1 保存轮胎共用的少量形状及每个实例的位姿、贴图偏移。
function parseInstances(buffer, material) {
  const dv = new DataView(buffer);
  if (dv.getUint32(0, true) !== 0x31494b4e) throw new Error('NKI1 magic 不符');
  const shapeCount = dv.getUint32(4, true), instanceCount = dv.getUint32(8, true);
  let offset = 16;
  const lengths = [];
  for (let i = 0; i < shapeCount; i++, offset += 4) lengths.push(dv.getUint32(offset, true));
  const shapes = lengths.map(length => {
    const geometry = parseNksGeometry(buffer.slice(offset, offset + length), null);
    offset += length;
    return geometry;
  });
  if (offset + instanceCount * 44 !== buffer.byteLength) throw new Error('NKI1 计数不符');
  const grouped = Array.from({ length: shapeCount }, () => []);
  for (let i = 0; i < instanceCount; i++, offset += 44) {
    const shape = dv.getUint16(offset, true);
    if (!shapes[shape]) throw new Error('NKI1 实例引用了不存在的形状: ' + shape);
    grouped[shape].push([
      dv.getFloat32(offset + 4, true), dv.getFloat32(offset + 8, true), dv.getFloat32(offset + 12, true),
      dv.getFloat32(offset + 16, true), dv.getFloat32(offset + 20, true), dv.getFloat32(offset + 24, true), dv.getFloat32(offset + 28, true),
      dv.getFloat32(offset + 32, true), dv.getFloat32(offset + 36, true), dv.getFloat32(offset + 40, true),
    ]);
  }
  material.onBeforeCompile = shader => {
    const uvChunks = [
      ['MAP', 'vMapUv = ( mapTransform * vec3( MAP_UV + uvOffset, 1 ) ).xy;'],
      ['NORMALMAP', 'vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV + uvOffset, 1 ) ).xy;'],
      ['ROUGHNESSMAP', 'vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV + uvOffset, 1 ) ).xy;'],
      ['AOMAP', 'vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV + uvOffset, 1 ) ).xy;'],
    ].map(([define, assignment]) => '#ifdef USE_' + define + '\n  ' + assignment + '\n#endif').join('\n');
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 uvOffset;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\n' + uvChunks);
  };
  material.customProgramCacheKey = () => 'nk-instanced-uv';
  material.needsUpdate = true;
  const position = new THREE.Vector3(), rotation = new THREE.Quaternion(), scale = new THREE.Vector3(), matrix = new THREE.Matrix4();
  const meshes = [];
  grouped.forEach((instances, shape) => {
    if (!instances.length) return;
    const mesh = new THREE.InstancedMesh(shapes[shape], material, instances.length);
    const uvOffsets = new Float32Array(instances.length * 2);
    instances.forEach(([x, y, z, qx, qy, qz, qw, uniformScale, u, v], i) => {
      position.set(x, y, z); rotation.set(qx, qy, qz, qw); scale.setScalar(uniformScale);
      mesh.setMatrixAt(i, matrix.compose(position, rotation, scale));
      uvOffsets[i * 2] = u; uvOffsets[i * 2 + 1] = v;
    });
    shapes[shape].setAttribute('uvOffset', new THREE.InstancedBufferAttribute(uvOffsets, 2));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.name = 'vis_' + material.name + '_' + shape;
    mesh.matrixAutoUpdate = false;
    mesh.frustumCulled = false;
    meshes.push(mesh);
  });
  return meshes;
}

// 主机经 Wi-Fi 传大文件时，临时断流只重试当前资源，避免整条赛道重下。
export async function retryAsset(load) {
  for (let attempt = 0; ; attempt++) {
    try { return await load(); }
    catch (err) {
      if (attempt >= 2 || (err.status >= 400 && err.status < 500)) throw err;
      await new Promise(resolve => setTimeout(resolve, 300 * (attempt + 1)));
    }
  }
}

export function readAsset(file, type = 'arrayBuffer') {
  return retryAsset(async () => {
    const response = await fetch(assetUrl(file));
    if (!response.ok) throw Object.assign(new Error(file + ' HTTP ' + response.status), { status: response.status });
    return response[type]();
  });
}

export async function loadTrack(renderer, onProgress) {
  const pack = await openPackage('track', (p, label) => onProgress && onProgress(p * 0.8, label));
  const [manifest, track] = await Promise.all([readAsset(BASE + 'manifest.json', 'json'), readAsset(BASE + 'track.json', 'json')]);
  const lighting = readAsset(BASE+'cycles.bin').then(decodeLight).catch(e=>{console.warn('Cycles fallback',e);return null});
  const horizon = readAsset(BASE+'landscape.bin').then(readLandscape).catch(e=>{console.warn('Horizon fallback',e);return null});
  const collisionPromise = pack.read('collision.bin').catch(error => ({ error }));
  const texLoader = new THREE.TextureLoader();
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const details = loadDetails(readAsset,maxAniso).catch(e=>{ console.warn('Surface fallback',e); return null });
  const totalPairs = manifest.materials.length * 2;
  let done = 0;
  const tick = (label) => { done++; onProgress && onProgress(0.8 + done / totalPairs * 0.19, label); };

  const texCache = new Map();
  // 缓存 Promise 而非结果：并发时多个材质可能同时请求同一张贴图，避免重复下载。
  function loadTex(rel, srgb) {
    let p = texCache.get(rel);
    if (!p) {
      p = pack.texture(texLoader, rel).then((t) => {
        t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.anisotropy = maxAniso;
        t.channel = 0;
        t.needsUpdate = true;
        return t;
      });
      texCache.set(rel, p);
    }
    return p;
  }

  // 并发装载：实测 GitHub Pages 单连接仅约 40 KB/s，而并发时每连接仍有 43–67 KB/s，
  // 串行逐个 await 会把 21 份几何拖成约 20 分钟；6 路并发约 4 分钟。
  // 池化限制并发数，避免一次性把 80 MB 几何同时读进内存。
  const CONCURRENCY = 6;
  const results = new Array(manifest.materials.length);
  let next = 0;
  async function worker() {
    while (next < manifest.materials.length) {
      const i = next++;
      const m = manifest.materials[i];
      if (m.name==='foliage' && await horizon) {
        tick(m.name);
        tick('mesh:'+m.name);
        continue;
      }
      const bufP = pack.read(m.file);
      const tx = m.textures || {};
      const cfg = { name: m.name, color: 0xffffff, roughness: 0.86, metalness: 0.0 };
      const jobs = [];
      if (tx.BaseColor) jobs.push(loadTex(tx.BaseColor, true).then((t) => { cfg.map = t; }));
      if (tx.Normal) jobs.push(loadTex(tx.Normal, false).then((t) => { cfg.normalMap = t; }));
      if (tx.Roughness) jobs.push(loadTex(tx.Roughness, false).then((t) => { cfg.roughnessMap = t; cfg.roughness = 1.0; }));
      if (tx.AO) jobs.push(loadTex(tx.AO, false).then((t) => { cfg.aoMap = t; cfg.aoMapIntensity = 0.9; }));
      if (tx.Metallic) jobs.push(loadTex(tx.Metallic, false).then((t) => { cfg.metalnessMap = t; cfg.metalness = 1.0; }));
      if (tx.Alpha) jobs.push(loadTex(tx.Alpha, false).then((t) => { cfg.alphaMap = t; }));
      if (m.alphaTest) cfg.alphaTest = m.alphaTest;
      if (m.transparent) cfg.transparent = true;
      if (m.side === 'DoubleSide') cfg.side = THREE.DoubleSide;
      const [buf] = await Promise.all([bufP, ...jobs]);
      tick(m.name);
      const texture = new THREE.MeshStandardMaterial(cfg);
      // 还原 UV 范围（量化存储为 [0,1]）
      if (m.uvRange && m.uvMin) {
        for (const key of ['map', 'normalMap', 'roughnessMap', 'aoMap', 'metalnessMap', 'alphaMap']) {
          if (texture[key]) {
            texture[key].repeat.set(m.uvRange[0], m.uvRange[1]);
            texture[key].offset.set(m.uvMin[0], m.uvMin[1]);
          }
        }
      }
      if (m.name==='foliage') {
        // Crossed tree cards need consistent lighting on both faces.
        texture.normalMap = null;
        texture.alphaTest = .36;
        texture.onBeforeCompile = shader => {
          shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>',
            'normal = normalize(mat3(viewMatrix) * vec3(.12,1.,.16));')
        };
      }
      detailSurface(texture,await details);
      let meshes;
      if (m.instanced) meshes = parseInstances(buf, texture);
      else {
        const mesh = new THREE.Mesh(parseNksGeometry(buf, m), texture);
        mesh.name = 'vis_' + m.name;
        mesh.matrixAutoUpdate = false;
        meshes = [mesh];
      }
      results[i] = { meshes, meta: m };
      tick('mesh:' + m.name);
    }
  }
  // allSettled：任一 worker 失败时仍等其余结束，避免后续 worker 的 rejection 变成未处理异常。
  const settled = await Promise.allSettled(
    Array.from({ length: Math.min(CONCURRENCY, manifest.materials.length) }, worker),
  );
  const failed = settled.find((s) => s.status === 'rejected');
  if (failed) throw failed.reason;
  const built = results.filter(Boolean);
  const collisionBuffer = await collisionPromise;
  if (collisionBuffer.error) throw collisionBuffer.error;
  onProgress && onProgress(1, '完成');

  const group = new THREE.Group();
  group.name = 'trackVisual';
  for (const b of built) for (const mesh of b.meshes) group.add(mesh);
  const landscape = await horizon;
  if (landscape) {
    group.add(landscape.group);
  }
  const light = await lighting;
  if (light) applyLight(group,light);
  const outer = group.getObjectByName('vis_outer');
  if (outer) { const blades=grass(outer.geometry); blades.name='grass'; group.add(blades); }
  const surfaces = await details;
  if(surfaces)group.userData.aggregate=surfaces.aggregate;
  const tyres = built.find(b=>b.meta.name==='tyre');
  if (surfaces && tyres) surfaces.shade = tyreShade(tyres.meshes,landscape?.shade);
  partitionTrack(group);
  return { manifest, track, group, meshes: built, collisionBuffer };
}
