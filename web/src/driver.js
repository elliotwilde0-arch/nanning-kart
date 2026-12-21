// 原创卡丁车手。静态分件按材质合并，动作只改变关节变换，同车型远端车复用网格。
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V = T.Vector3, up = new V(0, 1, 0);
const suit = 0x18202d, panel = 0x37465a, carbon = 0x0d131b, pearl = 0xeff3f6, trim = 0xdf4431;
const oval = (x,y,z,rx,ry,rz) => new T.SphereGeometry(1,12,8).scale(rx,ry,rz).translate(x,y,z);

// 环截面 [高度, 半宽, 半深, 前后偏移]。局部 +Z 为前进方向。
function shell(rows, count = 20, from = 0, to = Math.PI * 2, warp = null) {
  const pos = [], idx = [];
  const full = to - from > 6.28, stride = full ? count : count + 1;
  rows.forEach(([y,w,d,z=0], j) => {
    for (let i=0; i<stride; i++) {
      const t = from + (to-from)*i/count;
      pos.push(w*Math.sin(t), y+(warp ? warp(t) : 0), z+d*Math.cos(t));
      if (j && i<count) {
        const a = (j-1)*stride+i, b = (j-1)*stride+(i+1)%stride;
        idx.push(a,b,a+stride, b,b+stride,a+stride);
      }
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function rod(a,b,w,d=w) {
  const v = b.clone().sub(a);
  const mid = a.clone().lerp(b,.5);
  const g = new T.CapsuleGeometry(w, v.length(), 3, 10).scale(1,1,d/w);
  return g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())).translate(mid.x,mid.y,mid.z);
}

function part(parent,name,material,items) {
  const geometries = items.map(([g,hex])=>{
    g.deleteAttribute('uv');
    const c = new T.Color(hex), colors = new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3);
    for(let i=0;i<colors.count;i++) colors.setXYZ(i,c.r,c.g,c.b);
    return g.setAttribute('color',colors);
  });
  const mesh = new T.Mesh(mergeGeometries(geometries),material);
  mesh.name = name;
  parent.add(mesh);
  return mesh;
}

export function buildDriver(manifest) {
  const driver = new T.Group();
  driver.name = 'driver';
  const textile = new T.MeshStandardMaterial({vertexColors:true,roughness:.83});
  const shellPaint = new T.MeshStandardMaterial({vertexColors:true,roughness:.29,metalness:.09});
  const base = [
    [shell([[.12,.1,.07,-.24],[.2,.155,.112,-.245],[.32,.132,.102,-.27],
      [.43,.153,.104,-.275],[.522,.194,.108,-.267],[.558,.181,.1,-.264],
      [.588,.099,.085,-.258],[.59,.05,.05,-.258]]),suit],
    [shell([[.36,.143,.111,-.272],[.43,.16,.111,-.275],[.496,.183,.113,-.27]],20),panel],
    [shell([[.5,.19,.114,-.27],[.532,.197,.114,-.267],[.556,.186,.106,-.264],[.576,.14,.088,-.261]],20),pearl],
    [shell([[.471,.178,.116,-.27],[.492,.187,.116,-.27]],20),trim],
    [shell([[.27,.152,.113,-.257],[.311,.145,.11,-.269]]),carbon],
    [oval(0,.59,-.25,.092,.084,.085),carbon],
    [shell([[.556,.138,.107,-.258],[.575,.126,.103,-.257],[.605,.102,.093,-.247]]),suit],
    [rod(new V(0,.325,-.166),new V(0,.51,-.151),.0055),carbon],
    [rod(new V(0,.509,-.15),new V(0,.554,-.152),.004),panel],
    [shell([[.60,.106,.096,-.247],[.61,.099,.091,-.247]]),pearl],
  ];
  for (const sign of [-1,1]) {
    const hip=new V(.101*sign,.184,-.213), knee=new V(.175*sign,.321,.113), ankle=new V(.187*sign,.135,.48);
    base.push([rod(hip,knee,.081),suit],[rod(knee,ankle,.055,.061),panel],
      [oval(knee.x,.326,.124,.08,.066,.081),carbon],
      [rod(new V(.175*sign,.229,-.16),new V(.248*sign,.343,.105),.011),pearl],
      [rod(new V(.24*sign,.299,.12),new V(.242*sign,.161,.458),.008),trim],
      [shell([[.062,.043,.088],[.072,.053,.1],[.098,.058,.095],[.145,.052,.082],[.192,.048,.048],[.213,.035,.038]],12)
        .rotateX(-.55).translate(ankle.x,.033,.556),carbon],
      [oval(ankle.x,.18,.51,.054,.024,.044),trim],
      [oval(ankle.x,.188,.533,.052,.018,.024),pearl],
      [rod(new V(.118*sign,.362,-.206),new V(.135*sign,.477,-.195),.006),suit],
      [rod(new V(.117*sign,.36,-.336),new V(.142*sign,.489,-.343),.005),suit],
      [oval(sign*.184,.516,-.251,.071,.071,.079),suit],
      [oval(sign*.18,.554,-.253,.065,.037,.074),pearl]);
  }
  part(driver,'suit',textile,base);

  const head = new T.Group();
  head.name = 'helmet'; head.position.set(0,.733,-.243);
  driver.add(head);
  const dome = [
    [-.136,.064,.083,.012],[-.127,.104,.123,.02],[-.087,.122,.152,.027],
    [-.035,.13,.15,.016],[.036,.133,.149,.004],[.084,.12,.132,.001],
    [.118,.091,.099,0],[.138,.052,.059,0],[.146,.001,.001,0],
  ];
  // 取样同一盔壳截面，带状涂装保持约 1~2 mm 偏移，避免离面和闪烁。
  function band(heights,from,to,warp=()=>0,offset=.0018) {
    const n=Math.max(8,Math.ceil((to-from)*10));
    const g=shell(heights.map(y=>[y,1,1]),n,from,to,warp);
    const pos=g.attributes.position;
    for(let i=0;i<pos.count;i++) {
      const y=pos.getY(i), j=dome.findIndex(row=>row[0]>=y);
      const a=dome[j-1], b=dome[j];
      const u=(y-a[0])/(b[0]-a[0]);
      const at=k=>a[k]+(b[k]-a[k])*u;
      pos.setXYZ(i,pos.getX(i)*(at(1)+offset),y,pos.getZ(i)*(at(2)+offset)+at(3));
    }
    g.computeVertexNormals();
    return g;
  }
  const paint = [[shell(dome,48),pearl],
    [shell([[-.146,.067,.088,.012],[-.137,.093,.11,.018],[-.121,.111,.134,.02]],36),carbon],
    [shell([[-.059,.13,.157,.021],[-.043,.134,.156,.016],[.052,.137,.151,.002],[.064,.132,.147,.002]],32,-1.47,1.47),carbon],
    [band([-.107,-.091,-.077],-.305,.305),carbon],
    [band([-.099,-.095],-.237,.237,undefined,.0035),panel],
    [band([-.088,-.084],-.244,.244,undefined,.0035),panel],
    [band([.058,.066,.074],-1.27,1.27,undefined,.003),suit],
    [shell([[.042,.136,.154,.002],[.063,.14,.165,.002],[.068,.128,.145,.002]],16,2.14,4.14),carbon]];
  for(const s of [-1,1]) {
    paint.push([oval(.131*s,.004,.021,.011,.029,.03),carbon],
      [oval(.141*s,.004,.021,.006,.014,.014),panel],
      [oval(.145*s,.004,.021,.004,.006,.006),pearl],
      [oval(.057*s,.103,.08,.018,.009,.027),carbon],
      [band([-.065,-.061],s*.8-.112,s*.8+.112),suit],
      [oval(.05*s,.024,-.135,.02,.007,.012),carbon]);
  }
  part(head,'helmetShell',shellPaint,paint);
  const accent = new T.MeshStandardMaterial({color:0xffba24,vertexColors:true,roughness:.32,metalness:.1});
  const sweep = t => .02*Math.cos(2*t);
  const crown=[.073,.084,.093,.107,.118,.125,.138,.145];
  part(head,'helmetLivery',accent,[
    [band([-.068,-.057,-.044],1.49,4.793,sweep),0xffffff],
    [band([-.038,-.03],1.49,4.793,sweep),0xffffff],
    [band(crown,-.25,.25),0xffffff],
    [band(crown,Math.PI-.25,Math.PI+.25),0xffffff],
    [band([-.118,-.108],-1.12,1.12),0xffffff],
  ]);
  const visor = shell([[-.043,.135,.162,.015],[-.026,.139,.166,.012],[.035,.14,.162,.006],[.05,.136,.156,.005]],32,-1.31,1.31);
  const glass = new T.MeshStandardMaterial({vertexColors:true,roughness:.16,metalness:.1});
  const lens=part(head,'visor',glass,[[visor,0xffffff]]);
  const tint=lens.geometry.attributes.color, points=lens.geometry.attributes.position;
  const shades=[0x112237,0x263e59,0x6691a9,0x25394d].map(hex=>new T.Color(hex));
  for(let i=0;i<tint.count;i++) {
    const tone=shades[Math.floor(i/33)], k=1-.6*Math.abs(points.getX(i))/.14;
    tint.setXYZ(i,tone.r*k,tone.g*k,tone.b*k);
  }

  // 袖筒沿局部 Y 轴拉伸，肩、肘、腕用两段逆向运动学驱动。
  for (const s of [-1,1]) {
    part(driver,'upper'+s,textile,[
      [shell([[-.14,.033,.031],[0,.068,.068],[.35,.065,.067],[.9,.05,.053],[1.14,.024,.024]],12),suit],
      [shell([[.18,.069,.069],[.34,.068,.069]],12),pearl],
      [shell([[.39,.067,.068],[.47,.066,.068]],12),trim],
    ]);
    part(driver,'lower'+s,textile,[
      [oval(0,0,0,.056,.195,.056),suit],
      [shell([[-.1,.042,.042],[.07,.055,.055],[.35,.052,.052],[1,.035,.035]],12),panel],
      [shell([[.29,.055,.055],[.325,.055,.055]],12),suit],
      [shell([[.66,.046,.046],[.88,.041,.041]],12),carbon],
      [shell([[.75,.045,.045],[.8,.044,.044]],12),pearl],
    ]);
    part(driver,'glove'+s,textile,[
      [oval(0,0,0,.048,.067,.048),carbon],
      [oval(s*.014,.005,-.018,.04,.05,.036),pearl],
      [oval(-s*.033,.016,-.024,.024,.04,.022),suit],
      [oval(0,.046,.007,.041,.022,.038),trim],
      ...[-.032,-.01,.012,.034].map(h=>[oval(-s*.012,h,.029,.035,.012,.024),panel]),
    ]);
  }
  return driver;
}

export function rigDriver(driver,manifest) {
  const pivot=new V().fromArray(manifest.parts.find(p=>p.name==='steer').pivot);
  const axis=new V().fromArray(manifest.steer.axis).normalize();
  const maxAngle=T.MathUtils.degToRad(manifest.steer.maxDeg);
  const head=driver.getObjectByName('helmet'), delta=new V(), bend=new V(), joint=new V();
  // 两类方向盘的轮缘中心取自各自 steer 网格，均为相对转轴坐标。
  const arms=[-1,1].map(s=>({
    s, shoulder:new V(.189*s,.518,-.25),
    grip:pivot.y>.36 ? new V(.155*s,.043,-.052) : new V(.137*s,.192,-.222),
    glove:driver.getObjectByName('glove'+s), upper:driver.getObjectByName('upper'+s), lower:driver.getObjectByName('lower'+s),
  }));
  function pose(bone,a,b) {
    delta.subVectors(b,a);
    bone.position.copy(a);
    bone.scale.y=delta.length();
    bone.quaternion.setFromUnitVectors(up,delta.normalize());
  }
  return (steer,dynamics)=>{
    head.rotation.set(.045-.061*(dynamics?.longG||0),-steer*.23,steer*.09+.05*(dynamics?.latG||0),'YXZ');
    for(const {s,shoulder,grip,glove,upper,lower} of arms) {
      glove.quaternion.setFromAxisAngle(axis,steer*maxAngle);
      const hand=glove.position.copy(grip).applyQuaternion(glove.quaternion).add(pivot);
      delta.subVectors(hand,shoulder);
      const half=delta.length()*.5;
      delta.normalize();
      bend.set(s*.6,-1,-.15);
      bend.addScaledVector(delta,-bend.dot(delta)).normalize();
      joint.lerpVectors(shoulder,hand,.5).addScaledVector(bend,Math.sqrt(Math.max(.001,.278**2-half**2)));
      pose(upper,shoulder,joint);
      pose(lower,joint,hand);
    }
  };
}
