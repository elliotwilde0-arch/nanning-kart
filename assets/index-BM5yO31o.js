(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function Gu(i){const t=i?.sectorsMs;return Array.isArray(t)&&t.length===3&&t.every(e=>Number.isInteger(e)&&e>0)&&Math.abs(t[0]+t[1]+t[2]-i.ms)<=2}function Nc(i,t){return Gu(t)?t.sectorsMs.map((e,n)=>Math.min(e,i[n]??1/0)):i}function Fc(i,t,e){return i==null?"":i<(t??1/0)?"purple":i<(e??1/0)?"green":"yellow"}function Vu(){const i=[],t=[];return{rows:i,best:t,reset(){i.length=t.length=0},finish(e,n){const s=[...e.sectorsMs,e.lapTimeMs],r=s.map((l,o)=>e.valid?Fc(l,n[o],t[o]):"invalid");e.valid&&s.forEach((l,o)=>t[o]=Math.min(l,t[o]??1/0));const a={event:e,colors:r};return i.unshift(a),i.length>5&&i.pop(),a}}}function Wu(i){const t=Vu(),e=document.getElementById("sector-board"),n=document.getElementById("stint-review"),s=e.querySelectorAll("td"),r=o=>o==null?"—":(o/1e3).toFixed(3),a=o=>[...Array.from({length:3},(c,u)=>o.sectorBest[u]),o.best?.ms];function l(o,c,u){o.textContent!==c&&(o.textContent=c),o.dataset.tone!==u&&(o.dataset.tone=u)}return{reset(){t.reset(),n.hidden=!0},finish(o,c){return t.finish(o,a(c))},review(o){n.hidden=!o||!t.rows.length;const c=n.querySelector("tbody");if(c.replaceChildren(),!n.hidden)for(const{event:u,colors:h}of t.rows){const f=c.insertRow();f.insertCell().textContent=u.valid?"L"+u.lapNo:"L"+u.lapNo+" ×";for(let d=0;d<3;d++)l(f.insertCell(),r(u.reasons.includes("cut")?null:u.sectorsMs[d]),h[d]);l(f.insertCell(),i(u.lapTimeMs),h[3])}},update(o,c,u,h){e.hidden===h&&(e.hidden=!h);const f=t.rows[0],d=document.getElementById("t-last"),g=u&&!u.valid?"invalid":h&&u&&u===f?.event?f.colors[3]:"";d.dataset.tone!==g&&(d.dataset.tone=g);const v=document.getElementById("t-best"),p=h&&c.best?"purple":"";if(v.dataset.tone!==p&&(v.dataset.tone=p),!h||document.body.classList.contains("touch"))return;const m=o.invalidReasons.length>0;for(let x=0;x<3;x++){const y=c.sectorBest[x],M=o.timing&&!o.invalidReasons.includes("cut")&&x<o.sectors.length,R=o.timing&&!o.invalidReasons.includes("cut")&&x===o.sectors.length,T=M?Math.round(o.sectors[x]*1e3):R?o.sectorMs:null;l(s[x],r(T),m?"invalid":M?Fc(T,y,t.best[x]):R?"live":"");const A=u&&!u.reasons.includes("cut")?u.sectorsMs[x]:null;l(s[3+x],r(A),f?.colors[x]??""),l(s[6+x],r(y),y?"purple":"")}}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="169",Xu=0,ul=1,qu=2,Oc=1,Bc=2,Qn=3,yi=0,dn=1,cn=2,_i=0,hs=1,hl=2,dl=3,fl=4,Yu=5,Ni=100,Ku=101,$u=102,Zu=103,Ju=104,ju=200,Qu=201,th=202,eh=203,$a=204,Za=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,ch=213,uh=214,Ja=0,ja=1,Qa=2,gs=3,to=4,eo=5,no=6,io=7,zc=0,hh=1,dh=2,xi=0,fh=1,ph=2,mh=3,kc=4,gh=5,vh=6,_h=7,Hc=300,vs=301,_s=302,$r=303,so=304,sa=306,Vn=1e3,ni=1001,ro=1002,un=1003,xh=1004,lr=1005,Fe=1006,ua=1007,kn=1008,si=1009,Gc=1010,Vc=1011,Qs=1012,Xo=1013,Oi=1014,hn=1015,Hn=1016,qo=1017,Yo=1018,xs=1020,Wc=35902,Xc=1021,qc=1022,wn=1023,Yc=1024,Kc=1025,ds=1026,ys=1027,Ts=1028,Ko=1029,$c=1030,$o=1031,Zo=1033,Or=33776,Br=33777,zr=33778,kr=33779,ao=35840,oo=35841,lo=35842,co=35843,uo=36196,ho=37492,fo=37496,po=37808,mo=37809,go=37810,vo=37811,_o=37812,xo=37813,yo=37814,Mo=37815,So=37816,bo=37817,wo=37818,Eo=37819,To=37820,Ao=37821,Hr=36492,Ro=36494,Co=36495,Zc=36283,Lo=36284,Po=36285,Do=36286,yh=3200,Mh=3201,Jc=0,Sh=1,zn="",Sn="srgb",Wn="srgb-linear",Jo="display-p3",ra="display-p3-linear",Zr="linear",Ee="srgb",Jr="rec709",jr="p3",Wi=7680,pl=519,bh=512,wh=513,Eh=514,jc=515,Th=516,Ah=517,Rh=518,Ch=519,ml=35044,gl="300 es",ii=2e3,Qr=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vl=1234567;const $s=Math.PI/180,tr=180/Math.PI;function Rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function jo(i,t){return(i%t+t)%t}function Lh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ph(i,t,e){return i!==t?(e-i)/(t-i):0}function Zs(i,t,e){return(1-e)*i+e*t}function Dh(i,t,e,n){return Zs(i,t,1-Math.exp(-e*n))}function Ih(i,t=1){return t-Math.abs(jo(i,t*2)-t)}function Uh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Oh(i,t){return i+Math.random()*(t-i)}function Bh(i){return i*(.5-Math.random())}function zh(i){i!==void 0&&(vl=i);let t=vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kh(i){return i*$s}function Hh(i){return i*tr}function Gh(i){return(i&i-1)===0&&i!==0}function Vh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xh(i,t,e,n,s){const r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(l*u,o*h,o*f,l*c);break;case"YZY":i.set(o*f,l*u,o*h,l*c);break;case"ZXZ":i.set(o*h,o*f,l*u,l*c);break;case"XZX":i.set(l*u,o*g,o*d,l*c);break;case"YXY":i.set(o*d,l*u,o*g,l*c);break;case"ZYZ":i.set(o*g,o*d,l*u,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function as(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ta={DEG2RAD:$s,RAD2DEG:tr,generateUUID:Rs,clamp:ke,euclideanModulo:jo,mapLinear:Lh,inverseLerp:Ph,lerp:Zs,damp:Dh,pingpong:Ih,smoothstep:Uh,smootherstep:Nh,randInt:Fh,randFloat:Oh,randFloatSpread:Bh,seededRandom:zh,degToRad:kh,radToDeg:Hh,isPowerOfTwo:Gh,ceilPowerOfTwo:Vh,floorPowerOfTwo:Wh,setQuaternionFromProperEuler:Xh,normalize:rn,denormalize:as};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,n,s,r,a,l,o,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],y=s[4],M=s[7],R=s[2],T=s[5],A=s[8];return r[0]=a*v+l*x+o*R,r[3]=a*p+l*y+o*T,r[6]=a*m+l*M+o*A,r[1]=c*v+u*x+h*R,r[4]=c*p+u*y+h*T,r[7]=c*m+u*M+h*A,r[2]=f*v+d*x+g*R,r[5]=f*p+d*y+g*T,r[8]=f*m+d*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8];return e*a*u-e*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8],h=u*a-l*c,f=l*o-u*r,d=c*r-a*o,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(l*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*o)*v,t[5]=(s*r-l*e)*v,t[6]=d*v,t[7]=(n*o-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){const o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(ha.makeScale(t,e)),this}rotate(t){return this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ha=new re;function Qc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qh(){const i=er("canvas");return i.style.display="block",i}const _l={};function Gr(i){i in _l||(_l[i]=!0,console.warn(i))}function Yh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Kh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $h(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const xl=new re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),yl=new re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fs={[Wn]:{transfer:Zr,primaries:Jr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Sn]:{transfer:Ee,primaries:Jr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ra]:{transfer:Zr,primaries:jr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(yl),fromReference:i=>i.applyMatrix3(xl)},[Jo]:{transfer:Ee,primaries:jr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(yl),fromReference:i=>i.applyMatrix3(xl).convertLinearToSRGB()}},Zh=new Set([Wn,ra]),me={enabled:!0,_workingColorSpace:Wn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Zh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Fs[t].toReference,s=Fs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Fs[i].primaries},getTransfer:function(i){return i===zn?Zr:Fs[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Fs[t].luminanceCoefficients)}};function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xi;class Jh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=er("canvas")),Xi.width=t.width,Xi.height=t.height;const n=Xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jh=0;class tu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(fa(s[a].image)):r.push(fa(s[a]))}else r=fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qh=0;class Ze extends As{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=ni,s=ni,r=Fe,a=kn,l=wn,o=si,c=Ze.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Rs(),this.name="",this.source=new tu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Hc;Ze.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const o=t.elements,c=o[0],u=o[4],h=o[8],f=o[1],d=o[5],g=o[9],v=o[2],p=o[6],m=o[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(d+1)/2,R=(m+1)/2,T=(u+f)/4,A=(h+v)/4,C=(g+p)/4;return y>M&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=C/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class td extends As{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new tu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends td{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class eu extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ed extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(l===0){t[e+0]=o,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(l===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||o!==f||c!==d||u!==g){let p=1-l;const m=o*f+c*d+u*g+h*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const R=Math.sqrt(y),T=Math.atan2(R,m*x);p=Math.sin(p*T)/R,l=Math.sin(l*T)/R}const M=l*x;if(o=o*p+f*M,c=c*p+d*M,u=u*p+g*M,h=h*p+v*M,p===1-l){const R=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=R,c*=R,u*=R,h*=R}}t[e]=o,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=l*g+u*h+o*d-c*f,t[e+1]=o*g+u*f+c*h-l*d,t[e+2]=c*g+u*d+l*f-o*h,t[e+3]=u*g-l*h-o*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),f=o(n/2),d=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],u=e[6],h=e[10],f=n+l+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>h){const d=2*Math.sqrt(1+n-l-h);this._w=(u-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>h){const d=2*Math.sqrt(1+l-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+u)/d}else{const d=2*Math.sqrt(1+h-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,u=e._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let l=a*t._w+n*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const o=1-l*l;if(o<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(o),u=Math.atan2(c,l),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,e=0,n=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),u=2*(l*e-r*s),h=2*(r*n-a*e);return this.x=e+o*c+a*h-l*u,this.y=n+o*u+l*c-r*h,this.z=s+o*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pa=new X,Ml=new Mi;class ri{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),ur.subVectors(this.max,Os),qi.subVectors(t.a,Os),Yi.subVectors(t.b,Os),Ki.subVectors(t.c,Os),ci.subVectors(Yi,qi),ui.subVectors(Ki,Yi),Ei.subVectors(qi,Ki);let e=[0,-ci.z,ci.y,0,-ui.z,ui.y,0,-Ei.z,Ei.y,ci.z,0,-ci.x,ui.z,0,-ui.x,Ei.z,0,-Ei.x,-ci.y,ci.x,0,-ui.y,ui.x,0,-Ei.y,Ei.x,0];return!ma(e,qi,Yi,Ki,ur)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,qi,Yi,Ki,ur))?!1:(hr.crossVectors(ci,ui),e=[hr.x,hr.y,hr.z],ma(e,qi,Yi,Ki,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Yn=[new X,new X,new X,new X,new X,new X,new X,new X],Pn=new X,cr=new ri,qi=new X,Yi=new X,Ki=new X,ci=new X,ui=new X,Ei=new X,Os=new X,ur=new X,hr=new X,Ti=new X;function ma(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);const l=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),o=t.dot(Ti),c=e.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}const nd=new ri,Bs=new X,ga=new X;class Cs{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(ga)),this.expandByPoint(Bs.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new X,va=new X,dr=new X,hi=new X,_a=new X,fr=new X,xa=new X;class id{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(va);const r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),l=hi.dot(this.direction),o=-hi.dot(dr),c=hi.lengthSq(),u=Math.abs(1-a*a);let h,f,d,g;if(u>0)if(h=a*o-l,f=a*l-o,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*l)+f*(a*h+f+2*o)+c}else f=r,h=Math.max(0,-(a*f+l)),d=-h*h+f*(f+2*o)+c;else f=-r,h=Math.max(0,-(a*f+l)),d=-h*h+f*(f+2*o)+c;else f<=-g?(h=Math.max(0,-(-a*r+l)),f=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+f*(f+2*o)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-o),r),d=f*(f+2*o)+c):(h=Math.max(0,-(a*r+l)),f=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+f*(f+2*o)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+l)),d=-h*h+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(va).addScaledVector(dr,f),d}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(t.min.z-f.z)*h,o=(t.max.z-f.z)*h):(l=(t.max.z-f.z)*h,o=(t.min.z-f.z)*h),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){_a.subVectors(e,t),fr.subVectors(n,t),xa.crossVectors(_a,fr);let a=this.direction.dot(xa),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;hi.subVectors(this.origin,t);const o=l*this.direction.dot(fr.crossVectors(hi,fr));if(o<0)return null;const c=l*this.direction.dot(_a.cross(hi));if(c<0||o+c>a)return null;const u=-l*hi.dot(xa);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,a,l,o,c,u,h,f,d,g,v,p){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,u,h,f,d,g,v,p)}set(t,e,n,s,r,a,l,o,c,u,h,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*h,g=l*u,v=l*h;e[0]=o*u,e[4]=-o*h,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-l*o,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*o}else if(t.order==="YXZ"){const f=o*u,d=o*h,g=c*u,v=c*h;e[0]=f+v*l,e[4]=g*l-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-l,e[2]=d*l-g,e[6]=v+f*l,e[10]=a*o}else if(t.order==="ZXY"){const f=o*u,d=o*h,g=c*u,v=c*h;e[0]=f-v*l,e[4]=-a*h,e[8]=g+d*l,e[1]=d+g*l,e[5]=a*u,e[9]=v-f*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){const f=a*u,d=a*h,g=l*u,v=l*h;e[0]=o*u,e[4]=g*c-d,e[8]=f*c+v,e[1]=o*h,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){const f=a*o,d=a*c,g=l*o,v=l*c;e[0]=o*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-l*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=a*o,d=a*c,g=l*o,v=l*c;e[0]=o*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=l*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,rd)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),di.crossVectors(n,vn),di.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),di.crossVectors(n,vn)),di.normalize(),pr.crossVectors(vn,di),s[0]=di.x,s[4]=pr.x,s[8]=vn.x,s[1]=di.y,s[5]=pr.y,s[9]=vn.y,s[2]=di.z,s[6]=pr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],y=n[7],M=n[11],R=n[15],T=s[0],A=s[4],C=s[8],O=s[12],_=s[1],S=s[5],U=s[9],D=s[13],I=s[2],z=s[6],H=s[10],K=s[14],V=s[3],k=s[7],nt=s[11],j=s[15];return r[0]=a*T+l*_+o*I+c*V,r[4]=a*A+l*S+o*z+c*k,r[8]=a*C+l*U+o*H+c*nt,r[12]=a*O+l*D+o*K+c*j,r[1]=u*T+h*_+f*I+d*V,r[5]=u*A+h*S+f*z+d*k,r[9]=u*C+h*U+f*H+d*nt,r[13]=u*O+h*D+f*K+d*j,r[2]=g*T+v*_+p*I+m*V,r[6]=g*A+v*S+p*z+m*k,r[10]=g*C+v*U+p*H+m*nt,r[14]=g*O+v*D+p*K+m*j,r[3]=x*T+y*_+M*I+R*V,r[7]=x*A+y*S+M*z+R*k,r[11]=x*C+y*U+M*H+R*nt,r[15]=x*O+y*D+M*K+R*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*o*h-s*c*h-r*l*f+n*c*f+s*l*d-n*o*d)+v*(+e*o*d-e*c*f+r*a*f-s*a*d+s*c*u-r*o*u)+p*(+e*c*h-e*l*d-r*a*h+n*a*d+r*l*u-n*c*u)+m*(-s*l*u-e*o*h+e*l*f+s*a*h-n*a*f+n*o*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=h*p*c-v*f*c+v*o*d-l*p*d-h*o*m+l*f*m,y=g*f*c-u*p*c-g*o*d+a*p*d+u*o*m-a*f*m,M=u*v*c-g*h*c+g*l*d-a*v*d-u*l*m+a*h*m,R=g*h*o-u*v*o-g*l*f+a*v*f+u*l*p-a*h*p,T=e*x+n*y+s*M+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(v*f*r-h*p*r-v*s*d+n*p*d+h*s*m-n*f*m)*A,t[2]=(l*p*r-v*o*r+v*s*c-n*p*c-l*s*m+n*o*m)*A,t[3]=(h*o*r-l*f*r-h*s*c+n*f*c+l*s*d-n*o*d)*A,t[4]=y*A,t[5]=(u*p*r-g*f*r+g*s*d-e*p*d-u*s*m+e*f*m)*A,t[6]=(g*o*r-a*p*r-g*s*c+e*p*c+a*s*m-e*o*m)*A,t[7]=(a*f*r-u*o*r+u*s*c-e*f*c-a*s*d+e*o*d)*A,t[8]=M*A,t[9]=(g*h*r-u*v*r-g*n*d+e*v*d+u*n*m-e*h*m)*A,t[10]=(a*v*r-g*l*r+g*n*c-e*v*c-a*n*m+e*l*m)*A,t[11]=(u*l*r-a*h*r-u*n*c+e*h*c+a*n*d-e*l*d)*A,t[12]=R*A,t[13]=(u*v*s-g*h*s+g*n*f-e*v*f-u*n*p+e*h*p)*A,t[14]=(g*l*s-a*v*s-g*n*o+e*v*o+a*n*p-e*l*p)*A,t[15]=(a*h*s-u*l*s+u*n*o-e*h*o-a*n*f+e*l*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,u=a+a,h=l+l,f=r*c,d=r*u,g=r*h,v=a*u,p=a*h,m=l*h,x=o*c,y=o*u,M=o*h,R=n.x,T=n.y,A=n.z;return s[0]=(1-(v+m))*R,s[1]=(d+M)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(p-x)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const a=$i.set(s[4],s[5],s[6]).length(),l=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);const c=1/r,u=1/a,h=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,e.setFromRotationMatrix(Dn),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,a,l=ii){const o=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(l===ii)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(l===Qr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=u,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=g,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=ii){const o=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),f=(e+t)*c,d=(n+s)*u;let g,v;if(l===ii)g=(a+r)*h,v=-2*h;else if(l===Qr)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*u,o[9]=0,o[13]=-d,o[2]=0,o[6]=0,o[10]=v,o[14]=-g,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const $i=new X,Dn=new ge,sd=new X(0,0,0),rd=new X(1,1,1),di=new X,pr=new X,vn=new X,Sl=new ge,bl=new Mi;class Nn{constructor(t=0,e=0,n=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class nu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ad=0;const wl=new X,Zi=new Mi,$n=new ge,mr=new X,zs=new X,od=new X,ld=new Mi,El=new X(1,0,0),Tl=new X(0,1,0),Al=new X(0,0,1),Rl={type:"added"},cd={type:"removed"},Ji={type:"childadded",child:null},ya={type:"childremoved",child:null};class Je extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Je.DEFAULT_UP.clone();const t=new X,e=new Nn,n=new Mi,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new re}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return wl.copy(t).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(zs,mr,this.up):$n.lookAt(mr,zs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix($n),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){const h=o[c];r(t.shapes,h)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){const l=a(t.geometries),o=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){const o=[];for(const c in l){const u=l[c];delete u.metadata,o.push(u)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Je.DEFAULT_UP=new X(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new X,Zn=new X,Ma=new X,Jn=new X,ji=new X,Qi=new X,Cl=new X,Sa=new X,ba=new X,wa=new X,Ea=new De,Ta=new De,Aa=new De;class Un{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),Zn.subVectors(n,e),Ma.subVectors(t,e);const a=In.dot(In),l=In.dot(Zn),o=In.dot(Ma),c=Zn.dot(Zn),u=Zn.dot(Ma),h=a*c-l*l;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*o-l*u)*f,g=(a*u-l*o)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Jn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Jn.x),o.addScaledVector(a,Jn.y),o.addScaledVector(l,Jn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ea.setScalar(0),Ta.setScalar(0),Aa.setScalar(0),Ea.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ea,r.x),a.addScaledVector(Ta,r.y),a.addScaledVector(Aa,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),Zn.subVectors(t,e),In.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),In.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,l;ji.subVectors(s,n),Qi.subVectors(r,n),Sa.subVectors(t,n);const o=ji.dot(Sa),c=Qi.dot(Sa);if(o<=0&&c<=0)return e.copy(n);ba.subVectors(t,s);const u=ji.dot(ba),h=Qi.dot(ba);if(u>=0&&h<=u)return e.copy(s);const f=o*h-u*c;if(f<=0&&o>=0&&u<=0)return a=o/(o-u),e.copy(n).addScaledVector(ji,a);wa.subVectors(t,r);const d=ji.dot(wa),g=Qi.dot(wa);if(g>=0&&d<=g)return e.copy(r);const v=d*c-o*g;if(v<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(Qi,l);const p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Cl.subVectors(r,s),l=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Cl,l);const m=1/(p+v+f);return a=v*m,l=f*m,e.copy(n).addScaledVector(ji,a).addScaledVector(Qi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=jo(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ra(a,r,t+1/3),this.g=Ra(a,r,t),this.b=Ra(a,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){const n=iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return me.fromWorkingColorSpace(Qe.copy(this),t),Math.round(ke(Qe.r*255,0,255))*65536+Math.round(ke(Qe.g*255,0,255))*256+Math.round(ke(Qe.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(Qe.copy(this),e);const n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let o,c;const u=(l+a)/2;if(l===a)o=0,c=0;else{const h=a-l;switch(c=u<=.5?h/(a+l):h/(2-a-l),a){case n:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-n)/h+2;break;case r:o=(n-s)/h+4;break}o/=6}return t.h=o,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Sn){me.fromWorkingColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,s=Qe.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(gr);const n=Zs(fi.h,gr.h,e),s=Zs(fi.s,gr.s,e),r=Zs(fi.l,gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new ae;ae.NAMES=iu;let ud=0;class nr extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=hs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Za,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const o=r[l];delete o.metadata,a.push(o)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ls extends nr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ti=hd();function hd(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){const c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;!(c&8388608);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[o]=c|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function dd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ke(i,-65504,65504),ti.floatView[0]=i;const t=ti.uint32View[0],e=t>>23&511;return ti.baseTable[e]+((t&8388607)>>ti.shiftTable[e])}function fd(i){const t=i>>10;return ti.uint32View[0]=ti.mantissaTable[ti.offsetTable[t]+(i&1023)]+ti.exponentTable[t],ti.floatView[0]}const qs={toHalfFloat:dd,fromHalfFloat:fd},Ne=new X,vr=new Ht;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ml&&(t.usage=this.usage),t}}class su extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ru extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Se extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pd=0;const Rn=new ge,Ca=new Je,ts=new X,_n=new ri,ks=new ri,qe=new X;class Ve extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qc(t)?ru:su)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Se(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const l=e[r];ks.setFromBufferAttribute(l),this.morphTargetsRelative?(qe.addVectors(_n.min,ks.min),_n.expandByPoint(qe),qe.addVectors(_n.max,ks.max),_n.expandByPoint(qe)):(_n.expandByPoint(ks.min),_n.expandByPoint(ks.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){const l=e[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)qe.fromBufferAttribute(l,c),o&&(ts.fromBufferAttribute(t,c),qe.add(ts)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),l=[],o=[];for(let C=0;C<n.count;C++)l[C]=new X,o[C]=new X;const c=new X,u=new X,h=new X,f=new Ht,d=new Ht,g=new Ht,v=new X,p=new X;function m(C,O,_){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,O),h.fromBufferAttribute(n,_),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,O),g.fromBufferAttribute(r,_),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(S),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(S),l[C].add(v),l[O].add(v),l[_].add(v),o[C].add(p),o[O].add(p),o[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,O=x.length;C<O;++C){const _=x[C],S=_.start,U=_.count;for(let D=S,I=S+U;D<I;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new X,M=new X,R=new X,T=new X;function A(C){R.fromBufferAttribute(s,C),T.copy(R);const O=l[C];y.copy(O),y.sub(R.multiplyScalar(R.dot(O))).normalize(),M.crossVectors(T,O);const S=M.dot(o[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,S)}for(let C=0,O=x.length;C<O;++C){const _=x[C],S=_.start,U=_.count;for(let D=S,I=S+U;D<I;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new X,r=new X,a=new X,l=new X,o=new X,c=new X,u=new X,h=new X;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),l.add(u),o.add(u),c.add(u),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(l,o){const c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(o.length*u);let d=0,g=0;for(let v=0,p=o.length;v<p;v++){l.isInterleavedBufferAttribute?d=o[v]*l.data.stride+l.offset:d=o[v]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Te(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,n=this.index.array,s=this.attributes;for(const l in s){const o=s[l],c=t(o,n);e.setAttribute(l,c)}const r=this.morphAttributes;for(const l in r){const o=[],c=r[l];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,o=a.length;l<o;l++){const c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const c=n[o];t.data.attributes[o]=c.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[o]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new ge,Ai=new id,_r=new Cs,Pl=new X,xr=new X,yr=new X,Mr=new X,La=new X,Sr=new X,Dl=new X,br=new X;class oe extends Je{constructor(t=new Ve,e=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){Sr.set(0,0,0);for(let o=0,c=r.length;o<c;o++){const u=l[o],h=r[o];u!==0&&(La.fromBufferAttribute(h,t),a?Sr.addScaledVector(La,u):Sr.addScaledVector(La.sub(e),u))}e.add(Sr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(_r.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(_r,Pl)===null||Ai.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Ll.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=a[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,R=y;M<R;M+=3){const T=l.getX(M),A=l.getX(M+1),C=l.getX(M+2);s=wr(this,m,t,n,c,u,h,T,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const x=l.getX(p),y=l.getX(p+1),M=l.getX(p+2);s=wr(this,a,t,n,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=a[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,R=y;M<R;M+=3){const T=M,A=M+1,C=M+2;s=wr(this,m,t,n,c,u,h,T,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const x=p,y=p+1,M=p+2;s=wr(this,a,t,n,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function md(i,t,e,n,s,r,a,l){let o;if(t.side===dn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===yi,l),o===null)return null;br.copy(l),br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:i}}function wr(i,t,e,n,s,r,a,l,o,c){i.getVertexPosition(l,xr),i.getVertexPosition(o,yr),i.getVertexPosition(c,Mr);const u=md(i,t,e,n,xr,yr,Mr,Dl);if(u){const h=new X;Un.getBarycoord(Dl,xr,yr,Mr,h),s&&(u.uv=Un.getInterpolatedAttribute(s,l,o,c,h,new Ht)),r&&(u.uv1=Un.getInterpolatedAttribute(r,l,o,c,h,new Ht)),a&&(u.normal=Un.getInterpolatedAttribute(a,l,o,c,h,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:o,c,normal:new X,materialIndex:0};Un.getNormal(xr,yr,Mr,f.normal),u.face=f,u.barycoord=h}return u}class bn extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2));function g(v,p,m,x,y,M,R,T,A,C,O){const _=M/A,S=R/C,U=M/2,D=R/2,I=T/2,z=A+1,H=C+1;let K=0,V=0;const k=new X;for(let nt=0;nt<H;nt++){const j=nt*S-D;for(let pt=0;pt<z;pt++){const bt=pt*_-U;k[v]=bt*x,k[p]=j*y,k[m]=I,c.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[m]=T>0?1:-1,u.push(k.x,k.y,k.z),h.push(pt/A),h.push(1-nt/C),K+=1}}for(let nt=0;nt<C;nt++)for(let j=0;j<A;j++){const pt=f+j+z*nt,bt=f+j+z*(nt+1),rt=f+(j+1)+z*(nt+1),Y=f+(j+1)+z*nt;o.push(pt,bt,Y),o.push(bt,rt,Y),V+=6}l.addGroup(d,V,O),d+=V,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const s in n)t[s]=n[s]}return t}function gd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const vd={clone:Ms,merge:an};var _d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends nr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ou extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new X,Il=new Ht,Ul=new Ht;class ln extends ou{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Il,Ul),e.subVectors(Ul,Il)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,ns=1;class yd extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(es,ns,t,e);s.layers=this.layers,this.add(s);const r=new ln(es,ns,t,e);r.layers=this.layers,this.add(r);const a=new ln(es,ns,t,e);a.layers=this.layers,this.add(a);const l=new ln(es,ns,t,e);l.layers=this.layers,this.add(l);const o=new ln(es,ns,t,e);o.layers=this.layers,this.add(o);const c=new ln(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(const c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,o,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,l),t.setRenderTarget(n,3,s),t.render(e,o),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lu extends Ze{constructor(t,e,n,s,r,a,l,o,c,u){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Md extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:_i});r.uniforms.tEquirect.value=e;const a=new oe(s,r),l=e.minFilter;return e.minFilter===kn&&(e.minFilter=Fe),new yd(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Pa=new X,Sd=new X,bd=new re;class Di{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Pa.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bd.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Cs,Er=new X;class Qo{constructor(t=new Di,e=new Di,n=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){const n=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],o=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],x=s[13],y=s[14],M=s[15];if(n[0].setComponents(o-r,f-c,p-d,M-m).normalize(),n[1].setComponents(o+r,f+c,p+d,M+m).normalize(),n[2].setComponents(o+a,f+u,p+g,M+x).normalize(),n[3].setComponents(o-a,f-u,p-g,M-x).normalize(),n[4].setComponents(o-l,f-h,p-v,M-y).normalize(),e===ii)n[5].setComponents(o+l,f+h,p+v,M+y).normalize();else if(e===Qr)n[5].setComponents(l,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Er.x=s.normal.x>0?t.max.x:t.min.x,Er.y=s.normal.y>0?t.max.y:t.min.y,Er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wd(i){const t=new WeakMap;function e(l,o){const c=l.array,u=l.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(o,f),i.bufferData(o,c,u),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,o,c){const u=o.array,h=o.updateRanges;if(i.bindBuffer(c,l),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const o=t.get(l);o&&(i.deleteBuffer(o.buffer),t.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}class ir extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,h=t/l,f=e/o,d=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const x=m*f-a;for(let y=0;y<c;y++){const M=y*h-r;g.push(M,-x,0),v.push(0,0,1),p.push(y/l),p.push(1-m/o)}}for(let m=0;m<o;m++)for(let x=0;x<l;x++){const y=x+c*m,M=x+c*(m+1),R=x+1+c*(m+1),T=x+1+c*m;d.push(y,M,T),d.push(M,R,T)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$d=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Zd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,af=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_f=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ef=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,up=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ip=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Up=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$p=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,em=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,im=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Ed,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Ld,aomap_fragment:Pd,aomap_pars_fragment:Dd,batching_pars_vertex:Id,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:zd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Gd,clipping_planes_vertex:Vd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:Kd,cube_uv_reflection_fragment:$d,defaultnormal_vertex:Zd,displacementmap_pars_vertex:Jd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:af,envmap_pars_vertex:of,envmap_physical_pars_fragment:_f,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:uf,fog_fragment:hf,fog_pars_fragment:df,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:vf,lights_toon_fragment:xf,lights_toon_pars_fragment:yf,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:bf,lights_physical_pars_fragment:wf,lights_fragment_begin:Ef,lights_fragment_maps:Tf,lights_fragment_end:Af,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Pf,map_fragment:Df,map_pars_fragment:If,map_particle_fragment:Uf,map_particle_pars_fragment:Nf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Of,morphinstance_vertex:Bf,morphcolor_vertex:zf,morphnormal_vertex:kf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Gf,normal_fragment_begin:Vf,normal_fragment_maps:Wf,normal_pars_fragment:Xf,normal_pars_vertex:qf,normal_vertex:Yf,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:jf,opaque_fragment:Qf,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:op,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:up,skinbase_vertex:hp,skinning_pars_vertex:dp,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:vp,tonemapping_pars_fragment:_p,transmission_fragment:xp,transmission_pars_fragment:yp,uv_pars_fragment:Mp,uv_pars_vertex:Sp,uv_vertex:bp,worldpos_vertex:wp,background_vert:Ep,background_frag:Tp,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Lp,depth_vert:Pp,depth_frag:Dp,distanceRGBA_vert:Ip,distanceRGBA_frag:Up,equirect_vert:Np,equirect_frag:Fp,linedashed_vert:Op,linedashed_frag:Bp,meshbasic_vert:zp,meshbasic_frag:kp,meshlambert_vert:Hp,meshlambert_frag:Gp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:Xp,meshnormal_frag:qp,meshphong_vert:Yp,meshphong_frag:Kp,meshphysical_vert:$p,meshphysical_frag:Zp,meshtoon_vert:Jp,meshtoon_frag:jp,points_vert:Qp,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},Ct={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Bn={basic:{uniforms:an([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:an([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ae(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:an([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:an([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:an([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ae(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:an([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:an([Ct.points,Ct.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:an([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:an([Ct.common,Ct.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:an([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:an([Ct.sprite,Ct.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:an([Ct.common,Ct.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:an([Ct.lights,Ct.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Bn.physical={uniforms:an([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Tr={r:0,b:0,g:0},Ci=new Nn,rm=new ge;function am(i,t,e,n,s,r,a){const l=new ae(0);let o=r===!0?0:1,c,u,h=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const M=g(x);M===null?m(l,o):M&&M.isColor&&(m(M,1),y=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===sa)?(u===void 0&&(u=new oe(new bn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ms(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ci.copy(y.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(Ci)),u.material.toneMapped=me.getTransfer(M.colorSpace)!==Ee,(h!==M||f!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new oe(new ir(2,2),new ai({name:"BackgroundMaterial",uniforms:Ms(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(Tr,au(i)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,y,a)}return{getClearColor:function(){return l},setClearColor:function(x,y=1){l.set(x),o=y,m(l,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(l,o)},render:v,addToRenderList:p}}function om(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function l(_,S,U,D,I){let z=!1;const H=h(D,U,S);r!==H&&(r=H,c(r.object)),z=d(_,D,U,I),z&&g(_,D,U,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(_,S,U,D),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function o(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,S,U){const D=U.wireframe===!0;let I=n[_.id];I===void 0&&(I={},n[_.id]=I);let z=I[S.id];z===void 0&&(z={},I[S.id]=z);let H=z[D];return H===void 0&&(H=f(o()),z[D]=H),H}function f(_){const S=[],U=[],D=[];for(let I=0;I<e;I++)S[I]=0,U[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:U,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,S,U,D){const I=r.attributes,z=S.attributes;let H=0;const K=U.getAttributes();for(const V in K)if(K[V].location>=0){const nt=I[V];let j=z[V];if(j===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),nt===void 0||nt.attribute!==j||j&&nt.data!==j.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(_,S,U,D){const I={},z=S.attributes;let H=0;const K=U.getAttributes();for(const V in K)if(K[V].location>=0){let nt=z[V];nt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor));const j={};j.attribute=nt,nt&&nt.data&&(j.data=nt.data),I[V]=j,H++}r.attributes=I,r.attributesNum=H,r.index=D}function v(){const _=r.newAttributes;for(let S=0,U=_.length;S<U;S++)_[S]=0}function p(_){m(_,0)}function m(_,S){const U=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;U[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),I[_]!==S&&(i.vertexAttribDivisor(_,S),I[_]=S)}function x(){const _=r.newAttributes,S=r.enabledAttributes;for(let U=0,D=S.length;U<D;U++)S[U]!==_[U]&&(i.disableVertexAttribArray(U),S[U]=0)}function y(_,S,U,D,I,z,H){H===!0?i.vertexAttribIPointer(_,S,U,I,z):i.vertexAttribPointer(_,S,U,D,I,z)}function M(_,S,U,D){v();const I=D.attributes,z=U.getAttributes(),H=S.defaultAttributeValues;for(const K in z){const V=z[K];if(V.location>=0){let k=I[K];if(k===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){const nt=k.normalized,j=k.itemSize,pt=t.get(k);if(pt===void 0)continue;const bt=pt.buffer,rt=pt.type,Y=pt.bytesPerElement,ct=rt===i.INT||rt===i.UNSIGNED_INT||k.gpuType===Xo;if(k.isInterleavedBufferAttribute){const ut=k.data,Tt=ut.stride,ft=k.offset;if(ut.isInstancedInterleavedBuffer){for(let At=0;At<V.locationSize;At++)m(V.location+At,ut.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let At=0;At<V.locationSize;At++)p(V.location+At);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let At=0;At<V.locationSize;At++)y(V.location+At,j/V.locationSize,rt,nt,Tt*Y,(ft+j/V.locationSize*At)*Y,ct)}else{if(k.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)m(V.location+ut,k.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ut=0;ut<V.locationSize;ut++)p(V.location+ut);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let ut=0;ut<V.locationSize;ut++)y(V.location+ut,j/V.locationSize,rt,nt,j*Y,j/V.locationSize*ut*Y,ct)}}else if(H!==void 0){const nt=H[K];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}x()}function R(){C();for(const _ in n){const S=n[_];for(const U in S){const D=S[U];for(const I in D)u(D[I].object),delete D[I];delete S[U]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const S=n[_.id];for(const U in S){const D=S[U];for(const I in D)u(D[I].object),delete D[I];delete S[U]}delete n[_.id]}function A(_){for(const S in n){const U=n[S];if(U[_.id]===void 0)continue;const D=U[_.id];for(const I in D)u(D[I].object),delete D[I];delete U[_.id]}}function C(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:O,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function lm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function l(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function o(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v];for(let v=0;v<f.length;v++)e.update(g,n,f[v])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=o}function cm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){const C=A===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==si&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hn&&!C)}function o(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=o(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:R,maxSamples:T}}function um(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Di,l=new re,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,y=x*4;let M=m.clippingState||null;o.value=M,M=u(g,f,y,d);for(let R=0;R!==y;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=o.value,g!==!0||p===null){const m=d+v*4,x=f.matrixWorldInverse;l.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(h[y]).applyMatrix4(x,l),a.normal.toArray(p,M),p[M+3]=a.constant}o.value=p,o.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function hm(i){let t=new WeakMap;function e(a,l){return l===$r?a.mapping=vs:l===so&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){const l=a.mapping;if(l===$r||l===so)if(t.has(a)){const o=t.get(a).texture;return e(o,a.mapping)}else{const o=a.image;if(o&&o.height>0){const c=new Md(o.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const l=a.target;l.removeEventListener("dispose",s);const o=t.get(l);o!==void 0&&(t.delete(l),o.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class uu extends ou{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cs=4,Nl=[.125,.215,.35,.446,.526,.582],Fi=20,Da=new uu,Fl=new ae;let Ia=null,Ua=0,Na=0,Fa=!1;const Ii=(1+Math.sqrt(5))/2,is=1/Ii,Ol=[new X(-Ii,is,0),new X(Ii,is,0),new X(-is,0,Ii),new X(is,0,Ii),new X(0,Ii,-is),new X(0,Ii,is),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class Bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ia=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,Ua,Na),this._renderer.xr.enabled=Fa,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Hn,format:wn,colorSpace:Wn,depthBuffer:!1},s=zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dm(r)),this._blurMaterial=fm(r,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,s){const l=new ln(90,1,e,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Fl),u.toneMapping=xi,u.autoClear=!1;const d=new Ls({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new oe(new bn,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(Fl),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(l.up.set(0,o[m],0),l.lookAt(c[m],0,0)):x===1?(l.up.set(0,0,o[m]),l.lookAt(0,c[m],0)):(l.up.set(0,o[m],0),l.lookAt(0,0,c[m]));const y=this._cubeSize;Ar(s,x*y,m>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===vs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;const o=this._cubeSize;Ar(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,Da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Ol[(s-r-1)%Ol.length];this._blur(t,r-1,r,a,l)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,l){const o=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new oe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fi-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):Fi;p>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Fi}`);const m=[];let x=0;for(let A=0;A<Fi;++A){const C=A/v,O=Math.exp(-C*C/2);m.push(O),A===0?x+=O:A<p&&(x+=2*O)}for(let A=0;A<m.length;A++)m[A]=m[A]/x;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const M=this._sizeLods[s],R=3*M*(s>y-cs?s-y+cs:0),T=4*(this._cubeSize-M);Ar(e,R,T,3*M,2*M),o.setRenderTarget(e),o.render(h,Da)}}function dm(i){const t=[],e=[],n=[];let s=i;const r=i-cs+1+Nl.length;for(let a=0;a<r;a++){const l=Math.pow(2,s);e.push(l);let o=1/l;a>i-cs?o=Nl[a-i+cs-1]:a===0&&(o=0),n.push(o);const c=1/(l-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*d),y=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,C=T>2?0:-1,O=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(O,v*g*T),y.set(f,p*g*T);const _=[T,T,T,T,T,T];M.set(_,m*g*T)}const R=new Ve;R.setAttribute("position",new Te(x,v)),R.setAttribute("uv",new Te(y,p)),R.setAttribute("faceIndex",new Te(M,m)),t.push(R),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zl(i,t,e){const n=new Bi(i,t,e);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fm(i,t,e){const n=new Float32Array(Fi),s=new X(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function kl(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Hl(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function tl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pm(i){let t=new WeakMap,e=null;function n(l){if(l&&l.isTexture){const o=l.mapping,c=o===$r||o===so,u=o===vs||o===_s;if(c||u){let h=t.get(l);const f=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new Bl(i)),h=c?e.fromEquirectangular(l,h):e.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,t.set(l,h),h.texture;if(h!==void 0)return h.texture;{const d=l.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Bl(i)),h=c?e.fromEquirectangular(l):e.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,t.set(l,h),l.addEventListener("dispose",r),h.texture):null}}}return l}function s(l){let o=0;const c=6;for(let u=0;u<c;u++)l[u]!==void 0&&o++;return o===c}function r(l){const o=l.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,t,e,n){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function o(h){const f=h.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=h.morphAttributes;for(const g in d){const v=d[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let y=0,M=x.length;y<M;y+=3){const R=x[y+0],T=x[y+1],A=x[y+2];f.push(R,T,T,A,A,R)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,M=x.length/3-1;y<M;y+=3){const R=y+0,T=y+1,A=y+2;f.push(R,T,T,A,A,R)}}else return;const p=new(Qc(f)?ru:su)(f,1);p.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,p)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:l,update:o,getWireframeAttribute:u}}function vm(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=d[x];for(let x=0;x<v.length;x++)e.update(m,n,v[x])}}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function _m(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xm(i,t,e){const n=new WeakMap,s=new De;function r(a,l,o){const c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(l);if(f===void 0||f.count!==h){let _=function(){C.dispose(),n.delete(l),l.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,p=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],y=l.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let R=l.attributes.position.count*M,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*T*4*h),C=new eu(A,R,T,h);C.type=hn,C.needsUpdate=!0;const O=M*4;for(let S=0;S<h;S++){const U=m[S],D=x[S],I=y[S],z=R*T*4*S;for(let H=0;H<U.count;H++){const K=H*O;g===!0&&(s.fromBufferAttribute(U,H),A[z+K+0]=s.x,A[z+K+1]=s.y,A[z+K+2]=s.z,A[z+K+3]=0),v===!0&&(s.fromBufferAttribute(D,H),A[z+K+4]=s.x,A[z+K+5]=s.y,A[z+K+6]=s.z,A[z+K+7]=0),p===!0&&(s.fromBufferAttribute(I,H),A[z+K+8]=s.x,A[z+K+9]=s.y,A[z+K+10]=s.z,A[z+K+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Ht(R,T)},n.set(l,f),l.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(i,"morphTargetBaseInfluence",v),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ym(i,t,e,n){let s=new WeakMap;function r(o){const c=n.render.frame,u=o.geometry,h=t.get(o,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),s.get(o)!==c&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){const f=o.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function l(o){const c=o.target;c.removeEventListener("dispose",l),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class hu extends Ze{constructor(t,e,n,s,r,a,l,o,c,u=ds){if(u!==ds&&u!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ds&&(n=Oi),n===void 0&&u===ys&&(n=xs),super(null,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=l!==void 0?l:un,this.minFilter=o!==void 0?o:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const du=new Ze,Gl=new hu(1,1),fu=new eu,pu=new ed,mu=new lu,Vl=[],Wl=[],Xl=new Float32Array(16),ql=new Float32Array(9),Yl=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Vl[s];if(r===void 0&&(r=new Float32Array(s),Vl[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function aa(i,t){let e=Wl[t];e===void 0&&(e=new Int32Array(t),Wl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Yl.set(n),i.uniformMatrix2fv(this.addr,!1,Yl),Ge(e,n)}}function Tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;ql.set(n),i.uniformMatrix3fv(this.addr,!1,ql),Ge(e,n)}}function Am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Xl.set(n),i.uniformMatrix4fv(this.addr,!1,Xl),Ge(e,n)}}function Rm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function Fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gl.compareFunction=jc,r=Gl):r=du,e.setTexture2D(t||r,s)}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pu,s)}function Bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mu,s)}function zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fu,s)}function km(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return wm;case 35674:return Em;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Lm;case 35669:case 35673:return Pm;case 5125:return Dm;case 36294:return Im;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return zm}}function Hm(i,t){i.uniform1fv(this.addr,t)}function Gm(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function Vm(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function Wm(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function Xm(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qm(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ym(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Km(i,t){i.uniform1iv(this.addr,t)}function $m(i,t){i.uniform2iv(this.addr,t)}function Zm(i,t){i.uniform3iv(this.addr,t)}function Jm(i,t){i.uniform4iv(this.addr,t)}function jm(i,t){i.uniform1uiv(this.addr,t)}function Qm(i,t){i.uniform2uiv(this.addr,t)}function t0(i,t){i.uniform3uiv(this.addr,t)}function e0(i,t){i.uniform4uiv(this.addr,t)}function n0(i,t,e){const n=this.cache,s=t.length,r=aa(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||du,r[a])}function i0(i,t,e){const n=this.cache,s=t.length,r=aa(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pu,r[a])}function s0(i,t,e){const n=this.cache,s=t.length,r=aa(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mu,r[a])}function r0(i,t,e){const n=this.cache,s=t.length,r=aa(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fu,r[a])}function a0(i){switch(i){case 5126:return Hm;case 35664:return Gm;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Km;case 35667:case 35671:return $m;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return jm;case 36294:return Qm;case 36295:return t0;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}class o0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=km(e.type)}}class l0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a0(e.type)}}class c0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(t,e[l.id],n)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function Kl(i,t){i.seq.push(t),i.map[t.id]=t}function u0(i,t,e){const n=i.name,s=n.length;for(Oa.lastIndex=0;;){const r=Oa.exec(n),a=Oa.lastIndex;let l=r[1];const o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Kl(e,c===void 0?new o0(l,i,t):new l0(l,i,t));break}else{let h=e.map[l];h===void 0&&(h=new c0(l),Kl(e,h)),e=h}}}class Vr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);u0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function $l(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const h0=37297;let d0=0;function f0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}function p0(i){const t=me.getPrimaries(me.workingColorSpace),e=me.getPrimaries(i);let n;switch(t===e?n="":t===jr&&e===Jr?n="LinearDisplayP3ToLinearSRGB":t===Jr&&e===jr&&(n="LinearSRGBToLinearDisplayP3"),i){case Wn:case ra:return[n,"LinearTransferOETF"];case Sn:case Jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Zl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+f0(i.getShaderSource(t),a)}else return s}function m0(i,t){const e=p0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function g0(i,t){let e;switch(t){case fh:e="Linear";break;case ph:e="Reinhard";break;case mh:e="Cineon";break;case kc:e="ACESFilmic";break;case vh:e="AgX";break;case _h:e="Neutral";break;case gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rr=new X;function v0(){me.getLuminanceCoefficients(Rr);const i=Rr.x.toFixed(4),t=Rr.y.toFixed(4),e=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function x0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ys(i){return i!==""}function Jl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Io(i){return i.replace(M0,b0)}const S0=new Map;function b0(i,t){let e=se[t];if(e===void 0){const n=S0.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Io(e)}const w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(i){return i.replace(w0,E0)}function E0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function T0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function A0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case _s:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _s:t="ENVMAP_MODE_REFRACTION";break}return t}function C0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zc:t="ENVMAP_BLENDING_MULTIPLY";break;case hh:t="ENVMAP_BLENDING_MIX";break;case dh:t="ENVMAP_BLENDING_ADD";break}return t}function L0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function P0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,l=e.fragmentShader;const o=T0(e),c=A0(e),u=R0(e),h=C0(e),f=L0(e),d=_0(e),g=x0(r),v=s.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(p=[tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?se.tonemapping_pars_fragment:"",e.toneMapping!==xi?g0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,m0("linearToOutputTexel",e.outputColorSpace),v0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),a=Io(a),a=Jl(a,e),a=jl(a,e),l=Io(l),l=Jl(l,e),l=jl(l,e),a=Ql(a),l=Ql(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+p+a,M=x+m+l,R=$l(s,s.VERTEX_SHADER,y),T=$l(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(S){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(R).trim(),I=s.getShaderInfoLog(T).trim();let z=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,T);else{const K=Zl(s,R,"vertex"),V=Zl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+K+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||I==="")&&(H=!1);H&&(S.diagnostics={runnable:z,programLog:U,vertexShader:{log:D,prefix:p},fragmentShader:{log:I,prefix:m}})}s.deleteShader(R),s.deleteShader(T),C=new Vr(s,v),O=y0(s,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let O;this.getAttributes=function(){return O===void 0&&A(this),O};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,h0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let D0=0;class I0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new U0(t),e.set(t,n)),n}}class U0{constructor(t){this.id=D0++,this.code=t,this.usedTimes=0}}function N0(i,t,e,n,s,r,a){const l=new nu,o=new I0,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,U,D,I){const z=D.fog,H=I.geometry,K=_.isMeshStandardMaterial?D.environment:null,V=(_.isMeshStandardMaterial?e:t).get(_.envMap||K),k=V&&V.mapping===sa?V.image.height:null,nt=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=j!==void 0?j.length:0;let bt=0;H.morphAttributes.position!==void 0&&(bt=1),H.morphAttributes.normal!==void 0&&(bt=2),H.morphAttributes.color!==void 0&&(bt=3);let rt,Y,ct,ut;if(nt){const we=Bn[nt];rt=we.vertexShader,Y=we.fragmentShader}else rt=_.vertexShader,Y=_.fragmentShader,o.update(_),ct=o.getVertexShaderID(_),ut=o.getFragmentShaderID(_);const Tt=i.getRenderTarget(),ft=I.isInstancedMesh===!0,At=I.isBatchedMesh===!0,Xt=!!_.map,Pt=!!_.matcap,B=!!V,Zt=!!_.aoMap,Nt=!!_.lightMap,Yt=!!_.bumpMap,Ft=!!_.normalMap,Rt=!!_.displacementMap,Mt=!!_.emissiveMap,L=!!_.metalnessMap,b=!!_.roughnessMap,W=_.anisotropy>0,it=_.clearcoat>0,ot=_.dispersion>0,st=_.iridescence>0,Dt=_.sheen>0,gt=_.transmission>0,wt=W&&!!_.anisotropyMap,Qt=it&&!!_.clearcoatMap,dt=it&&!!_.clearcoatNormalMap,Et=it&&!!_.clearcoatRoughnessMap,kt=st&&!!_.iridescenceMap,Ot=st&&!!_.iridescenceThicknessMap,_t=Dt&&!!_.sheenColorMap,ee=Dt&&!!_.sheenRoughnessMap,Kt=!!_.specularMap,Jt=!!_.specularColorMap,G=!!_.specularIntensityMap,yt=gt&&!!_.transmissionMap,J=gt&&!!_.thicknessMap,at=!!_.gradientMap,xt=!!_.alphaMap,St=_.alphaTest>0,ne=!!_.alphaHash,ce=!!_.extensions;let ve=xi;_.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(ve=i.toneMapping);const te={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:rt,fragmentShader:Y,defines:_.defines,customVertexShaderID:ct,customFragmentShaderID:ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:At,batchingColor:At&&I._colorsTexture!==null,instancing:ft,instancingColor:ft&&I.instanceColor!==null,instancingMorph:ft&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Wn,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:Pt,envMap:B,envMapMode:B&&V.mapping,envMapCubeUVHeight:k,aoMap:Zt,lightMap:Nt,bumpMap:Yt,normalMap:Ft,displacementMap:d&&Rt,emissiveMap:Mt,normalMapObjectSpace:Ft&&_.normalMapType===Sh,normalMapTangentSpace:Ft&&_.normalMapType===Jc,metalnessMap:L,roughnessMap:b,anisotropy:W,anisotropyMap:wt,clearcoat:it,clearcoatMap:Qt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Et,dispersion:ot,iridescence:st,iridescenceMap:kt,iridescenceThicknessMap:Ot,sheen:Dt,sheenColorMap:_t,sheenRoughnessMap:ee,specularMap:Kt,specularColorMap:Jt,specularIntensityMap:G,transmission:gt,transmissionMap:yt,thicknessMap:J,gradientMap:at,opaque:_.transparent===!1&&_.blending===hs&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:St,alphaHash:ne,combine:_.combine,mapUv:Xt&&p(_.map.channel),aoMapUv:Zt&&p(_.aoMap.channel),lightMapUv:Nt&&p(_.lightMap.channel),bumpMapUv:Yt&&p(_.bumpMap.channel),normalMapUv:Ft&&p(_.normalMap.channel),displacementMapUv:Rt&&p(_.displacementMap.channel),emissiveMapUv:Mt&&p(_.emissiveMap.channel),metalnessMapUv:L&&p(_.metalnessMap.channel),roughnessMapUv:b&&p(_.roughnessMap.channel),anisotropyMapUv:wt&&p(_.anisotropyMap.channel),clearcoatMapUv:Qt&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:dt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(_.sheenRoughnessMap.channel),specularMapUv:Kt&&p(_.specularMap.channel),specularColorMapUv:Jt&&p(_.specularColorMap.channel),specularIntensityMapUv:G&&p(_.specularIntensityMap.channel),transmissionMapUv:yt&&p(_.transmissionMap.channel),thicknessMapUv:J&&p(_.thicknessMap.channel),alphaMapUv:xt&&p(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ft||W),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Xt||xt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===Ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ce&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&_.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)S.push(U),S.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(y(S,_),M(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function y(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function M(_,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),_.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reverseDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.alphaToCoverage&&l.enable(20),_.push(l.mask)}function R(_){const S=v[_.type];let U;if(S){const D=Bn[S];U=vd.clone(D.uniforms)}else U=_.uniforms;return U}function T(_,S){let U;for(let D=0,I=u.length;D<I;D++){const z=u[D];if(z.cacheKey===S){U=z,++U.usedTimes;break}}return U===void 0&&(U=new P0(i,S,_,r),u.push(U)),U}function A(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function C(_){o.remove(_)}function O(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:R,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:O}}function F0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ec(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,f,d,g,v,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function l(h,f,d,g,v,p){const m=a(h,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function o(h,f,d,g,v,p){const m=a(h,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||O0),n.length>1&&n.sort(f||ec),s.length>1&&s.sort(f||ec)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:o,finish:u,sort:c}}function B0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new nc,i.set(n,[a])):s>=r.length?(a=new nc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function z0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new ae};break;case"SpotLight":e={position:new X,direction:new X,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function k0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let H0=0;function G0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V0(i){const t=new z0,e=k0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);const s=new X,r=new ge,a=new ge;function l(c){let u=0,h=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,x=0,y=0,M=0,R=0,T=0,A=0;c.sort(G0);for(let O=0,_=c.length;O<_;O++){const S=c[O],U=S.color,D=S.intensity,I=S.distance,z=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=U.r*D,h+=U.g*D,f+=U.b*D;else if(S.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(S.sh.coefficients[H],D);A++}else if(S.isDirectionalLight){const H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const K=S.shadow,V=e.get(S);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=S.shadow.matrix,x++}n.directional[d]=H,d++}else if(S.isSpotLight){const H=t.get(S);H.position.setFromMatrixPosition(S.matrixWorld),H.color.copy(U).multiplyScalar(D),H.distance=I,H.coneCos=Math.cos(S.angle),H.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),H.decay=S.decay,n.spot[v]=H;const K=S.shadow;if(S.map&&(n.spotLightMap[R]=S.map,R++,K.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,S.castShadow){const V=e.get(S);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=z,M++}v++}else if(S.isRectAreaLight){const H=t.get(S);H.color.copy(U).multiplyScalar(D),H.halfWidth.set(S.width*.5,0,0),H.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=H,p++}else if(S.isPointLight){const H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),H.distance=S.distance,H.decay=S.decay,S.castShadow){const K=S.shadow,V=e.get(S);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=S.shadow.matrix,y++}n.point[g]=H,g++}else if(S.isHemisphereLight){const H=t.get(S);H.skyColor.copy(S.color).multiplyScalar(D),H.groundColor.copy(S.groundColor).multiplyScalar(D),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==M||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=M,C.numSpotMaps=R,C.numLightProbes=A,n.version=H0++)}function o(c,u){let h=0,f=0,d=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const y=c[m];if(y.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),h++}else if(y.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:l,setupView:o,state:n}}function ic(i){const t=new V0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function l(){t.setup(e)}function o(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:o,pushLight:r,pushShadow:a}}function W0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let l;return a===void 0?(l=new ic(i),t.set(s,[l])):r>=a.length?(l=new ic(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}class X0 extends nr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class q0 extends nr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $0(i,t,e){let n=new Qo;const s=new Ht,r=new Ht,a=new De,l=new X0({depthPacking:Mh}),o=new q0,c={},u=e.maxTextureSize,h={[yi]:dn,[dn]:yi,[cn]:cn},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Y0,fragmentShader:K0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ve;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new oe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let m=this.type;this.render=function(T,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const O=i.getRenderTarget(),_=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),U=i.state;U.setBlending(_i),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=m!==Qn&&this.type===Qn,I=m===Qn&&this.type!==Qn;for(let z=0,H=T.length;z<H;z++){const K=T[z],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const k=V.getFrameExtents();if(s.multiply(k),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,V.mapSize.y=r.y)),V.map===null||D===!0||I===!0){const j=this.type!==Qn?{minFilter:un,magFilter:un}:{};V.map!==null&&V.map.dispose(),V.map=new Bi(s.x,s.y,j),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const nt=V.getViewportCount();for(let j=0;j<nt;j++){const pt=V.getViewport(j);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),U.viewport(a),V.updateMatrices(K,j),n=V.getFrustum(),M(A,C,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Qn&&x(V,C),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(O,_,S)};function x(T,A){const C=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function y(T,A,C,O){let _=null;const S=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)_=S;else if(_=C.isPointLight===!0?o:l,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=_.uuid,D=A.uuid;let I=c[U];I===void 0&&(I={},c[U]=I);let z=I[D];z===void 0&&(z=_.clone(),I[D]=z,A.addEventListener("dispose",R)),_=z}if(_.visible=A.visible,_.wireframe=A.wireframe,O===Qn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:h[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=i.properties.get(_);U.light=C}return _}function M(T,A,C,O,_){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const D=t.update(T),I=T.material;if(Array.isArray(I)){const z=D.groups;for(let H=0,K=z.length;H<K;H++){const V=z[H],k=I[V.materialIndex];if(k&&k.visible){const nt=y(T,k,O,_);T.onBeforeShadow(i,T,A,C,D,nt,V),i.renderBufferDirect(C,null,D,nt,T,V),T.onAfterShadow(i,T,A,C,D,nt,V)}}}else if(I.visible){const z=y(T,I,O,_);T.onBeforeShadow(i,T,A,C,D,z,null),i.renderBufferDirect(C,null,D,z,T,null),T.onAfterShadow(i,T,A,C,D,z,null)}}const U=T.children;for(let D=0,I=U.length;D<I;D++)M(U[D],A,C,O,_)}function R(T){T.target.removeEventListener("dispose",R);for(const C in c){const O=c[C],_=T.target.uuid;_ in O&&(O[_].dispose(),delete O[_])}}}const Z0={[Ja]:ja,[Qa]:no,[to]:io,[gs]:eo,[ja]:Ja,[no]:Qa,[io]:to,[eo]:gs};function J0(i){function t(){let G=!1;const yt=new De;let J=null;const at=new De(0,0,0,0);return{setMask:function(xt){J!==xt&&!G&&(i.colorMask(xt,xt,xt,xt),J=xt)},setLocked:function(xt){G=xt},setClear:function(xt,St,ne,ce,ve){ve===!0&&(xt*=ce,St*=ce,ne*=ce),yt.set(xt,St,ne,ce),at.equals(yt)===!1&&(i.clearColor(xt,St,ne,ce),at.copy(yt))},reset:function(){G=!1,J=null,at.set(-1,0,0,0)}}}function e(){let G=!1,yt=!1,J=null,at=null,xt=null;return{setReversed:function(St){yt=St},setTest:function(St){St?ct(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(St){J!==St&&!G&&(i.depthMask(St),J=St)},setFunc:function(St){if(yt&&(St=Z0[St]),at!==St){switch(St){case Ja:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=St}},setLocked:function(St){G=St},setClear:function(St){xt!==St&&(i.clearDepth(St),xt=St)},reset:function(){G=!1,J=null,at=null,xt=null}}}function n(){let G=!1,yt=null,J=null,at=null,xt=null,St=null,ne=null,ce=null,ve=null;return{setTest:function(te){G||(te?ct(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(te){yt!==te&&!G&&(i.stencilMask(te),yt=te)},setFunc:function(te,we,We){(J!==te||at!==we||xt!==We)&&(i.stencilFunc(te,we,We),J=te,at=we,xt=We)},setOp:function(te,we,We){(St!==te||ne!==we||ce!==We)&&(i.stencilOp(te,we,We),St=te,ne=we,ce=We)},setLocked:function(te){G=te},setClear:function(te){ve!==te&&(i.clearStencil(te),ve=te)},reset:function(){G=!1,yt=null,J=null,at=null,xt=null,St=null,ne=null,ce=null,ve=null}}}const s=new t,r=new e,a=new n,l=new WeakMap,o=new WeakMap;let c={},u={},h=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,x=null,y=null,M=null,R=null,T=new ae(0,0,0),A=0,C=!1,O=null,_=null,S=null,U=null,D=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=H>=1):K.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=H>=2);let V=null,k={};const nt=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),pt=new De().fromArray(nt),bt=new De().fromArray(j);function rt(G,yt,J,at){const xt=new Uint8Array(4),St=i.createTexture();i.bindTexture(G,St),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<J;ne++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(yt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return St}const Y={};Y[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),r.setFunc(gs),Nt(!1),Yt(ul),ct(i.CULL_FACE),B(_i);function ct(G){c[G]!==!0&&(i.enable(G),c[G]=!0)}function ut(G){c[G]!==!1&&(i.disable(G),c[G]=!1)}function Tt(G,yt){return u[G]!==yt?(i.bindFramebuffer(G,yt),u[G]=yt,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function ft(G,yt){let J=f,at=!1;if(G){J=h.get(yt),J===void 0&&(J=[],h.set(yt,J));const xt=G.textures;if(J.length!==xt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let St=0,ne=xt.length;St<ne;St++)J[St]=i.COLOR_ATTACHMENT0+St;J.length=xt.length,at=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,at=!0);at&&i.drawBuffers(J)}function At(G){return d!==G?(i.useProgram(G),d=G,!0):!1}const Xt={[Ni]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};Xt[Zu]=i.MIN,Xt[Ju]=i.MAX;const Pt={[ju]:i.ZERO,[Qu]:i.ONE,[th]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function B(G,yt,J,at,xt,St,ne,ce,ve,te){if(G===_i){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(ct(i.BLEND),g=!0),G!==Yu){if(G!==v||te!==C){if((p!==Ni||y!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,y=Ni),te)switch(G){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hl:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}m=null,x=null,M=null,R=null,T.set(0,0,0),A=0,v=G,C=te}return}xt=xt||yt,St=St||J,ne=ne||at,(yt!==p||xt!==y)&&(i.blendEquationSeparate(Xt[yt],Xt[xt]),p=yt,y=xt),(J!==m||at!==x||St!==M||ne!==R)&&(i.blendFuncSeparate(Pt[J],Pt[at],Pt[St],Pt[ne]),m=J,x=at,M=St,R=ne),(ce.equals(T)===!1||ve!==A)&&(i.blendColor(ce.r,ce.g,ce.b,ve),T.copy(ce),A=ve),v=G,C=!1}function Zt(G,yt){G.side===cn?ut(i.CULL_FACE):ct(i.CULL_FACE);let J=G.side===dn;yt&&(J=!J),Nt(J),G.blending===hs&&G.transparent===!1?B(_i):B(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);const at=G.stencilWrite;a.setTest(at),at&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Rt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(G){O!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),O=G)}function Yt(G){G!==Xu?(ct(i.CULL_FACE),G!==_&&(G===ul?i.cullFace(i.BACK):G===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),_=G}function Ft(G){G!==S&&(z&&i.lineWidth(G),S=G)}function Rt(G,yt,J){G?(ct(i.POLYGON_OFFSET_FILL),(U!==yt||D!==J)&&(i.polygonOffset(yt,J),U=yt,D=J)):ut(i.POLYGON_OFFSET_FILL)}function Mt(G){G?ct(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function L(G){G===void 0&&(G=i.TEXTURE0+I-1),V!==G&&(i.activeTexture(G),V=G)}function b(G,yt,J){J===void 0&&(V===null?J=i.TEXTURE0+I-1:J=V);let at=k[J];at===void 0&&(at={type:void 0,texture:void 0},k[J]=at),(at.type!==G||at.texture!==yt)&&(V!==J&&(i.activeTexture(J),V=J),i.bindTexture(G,yt||Y[G]),at.type=G,at.texture=yt)}function W(){const G=k[V];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(G){pt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),pt.copy(G))}function _t(G){bt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),bt.copy(G))}function ee(G,yt){let J=o.get(yt);J===void 0&&(J=new WeakMap,o.set(yt,J));let at=J.get(G);at===void 0&&(at=i.getUniformBlockIndex(yt,G.name),J.set(G,at))}function Kt(G,yt){const at=o.get(yt).get(G);l.get(yt)!==at&&(i.uniformBlockBinding(yt,at,G.__bindingPointIndex),l.set(yt,at))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},V=null,k={},u={},h=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,x=null,y=null,M=null,R=null,T=new ae(0,0,0),A=0,C=!1,O=null,_=null,S=null,U=null,D=null,pt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ct,disable:ut,bindFramebuffer:Tt,drawBuffers:ft,useProgram:At,setBlending:B,setMaterial:Zt,setFlipSided:Nt,setCullFace:Yt,setLineWidth:Ft,setPolygonOffset:Rt,setScissorTest:Mt,activeTexture:L,bindTexture:b,unbindTexture:W,compressedTexImage2D:it,compressedTexImage3D:ot,texImage2D:Et,texImage3D:kt,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:Qt,texStorage3D:dt,texSubImage2D:st,texSubImage3D:Dt,compressedTexSubImage2D:gt,compressedTexSubImage3D:wt,scissor:Ot,viewport:_t,reset:Jt}}function sc(i,t,e,n){const s=j0(n);switch(e){case Xc:return i*t;case Yc:return i*t;case Kc:return i*t*2;case Ts:return i*t/s.components*s.byteLength;case Ko:return i*t/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case $o:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Zo:return i*t*4/s.components*s.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case uo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hr:case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zc:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Po:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j0(i){switch(i){case si:case Gc:return{byteLength:1,components:1};case Qs:case Vc:case Hn:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Oi:case Xo:case hn:return{byteLength:4,components:1};case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Q0(i,t,e,n,s,r,a){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return d?new OffscreenCanvas(L,b):er("canvas")}function v(L,b,W){let it=1;const ot=Mt(L);if((ot.width>W||ot.height>W)&&(it=W/Math.max(ot.width,ot.height)),it<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const st=Math.floor(it*ot.width),Dt=Math.floor(it*ot.height);h===void 0&&(h=g(st,Dt));const gt=b?g(st,Dt):h;return gt.width=st,gt.height=Dt,gt.getContext("2d").drawImage(L,0,0,st,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+st+"x"+Dt+")."),gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function p(L){return L.generateMipmaps&&L.minFilter!==un&&L.minFilter!==Fe}function m(L){i.generateMipmap(L)}function x(L,b,W,it,ot=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let st=b;if(b===i.RED&&(W===i.FLOAT&&(st=i.R32F),W===i.HALF_FLOAT&&(st=i.R16F),W===i.UNSIGNED_BYTE&&(st=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.R8UI),W===i.UNSIGNED_SHORT&&(st=i.R16UI),W===i.UNSIGNED_INT&&(st=i.R32UI),W===i.BYTE&&(st=i.R8I),W===i.SHORT&&(st=i.R16I),W===i.INT&&(st=i.R32I)),b===i.RG&&(W===i.FLOAT&&(st=i.RG32F),W===i.HALF_FLOAT&&(st=i.RG16F),W===i.UNSIGNED_BYTE&&(st=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RG8UI),W===i.UNSIGNED_SHORT&&(st=i.RG16UI),W===i.UNSIGNED_INT&&(st=i.RG32UI),W===i.BYTE&&(st=i.RG8I),W===i.SHORT&&(st=i.RG16I),W===i.INT&&(st=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGB8UI),W===i.UNSIGNED_SHORT&&(st=i.RGB16UI),W===i.UNSIGNED_INT&&(st=i.RGB32UI),W===i.BYTE&&(st=i.RGB8I),W===i.SHORT&&(st=i.RGB16I),W===i.INT&&(st=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),W===i.UNSIGNED_INT&&(st=i.RGBA32UI),W===i.BYTE&&(st=i.RGBA8I),W===i.SHORT&&(st=i.RGBA16I),W===i.INT&&(st=i.RGBA32I)),b===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),b===i.RGBA){const Dt=ot?Zr:me.getTransfer(it);W===i.FLOAT&&(st=i.RGBA32F),W===i.HALF_FLOAT&&(st=i.RGBA16F),W===i.UNSIGNED_BYTE&&(st=Dt===Ee?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(L,b){let W;return L?b===null||b===Oi||b===xs?W=i.DEPTH24_STENCIL8:b===hn?W=i.DEPTH32F_STENCIL8:b===Qs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Oi||b===xs?W=i.DEPTH_COMPONENT24:b===hn?W=i.DEPTH_COMPONENT32F:b===Qs&&(W=i.DEPTH_COMPONENT16),W}function M(L,b){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==Fe?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function R(L){const b=L.target;b.removeEventListener("dispose",R),A(b),b.isVideoTexture&&u.delete(b)}function T(L){const b=L.target;b.removeEventListener("dispose",T),O(b)}function A(L){const b=n.get(L);if(b.__webglInit===void 0)return;const W=L.source,it=f.get(W);if(it){const ot=it[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&C(L),Object.keys(it).length===0&&f.delete(W)}n.remove(L)}function C(L){const b=n.get(L);i.deleteTexture(b.__webglTexture);const W=L.source,it=f.get(W);delete it[b.__cacheKey],a.memory.textures--}function O(L){const b=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let ot=0;ot<b.__webglFramebuffer[it].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[it][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)i.deleteFramebuffer(b.__webglFramebuffer[it]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=L.textures;for(let it=0,ot=W.length;it<ot;it++){const st=n.get(W[it]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(W[it])}n.remove(L)}let _=0;function S(){_=0}function U(){const L=_;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),_+=1,L}function D(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function I(L,b){const W=n.get(L);if(L.isVideoTexture&&Ft(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const it=L.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bt(W,L,b);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function z(L,b){const W=n.get(L);if(L.version>0&&W.__version!==L.version){bt(W,L,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function H(L,b){const W=n.get(L);if(L.version>0&&W.__version!==L.version){bt(W,L,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function K(L,b){const W=n.get(L);if(L.version>0&&W.__version!==L.version){rt(W,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const V={[Vn]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},k={[un]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},nt={[bh]:i.NEVER,[Ch]:i.ALWAYS,[wh]:i.LESS,[jc]:i.LEQUAL,[Eh]:i.EQUAL,[Rh]:i.GEQUAL,[Th]:i.GREATER,[Ah]:i.NOTEQUAL};function j(L,b){if(b.type===hn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Fe||b.magFilter===ua||b.magFilter===lr||b.magFilter===kn||b.minFilter===Fe||b.minFilter===ua||b.minFilter===lr||b.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,V[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,V[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,V[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,k[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,k[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===un||b.minFilter!==lr&&b.minFilter!==kn||b.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function pt(L,b){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",R));const it=b.source;let ot=f.get(it);ot===void 0&&(ot={},f.set(it,ot));const st=D(b);if(st!==L.__cacheKey){ot[st]===void 0&&(ot[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[st].usedTimes++;const Dt=ot[L.__cacheKey];Dt!==void 0&&(ot[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&C(b)),L.__cacheKey=st,L.__webglTexture=ot[st].texture}return W}function bt(L,b,W){let it=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=i.TEXTURE_3D);const ot=pt(L,b),st=b.source;e.bindTexture(it,L.__webglTexture,i.TEXTURE0+W);const Dt=n.get(st);if(st.version!==Dt.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);const gt=me.getPrimaries(me.workingColorSpace),wt=b.colorSpace===zn?null:me.getPrimaries(b.colorSpace),Qt=b.colorSpace===zn||gt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let dt=v(b.image,!1,s.maxTextureSize);dt=Rt(b,dt);const Et=r.convert(b.format,b.colorSpace),kt=r.convert(b.type);let Ot=x(b.internalFormat,Et,kt,b.colorSpace,b.isVideoTexture);j(it,b);let _t;const ee=b.mipmaps,Kt=b.isVideoTexture!==!0,Jt=Dt.__version===void 0||ot===!0,G=st.dataReady,yt=M(b,dt);if(b.isDepthTexture)Ot=y(b.format===ys,b.type),Jt&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Ot,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,dt.width,dt.height,0,Et,kt,null));else if(b.isDataTexture)if(ee.length>0){Kt&&Jt&&e.texStorage2D(i.TEXTURE_2D,yt,Ot,ee[0].width,ee[0].height);for(let J=0,at=ee.length;J<at;J++)_t=ee[J],Kt?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,Et,kt,_t.data):e.texImage2D(i.TEXTURE_2D,J,Ot,_t.width,_t.height,0,Et,kt,_t.data);b.generateMipmaps=!1}else Kt?(Jt&&e.texStorage2D(i.TEXTURE_2D,yt,Ot,dt.width,dt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Et,kt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,dt.width,dt.height,0,Et,kt,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Kt&&Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Ot,ee[0].width,ee[0].height,dt.depth);for(let J=0,at=ee.length;J<at;J++)if(_t=ee[J],b.format!==wn)if(Et!==null)if(Kt){if(G)if(b.layerUpdates.size>0){const xt=sc(_t.width,_t.height,b.format,b.type);for(const St of b.layerUpdates){const ne=_t.data.subarray(St*xt/_t.data.BYTES_PER_ELEMENT,(St+1)*xt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,St,_t.width,_t.height,1,Et,ne,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,_t.width,_t.height,dt.depth,Et,_t.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Ot,_t.width,_t.height,dt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,_t.width,_t.height,dt.depth,Et,kt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Ot,_t.width,_t.height,dt.depth,0,Et,kt,_t.data)}else{Kt&&Jt&&e.texStorage2D(i.TEXTURE_2D,yt,Ot,ee[0].width,ee[0].height);for(let J=0,at=ee.length;J<at;J++)_t=ee[J],b.format!==wn?Et!==null?Kt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,Et,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Ot,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,Et,kt,_t.data):e.texImage2D(i.TEXTURE_2D,J,Ot,_t.width,_t.height,0,Et,kt,_t.data)}else if(b.isDataArrayTexture)if(Kt){if(Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Ot,dt.width,dt.height,dt.depth),G)if(b.layerUpdates.size>0){const J=sc(dt.width,dt.height,b.format,b.type);for(const at of b.layerUpdates){const xt=dt.data.subarray(at*J/dt.data.BYTES_PER_ELEMENT,(at+1)*J/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,dt.width,dt.height,1,Et,kt,xt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Et,kt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,dt.width,dt.height,dt.depth,0,Et,kt,dt.data);else if(b.isData3DTexture)Kt?(Jt&&e.texStorage3D(i.TEXTURE_3D,yt,Ot,dt.width,dt.height,dt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Et,kt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,dt.width,dt.height,dt.depth,0,Et,kt,dt.data);else if(b.isFramebufferTexture){if(Jt)if(Kt)e.texStorage2D(i.TEXTURE_2D,yt,Ot,dt.width,dt.height);else{let J=dt.width,at=dt.height;for(let xt=0;xt<yt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Ot,J,at,0,Et,kt,null),J>>=1,at>>=1}}else if(ee.length>0){if(Kt&&Jt){const J=Mt(ee[0]);e.texStorage2D(i.TEXTURE_2D,yt,Ot,J.width,J.height)}for(let J=0,at=ee.length;J<at;J++)_t=ee[J],Kt?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Et,kt,_t):e.texImage2D(i.TEXTURE_2D,J,Ot,Et,kt,_t);b.generateMipmaps=!1}else if(Kt){if(Jt){const J=Mt(dt);e.texStorage2D(i.TEXTURE_2D,yt,Ot,J.width,J.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,kt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Et,kt,dt);p(b)&&m(it),Dt.__version=st.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function rt(L,b,W){if(b.image.length!==6)return;const it=pt(L,b),ot=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);const st=n.get(ot);if(ot.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+W);const Dt=me.getPrimaries(me.workingColorSpace),gt=b.colorSpace===zn?null:me.getPrimaries(b.colorSpace),wt=b.colorSpace===zn||Dt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,dt=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let at=0;at<6;at++)!Qt&&!dt?Et[at]=v(b.image[at],!0,s.maxCubemapSize):Et[at]=dt?b.image[at].image:b.image[at],Et[at]=Rt(b,Et[at]);const kt=Et[0],Ot=r.convert(b.format,b.colorSpace),_t=r.convert(b.type),ee=x(b.internalFormat,Ot,_t,b.colorSpace),Kt=b.isVideoTexture!==!0,Jt=st.__version===void 0||it===!0,G=ot.dataReady;let yt=M(b,kt);j(i.TEXTURE_CUBE_MAP,b);let J;if(Qt){Kt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,ee,kt.width,kt.height);for(let at=0;at<6;at++){J=Et[at].mipmaps;for(let xt=0;xt<J.length;xt++){const St=J[xt];b.format!==wn?Ot!==null?Kt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt,0,0,St.width,St.height,Ot,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt,ee,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt,0,0,St.width,St.height,Ot,_t,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt,ee,St.width,St.height,0,Ot,_t,St.data)}}}else{if(J=b.mipmaps,Kt&&Jt){J.length>0&&yt++;const at=Mt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,ee,at.width,at.height)}for(let at=0;at<6;at++)if(dt){Kt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Et[at].width,Et[at].height,Ot,_t,Et[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Et[at].width,Et[at].height,0,Ot,_t,Et[at].data);for(let xt=0;xt<J.length;xt++){const ne=J[xt].image[at].image;Kt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt+1,0,0,ne.width,ne.height,Ot,_t,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt+1,ee,ne.width,ne.height,0,Ot,_t,ne.data)}}else{Kt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ot,_t,Et[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Ot,_t,Et[at]);for(let xt=0;xt<J.length;xt++){const St=J[xt];Kt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt+1,0,0,Ot,_t,St.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt+1,ee,Ot,_t,St.image[at])}}}p(b)&&m(i.TEXTURE_CUBE_MAP),st.__version=ot.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Y(L,b,W,it,ot,st){const Dt=r.convert(W.format,W.colorSpace),gt=r.convert(W.type),wt=x(W.internalFormat,Dt,gt,W.colorSpace);if(!n.get(b).__hasExternalTextures){const dt=Math.max(1,b.width>>st),Et=Math.max(1,b.height>>st);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,st,wt,dt,Et,b.depth,0,Dt,gt,null):e.texImage2D(ot,st,wt,dt,Et,0,Dt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Yt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ot,n.get(W).__webglTexture,0,Nt(b)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ot,n.get(W).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(L,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){const it=b.depthTexture,ot=it&&it.isDepthTexture?it.type:null,st=y(b.stencilBuffer,ot),Dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=Nt(b);Yt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,st,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{const it=b.textures;for(let ot=0;ot<it.length;ot++){const st=it[ot],Dt=r.convert(st.format,st.colorSpace),gt=r.convert(st.type),wt=x(st.internalFormat,Dt,gt,st.colorSpace),Qt=Nt(b);W&&Yt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,wt,b.width,b.height):Yt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),I(b.depthTexture,0);const it=n.get(b.depthTexture).__webglTexture,ot=Nt(b);if(b.depthTexture.format===ds)Yt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(b.depthTexture.format===ys)Yt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Tt(L){const b=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const it=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){const ot=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",ot)};it.addEventListener("dispose",ot),b.__depthDisposeCallback=ot}b.__boundDepthTexture=it}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ut(b.__webglFramebuffer,L)}else if(W){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=i.createRenderbuffer(),ct(b.__webglDepthbuffer[it],L,!1);else{const ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ct(b.__webglDepthbuffer,L,!1);else{const it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(L,b,W){const it=n.get(L);b!==void 0&&Y(it.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Tt(L)}function At(L){const b=L.texture,W=n.get(L),it=n.get(b);L.addEventListener("dispose",T);const ot=L.textures,st=L.isWebGLCubeRenderTarget===!0,Dt=ot.length>1;if(Dt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=b.version,a.memory.textures++),st){W.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[gt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)W.__webglFramebuffer[gt][wt]=i.createFramebuffer()}else W.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)W.__webglFramebuffer[gt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let gt=0,wt=ot.length;gt<wt;gt++){const Qt=n.get(ot[gt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Yt(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let gt=0;gt<ot.length;gt++){const wt=ot[gt];W.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[gt]);const Qt=r.convert(wt.format,wt.colorSpace),dt=r.convert(wt.type),Et=x(wt.internalFormat,Qt,dt,wt.colorSpace,L.isXRRenderTarget===!0),kt=Nt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Et,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,W.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),j(i.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)Y(W.__webglFramebuffer[gt][wt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else Y(W.__webglFramebuffer[gt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let gt=0,wt=ot.length;gt<wt;gt++){const Qt=ot[gt],dt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),j(i.TEXTURE_2D,Qt),Y(W.__webglFramebuffer,L,Qt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),p(Qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),j(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)Y(W.__webglFramebuffer[wt],L,b,i.COLOR_ATTACHMENT0,gt,wt);else Y(W.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,gt,0);p(b)&&m(gt),e.unbindTexture()}L.depthBuffer&&Tt(L)}function Xt(L){const b=L.textures;for(let W=0,it=b.length;W<it;W++){const ot=b[W];if(p(ot)){const st=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Dt=n.get(ot).__webglTexture;e.bindTexture(st,Dt),m(st),e.unbindTexture()}}}const Pt=[],B=[];function Zt(L){if(L.samples>0){if(Yt(L)===!1){const b=L.textures,W=L.width,it=L.height;let ot=i.COLOR_BUFFER_BIT;const st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),gt=b.length>1;if(gt)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const Qt=n.get(b[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,ot,i.NEAREST),o===!0&&(Pt.length=0,B.length=0,Pt.push(i.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Pt.push(st),B.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const Qt=n.get(b[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&o){const b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Nt(L){return Math.min(s.maxSamples,L.samples)}function Yt(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ft(L){const b=a.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function Rt(L,b){const W=L.colorSpace,it=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Wn&&W!==zn&&(me.getTransfer(W)===Ee?(it!==wn||ot!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=S,this.setTexture2D=I,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=K,this.rebindTextures=ft,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Yt}function tg(i,t){function e(n,s=zn){let r;const a=me.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===wn)return i.RGBA;if(n===Yc)return i.LUMINANCE;if(n===Kc)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Ts)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===$c)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===Or||n===Br||n===zr||n===kr)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uo||n===ho||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uo||n===ho)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===go||n===vo||n===_o||n===xo||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hr||n===Ro||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hr)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Lo||n===Po||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class eg extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Le extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ng={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ai({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ir(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ag extends As{constructor(t,e){super();const n=this;let s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,h=null,f=null,d=null,g=null;const v=new rg,p=e.getContextAttributes();let m=null,x=null;const y=[],M=[],R=new Ht;let T=null;const A=new ln;A.layers.enable(1),A.viewport=new De;const C=new ln;C.layers.enable(2),C.viewport=new De;const O=[A,C],_=new eg;_.layers.enable(1),_.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let Y=y[rt];return Y===void 0&&(Y=new Ba,y[rt]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(rt){let Y=y[rt];return Y===void 0&&(Y=new Ba,y[rt]=Y),Y.getGripSpace()},this.getHand=function(rt){let Y=y[rt];return Y===void 0&&(Y=new Ba,y[rt]=Y),Y.getHandSpace()};function D(rt){const Y=M.indexOf(rt.inputSource);if(Y===-1)return;const ct=y[Y];ct!==void 0&&(ct.update(rt.inputSource,rt.frame,c||a),ct.dispatchEvent({type:rt.type,data:rt.inputSource}))}function I(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let rt=0;rt<y.length;rt++){const Y=M[rt];Y!==null&&(M[rt]=null,y[rt].disconnect(Y))}S=null,U=null,v.reset(),t.setRenderTarget(m),d=null,f=null,h=null,s=null,x=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){l=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const Y={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Bi(d.framebufferWidth,d.framebufferHeight,{format:wn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Y=null,ct=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=p.stencil?ys:ds,ct=p.stencil?xs:Oi);const Tt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Bi(f.textureWidth,f.textureHeight,{format:wn,type:si,depthTexture:new hu(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(rt){for(let Y=0;Y<rt.removed.length;Y++){const ct=rt.removed[Y],ut=M.indexOf(ct);ut>=0&&(M[ut]=null,y[ut].disconnect(ct))}for(let Y=0;Y<rt.added.length;Y++){const ct=rt.added[Y];let ut=M.indexOf(ct);if(ut===-1){for(let ft=0;ft<y.length;ft++)if(ft>=M.length){M.push(ct),ut=ft;break}else if(M[ft]===null){M[ft]=ct,ut=ft;break}if(ut===-1)break}const Tt=y[ut];Tt&&Tt.connect(ct)}}const H=new X,K=new X;function V(rt,Y,ct){H.setFromMatrixPosition(Y.matrixWorld),K.setFromMatrixPosition(ct.matrixWorld);const ut=H.distanceTo(K),Tt=Y.projectionMatrix.elements,ft=ct.projectionMatrix.elements,At=Tt[14]/(Tt[10]-1),Xt=Tt[14]/(Tt[10]+1),Pt=(Tt[9]+1)/Tt[5],B=(Tt[9]-1)/Tt[5],Zt=(Tt[8]-1)/Tt[0],Nt=(ft[8]+1)/ft[0],Yt=At*Zt,Ft=At*Nt,Rt=ut/(-Zt+Nt),Mt=Rt*-Zt;if(Y.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Mt),rt.translateZ(Rt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Tt[10]===-1)rt.projectionMatrix.copy(Y.projectionMatrix),rt.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const L=At+Rt,b=Xt+Rt,W=Yt-Mt,it=Ft+(ut-Mt),ot=Pt*Xt/b*L,st=B*Xt/b*L;rt.projectionMatrix.makePerspective(W,it,ot,st,L,b),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function k(rt,Y){Y===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(Y.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let Y=rt.near,ct=rt.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),_.near=C.near=A.near=Y,_.far=C.far=A.far=ct,(S!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,U=_.far);const ut=rt.parent,Tt=_.cameras;k(_,ut);for(let ft=0;ft<Tt.length;ft++)k(Tt[ft],ut);Tt.length===2?V(_,A,C):_.projectionMatrix.copy(A.projectionMatrix),nt(rt,_,ut)};function nt(rt,Y,ct){ct===null?rt.matrix.copy(Y.matrixWorld):(rt.matrix.copy(ct.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(Y.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(Y.projectionMatrix),rt.projectionMatrixInverse.copy(Y.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=tr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(rt){o=rt,f!==null&&(f.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let j=null;function pt(rt,Y){if(u=Y.getViewerPose(c||a),g=Y,u!==null){const ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ut=!1;ct.length!==_.cameras.length&&(_.cameras.length=0,ut=!0);for(let ft=0;ft<ct.length;ft++){const At=ct[ft];let Xt=null;if(d!==null)Xt=d.getViewport(At);else{const B=h.getViewSubImage(f,At);Xt=B.viewport,ft===0&&(t.setRenderTargetTextures(x,B.colorTexture,f.ignoreDepthValues?void 0:B.depthStencilTexture),t.setRenderTarget(x))}let Pt=O[ft];Pt===void 0&&(Pt=new ln,Pt.layers.enable(ft),Pt.viewport=new De,O[ft]=Pt),Pt.matrix.fromArray(At.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(At.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),ft===0&&(_.matrix.copy(Pt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ut===!0&&_.cameras.push(Pt)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const ft=h.getDepthInformation(ct[0]);ft&&ft.isValid&&ft.texture&&v.init(t,ft,s.renderState)}}for(let ct=0;ct<y.length;ct++){const ut=M[ct],Tt=y[ct];ut!==null&&Tt!==void 0&&Tt.update(ut,Y,c||a)}j&&j(rt,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const bt=new cu;bt.setAnimationLoop(pt),this.setAnimationLoop=function(rt){j=rt},this.dispose=function(){}}}const Li=new Nn,og=new ge;function lg(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,au(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?o(p,m,x,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===dn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===dn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,M=x.envMapRotation;y&&(p.envMap.value=y,Li.copy(M),Li.x*=-1,Li.y*=-1,Li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),p.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(Li)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cg(i,t,e,n){let s={},r={},a=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(x,y){const M=y.program;n.uniformBlockBinding(x,M)}function c(x,y){let M=s[x.id];M===void 0&&(g(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",p));const R=y.program;n.updateUBOMapping(x,R);const T=t.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){const y=h();x.__bindingPointIndex=y;const M=i.createBuffer(),R=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let x=0;x<l;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=s[x.id],M=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=M.length;T<A;T++){const C=Array.isArray(M[T])?M[T]:[M[T]];for(let O=0,_=C.length;O<_;O++){const S=C[O];if(d(S,T,O,R)===!0){const U=S.__offset,D=Array.isArray(S.value)?S.value:[S.value];let I=0;for(let z=0;z<D.length;z++){const H=D[z],K=v(H);typeof H=="number"||typeof H=="boolean"?(S.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+I,S.__data)):H.isMatrix3?(S.__data[0]=H.elements[0],S.__data[1]=H.elements[1],S.__data[2]=H.elements[2],S.__data[3]=0,S.__data[4]=H.elements[3],S.__data[5]=H.elements[4],S.__data[6]=H.elements[5],S.__data[7]=0,S.__data[8]=H.elements[6],S.__data[9]=H.elements[7],S.__data[10]=H.elements[8],S.__data[11]=0):(H.toArray(S.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,y,M,R){const T=x.value,A=y+"_"+M;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const C=R[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(x){const y=x.uniforms;let M=0;const R=16;for(let A=0,C=y.length;A<C;A++){const O=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,S=O.length;_<S;_++){const U=O[_],D=Array.isArray(U.value)?U.value:[U.value];for(let I=0,z=D.length;I<z;I++){const H=D[I],K=v(H),V=M%R,k=V%K.boundary,nt=V+k;M+=k,nt!==0&&R-nt<K.storage&&(M+=R-nt),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=K.storage}}}const T=M%R;return T>0&&(M+=R-T),x.__size=M,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:o,update:c,dispose:m}}class ug{constructor(t={}){const{canvas:e=qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const d=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=xi,this.toneMappingExposure=1;const y=this;let M=!1,R=0,T=0,A=null,C=-1,O=null;const _=new De,S=new De;let U=null;const D=new ae(0);let I=0,z=e.width,H=e.height,K=1,V=null,k=null;const nt=new De(0,0,z,H),j=new De(0,0,z,H);let pt=!1;const bt=new Qo;let rt=!1,Y=!1;const ct=new ge,ut=new ge,Tt=new X,ft=new De,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Pt(){return A===null?K:1}let B=n;function Zt(w,$){return e.getContext(w,$)}try{const w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",St,!1),B===null){const $="webgl2";if(B=Zt($,w),B===null)throw Zt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Nt,Yt,Ft,Rt,Mt,L,b,W,it,ot,st,Dt,gt,wt,Qt,dt,Et,kt,Ot,_t,ee,Kt,Jt,G;function yt(){Nt=new mm(B),Nt.init(),Kt=new tg(B,Nt),Yt=new cm(B,Nt,t,Kt),Ft=new J0(B),Yt.reverseDepthBuffer&&Ft.buffers.depth.setReversed(!0),Rt=new _m(B),Mt=new F0,L=new Q0(B,Nt,Ft,Mt,Yt,Kt,Rt),b=new hm(y),W=new pm(y),it=new wd(B),Jt=new om(B,it),ot=new gm(B,it,Rt,Jt),st=new ym(B,ot,it,Rt),Ot=new xm(B,Yt,L),dt=new um(Mt),Dt=new N0(y,b,W,Nt,Yt,Jt,dt),gt=new lg(y,Mt),wt=new B0,Qt=new W0(Nt),kt=new am(y,b,W,Ft,st,f,o),Et=new $0(y,st,Yt),G=new cg(B,Rt,Yt,Ft),_t=new lm(B,Nt,Rt),ee=new vm(B,Nt,Rt),Rt.programs=Dt.programs,y.capabilities=Yt,y.extensions=Nt,y.properties=Mt,y.renderLists=wt,y.shadowMap=Et,y.state=Ft,y.info=Rt}yt();const J=new ag(y,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=Nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(z,H,!1))},this.getSize=function(w){return w.set(z,H)},this.setSize=function(w,$,Q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,H=$,e.width=Math.floor(w*K),e.height=Math.floor($*K),Q===!0&&(e.style.width=w+"px",e.style.height=$+"px"),this.setViewport(0,0,w,$)},this.getDrawingBufferSize=function(w){return w.set(z*K,H*K).floor()},this.setDrawingBufferSize=function(w,$,Q){z=w,H=$,K=Q,e.width=Math.floor(w*Q),e.height=Math.floor($*Q),this.setViewport(0,0,w,$)},this.getCurrentViewport=function(w){return w.copy(_)},this.getViewport=function(w){return w.copy(nt)},this.setViewport=function(w,$,Q,et){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,$,Q,et),Ft.viewport(_.copy(nt).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(j)},this.setScissor=function(w,$,Q,et){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,$,Q,et),Ft.scissor(S.copy(j).multiplyScalar(K).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(w){Ft.setScissorTest(pt=w)},this.setOpaqueSort=function(w){V=w},this.setTransparentSort=function(w){k=w},this.getClearColor=function(w){return w.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(w=!0,$=!0,Q=!0){let et=0;if(w){let Z=!1;if(A!==null){const mt=A.texture.format;Z=mt===Zo||mt===$o||mt===Ko}if(Z){const mt=A.texture.type,It=mt===si||mt===Oi||mt===Qs||mt===xs||mt===qo||mt===Yo,Bt=kt.getClearColor(),zt=kt.getClearAlpha(),jt=Bt.r,$t=Bt.g,Gt=Bt.b;It?(d[0]=jt,d[1]=$t,d[2]=Gt,d[3]=zt,B.clearBufferuiv(B.COLOR,0,d)):(g[0]=jt,g[1]=$t,g[2]=Gt,g[3]=zt,B.clearBufferiv(B.COLOR,0,g))}else et|=B.COLOR_BUFFER_BIT}$&&(et|=B.DEPTH_BUFFER_BIT,B.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Q&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),wt.dispose(),Qt.dispose(),Mt.dispose(),b.dispose(),W.dispose(),st.dispose(),Jt.dispose(),G.dispose(),Dt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ln),J.removeEventListener("sessionend",Si),fn.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const w=Rt.autoReset,$=Et.enabled,Q=Et.autoUpdate,et=Et.needsUpdate,Z=Et.type;yt(),Rt.autoReset=w,Et.enabled=$,Et.autoUpdate=Q,Et.needsUpdate=et,Et.type=Z}function St(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ne(w){const $=w.target;$.removeEventListener("dispose",ne),ce($)}function ce(w){ve(w),Mt.remove(w)}function ve(w){const $=Mt.get(w).programs;$!==void 0&&($.forEach(function(Q){Dt.releaseProgram(Q)}),w.isShaderMaterial&&Dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,$,Q,et,Z,mt){$===null&&($=At);const It=Z.isMesh&&Z.matrixWorld.determinant()<0,Bt=rr(w,$,Q,et,Z);Ft.setMaterial(et,It);let zt=Q.index,jt=1;if(et.wireframe===!0){if(zt=ot.getWireframeAttribute(Q),zt===void 0)return;jt=2}const $t=Q.drawRange,Gt=Q.attributes.position;let he=$t.start*jt,ye=($t.start+$t.count)*jt;mt!==null&&(he=Math.max(he,mt.start*jt),ye=Math.min(ye,(mt.start+mt.count)*jt)),zt!==null?(he=Math.max(he,0),ye=Math.min(ye,zt.count)):Gt!=null&&(he=Math.max(he,0),ye=Math.min(ye,Gt.count));const be=ye-he;if(be<0||be===1/0)return;Jt.setup(Z,et,Bt,Q,zt);let Oe,ue=_t;if(zt!==null&&(Oe=it.get(zt),ue=ee,ue.setIndex(Oe)),Z.isMesh)et.wireframe===!0?(Ft.setLineWidth(et.wireframeLinewidth*Pt()),ue.setMode(B.LINES)):ue.setMode(B.TRIANGLES);else if(Z.isLine){let Wt=et.linewidth;Wt===void 0&&(Wt=1),Ft.setLineWidth(Wt*Pt()),Z.isLineSegments?ue.setMode(B.LINES):Z.isLineLoop?ue.setMode(B.LINE_LOOP):ue.setMode(B.LINE_STRIP)}else Z.isPoints?ue.setMode(B.POINTS):Z.isSprite&&ue.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ue.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))ue.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Wt=Z._multiDrawStarts,Ie=Z._multiDrawCounts,de=Z._multiDrawCount,gn=zt?it.get(zt).bytesPerElement:1,li=Mt.get(et).currentProgram.getUniforms();for(let en=0;en<de;en++)li.setValue(B,"_gl_DrawID",en),ue.render(Wt[en]/gn,Ie[en])}else if(Z.isInstancedMesh)ue.renderInstances(he,be,Z.count);else if(Q.isInstancedBufferGeometry){const Wt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ie=Math.min(Q.instanceCount,Wt);ue.renderInstances(he,be,Ie)}else ue.render(he,be)};function te(w,$,Q){w.transparent===!0&&w.side===cn&&w.forceSinglePass===!1?(w.side=dn,w.needsUpdate=!0,oi(w,$,Q),w.side=yi,w.needsUpdate=!0,oi(w,$,Q),w.side=cn):oi(w,$,Q)}this.compile=function(w,$,Q=null){Q===null&&(Q=w),p=Qt.get(Q),p.init($),x.push(p),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),w!==Q&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const et=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const mt=Z.material;if(mt)if(Array.isArray(mt))for(let It=0;It<mt.length;It++){const Bt=mt[It];te(Bt,Q,Z),et.add(Bt)}else te(mt,Q,Z),et.add(mt)}),x.pop(),p=null,et},this.compileAsync=function(w,$,Q=null){const et=this.compile(w,$,Q);return new Promise(Z=>{function mt(){if(et.forEach(function(It){Mt.get(It).currentProgram.isReady()&&et.delete(It)}),et.size===0){Z(w);return}setTimeout(mt,10)}Nt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let we=null;function We(w){we&&we(w)}function Ln(){fn.stop()}function Si(){fn.start()}const fn=new cu;fn.setAnimationLoop(We),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(w){we=w,J.setAnimationLoop(w),w===null?fn.stop():fn.start()},J.addEventListener("sessionstart",Ln),J.addEventListener("sessionend",Si),this.render=function(w,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera($),$=J.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,$,A),p=Qt.get(w,x.length),p.init($),x.push(p),ut.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),bt.setFromProjectionMatrix(ut),Y=this.localClippingEnabled,rt=dt.init(this.clippingPlanes,Y),v=wt.get(w,m.length),v.init(),m.push(v),J.enabled===!0&&J.isPresenting===!0){const mt=y.xr.getDepthSensingMesh();mt!==null&&Ae(mt,$,-1/0,y.sortObjects)}Ae(w,$,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(V,k),Xt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Xt&&kt.addToRenderList(v,w),this.info.render.frame++,rt===!0&&dt.beginShadows();const Q=p.state.shadowsArray;Et.render(Q,w,$),rt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=v.opaque,Z=v.transmissive;if(p.setupLights(),$.isArrayCamera){const mt=$.cameras;if(Z.length>0)for(let It=0,Bt=mt.length;It<Bt;It++){const zt=mt[It];Ds(et,Z,w,zt)}Xt&&kt.render(w);for(let It=0,Bt=mt.length;It<Bt;It++){const zt=mt[It];P(v,w,zt,zt.viewport)}}else Z.length>0&&Ds(et,Z,w,$),Xt&&kt.render(w),P(v,w,$);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,$),Jt.resetDefaultState(),C=-1,O=null,x.pop(),x.length>0?(p=x[x.length-1],rt===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Ae(w,$,Q,et){if(w.visible===!1)return;if(w.layers.test($.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update($);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||bt.intersectsSprite(w)){et&&ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ut);const It=st.update(w),Bt=w.material;Bt.visible&&v.push(w,It,Bt,Q,ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||bt.intersectsObject(w))){const It=st.update(w),Bt=w.material;if(et&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ft.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ft.copy(It.boundingSphere.center)),ft.applyMatrix4(w.matrixWorld).applyMatrix4(ut)),Array.isArray(Bt)){const zt=It.groups;for(let jt=0,$t=zt.length;jt<$t;jt++){const Gt=zt[jt],he=Bt[Gt.materialIndex];he&&he.visible&&v.push(w,It,he,Q,ft.z,Gt)}}else Bt.visible&&v.push(w,It,Bt,Q,ft.z,null)}}const mt=w.children;for(let It=0,Bt=mt.length;It<Bt;It++)Ae(mt[It],$,Q,et)}function P(w,$,Q,et){const Z=w.opaque,mt=w.transmissive,It=w.transparent;p.setupLightsView(Q),rt===!0&&dt.setGlobalState(y.clippingPlanes,Q),et&&Ft.viewport(_.copy(et)),Z.length>0&&pn(Z,$,Q),mt.length>0&&pn(mt,$,Q),It.length>0&&pn(It,$,Q),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Ds(w,$,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new Bi(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Hn:si,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const mt=p.state.transmissionRenderTarget[et.id],It=et.viewport||_;mt.setSize(It.z,It.w);const Bt=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(D),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),Xt&&kt.render(Q);const zt=y.toneMapping;y.toneMapping=xi;const jt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),rt===!0&&dt.setGlobalState(y.clippingPlanes,et),pn(w,Q,et),L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Gt=0,he=$.length;Gt<he;Gt++){const ye=$[Gt],be=ye.object,Oe=ye.geometry,ue=ye.material,Wt=ye.group;if(ue.side===cn&&be.layers.test(et.layers)){const Ie=ue.side;ue.side=dn,ue.needsUpdate=!0,Hi(be,Q,et,Oe,ue,Wt),ue.side=Ie,ue.needsUpdate=!0,$t=!0}}$t===!0&&(L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt))}y.setRenderTarget(Bt),y.setClearColor(D,I),jt!==void 0&&(et.viewport=jt),y.toneMapping=zt}function pn(w,$,Q){const et=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,mt=w.length;Z<mt;Z++){const It=w[Z],Bt=It.object,zt=It.geometry,jt=et===null?It.material:et,$t=It.group;Bt.layers.test(Q.layers)&&Hi(Bt,$,Q,zt,jt,$t)}}function Hi(w,$,Q,et,Z,mt){w.onBeforeRender(y,$,Q,et,Z,mt),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(y,$,Q,et,w,mt),Z.transparent===!0&&Z.side===cn&&Z.forceSinglePass===!1?(Z.side=dn,Z.needsUpdate=!0,y.renderBufferDirect(Q,$,et,Z,w,mt),Z.side=yi,Z.needsUpdate=!0,y.renderBufferDirect(Q,$,et,Z,w,mt),Z.side=cn):y.renderBufferDirect(Q,$,et,Z,w,mt),w.onAfterRender(y,$,Q,et,Z,mt)}function oi(w,$,Q){$.isScene!==!0&&($=At);const et=Mt.get(w),Z=p.state.lights,mt=p.state.shadowsArray,It=Z.state.version,Bt=Dt.getParameters(w,Z.state,mt,$,Q),zt=Dt.getProgramCacheKey(Bt);let jt=et.programs;et.environment=w.isMeshStandardMaterial?$.environment:null,et.fog=$.fog,et.envMap=(w.isMeshStandardMaterial?W:b).get(w.envMap||et.environment),et.envMapRotation=et.environment!==null&&w.envMap===null?$.environmentRotation:w.envMapRotation,jt===void 0&&(w.addEventListener("dispose",ne),jt=new Map,et.programs=jt);let $t=jt.get(zt);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===It)return Is(w,Bt),$t}else Bt.uniforms=Dt.getUniforms(w),w.onBeforeCompile(Bt,y),$t=Dt.acquireProgram(Bt,zt),jt.set(zt,$t),et.uniforms=Bt.uniforms;const Gt=et.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=dt.uniform),Is(w,Bt),et.needsLights=Gi(w),et.lightsStateVersion=It,et.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.lightProbe.value=Z.state.probe,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.directionalShadowMap.value=Z.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotShadowMap.value=Z.state.spotShadowMap,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMap.value=Z.state.pointShadowMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function mn(w){if(w.uniformsList===null){const $=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue($.seq,w.uniforms)}return w.uniformsList}function Is(w,$){const Q=Mt.get(w);Q.outputColorSpace=$.outputColorSpace,Q.batching=$.batching,Q.batchingColor=$.batchingColor,Q.instancing=$.instancing,Q.instancingColor=$.instancingColor,Q.instancingMorph=$.instancingMorph,Q.skinning=$.skinning,Q.morphTargets=$.morphTargets,Q.morphNormals=$.morphNormals,Q.morphColors=$.morphColors,Q.morphTargetsCount=$.morphTargetsCount,Q.numClippingPlanes=$.numClippingPlanes,Q.numIntersection=$.numClipIntersection,Q.vertexAlphas=$.vertexAlphas,Q.vertexTangents=$.vertexTangents,Q.toneMapping=$.toneMapping}function rr(w,$,Q,et,Z){$.isScene!==!0&&($=At),L.resetTextureUnits();const mt=$.fog,It=et.isMeshStandardMaterial?$.environment:null,Bt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Wn,zt=(et.isMeshStandardMaterial?W:b).get(et.envMap||It),jt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$t=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Gt=!!Q.morphAttributes.position,he=!!Q.morphAttributes.normal,ye=!!Q.morphAttributes.color;let be=xi;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(be=y.toneMapping);const Oe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ue=Oe!==void 0?Oe.length:0,Wt=Mt.get(et),Ie=p.state.lights;if(rt===!0&&(Y===!0||w!==O)){const nn=w===O&&et.id===C;dt.setState(et,w,nn)}let de=!1;et.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ie.state.version||Wt.outputColorSpace!==Bt||Z.isBatchedMesh&&Wt.batching===!1||!Z.isBatchedMesh&&Wt.batching===!0||Z.isBatchedMesh&&Wt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Wt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Wt.instancing===!1||!Z.isInstancedMesh&&Wt.instancing===!0||Z.isSkinnedMesh&&Wt.skinning===!1||!Z.isSkinnedMesh&&Wt.skinning===!0||Z.isInstancedMesh&&Wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Wt.instancingMorph===!1&&Z.morphTexture!==null||Wt.envMap!==zt||et.fog===!0&&Wt.fog!==mt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==dt.numPlanes||Wt.numIntersection!==dt.numIntersection)||Wt.vertexAlphas!==jt||Wt.vertexTangents!==$t||Wt.morphTargets!==Gt||Wt.morphNormals!==he||Wt.morphColors!==ye||Wt.toneMapping!==be||Wt.morphTargetsCount!==ue)&&(de=!0):(de=!0,Wt.__version=et.version);let gn=Wt.currentProgram;de===!0&&(gn=oi(et,$,Z));let li=!1,en=!1,Vi=!1;const Re=gn.getUniforms(),Tn=Wt.uniforms;if(Ft.useProgram(gn.program)&&(li=!0,en=!0,Vi=!0),et.id!==C&&(C=et.id,en=!0),li||O!==w){Yt.reverseDepthBuffer?(ct.copy(w.projectionMatrix),Kh(ct),$h(ct),Re.setValue(B,"projectionMatrix",ct)):Re.setValue(B,"projectionMatrix",w.projectionMatrix),Re.setValue(B,"viewMatrix",w.matrixWorldInverse);const nn=Re.map.cameraPosition;nn!==void 0&&nn.setValue(B,Tt.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&Re.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Re.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),O!==w&&(O=w,en=!0,Vi=!0)}if(Z.isSkinnedMesh){Re.setOptional(B,Z,"bindMatrix"),Re.setOptional(B,Z,"bindMatrixInverse");const nn=Z.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Re.setValue(B,"boneTexture",nn.boneTexture,L))}Z.isBatchedMesh&&(Re.setOptional(B,Z,"batchingTexture"),Re.setValue(B,"batchingTexture",Z._matricesTexture,L),Re.setOptional(B,Z,"batchingIdTexture"),Re.setValue(B,"batchingIdTexture",Z._indirectTexture,L),Re.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Re.setValue(B,"batchingColorTexture",Z._colorsTexture,L));const wi=Q.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&Ot.update(Z,Q,gn),(en||Wt.receiveShadow!==Z.receiveShadow)&&(Wt.receiveShadow=Z.receiveShadow,Re.setValue(B,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Tn.envMap.value=zt,Tn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&$.environment!==null&&(Tn.envMapIntensity.value=$.environmentIntensity),en&&(Re.setValue(B,"toneMappingExposure",y.toneMappingExposure),Wt.needsLights&&bi(Tn,Vi),mt&&et.fog===!0&&gt.refreshFogUniforms(Tn,mt),gt.refreshMaterialUniforms(Tn,et,K,H,p.state.transmissionRenderTarget[w.id]),Vr.upload(B,mn(Wt),Tn,L)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Vr.upload(B,mn(Wt),Tn,L),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Re.setValue(B,"center",Z.center),Re.setValue(B,"modelViewMatrix",Z.modelViewMatrix),Re.setValue(B,"normalMatrix",Z.normalMatrix),Re.setValue(B,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const nn=et.uniformsGroups;for(let Us=0,ar=nn.length;Us<ar;Us++){const or=nn[Us];G.update(or,gn),G.bind(or,gn)}}return gn}function bi(w,$){w.ambientLightColor.needsUpdate=$,w.lightProbe.needsUpdate=$,w.directionalLights.needsUpdate=$,w.directionalLightShadows.needsUpdate=$,w.pointLights.needsUpdate=$,w.pointLightShadows.needsUpdate=$,w.spotLights.needsUpdate=$,w.spotLightShadows.needsUpdate=$,w.rectAreaLights.needsUpdate=$,w.hemisphereLights.needsUpdate=$}function Gi(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,$,Q){Mt.get(w.texture).__webglTexture=$,Mt.get(w.depthTexture).__webglTexture=Q;const et=Mt.get(w);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Q===void 0,et.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,$){const Q=Mt.get(w);Q.__webglFramebuffer=$,Q.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(w,$=0,Q=0){A=w,R=$,T=Q;let et=!0,Z=null,mt=!1,It=!1;if(w){const zt=Mt.get(w);if(zt.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(zt.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(zt.__hasExternalTextures)L.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Gt=w.depthTexture;if(zt.__boundDepthTexture!==Gt){if(Gt!==null&&Mt.has(Gt)&&(w.width!==Gt.image.width||w.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const jt=w.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);const $t=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[$])?Z=$t[$][Q]:Z=$t[$],mt=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?Z=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?Z=$t[Q]:Z=$t,_.copy(w.viewport),S.copy(w.scissor),U=w.scissorTest}else _.copy(nt).multiplyScalar(K).floor(),S.copy(j).multiplyScalar(K).floor(),U=pt;if(Ft.bindFramebuffer(B.FRAMEBUFFER,Z)&&et&&Ft.drawBuffers(w,Z),Ft.viewport(_),Ft.scissor(S),Ft.setScissorTest(U),mt){const zt=Mt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,zt.__webglTexture,Q)}else if(It){const zt=Mt.get(w.texture),jt=$||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.__webglTexture,Q||0,jt)}C=-1},this.readRenderTargetPixels=function(w,$,Q,et,Z,mt,It){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){Ft.bindFramebuffer(B.FRAMEBUFFER,Bt);try{const zt=w.texture,jt=zt.format,$t=zt.type;if(!Yt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=w.width-et&&Q>=0&&Q<=w.height-Z&&B.readPixels($,Q,et,Z,Kt.convert(jt),Kt.convert($t),mt)}finally{const zt=A!==null?Mt.get(A).__webglFramebuffer:null;Ft.bindFramebuffer(B.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,$,Q,et,Z,mt,It){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){const zt=w.texture,jt=zt.format,$t=zt.type;if(!Yt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=w.width-et&&Q>=0&&Q<=w.height-Z){Ft.bindFramebuffer(B.FRAMEBUFFER,Bt);const Gt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Gt),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),B.readPixels($,Q,et,Z,Kt.convert(jt),Kt.convert($t),0);const he=A!==null?Mt.get(A).__webglFramebuffer:null;Ft.bindFramebuffer(B.FRAMEBUFFER,he);const ye=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Yh(B,ye,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Gt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.deleteBuffer(Gt),B.deleteSync(ye),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,$=null,Q=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1]);const et=Math.pow(2,-Q),Z=Math.floor(w.image.width*et),mt=Math.floor(w.image.height*et),It=$!==null?$.x:0,Bt=$!==null?$.y:0;L.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,It,Bt,Z,mt),Ft.unbindTexture()},this.copyTextureToTexture=function(w,$,Q=null,et=null,Z=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,w=arguments[1],$=arguments[2],Z=arguments[3]||0,Q=null);let mt,It,Bt,zt,jt,$t;Q!==null?(mt=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,Bt=Q.min.x,zt=Q.min.y):(mt=w.image.width,It=w.image.height,Bt=0,zt=0),et!==null?(jt=et.x,$t=et.y):(jt=0,$t=0);const Gt=Kt.convert($.format),he=Kt.convert($.type);L.setTexture2D($,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);const ye=B.getParameter(B.UNPACK_ROW_LENGTH),be=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Oe=B.getParameter(B.UNPACK_SKIP_PIXELS),ue=B.getParameter(B.UNPACK_SKIP_ROWS),Wt=B.getParameter(B.UNPACK_SKIP_IMAGES),Ie=w.isCompressedTexture?w.mipmaps[Z]:w.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,Ie.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ie.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Bt),B.pixelStorei(B.UNPACK_SKIP_ROWS,zt),w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Z,jt,$t,mt,It,Gt,he,Ie.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Z,jt,$t,Ie.width,Ie.height,Gt,Ie.data):B.texSubImage2D(B.TEXTURE_2D,Z,jt,$t,mt,It,Gt,he,Ie),B.pixelStorei(B.UNPACK_ROW_LENGTH,ye),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),B.pixelStorei(B.UNPACK_SKIP_ROWS,ue),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Wt),Z===0&&$.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),Ft.unbindTexture()},this.copyTextureToTexture3D=function(w,$,Q=null,et=null,Z=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,et=arguments[1]||null,w=arguments[2],$=arguments[3],Z=arguments[4]||0);let mt,It,Bt,zt,jt,$t,Gt,he,ye;const be=w.isCompressedTexture?w.mipmaps[Z]:w.image;Q!==null?(mt=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,Bt=Q.max.z-Q.min.z,zt=Q.min.x,jt=Q.min.y,$t=Q.min.z):(mt=be.width,It=be.height,Bt=be.depth,zt=0,jt=0,$t=0),et!==null?(Gt=et.x,he=et.y,ye=et.z):(Gt=0,he=0,ye=0);const Oe=Kt.convert($.format),ue=Kt.convert($.type);let Wt;if($.isData3DTexture)L.setTexture3D($,0),Wt=B.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)L.setTexture2DArray($,0),Wt=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);const Ie=B.getParameter(B.UNPACK_ROW_LENGTH),de=B.getParameter(B.UNPACK_IMAGE_HEIGHT),gn=B.getParameter(B.UNPACK_SKIP_PIXELS),li=B.getParameter(B.UNPACK_SKIP_ROWS),en=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,zt),B.pixelStorei(B.UNPACK_SKIP_ROWS,jt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$t),w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Wt,Z,Gt,he,ye,mt,It,Bt,Oe,ue,be.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(Wt,Z,Gt,he,ye,mt,It,Bt,Oe,be.data):B.texSubImage3D(Wt,Z,Gt,he,ye,mt,It,Bt,Oe,ue,be),B.pixelStorei(B.UNPACK_ROW_LENGTH,Ie),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de),B.pixelStorei(B.UNPACK_SKIP_PIXELS,gn),B.pixelStorei(B.UNPACK_SKIP_ROWS,li),B.pixelStorei(B.UNPACK_SKIP_IMAGES,en),Z===0&&$.generateMipmaps&&B.generateMipmap(Wt),Ft.unbindTexture()},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),Ft.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,Ft.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Jo?"display-p3":"srgb",e.unpackColorSpace=me.workingColorSpace===ra?"display-p3":"srgb"}}class el{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(t),this.density=e}clone(){return new el(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gu extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ki extends Ze{constructor(t=null,e=1,n=1,s,r,a,l,o,c=un,u=un,h,f){super(null,a,l,o,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new ge,rc=new ge,Cr=[],ac=new ri,hg=new ge,Hs=new oe,Gs=new Cs;class vu extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),ac.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(ac)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Gs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),rc.multiplyMatrices(n,ss),Hs.matrixWorld=rc,Hs.raycast(t,Cr);for(let a=0,l=Cr.length;a<l;a++){const o=Cr[a];o.instanceId=r,o.object=this,e.push(o)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,Ts,hn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;r[o]=l,r.set(n,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class dg extends Ze{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new Ht:new X);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new X,s=[],r=[],a=[],l=new X,o=new ge;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();const g=Math.acos(ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(o.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nl extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new Ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=o-this.aX,d=c-this.aY;o=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fg extends nl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function il(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,h){let f=(a-r)/c-(l-r)/(c+u)+(l-a)/u,d=(l-a)/u-(o-a)/(u+h)+(o-l)/h;f*=u,d*=u,s(a,l,f,d)},calc:function(r){const a=r*r,l=a*r;return i+t*r+e*a+n*l}}}const Lr=new X,za=new il,ka=new il,Ha=new il;class pg extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Lr.subVectors(s[0],s[1]).add(s[0]),c=Lr);const h=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),za.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,v,p),ka.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,v,p),Ha.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(za.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ka.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ha.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(za.calc(o),ka.calc(o),Ha.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function oc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function mg(i,t){const e=1-i;return e*e*t}function gg(i,t){return 2*(1-i)*i*t}function vg(i,t){return i*i*t}function Js(i,t,e,n){return mg(i,t)+gg(i,e)+vg(i,n)}function _g(i,t){const e=1-i;return e*e*e*t}function xg(i,t){const e=1-i;return 3*e*e*i*t}function yg(i,t){return 3*(1-i)*i*i*t}function Mg(i,t){return i*i*i*t}function js(i,t,e,n,s){return _g(i,t)+xg(i,e)+yg(i,n)+Mg(i,s)}class _u extends Xn{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(js(t,s.x,r.x,a.x,l.x),js(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sg extends Xn{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(js(t,s.x,r.x,a.x,l.x),js(t,s.y,r.y,a.y,l.y),js(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xu extends Xn{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bg extends Xn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends Xn{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wg extends Xn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y),Js(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mu extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(oc(l,o.x,c.x,u.x,h.x),oc(l,o.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:fg,CatmullRomCurve3:pg,CubicBezierCurve:_u,CubicBezierCurve3:Sg,EllipseCurve:nl,LineCurve:xu,LineCurve3:bg,QuadraticBezierCurve:yu,QuadraticBezierCurve3:wg,SplineCurve:Mu});class Eg extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){const u=o[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new lc[s.type]().fromJSON(s))}return this}}class Tg extends Eg{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new xu(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new yu(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const l=new _u(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Mu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){const c=new nl(t,e,n,s,r,a,l,o);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class sl extends Ve{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);const r=[],a=[],l=[],o=[],c=[],u=1/e,h=new X,f=new Ht,d=new X,g=new X,v=new X;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:o.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),o.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=e;x++){const y=n+x*u*s,M=Math.sin(y),R=Math.cos(y);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*M,h.y=t[T].y,h.z=t[T].x*R,a.push(h.x,h.y,h.z),f.x=x/e,f.y=T/(t.length-1),l.push(f.x,f.y);const A=o[3*T+0]*M,C=o[3*T+1],O=o[3*T+0]*R;c.push(A,C,O)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const M=y+x*t.length,R=M,T=M+t.length,A=M+t.length+1,C=M+1;r.push(R,T,C),r.push(A,C,T)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(l,2)),this.setAttribute("normal",new Se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.points,t.segments,t.phiStart,t.phiLength)}}class bs extends sl{constructor(t=1,e=1,n=4,s=8){const r=new Tg;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new bs(t.radius,t.length,t.capSegments,t.radialSegments)}}class rl extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],l=[],o=[],c=new X,u=new Ht;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,o.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Mn extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function x(){const M=new X,R=new X;let T=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const O=[],_=C/r,S=_*(e-t)+t;for(let U=0;U<=s;U++){const D=U/s,I=D*o+l,z=Math.sin(I),H=Math.cos(I);R.x=S*z,R.y=-_*n+p,R.z=S*H,h.push(R.x,R.y,R.z),M.set(z,A,H).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-_),O.push(g++)}v.push(O)}for(let C=0;C<s;C++)for(let O=0;O<r;O++){const _=v[O][C],S=v[O+1][C],U=v[O+1][C+1],D=v[O][C+1];t>0&&(u.push(_,S,D),T+=3),e>0&&(u.push(S,U,D),T+=3)}c.addGroup(m,T,0),m+=T}function y(M){const R=g,T=new Ht,A=new X;let C=0;const O=M===!0?t:e,_=M===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*_,0),f.push(0,_,0),d.push(.5,.5),g++;const S=g;for(let U=0;U<=s;U++){const I=U/s*o+l,z=Math.cos(I),H=Math.sin(I);A.x=O*H,A.y=p*_,A.z=O*z,h.push(A.x,A.y,A.z),f.push(0,_,0),T.x=z*.5+.5,T.y=H*.5*_+.5,d.push(T.x,T.y),g++}for(let U=0;U<s;U++){const D=R+U,I=S+U;M===!0?u.push(I,I+1,D):u.push(I+1,I,D),C+=3}c.addGroup(m,C,M===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zi extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(a+l,Math.PI);let c=0;const u=[],h=new X,f=new X,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let M=0;m===0&&a===0?M=.5/e:m===n&&o===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){const T=R/e;h.x=-t*Math.cos(s+T*r)*Math.sin(a+y*l),h.y=t*Math.cos(a+y*l),h.z=t*Math.sin(s+T*r)*Math.sin(a+y*l),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),p.push(T+M,1-y),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=u[m][x+1],M=u[m][x],R=u[m+1][x],T=u[m+1][x+1];(m!==0||a>0)&&d.push(y,M,T),(m!==n-1||o<Math.PI)&&d.push(M,R,T)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ws extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],l=[],o=[],c=[],u=new X,h=new X,f=new X;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,p=d/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),l.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),o.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,x=(s+1)*d+g;a.push(v,p,x),a.push(p,m,x)}this.setIndex(a),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Gn extends nr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const ea={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ag{constructor(t,e,n){const s=this;let r=!1,a=0,l=0,o;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}}const Rg=new Ag;class sr{constructor(t){this.manager=t!==void 0?t:Rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}sr.DEFAULT_MATERIAL_NAME="__DEFAULT";const jn={};class Cg extends Error{constructor(t,e){super(t),this.response=e}}class Lg extends sr{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=ea.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(jn[t]!==void 0){jn[t].push({onLoad:e,onProgress:n,onError:s});return}jn[t]=[],jn[t].push({onLoad:e,onProgress:n,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=jn[t],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let v=0;const p=new ReadableStream({start(m){x();function x(){h.read().then(({done:y,value:M})=>{if(y)m.close();else{v+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let T=0,A=u.length;T<A;T++){const C=u[T];C.onProgress&&C.onProgress(R)}m.enqueue(M),x()}},y=>{m.error(y)})}}});return new Response(p)}else throw new Cg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(l),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ea.add(t,c);const u=jn[t];delete jn[t];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=jn[t];if(u===void 0)throw this.manager.itemError(t),c;delete jn[t];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Pg extends sr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=ea.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const l=er("img");function o(){u(),ea.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),r.manager.itemStart(t),l.src=t,l}}class Dg extends sr{constructor(t){super(t)}load(t,e,n,s){const r=this,a=new ki,l=new Lg(this.manager);return l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(t,function(o){let c;try{c=r.parse(o)}catch(u){if(s!==void 0)s(u);else{console.error(u);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:ni,a.wrapT=c.wrapT!==void 0?c.wrapT:ni,a.magFilter=c.magFilter!==void 0?c.magFilter:Fe,a.minFilter=c.minFilter!==void 0?c.minFilter:Fe,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=kn),c.mipmapCount===1&&(a.minFilter=Fe),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,s),a}}class Su extends sr{constructor(t){super(t)}load(t,e,n,s){const r=new Ze,a=new Pg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class bu extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wu extends bu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ga=new ge,cc=new X,uc=new X;class Ig{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qo,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ug extends Ig{constructor(){super(new uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uo extends bu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Ug}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);class Ng extends Dg{constructor(t){super(t),this.type=Hn}parse(t){const a=function(C,O){switch(C){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(O||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(O||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(O||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(O||""))}},u=`
`,h=function(C,O,_){O=O||1024;let U=C.pos,D=-1,I=0,z="",H=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));for(;0>(D=H.indexOf(u))&&I<O&&U<C.byteLength;)z+=H,I+=H.length,U+=128,H+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));return-1<D?(C.pos+=I+D+1,z+H.slice(0,D)):!1},f=function(C){const O=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let z,H;for((C.pos>=C.byteLength||!(z=h(C)))&&a(1,"no header found"),(H=z.match(O))||a(3,"bad initial token"),I.valid|=1,I.programtype=H[1],I.string+=z+`
`;z=h(C),z!==!1;){if(I.string+=z+`
`,z.charAt(0)==="#"){I.comments+=z+`
`;continue}if((H=z.match(_))&&(I.gamma=parseFloat(H[1])),(H=z.match(S))&&(I.exposure=parseFloat(H[1])),(H=z.match(U))&&(I.valid|=2,I.format=H[1]),(H=z.match(D))&&(I.valid|=4,I.height=parseInt(H[1],10),I.width=parseInt(H[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||a(3,"missing format specifier"),I.valid&4||a(3,"missing image size specifier"),I},d=function(C,O,_){const S=O;if(S<8||S>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);S!==(C[2]<<8|C[3])&&a(3,"wrong scanline width");const U=new Uint8Array(4*O*_);U.length||a(4,"unable to allocate buffer space");let D=0,I=0;const z=4*S,H=new Uint8Array(4),K=new Uint8Array(z);let V=_;for(;V>0&&I<C.byteLength;){I+4>C.byteLength&&a(1),H[0]=C[I++],H[1]=C[I++],H[2]=C[I++],H[3]=C[I++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=S)&&a(3,"bad rgbe scanline format");let k=0,nt;for(;k<z&&I<C.byteLength;){nt=C[I++];const pt=nt>128;if(pt&&(nt-=128),(nt===0||k+nt>z)&&a(3,"bad scanline data"),pt){const bt=C[I++];for(let rt=0;rt<nt;rt++)K[k++]=bt}else K.set(C.subarray(I,I+nt),k),k+=nt,I+=nt}const j=S;for(let pt=0;pt<j;pt++){let bt=0;U[D]=K[pt+bt],bt+=S,U[D+1]=K[pt+bt],bt+=S,U[D+2]=K[pt+bt],bt+=S,U[D+3]=K[pt+bt],D+=4}V--}return U},g=function(C,O,_,S){const U=C[O+3],D=Math.pow(2,U-128)/255;_[S+0]=C[O+0]*D,_[S+1]=C[O+1]*D,_[S+2]=C[O+2]*D,_[S+3]=1},v=function(C,O,_,S){const U=C[O+3],D=Math.pow(2,U-128)/255;_[S+0]=qs.toHalfFloat(Math.min(C[O+0]*D,65504)),_[S+1]=qs.toHalfFloat(Math.min(C[O+1]*D,65504)),_[S+2]=qs.toHalfFloat(Math.min(C[O+2]*D,65504)),_[S+3]=qs.toHalfFloat(1)},p=new Uint8Array(t);p.pos=0;const m=f(p),x=m.width,y=m.height,M=d(p.subarray(p.pos),x,y);let R,T,A;switch(this.type){case hn:A=M.length/4;const C=new Float32Array(A*4);for(let _=0;_<A;_++)g(M,_*4,C,_*4);R=C,T=hn;break;case Hn:A=M.length/4;const O=new Uint16Array(A*4);for(let _=0;_<A;_++)v(M,_*4,O,_*4);R=O,T=Hn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:x,height:y,data:R,header:m.string,gamma:m.gamma,exposure:m.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,e,n,s){function r(a,l){switch(a.type){case hn:case Hn:a.colorSpace=Wn,a.minFilter=Fe,a.magFilter=Fe,a.generateMipmaps=!1,a.flipY=!0;break}e&&e(a,l)}return super.load(t,r,n,s)}}function oa(i){const t=globalThis.__NK_OFFLINE_ASSETS__;if(!t)return i;const e=i.replace(/^\.\//,"");return t[e]||i}const Fg=[{id:"kloofendal_48d_partly_cloudy_puresky",peak:609,heading:108,elevation:48,sun:16772045,key:2.72,sky:13624575,ambient:1.05,env:.52,bg:.82,fog:13031917,density:.0022,tint:16775924},{id:"kloofendal_overcast_puresky",peak:595,heading:108,elevation:32,sun:15529215,key:.36,sky:14806271,ambient:1.37,env:.35,bg:.56,fog:11912143,density:.0036,tint:14147816},{id:"qwantani_sunset_puresky",peak:614,heading:32,elevation:6.2,sun:16750934,key:2.35,sky:16768203,ambient:.88,env:.43,bg:.245,fog:15777430,density:.003,tint:16765872}],Eu={value:new ae},Tu={value:1};function Og(i,t,e,n,s,r){let a=0,l,o=-1;const c=i.extensions.has("EXT_color_buffer_float");return async function(h){if(h===o)return;o=h;const f=++a,d=Fg[h];try{const g=await fetch(oa("./assets/sky/"+d.id+".hdr"));if(!g.ok)throw Error("HTTP "+g.status);const v=await g.arrayBuffer();if(f!==a)return;const{data:p,width:m,height:x}=new Ng().setDataType(hn).parse(v),y=new Uint16Array(p.length);for(let C=0;C<p.length;C+=4){const O=Math.min(1,32/Math.max(p[C],p[C+1],p[C+2],.01));for(let _=0;_<3;_++)y[C+_]=qs.toHalfFloat(p[C+_]*O);y[C+3]=15360}const M=new ki(y,m,x,wn,Hn);M.flipY=!0,M.mapping=$r,M.magFilter=M.minFilter=Fe,M.colorSpace=Wn,M.needsUpdate=!0;const R=ta.degToRad(d.heading),T=ta.degToRad(d.elevation),A=R-Math.PI/2+2*Math.PI*(d.peak/1024-.5);r.set(Math.sin(R)*Math.cos(T),Math.sin(T),Math.cos(R)*Math.cos(T)),e.color.setHex(d.sun),e.intensity=d.key,e.shadow.intensity=h===1?.22:1,e.shadow.camera.far=h===2?260:180,e.shadow.camera.updateProjectionMatrix(),n.color.setHex(d.sky),n.intensity=d.ambient,s.position.set(-r.x*300,180,-r.z*300),s.intensity=h===2?.14:.26,t.fog.color.setHex(d.fog),t.fog.density=d.density,t.background=M,t.backgroundIntensity=d.bg,t.backgroundRotation.y=t.environmentRotation.y=A,t.environment=c?M:null,t.environmentIntensity=d.env,Eu.value.setHex(d.tint),Tu.value=[1,.49,.56][h],t.getObjectByName("trackVisual")?.traverse(C=>{C.isMesh&&C.material?.isMeshBasicMaterial&&C.material.vertexColors&&!C.material.map&&C.material.color.setHex([16777215,13950178,16761486][h])}),t.userData.lighting=h,document.querySelectorAll(".sky-status").forEach(C=>C.textContent="赛道光照"),l?.dispose(),l=M,document.querySelectorAll("[data-sky]").forEach(C=>C.setAttribute("aria-pressed",String(+C.dataset.sky===h)))}catch(g){if(f!==a)return;o=-1,console.warn("HDRI loading failed",d.id,g),document.querySelectorAll(".sky-status").forEach(v=>v.textContent="光照加载失败，请重试")}}}function Bg(){const i=new Float64Array(72e3);let t=0,e,n,s=0,r="";const a=()=>{t=s=0,e=void 0};return(l,o,c)=>{if(document.hidden){a();return}if(o){e===void 0?n=c.stepOverflow:t<i.length&&(i[t++]=l-e,s+=l-e),e=l;return}if(t&&c.state==="paused"){const u=i.slice(0,t).sort(),h=(u[t-1>>1]+u[t>>1])/2;r=c.vehicle+" · "+c.view+" · "+(s/1e3).toFixed(1)+" 秒 / "+t+" 帧 · 中位 "+h.toFixed(1)+" ms · P95 "+u[Math.ceil(.95*t)-1].toFixed(1)+" ms · 物理积压 "+(c.stepOverflow-n)+" 次",c.frameReport=r,document.querySelector("#pause .frame-report").textContent=r}a()}}function zg(i,t,e,n,s,r,a){i.shadowMap.enabled=!0,i.shadowMap.type=Bc;const l=a?768:2048;n.castShadow=!0,n.shadow.mapSize.set(l,l),Object.assign(n.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:180}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-16e-5,n.shadow.normalBias=.026,t.add(n.target),e.traverse(c=>{c.isMesh&&(c.receiveShadow=!c.material.isMeshBasicMaterial,c.castShadow=c.isInstancedMesh||/architecture|gantry|fence|pitSteel|hardware|panels|signage|tyre|parts/.test(c.name))});const o=e.userData.aggregate;return function(u,h,f,d){const g=u.position,v=84/l;n.target.position.set(Math.round(g.x/v)*v,Math.round(g.y/v)*v,Math.round(g.z/v)*v),n.position.copy(n.target.position).addScaledVector(s,90),n.castShadow=!!f,o&&(o.value=h&&d?1:0)}}function kg(i,t){const e=[t,...i],n=e.reduce((r,a)=>r.ms<=a.ms?r:a),s=e.slice(0,5);return s.includes(n)||s.push(n),s}let Hg;function Gg(){return Hg??(Hg=new Promise((i,t)=>{const e=indexedDB.open("nk-driving-review",1);e.onupgradeneeded=()=>e.result.createObjectStore("laps"),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("blocked"))}))}function Vg(i,t,e){return new Promise((n,s)=>{const r=i.transaction("laps",e?"readwrite":"readonly"),a=r.objectStore("laps"),l=a.get(t);let o;l.onsuccess=()=>{o=l.result||[],e&&(o=e(o),o.length?a.put(o,t):a.delete(t))},r.oncomplete=()=>n(o),r.onabort=()=>s(r.error)})}function Wg(){const i=new Map;let t=Promise.resolve(),e=!1;function n(s,r){return t=t.then(async()=>{if(!e)try{const a=await Vg(await Gg(),s,r);i.set(s,a)}catch{e=!0}return e&&r&&i.set(s,r(i.get(s)||[])),{laps:i.get(s)||[],offline:e}})}return{read:s=>n(s),save:(s,r)=>n(s,a=>kg(a,r)),erase:s=>n(s,()=>[])}}function Xg(i,t,e,n){const{lane:s,total:r}=i;let a,l,o=0;const c=[];for(const u of t){a=i.nearestIndex(u.x,u.z,a??null);let h=1/0,f;for(let v=-3;v<=2;v++){const p=(a+v+s.length)%s.length,m=s[p],x=s[(p+1)%s.length],y=x.x-m.x,M=x.z-m.z,R=Math.max(0,Math.min(1,((u.x-m.x)*y+(u.z-m.z)*M)/(y*y+M*M||1))),T=(u.x-m.x-R*y)**2+(u.z-m.z-R*M)**2;T<h&&(h=T,f=m.s+R*((p===s.length-1?r:x.s)-m.s))}l??(l=f);const d=f-l,g=d+Math.round((o-d)/r)*r;if(!Number.isFinite(g)||g-o>12||g-o<-5||h>225)return null;o=Math.max(o,g),c.push(Math.min(o,r))}if(Math.abs(o-r)>10)return null;if(c[c.length-1]=r,e){let u=0;for(let h=1;h<=2;h++){u+=n[h-1]/1e3;const f=t.findIndex(g=>g.time>=u),d=(e[h].s-e[0].s+r)%r;if(f<0||Math.abs(c[f]-d)>15)return null}}return c}function Ui(i,t){const{meters:e,data:n}=i;let s=0,r=e.length-1;if(t>=e[r])return n[r];for(;r-s>1;){const o=s+r>>1;e[o]<=t?s=o:r=o}const a=(t-e[s])/(e[r]-e[s]||1),l={};for(const o of["time","speed","x","z"])l[o]=n[s][o]+a*(n[r][o]-n[s][o]);return l}function qg(i,t,e,n){let s=-1;return e.map((r,a)=>{const l=i.meters[r.start];let o=-1,c=25;for(let v=s+1;v<n.length;v++){const p=t.meters[n[v].start]-l;if(p>25)break;Math.abs(p)<c&&(c=Math.abs(p),o=v)}if(o<0)return null;s=o;const u=t.meters[n[o].start],h=Math.min(i.meters.at(-1),Math.max(i.meters[r.end],t.meters[n[o].end])+30,e[a+1]?i.meters[e[a+1].start]:1/0,n[o+1]?t.meters[n[o+1].start]:1/0);if(h<=Math.max(l,u))return null;function f(v){let p=1/0;return v.meters.forEach((m,x)=>{m>=Math.min(l,u)&&m<=h&&(p=Math.min(p,v.data[x].speed))}),p}const d=Math.min(l,u);return{gain:Ui(i,h).time-Ui(t,h).time-(Ui(i,d).time-Ui(t,d).time),brake:l-u,low:f(i),refLow:f(t),exit:h,delta:Ui(i,h).time-Ui(t,h).time}})}const Ks=i=>(i>0?"+":"")+i.toFixed(3)+" s",Yg=i=>Math.floor(i/6e4)+":"+(i%6e4/1e3).toFixed(3).padStart(6,"0");function Kg(i,t){const e=i.querySelector(".trend"),n=i.querySelector("canvas"),s=i.querySelector(".readout"),r=d=>{const g=document.createElement("canvas");return g.width=d.width,g.height=d.height,g.className="marker",d.after(g),g.getContext("2d")},a=r(e),l=r(n);let o,c=-1;function u(d,g,v,p,m){d.beginPath(),d.arc(g,v,m,0,2*Math.PI),d.fillStyle=p,d.fill(),d.lineWidth=3,d.strokeStyle="#071624",d.stroke()}function h(d){if(a.clearRect(0,0,1120,136),l.clearRect(0,0,1120,490),c=d,d<0){s.textContent="拖动曲线查看驾驶数据 · 方向键逐点移动";return}const{data:g,X:v,Y:p,max:m,lap:x,ref:y,axis:M}=o,R=g[d],T=M(d);a.fillStyle="#ffe38e",a.fillRect(T-1.5,0,3,136),u(a,T,116-R.speed*100/m,"#6cbaff",7),u(a,T,116-R.gas*100,"#58e7a0",7),u(a,T,116-R.brake*100,"#ff8659",7);const A=_=>Math.round(Math.abs(_)*100)+"%",C=Math.abs(R.steer)<.005?"回正":(R.steer>0?"右":"左")+A(R.steer);let O=R.time.toFixed(2)+" s　行驶 "+R.distance.toFixed(1)+" m　"+R.speed.toFixed(1)+" km/h　油门 "+A(R.gas)+"　刹车 "+A(R.brake)+"　转向 "+C;if(y){const _=x.meters[d],S=Ui(y,_);O+="　赛道 "+_.toFixed(1)+" m　参考 "+S.speed.toFixed(1)+" km/h　累计 "+Ks(R.time-S.time),!n.hidden&&o.line&&u(l,v(S),p(S),"#d4a2ff",16)}n.hidden||u(l,v(R),p(R),"#ffe38e",11),s.textContent=O}function f(d){t();const g=e.getBoundingClientRect(),v=(d.clientX-g.left)*1120/g.width;let p=0,m=o.data.length-1;for(;m-p>1;){const x=p+m>>1;o.axis(x)<v?p=x:m=x}h(Math.abs(o.axis(p)-v)<Math.abs(o.axis(m)-v)?p:m)}return e.onpointerdown=d=>{!d.isPrimary||d.button!==0||(e.setPointerCapture(d.pointerId),f(d))},e.onpointermove=d=>{e.hasPointerCapture(d.pointerId)&&f(d)},e.onkeydown=d=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(d.key))return;d.preventDefault(),d.stopPropagation(),t();const g=o.data.length-1;h(d.key==="Home"?0:d.key==="End"?g:Math.max(0,Math.min(g,c+(d.key==="ArrowRight"?1:-1))))},d=>{const g=o?.data===d.data;o=d,s.hidden=!d.data.length,h(g?c:-1)}}function $g(i,t,e,n,s){const r=document.createElement("section");r.id="analysis",r.hidden=!0,r.innerHTML=`<div class="trace-head"><strong>驾驶复盘</strong><button class="ghost" id="trace-switch"></button><button class="ghost" id="trace-save">导出 CSV</button></div>
    <div class="archive-tools"><button class="saved"></button><button class="reference"></button></div>
    <div class="archive-note"></div><div class="trace-stats"></div><div class="plot"><canvas width="1120" height="490"></canvas></div>
    <div class="trace-key"></div><div class="plot"><canvas tabindex="0" aria-label="驾驶曲线，左右键逐点定位" class="trend" width="1120" height="136"></canvas></div><div class="readout"></div><div class="trend-key"></div><div class="trace-list"></div>`,document.getElementById("btn-resume").after(r);const a=nt=>r.querySelector(nt),l=a("canvas"),o=l.getContext("2d"),c=a("#trace-switch");let u=[],h=[],f=!1,d=0,g=0,v=!0,p=-1;const m=Wg(),x=Kg(r,()=>{p>=0&&(p=-1,V())});let y=[],M=null,R=null,T=!1,A=0,C=!1,O="";const _=()=>M?.data||(f?h:u),S=()=>y.reduce((nt,j)=>!nt||j.ms<nt.ms?j:nt,null),U=nt=>(nt===S()?"最佳 ":"")+"#"+(y.indexOf(nt)+1)+" "+Yg(nt.ms),D=a(".saved"),I=a(".reference");D.onclick=()=>{M=y[(y.indexOf(M)+1)%y.length],R=M.meters?y.filter(nt=>nt!==M&&nt.meters).sort((nt,j)=>nt.ms-j.ms)[0]:null,p=-1,V()},I.onclick=()=>{const nt=[...y.filter(j=>j!==M&&j.meters),null];R=nt[(nt.indexOf(R)+1)%nt.length],p=-1,V()};function z(){A++,C=!1,M=R=null,y=[],O="",u=[],h=[],f=!1,d=0,v=!0,p=-1}function H(nt,j,pt,bt){if(!t.telemetry)return;const rt=bt.find(Pt=>Pt.type==="lapStart");if(rt){const Pt=bt.find(B=>B.type==="lap");if(Pt&&n())if(!Pt.valid)O="上一圈无效，未存档";else if(!C||v||!u.length)O="上一圈记录不完整或有复位，未存档";else{const B=u.at(-1),{x:Zt,z:Nt}=j.pos,Yt={...B,time:Pt.lapTimeMs/1e3,x:Zt,z:Nt,speed:j.speedKmh,gas:pt.throttle,brake:pt.brake,steer:pt.steer,distance:B.distance+Math.hypot(Zt-B.x,Nt-B.z),split:0,...Fo(j)};B.time>=Yt.time&&u.pop(),u.push(Yt);const Ft={ms:Pt.lapTimeMs,sectors:Pt.sectorsMs,at:Date.now(),data:u,meters:Xg(i,u,s,Pt.sectorsMs)};m.save(e(),Ft),O=Ft.meters?"上一圈已收录":"上一圈已收录，赛道进度异常，无法对比"}h=u,u=[],v=!0,C=n(),g=rt.time,d=0}if(nt<d&&!v)return;!u.length&&!rt&&(g=nt),d=nt+.05-1e-6;const{x:Y,z:ct}=j.pos,ut=u.at(-1),Tt=i.nearestIndex(Y,ct),ft=i.lane[Tt],At=i.tangents[Tt],Xt=v||!ut?0:Math.hypot(ut.x-Y,ut.z-ct);u.push({time:rt?0:nt-g,x:Y,z:ct,speed:j.speedKmh,gas:pt.throttle,brake:pt.brake,steer:pt.steer,distance:(ut?.distance||0)+Xt,offset:(Y-ft.x)*At.z-(ct-ft.z)*At.x,split:+v,...Fo(j)}),v=!1,u.length>=12e3&&(C=!1,u.splice(0,3e3),u[0].split=1)}const K=nt=>Math.round(nt);function V(){const nt=_(),j=t.brakePoints?No(nt):[],pt=t.racingLine,bt=nt.at(-1);D.hidden=!y.length,D.textContent=M?"有效圈 "+U(M)+" ↻":"有效圈 · "+y.length+" 圈",I.hidden=!M?.meters||!y.some(Rt=>Rt!==M&&Rt.meters),I.textContent=R?"参考 "+U(R)+" ↻":"选择参考圈",c.hidden=!h.length&&!M,a(".archive-note").textContent=(T?"存储不可用 · 仅本次会话　":"")+(M?new Date(M.at).toLocaleString()+" · #1 为最近圈"+(M.meters?R?"　全圈 "+Ks((M.ms-R.ms)/1e3)+" · 负值更快　"+M.sectors.map((Rt,Mt)=>"S"+(Mt+1)+" "+Ks((Rt-R.sectors[Mt])/1e3)).join("　"):"":" · 进度异常，无法对比"):O||"单人计时 · 完整记录且无复位的有效圈自动保存，保留最快和最近五圈"),c.textContent=M?"返回实时段":f?"查看当前段":"查看上一段",a("#trace-save").disabled=!bt,a(".trace-stats").textContent=bt?(M?"存档圈":f?"上一段":"当前段")+"　"+(bt.time-nt[0].time).toFixed(1)+" 秒　"+K(bt.distance-nt[0].distance)+" m　最高 "+K(Math.max(...nt.map(Rt=>Rt.speed)))+" km/h"+(pt?"　平均偏离中心 "+(nt.reduce((Rt,Mt)=>Rt+Math.abs(Mt.offset),0)/nt.length).toFixed(2)+" m":""):"开始驾驶后记录数据，过起终点自动分段。",l.hidden=!bt||!(pt||t.brakePoints),a(".trace-key").textContent=l.hidden?"":"灰色 · 赛道中心"+(pt?"　青色 · 实际走线":"")+(t.brakePoints?"　红色 · 制动区间　数字 · 起刹点":""),R&&pt&&!l.hidden&&(a(".trace-key").textContent+="　紫色 · 参考圈");const rt=a(".trend"),Y={data:nt,lap:M,ref:R,line:pt};if(rt.hidden=!bt,a(".trend-key").textContent=bt?"蓝色 · 速度　绿色 · 油门　橙色 · 刹车"+(R?"　紫色 · 参考速度　横轴 · 赛道距离":"　横轴 · 时间"):"",bt){const Rt=rt.getContext("2d");Rt.clearRect(0,0,1120,136);const Mt=Math.max(10,Math.ceil(Math.max(...nt.map(W=>W.speed),...(R?.data||[]).map(W=>W.speed))/10)*10),L=nt[0].time,b=Math.max(bt.time-L,.01);Y.max=Mt,Y.axis=W=>120+980*(R?M.meters[W]/i.total:(nt[W].time-L)/b),R&&(Rt.beginPath(),R.data.forEach((W,it)=>Rt.lineTo(120+980*R.meters[it]/i.total,116-W.speed*100/Mt)),Rt.strokeStyle="#d4a2ff",Rt.lineWidth=3,Rt.stroke()),Rt.font="20px monospace",Rt.fillStyle="#abc0d6",Rt.fillText(Mt+" km/h",10,27),Rt.fillText("0",10,116);for(const W of[16,66,116])Rt.fillStyle="#32445b",Rt.fillRect(120,W,980,1);for(const[W,it,ot]of[["gas","#58e7a0",1],["brake","#ff8659",1],["speed","#6cbaff",Mt]]){Rt.beginPath();for(const[st,Dt]of nt.entries()){const gt=Y.axis(st),wt=116-Dt[W]*100/ot;Dt.split?Rt.moveTo(gt,wt):Rt.lineTo(gt,wt)}Rt.strokeStyle=it,Rt.lineWidth=3,Rt.stroke()}}const ct=a(".trace-list"),ut=[...ct.children];if(ct.replaceChildren(),l.hidden){x(Y);return}const Tt=j[p]?.from,{minX:ft,maxX:At,minZ:Xt,maxZ:Pt}=i.bounds,B=Tt?9:Math.min(1020/(Pt-Xt),410/(At-ft)),Zt=Rt=>560-(Rt.z-(Tt?.z??(Xt+Pt)/2))*B,Nt=Rt=>245+(Rt.x-(Tt?.x??(ft+At)/2))*B;x({...Y,X:Zt,Y:Nt}),o.clearRect(0,0,1120,490),o.lineJoin=o.lineCap="round";function Yt(Rt,Mt,L){o.beginPath();let b=!1;for(const W of Rt)!b||W.split?o.moveTo(Zt(W),Nt(W)):o.lineTo(Zt(W),Nt(W)),b=!0;o.strokeStyle=Mt,o.lineWidth=L,o.stroke()}if(Yt([...i.lane,i.lane[0]],"#465972",Tt?12:9),pt&&R&&Yt(R.data,"#d4a2ff",5),pt&&Yt(nt,"#42e6da",4),t.brakePoints){for(const{start:Rt,end:Mt}of j)Yt(nt.slice(Rt,Mt+1),"#ff745d",6);j.length||(ct.textContent="暂无刹车点 · 车速超过 3 km/h 且制动达到 12% 时标记")}const Ft=R?qg(M,R,j,No(R.data)):[];R&&j.length&&(a(".trace-key").textContent+="　出弯估算至双方松刹后 30 m，最迟到下一起刹点"),j.forEach(({from:Rt,to:Mt,status:L},b)=>{const W=Zt(Rt),it=Nt(Rt);o.fillStyle="#ff745d",o.beginPath(),o.arc(W,it,16,0,Math.PI*2),o.fill(),o.fillStyle="#101a26",o.font="bold 21px sans-serif",o.textAlign="center",o.fillText(b+1,W,it+7);const ot=ut[b]||document.createElement("button");ot.textContent=(p===b?"返回全图":"B"+(b+1))+"　"+K(Rt.distance)+" m　"+K(Rt.speed)+" → "+K(Mt.speed)+" km/h　制动 "+(Mt.distance-Rt.distance).toFixed(1)+" m"+(L==="open"?" · 未松刹":L==="split"?" · 复位截断":"")+(pt?"　起刹偏移 "+Math.abs(Rt.offset).toFixed(1)+" m":"");const st=Ft[b];R&&(ot.textContent+=st?"　"+(Math.abs(st.brake)<.05?"同步起刹":(st.brake<0?"早刹 ":"晚刹 ")+Math.abs(st.brake).toFixed(1)+" m")+"　弯段最低 "+st.low.toFixed(1)+" / "+st.refLow.toFixed(1)+" km/h　弯段 "+Ks(st.gain)+"　出弯累计 "+Ks(st.delta):"　无匹配制动段"),ot.onclick=()=>{p=p===b?-1:b,V(),l.scrollIntoView({block:"nearest"})},ct.append(ot)})}c.onclick=()=>{f=M?!1:!f,M=R=null,p=-1,V()},a("#trace-save").onclick=()=>{const nt=_();if(!nt.length)return;const j=Zg(nt),pt=document.createElement("a");pt.href=URL.createObjectURL(new Blob([j.join(`\r
`)],{type:"text/csv"})),pt.download="kart-"+Date.now()+".csv",pt.click(),setTimeout(()=>URL.revokeObjectURL(pt.href),1e4)};function k(){t.telemetry||z(),r.hidden=!t.telemetry,f=!1,p=-1,M=R=null,y=[];const nt=++A;r.hidden?(a(".trace-list").replaceChildren(),a("#trace-save").disabled=!0):(V(),m.read(e()).then(j=>{nt!==A||document.getElementById("pause").classList.contains("hidden")||(y=j.laps,T=j.offline,V())}))}return document.getElementById("pause").addEventListener("input",k),{record:H,clear:z,refresh:k,split(){v=!0,C=!1},erase(){O="",m.erase(e()),k()}}}function No(i){const t=[];let e;return i.forEach((n,s)=>{e&&(n.split||n.brake<.05)&&(e.status=n.split?"split":"released",e=null),!e&&n.brake>=.12&&n.speed>3&&(e={start:s,from:n,status:"open"},t.push(e)),e&&(e.end=s,e.to=n)}),t}function Fo(i){return{rpm:i.rpm,gear:i.gear,long_g:i.longG,lat_g:i.latG,yaw_rad_s:i.yawRate,wheel_angle_rad:i.wheelAngle,front_slip_rad:i.frontSlip,rear_slip_rad:i.rearSlip,front_ay_mps2:i.frontAy,rear_ay_mps2:i.rearAy,front_scale:i.frontScale,rear_scale:i.rearScale,front_demand:i.frontDemand,rear_demand:i.rearDemand,left_slip:i.rearLeftSlip,right_slip:i.rearRightSlip,unload:i.unload,axle_drag_mps2:i.axleDrag,axle_speed_mps:i.axleSpeed}}function Zg(i){const t=Array(i.length).fill("0,");No(i).forEach(({start:r,end:a,status:l},o)=>t.fill(o+1+","+l,r,a+1));const e=["time","x","z","speed","gas","brake","steer","distance","offset","split"],n=Object.keys(Fo({})),s=[...e,...n];return["time_s,x_m,z_m,speed_kmh,throttle,brake,steer,distance_m,offset_m,segment_start,"+n.join(",")+",brake_zone,zone_status",...i.map((r,a)=>s.map(l=>Number.isFinite(r[l])?r[l].toFixed(6):"").join(",")+","+t[a])]}function Jg(){const t=new Float32Array(384e3),e=2*Math.PI,n=u=>440*2**((u-69)/12);let s=51;const r=()=>(s=Math.imul(s,1664525)+1013904223|0)/2147483648;function a(u,h,f){const d=Math.round(u*24e3/8);for(let g=0;g<h*24e3;g++){const v=g/24e3;t[(d+g)%t.length]+=f(v)*Math.min(1,(h-v)*70)}}function l(u,h,f,d,g){const v=e*n(h);a(u,f,p=>{const m=v*p;return d*Math.min(1,p*180)*Math.exp(-p*g)*(Math.sin(m)+.34*Math.sin(2.004*m)+.15*Math.sin(3*m)*Math.exp(-9*p))})}const o=[[38,53,57,60,64],[34,53,57,62,65],[41,53,57,60,67],[36,52,55,60,62]],c=[[69,72,76,74],[69,65,62,69],[72,76,79,76],[74,72,67,64],[69,72,77,76],[74,69,65,62],[67,69,72,76],[74,67,64,69]];for(let u=0;u<8;u++){const h=u*16,[f,...d]=o[u%4];for(const g of[0,4,8,12])a(h+g,.33,v=>.48*Math.exp(-13*v)*Math.sin(e*(49*v+1.45*(1-Math.exp(-44*v))))),(g===4||g===12)&&a(h+g,.18,v=>Math.exp(-21*v)*(.24*r()+.09*Math.sin(e*184*v)));for(let g=0;g<16;g+=2){let v=0;a(h+g,.09,p=>{const m=r(),x=m-v;return v=m,x*(g%4?.073:.026)*Math.exp(-49*p)})}for(const g of[0,3,6,8,10,14])l(h+g,f+(g===10?12:0),g===0?.32:.21,.24,4);for(const g of d)l(h+.5,g,1.65,.058,2.4),l(h+9,g,.69,.045,4);c[u].forEach((g,v)=>{const p=h+[2,5,8,14][v];l(p,g,.63,.135,6),l(p+3,g,.52,.042,7)})}return{rate:24e3,data:t}}function jg(){const i=document.getElementById("music-switch"),t=document.getElementById("start"),e=window.AudioContext||window.webkitAudioContext;if(!e){i.hidden=!0;return}let n=!0,s,r,a,l;try{n=localStorage.getItem("nk.garage.music")!=="off"}catch{}function o(){i.textContent=n?"音乐关闭":"音乐开启",i.setAttribute("aria-pressed",String(n))}function c(){if(clearTimeout(a),!(n&&!document.hidden&&!t.classList.contains("hidden"))){s&&(r.gain.setTargetAtTime(0,s.currentTime,.055),a=setTimeout(()=>s.suspend().catch(()=>{}),340)),o();return}if(!s){s=new e,s.onstatechange=o,r=s.createGain(),r.gain.value=0,r.connect(s.destination),l=s.createBufferSource();const{rate:f,data:d}=Jg();l.buffer=s.createBuffer(1,d.length,f),l.buffer.getChannelData(0).set(d),l.loop=!0,l.connect(r),l.start()}s.state!=="running"&&s.resume().catch(o),r.gain.setTargetAtTime(.32,s.currentTime,.12),o()}i.onclick=()=>{n=!n;try{localStorage.setItem("nk.garage.music",n?"on":"off")}catch{}c()};function u(h){n&&s?.state!=="running"&&!i.contains(h.target)&&c()}return t.addEventListener("pointerup",u,!0),t.addEventListener("click",u,!0),document.addEventListener("keydown",h=>{t.classList.contains("hidden")||u(h)},!0),document.addEventListener("visibilitychange",c),new MutationObserver(c).observe(t,{attributes:!0,attributeFilter:["class"]}),c(),c}function Au(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Ve;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}o.setIndex(h)}for(const u in r){const h=hc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);const g=hc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(g)}}return o}function hc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),l=new Te(a,e,n);let o=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=o/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const v=u.getComponent(f,g);l.setComponent(f+h,g,v)}}else a.set(u.array,o);o+=u.count*e}return s!==void 0&&(l.gpuType=s),l}const Ce=X,Ru=new Ce(0,1,0),Cn=1581101,mi=3622490,on=856859,Fn=15725558,Vs=14631985,$e=(i,t,e,n,s,r)=>new zi(1,12,8).scale(n,s,r).translate(i,t,e);function Ue(i,t=20,e=0,n=Math.PI*2,s=null){const r=[],a=[],l=n-e>6.28,o=l?t:t+1;i.forEach(([u,h,f,d=0],g)=>{for(let v=0;v<o;v++){const p=e+(n-e)*v/t;if(r.push(h*Math.sin(p),u+(s?s(p):0),d+f*Math.cos(p)),g&&v<t){const m=(g-1)*o+v,x=(g-1)*o+(v+1)%o;a.push(m,x,m+o,x,x+o,m+o)}}});const c=new Ve;return c.setAttribute("position",new Se(r,3)),c.setIndex(a),c.computeVertexNormals(),c}function gi(i,t,e,n=e){const s=t.clone().sub(i),r=i.clone().lerp(t,.5);return new bs(e,s.length(),3,10).scale(1,1,n/e).applyQuaternion(new Mi().setFromUnitVectors(Ru,s.normalize())).translate(r.x,r.y,r.z)}function Pi(i,t,e,n){const s=n.map(([a,l])=>{a.deleteAttribute("uv");const o=new ae(l),c=new Te(new Float32Array(a.attributes.position.count*3),3);for(let u=0;u<c.count;u++)c.setXYZ(u,o.r,o.g,o.b);return a.setAttribute("color",c)}),r=new oe(Au(s),e);return r.name=t,i.add(r),r}function Qg(i){const t=new Le;t.name="driver";const e=new Gn({vertexColors:!0,roughness:.83}),n=new Gn({vertexColors:!0,roughness:.29,metalness:.09}),s=[[Ue([[.12,.1,.07,-.24],[.2,.155,.112,-.245],[.32,.132,.102,-.27],[.43,.153,.104,-.275],[.522,.194,.108,-.267],[.558,.181,.1,-.264],[.588,.099,.085,-.258],[.59,.05,.05,-.258]]),Cn],[Ue([[.36,.143,.111,-.272],[.43,.16,.111,-.275],[.496,.183,.113,-.27]],20),mi],[Ue([[.5,.19,.114,-.27],[.532,.197,.114,-.267],[.556,.186,.106,-.264],[.576,.14,.088,-.261]],20),Fn],[Ue([[.471,.178,.116,-.27],[.492,.187,.116,-.27]],20),Vs],[Ue([[.27,.152,.113,-.257],[.311,.145,.11,-.269]]),on],[$e(0,.59,-.25,.092,.084,.085),on],[Ue([[.556,.138,.107,-.258],[.575,.126,.103,-.257],[.605,.102,.093,-.247]]),Cn],[gi(new Ce(0,.325,-.166),new Ce(0,.51,-.151),.0055),on],[gi(new Ce(0,.509,-.15),new Ce(0,.554,-.152),.004),mi],[Ue([[.6,.106,.096,-.247],[.61,.099,.091,-.247]]),Fn]];for(const x of[-1,1]){const y=new Ce(.101*x,.184,-.213),M=new Ce(.175*x,.321,.113),R=new Ce(.187*x,.135,.48);s.push([gi(y,M,.081),Cn],[gi(M,R,.055,.061),mi],[$e(M.x,.326,.124,.08,.066,.081),on],[gi(new Ce(.175*x,.229,-.16),new Ce(.248*x,.343,.105),.011),Fn],[gi(new Ce(.24*x,.299,.12),new Ce(.242*x,.161,.458),.008),Vs],[Ue([[.062,.043,.088],[.072,.053,.1],[.098,.058,.095],[.145,.052,.082],[.192,.048,.048],[.213,.035,.038]],12).rotateX(-.55).translate(R.x,.033,.556),on],[$e(R.x,.18,.51,.054,.024,.044),Vs],[$e(R.x,.188,.533,.052,.018,.024),Fn],[gi(new Ce(.118*x,.362,-.206),new Ce(.135*x,.477,-.195),.006),Cn],[gi(new Ce(.117*x,.36,-.336),new Ce(.142*x,.489,-.343),.005),Cn],[$e(x*.184,.516,-.251,.071,.071,.079),Cn],[$e(x*.18,.554,-.253,.065,.037,.074),Fn])}Pi(t,"suit",e,s);const r=new Le;r.name="helmet",r.position.set(0,.733,-.243),t.add(r);const a=[[-.136,.064,.083,.012],[-.127,.104,.123,.02],[-.087,.122,.152,.027],[-.035,.13,.15,.016],[.036,.133,.149,.004],[.084,.12,.132,.001],[.118,.091,.099,0],[.138,.052,.059,0],[.146,.001,.001,0]];function l(x,y,M,R=()=>0,T=.0018){const A=Math.max(8,Math.ceil((M-y)*10)),C=Ue(x.map(_=>[_,1,1]),A,y,M,R),O=C.attributes.position;for(let _=0;_<O.count;_++){const S=O.getY(_),U=a.findIndex(K=>K[0]>=S),D=a[U-1],I=a[U],z=(S-D[0])/(I[0]-D[0]),H=K=>D[K]+(I[K]-D[K])*z;O.setXYZ(_,O.getX(_)*(H(1)+T),S,O.getZ(_)*(H(2)+T)+H(3))}return C.computeVertexNormals(),C}const o=[[Ue(a,48),Fn],[Ue([[-.146,.067,.088,.012],[-.137,.093,.11,.018],[-.121,.111,.134,.02]],36),on],[Ue([[-.059,.13,.157,.021],[-.043,.134,.156,.016],[.052,.137,.151,.002],[.064,.132,.147,.002]],32,-1.47,1.47),on],[l([-.107,-.091,-.077],-.305,.305),on],[l([-.099,-.095],-.237,.237,void 0,.0035),mi],[l([-.088,-.084],-.244,.244,void 0,.0035),mi],[l([.058,.066,.074],-1.27,1.27,void 0,.003),Cn],[Ue([[.042,.136,.154,.002],[.063,.14,.165,.002],[.068,.128,.145,.002]],16,2.14,4.14),on]];for(const x of[-1,1])o.push([$e(.131*x,.004,.021,.011,.029,.03),on],[$e(.141*x,.004,.021,.006,.014,.014),mi],[$e(.145*x,.004,.021,.004,.006,.006),Fn],[$e(.057*x,.103,.08,.018,.009,.027),on],[l([-.065,-.061],x*.8-.112,x*.8+.112),Cn],[$e(.05*x,.024,-.135,.02,.007,.012),on]);Pi(r,"helmetShell",n,o);const c=new Gn({color:16759332,vertexColors:!0,roughness:.32,metalness:.1}),u=x=>.02*Math.cos(2*x),h=[.073,.084,.093,.107,.118,.125,.138,.145];Pi(r,"helmetLivery",c,[[l([-.068,-.057,-.044],1.49,4.793,u),16777215],[l([-.038,-.03],1.49,4.793,u),16777215],[l(h,-.25,.25),16777215],[l(h,Math.PI-.25,Math.PI+.25),16777215],[l([-.118,-.108],-1.12,1.12),16777215]]);const f=Ue([[-.043,.135,.162,.015],[-.026,.139,.166,.012],[.035,.14,.162,.006],[.05,.136,.156,.005]],32,-1.31,1.31),d=new Gn({vertexColors:!0,roughness:.16,metalness:.1}),g=Pi(r,"visor",d,[[f,16777215]]),v=g.geometry.attributes.color,p=g.geometry.attributes.position,m=[1122871,2506329,6721961,2439501].map(x=>new ae(x));for(let x=0;x<v.count;x++){const y=m[Math.floor(x/33)],M=1-.6*Math.abs(p.getX(x))/.14;v.setXYZ(x,y.r*M,y.g*M,y.b*M)}for(const x of[-1,1])Pi(t,"upper"+x,e,[[Ue([[-.14,.033,.031],[0,.068,.068],[.35,.065,.067],[.9,.05,.053],[1.14,.024,.024]],12),Cn],[Ue([[.18,.069,.069],[.34,.068,.069]],12),Fn],[Ue([[.39,.067,.068],[.47,.066,.068]],12),Vs]]),Pi(t,"lower"+x,e,[[$e(0,0,0,.056,.195,.056),Cn],[Ue([[-.1,.042,.042],[.07,.055,.055],[.35,.052,.052],[1,.035,.035]],12),mi],[Ue([[.29,.055,.055],[.325,.055,.055]],12),Cn],[Ue([[.66,.046,.046],[.88,.041,.041]],12),on],[Ue([[.75,.045,.045],[.8,.044,.044]],12),Fn]]),Pi(t,"glove"+x,e,[[$e(0,0,0,.048,.067,.048),on],[$e(x*.014,.005,-.018,.04,.05,.036),Fn],[$e(-x*.033,.016,-.024,.024,.04,.022),Cn],[$e(0,.046,.007,.041,.022,.038),Vs],...[-.032,-.01,.012,.034].map(y=>[$e(-x*.012,y,.029,.035,.012,.024),mi])]);return t}function Cu(i,t){const e=new Ce().fromArray(t.parts.find(h=>h.name==="steer").pivot),n=new Ce().fromArray(t.steer.axis).normalize(),s=ta.degToRad(t.steer.maxDeg),r=i.getObjectByName("helmet"),a=new Ce,l=new Ce,o=new Ce,c=[-1,1].map(h=>({s:h,shoulder:new Ce(.189*h,.518,-.25),grip:e.y>.36?new Ce(.155*h,.043,-.052):new Ce(.137*h,.192,-.222),glove:i.getObjectByName("glove"+h),upper:i.getObjectByName("upper"+h),lower:i.getObjectByName("lower"+h)}));function u(h,f,d){a.subVectors(d,f),h.position.copy(f),h.scale.y=a.length(),h.quaternion.setFromUnitVectors(Ru,a.normalize())}return(h,f)=>{r.rotation.set(.045-.061*(f?.longG||0),-h*.23,h*.09+.05*(f?.latG||0),"YXZ");for(const{s:d,shoulder:g,grip:v,glove:p,upper:m,lower:x}of c){p.quaternion.setFromAxisAngle(n,h*s);const y=p.position.copy(v).applyQuaternion(p.quaternion).add(e);a.subVectors(y,g);const M=a.length()*.5;a.normalize(),l.set(d*.6,-1,-.15),l.addScaledVector(a,-l.dot(a)).normalize(),o.lerpVectors(g,y,.5).addScaledVector(l,Math.sqrt(Math.max(.001,.278**2-M**2))),u(m,g,o),u(x,o,y)}}}function dc(i,t){const e=i.geometry,n=e.attributes.position,s=new Map,r=new X,a=new ge,l=new ri,o=i.isInstancedMesh,c=o?i.count:(e.index?.count??n.count)/3;if(o&&c<100){i.computeBoundingSphere(),i.frustumCulled=!0;return}for(let h=0;h<c;h++){const f=e.index?e.index.array[3*h]:3*h;o?(i.getMatrixAt(h,a),l.copy(e.boundingBox).applyMatrix4(a).getCenter(r)):r.fromBufferAttribute(n,f);const d=Math.floor(r.x/t)*1e3+Math.floor(r.z/t);s.has(d)||s.set(d,{ids:[],bounds:new ri});const{ids:g,bounds:v}=s.get(d);if(o)g.push(h),v.union(l);else for(let p=0;p<3;p++){const m=e.index?e.index.array[h*3+p]:h*3+p;g.push(m),v.expandByPoint(r.fromBufferAttribute(n,m))}}const u=i.parent;u.remove(i);for(const{ids:h,bounds:f}of s.values()){const d=new Ve;for(const[p,m]of Object.entries(e.attributes))m.isInstancedBufferAttribute||d.setAttribute(p,m);const g=f.getBoundingSphere(new Cs);let v;if(o){d.setIndex(e.index),v=new vu(d,i.material,h.length);const p=new Ss(new Float32Array(h.length*2),2),m=new Ss(new Float32Array(h.length*2),2),x=e.attributes.bakeAddress;h.forEach((y,M)=>{i.getMatrixAt(y,a),v.setMatrixAt(M,a),p.copyAt(M,e.attributes.uvOffset,y),x&&m.setXY(M,x.getX(0)+y*n.count,0)}),d.setAttribute("uvOffset",p),x&&d.setAttribute("bakeAddress",m),v.boundingSphere=g}else{const p=new Map,m=new Uint32Array(h.length);for(let x=0;x<h.length;x++){const y=h[x];p.has(y)||p.set(y,p.size),m[x]=p.get(y)}for(const[x,y]of Object.entries(e.attributes)){const M=new y.array.constructor(p.size*y.itemSize);for(const[R,T]of p)for(let A=0;A<y.itemSize;A++)M[T*y.itemSize+A]=y.array[R*y.itemSize+A];d.setAttribute(x,new Te(M,y.itemSize,y.normalized))}d.setIndex(new Te(m,1)),d.boundingSphere=g,v=new oe(d,i.material)}v.name=i.name,v.matrixAutoUpdate=!1,u.add(v)}}function tv(i){for(const t of[...i.children])t.isInstancedMesh?dc(t,60):t.isMesh&&/^(vis_(road|outer|runoff|white|kerb|fence)|grass)$/.test(t.name)&&dc(t,68)}async function ev(i){const t=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),e=new Uint8Array(await new Response(t).arrayBuffer()),n=4+new DataView(e.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,n)));return(r,a)=>{const[l,o]=s[r]||[];if(o!==a||n+l+o*3>e.length)throw Error("Light mismatch: "+r);return e.subarray(n+l,n+l+o*3)}}function fc(i,t,e){const n=i.onBeforeCompile,s=i.customProgramCacheKey(),r=t==="architecture",a=["grid","road","outer","kerb","verge","runoff","apron","staging","white","yellow"].includes(t);i.customProgramCacheKey=()=>"cycles-"+t+"-"+s,i.onBeforeCompile=(l,o)=>{n.call(i,l,o),l.uniforms.nkTint=Eu,l.uniforms.nkWeight=Tu;const c=se.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );","vec2 edge=abs(shadowCoord.xy-.5); return mix(1.,shadow,shadowIntensity*(1.-smoothstep(.39,.495,max(edge.x,edge.y))));");l.fragmentShader=l.fragmentShader.replace("#include <shadowmap_pars_fragment>",c);let u="attribute vec3 baked;";r&&(u+=" attribute float pane; varying float vPane;");let h="vBake=baked*(255.0/64.0);";r&&(h+="vPane=pane;"),e&&(l.uniforms.tireBake={value:e},u="uniform highp sampler2D tireBake; attribute vec2 bakeAddress;",h=`
        int slot=int(bakeAddress.x)+gl_InstanceID*int(bakeAddress.y)+gl_VertexID;
        vBake=texelFetch(tireBake,ivec2(slot%1024,slot/1024),0).rgb*(255.0/64.0);
      `),l.vertexShader=u+` varying vec3 vBake; varying float vAltitude;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+h+`
vAltitude=position.y;`);const f=r?`
      vec3 paint=diffuseColor.rgb;
      vec3 wall=paint*(vec3(.31,.315,.32)+.89*vBake);
      float skyBand=smoothstep(11.85,14.7,vAltitude);
      vec3 paneTint=mix(vec3(.04,.069,.082),vec3(.076,.118,.145),skyBand);
      vec3 windowColor=paneTint*(.93+.14*clamp(vBake,0.,1.))+.085*paint;
      outgoingLight=mix(wall,windowColor,vPane)*nkTint;`:`
      vec3 fixedDiffuse=diffuseColor.rgb*(${a?".11":".28"}+vBake*1.04);
      outgoingLight=mix(totalDiffuse,fixedDiffuse*nkTint,(1.-${a?".36":".23"})*nkWeight)+totalSpecular*${a?".67":".28"}+totalEmissiveRadiance;`;l.fragmentShader=`uniform vec3 nkTint; uniform float nkWeight;
`+(r?"varying float vPane;":"")+`varying vec3 vBake; varying float vAltitude;
`+l.fragmentShader.replace("#include <opaque_fragment>",f+`
#include <opaque_fragment>`)}}function nv(i,t){const e={trees:"Orchard",perimeter:"Low tree line",pitSteel:"Pit terraces and back straight"},n=[];let s=0;i.traverse(o=>{if(!o.isMesh)return;const c=e[o.name]||o.name.replace(/^vis_/,"");if(!c||c==="foliage")return;const u=o.geometry.attributes.position.count,h=t(c,u*(o.isInstancedMesh?o.count:1));n.push({mesh:o,name:c,size:u,rgb:h}),o.isInstancedMesh&&(s+=h.length/3)});const r=new Uint8Array(4096*Math.ceil(s/1024)),a=new ki(r,1024,r.length/4096);let l=0;for(const{mesh:o,name:c,size:u,rgb:h}of n){const f=o.geometry;if(o.isInstancedMesh){const d=new Ss(new Float32Array([l,u]),2,!1,o.count);f.setAttribute("bakeAddress",d);for(let g=0;g<h.length;g+=3,l++)r[l*4]=h[g],r[l*4+1]=h[g+1],r[l*4+2]=h[g+2];o.material.userData.cycles||(fc(o.material,"tyre",a),o.material.userData.cycles=!0)}else if(e[o.name]){const d=f.attributes.color;for(let g=0;g<h.length;g++)d.array[g]*=.88+.46*h[g]/64;d.needsUpdate=!0}else{if(f.setAttribute("baked",new Te(h,3,!0)),c==="architecture"){const{uv:d,position:g}=f.attributes,v=new Float32Array(u),p=o.material.map;for(let m=0;m<u;m++){const x=d.getX(m)*p.repeat.x+p.offset.x,y=d.getY(m)*p.repeat.y+p.offset.y;x>.51&&x<.74&&y>.5&&y<.75&&g.getY(m)>11.6&&(v[m]=1)}f.setAttribute("pane",new Te(v,1))}fc(o.material,c)}}a.needsUpdate=!0}async function iv(i){const t=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),e=await new Response(t).arrayBuffer(),n=new DataView(e);let s=0;const r=new Le;for(const a of["trees","perimeter","pitSteel"]){const l=n.getUint32(s,!0),o=n.getUint32(s+4,!0);s+=8;const c=new Float32Array(l*3),u=new Float32Array(l*3);for(let g=0;g<c.length;g++,s+=2)c[g]=n.getInt16(s,!0)/96;for(let g=0;g<u.length;g++)u[g]=(n.getUint8(s++)/255)**2;const h=new Ve;h.setAttribute("position",new Te(c,3)),h.setAttribute("color",new Te(u,3)),h.setIndex(new Te(new Uint32Array(e.slice(s,s+o*4)),1)),s+=o*4;const f=a==="pitSteel"?new Ls({vertexColors:!0,side:cn}):av(),d=new oe(h,f);a==="trees"&&r.add(ov(c,u,f)),d.name=a,r.add(d)}if(e.byteLength-s!==1024*2048)throw Error("Invalid landscape mask");return{group:r,shade:new Uint8Array(e,s)}}function sv(i){let t=147;const e=()=>((t=Math.imul(1664525,t)+1013904223|0)>>>0)/4294967296,n=[],s=[],r=new X,a=r.clone(),l=r.clone(),o=r.clone(),c=i.attributes.position,u=i.index.array;for(let f=0;f<u.length;f+=3){r.fromBufferAttribute(c,u[f]),a.fromBufferAttribute(c,u[f+1]).sub(r),l.fromBufferAttribute(c,u[f+2]).sub(r);const d=Math.floor(Math.abs(o.crossVectors(a,l).y)*.62+e());for(let g=0;g<d;g++){let v=e(),p=e();v+p>1&&(v=1-v,p=1-p),o.copy(r).addScaledVector(a,v).addScaledVector(l,p);const m=.034+e()**2*.135,x=e();for(let y=0;y<3;y++){const M=e()*6.28,R=Math.cos(M)*.021,T=Math.sin(M)*.021;n.push(o.x-R,o.y-.012,o.z-T,o.x+R,o.y-.012,o.z+T,o.x+T*3,o.y+m,o.z-R*3),s.push(.046,.074,.017,.046,.074,.017,.14+.23*x,.24+.12*x,.054+.055*x)}}}const h=new Ve;return h.setAttribute("position",new Se(n,3)),h.setAttribute("color",new Se(s,3)),new oe(h,new Ls({vertexColors:!0,side:cn}))}function rv(i,t){const e=t||new Uint8Array(2097152),n=new X,s=new ge;for(const a of i){const l=a.geometry.boundingBox;for(let o=0;o<a.count;o++){a.getMatrixAt(o,s),l.getCenter(n).applyMatrix4(s);const c=(n.x+144)*4-.5,u=(n.z+288)*4-.5;for(let h=Math.floor(u)-4;h<=u+4;h++)for(let f=Math.floor(c)-4;f<=c+4;f++){if(f<0||f>=1024||h<0||h>=2048)continue;const d=(c-f)**2+(u-h)**2,g=h*1024+f;e[g]=Math.max(e[g],Math.round(245*Math.exp(-d*.27)))}}}const r=new ki(e,1024,2048,Ts);return r.magFilter=r.minFilter=Fe,r.needsUpdate=!0,r}function av(){const i=new Ls({vertexColors:!0,side:cn}),t=new Uint8Array(256*256);let e=502;for(let s=0;s<t.length;s++)e=Math.imul(e,1664525)+1013904223>>>0,t[s]=e>>>24;const n=new ki(t,256,256,Ts);return n.wrapS=n.wrapT=Vn,n.generateMipmaps=!0,n.magFilter=Fe,n.minFilter=kn,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.leafNoise={value:n},s.vertexShader=`varying vec3 forestPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 forestPos=position;`),s.fragmentShader=`varying vec3 forestPos; uniform sampler2D leafNoise;
`+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 st=vec2(forestPos.x+.68*forestPos.z,forestPos.y-.31*forestPos.z);
      float light=texture2D(leafNoise,st*.009).r-.5;
      vec2 alt=vec2(forestPos.z-.41*forestPos.x,forestPos.y+.57*forestPos.x);
      light+=.87*(texture2D(leafNoise,alt*.024).r-.5);
      light+=.92*(texture2D(leafNoise,st*.067).r-.5);
      light+=.63*(texture2D(leafNoise,alt*.147).r-.5);
      diffuseColor.rgb*=vec3(1.01,.92,.99)*clamp(1.+1.11*light,.32,1.94);
    `)},i}function ov(i,t,e){const n=[],s=[];let r=141;const a=()=>((r=Math.imul(r,1664525)+1013904223|0)>>>0)/4294967296;for(let o=0;o<i.length;o+=3){if(t[o+1]<t[o]||a()<.27)continue;const c=i[o],u=i[o+1],h=i[o+2],f=.13+.28*a();for(let d=0;d<2;d++){const g=f*(a()*2-1),v=f*(a()*2-1);n.push(c-g,u-f*.32,h-v,c+g,u-f*.45,h+v,c+v,u+f,h-g);for(const p of[.67,.97,1.52])s.push(t[o]*p,t[o+1]*p,t[o+2]*p)}}const l=new Ve;return l.setAttribute("position",new Se(n,3)),l.setAttribute("color",new Se(s,3)),new oe(l,e)}async function lv(i,t){const[e,n]=await Promise.all(["grain","rubber"].map(o=>i("./assets/track/"+o+".bin"))),s=new Uint8Array(n),r=new Uint8Array(2048*4096);let a=0;for(let o=0;o<s.length;){const c=s[o++];c?r[a++]=c:a+=s[o++]+256*s[o++]}if(a!==r.length||e.byteLength!==512*512*4)throw Error("Invalid surface detail data");function l(o,c,u,h,f){const d=new ki(o,c,u,h);return f&&(d.wrapS=d.wrapT=Vn),d.generateMipmaps=!0,d.minFilter=kn,d.magFilter=Fe,d.anisotropy=Math.min(t,4),d.needsUpdate=!0,d}return{aggregate:{value:1},wear:uv(),grain:l(new Uint8Array(e),512,512,wn,!0),rubber:l(r,2048,4096,Ts,!1)}}const pc={road:`
    float tire = texture2D(nkRubber,(nkXZ+vec2(144.,288.))/vec2(256.,512.)).r;
    vec3 base = diffuseColor.rgb;
    float gray = dot(base,vec3(.299,.587,.114));
    base=mix(base,vec3(gray)*vec3(1.015,1.,.975),.72);
    base=mix(base,vec3(.205,.221,.231),.43);
    diffuseColor.rgb=base*(.69+.70*grain+.24*patches)*(1.-tire*.84);
    vec2 wear=texture2D(nkWear,mat2(.96,.28,-.28,.96)*nkXZ/19.).rg;
    diffuseColor.rgb*=1.-.57*wear.r-wear.g*(.42+.33*tire);
    nkRough=.84-.29*tire+.11*grain;
  `,grid:`
    vec3 base=diffuseColor.rgb;
    float marking=smoothstep(.44,.76,base.g);
    vec3 asphalt=mix(base,vec3(.235,.24,.246),.68)*(.69+.71*grain+.24*patches);
    vec2 wear=texture2D(nkWear,mat2(.96,.28,-.28,.96)*nkXZ/19.).rg;
    diffuseColor.rgb=mix(asphalt,base*(.87+.29*grain),marking)*(1.-.51*wear.r-.42*wear.g);
    nkRough=.84+.09*grain;
  `,kerb:`
    float scars=texture2D(nkGrain,nkXZ*.72).a;
    float chip=smoothstep(.16,.39,grain+patches*.35+.43*(scars-.5));
    vec3 paint=diffuseColor.rgb;
    paint=mix(vec3(dot(paint,vec3(.3,.59,.11))),paint,.86);
    diffuseColor.rgb=mix(max(paint,vec3(.012)),vec3(.28,.25,.21),chip*.72)*(.79+.48*grain+.22*patches);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.215,.202,.178),chip*.71);
    diffuseColor.rgb*=1.-.58*texture2D(nkWear,nkXZ/7.).r;
    nkRough=.68+chip*.23+.14*grain;
  `,apron:"nkRough=.9;",staging:"nkRough=.88;",runoff:`
    float fleck=smoothstep(.19,.45,grain);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),.32)*(.82+.67*grain+.39*patches)+fleck*.045;
    nkRough=.94;
  `,outer:`
    float straw=texture2D(nkGrain,nkXZ*.083).a-.5;
    vec3 turf=mix(vec3(.043,.102,.031),vec3(.27,.247,.075),smoothstep(-.32,.43,patches+straw*.54));
    diffuseColor.rgb=mix(diffuseColor.rgb,turf,.76)*(.99+(fine.a-.5)*1.12+grain*.46+patches*.31);
    float tufts=texture2D(nkGrain,nkXZ*vec2(.53,1.05)).a;
    diffuseColor.rgb*=vec3(.87,1.,.89)*(.8+.4*tufts);
    nkRough=.97;
  `};function cv(i,t){const e=i.name==="verge"?"outer":i.name;if(!t||!pc[e])return;const n={grid:2.45,road:2.45,kerb:1.8,runoff:3.3,outer:3.8,apron:3.2,staging:3.2}[e];i.customProgramCacheKey=()=>"nk-surface-"+e,i.onBeforeCompile=s=>{s.uniforms.nkAggregate=t.aggregate,s.uniforms.nkWear={value:t.wear},s.uniforms.nkShade={value:t.shade},s.uniforms.nkGrain={value:t.grain},s.uniforms.nkRubber={value:t.rubber},s.vertexShader=`varying vec2 nkXZ;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
nkXZ=position.xz;`),s.fragmentShader=`varying vec2 nkXZ; uniform float nkAggregate; uniform sampler2D nkGrain,nkRubber,nkShade,nkWear;
`+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec4 fine=texture2D(nkGrain,nkXZ/${n});
        float grain=fine.b-.5;
        float patches=texture2D(nkGrain,mat2(.8,-.6,.6,.8)*nkXZ*.023).b-.5;
        float nkRough=.9;
        ${pc[e]}
        ${e==="road"||e==="grid"?`
        // Fine stones from the existing mipmapped normal/grain tile. No CPU triangle queries.
        if(nkAggregate>.5){
          vec4 stone=texture2D(nkGrain,mat2(.8,.6,-.6,.8)*nkXZ*.93);
          float peak=smoothstep(.18,.39,abs(stone.b-.5));
          diffuseColor.rgb*=1.+(stone.b-.5)*(.24+.68*peak);
          fine.rg+=(stone.rg-.5)*.49;
          nkRough+=.085*peak;
        }`:""}
        float contact=texture2D(nkShade,(nkXZ+vec2(144.,288.))/vec2(256.,512.)).r;
        diffuseColor.rgb*=1.-.68*contact;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=clamp(mix(roughnessFactor,nkRough,.82),.4,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(fine.r-.5,0.,fine.g-.5)*.39);`)}}function uv(){const i=document.createElement("canvas");i.width=i.height=1024;const t=i.getContext("2d");t.fillStyle="black",t.fillRect(0,0,1024,1024);let e=7281;const n=()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296;function s(a,l,o,c,u){t.strokeStyle="#ff0000",t.lineWidth=u,t.beginPath(),t.moveTo(a,l);const h=[];for(let f=0;f<c;f++)o+=(n()-.5)*.88,a+=Math.cos(o)*4,l+=Math.sin(o)*4,t.lineTo(a,l),u>1&&n()<.065&&h.push([a,l,o+1.1,10,.75]);t.stroke();for(const f of h)s(...f)}for(let a=0;a<9;a++)s(190+640*n(),190+640*n(),6.28*n(),18+24*n(),1.35);t.fillStyle="#00ff00";for(let a=0;a<1450;a++)t.beginPath(),t.ellipse(1024*n(),1024*n(),.6+1.4*n(),.61,n()*3.14,0,6.29),t.fill();const r=new dg(i);return r.wrapS=r.wrapT=Vn,r.anisotropy=4,r}const hv={bytes:12034587,blocks:["69c5dd85","7e48855b","4abcf4c9","919171ff","4534f9c4","5e8b644d","6f0516fb","63fa7bc5","396f9b00","a88bfb19","c3b7732f","fbcfbbb8","a1c88c51","358c6698","3e3e0338","131737af","c1782721","2011ab43","3e65c5ce","c199a6a4","8f06008b","7bdd5134","3f9f842a","97ae5c90","b59b3378","1db5fdc3","fcfea4e3","675bcfee","22ad7c97","4299877a","4de595a5"]},dv={"kart/acfl":{bytes:3814315,blocks:["734b5571","49bb962a","dfe659a9","d702523f","20f682ee","7fe63ca2","d56bd844","6aedcc28","4decb876","b2bc26d6"]},"kart/otk_kz":{bytes:3067483,blocks:["e93dacb8","e5997d88","7fc3d2c8","071e5e48","fb79dc37","3362ed9e","66db0eeb","d4686ff9"]},"kart/trkg":{bytes:3706610,blocks:["d4ce0735","a8e9128b","72b73269","e189e2d5","2d3c765d","1471ca58","455900aa","0db1ccfe","1de49299","4683c7df"]},track:hv},mc=393216,Va=new Map;function fv(i){let t=2166136261;for(const e of i)t=Math.imul(t^e,16777619);return(t>>>0).toString(16).padStart(8,"0")}function pv(i){return(async()=>{for(let t=0;;t++)try{return await i()}catch(e){if(t>=2||e.status>=400&&e.status<500)throw e;await new Promise(n=>setTimeout(n,300*(t+1)))}})()}async function mv(i,t){const e=dv[i];if(!e)throw new Error("未知资源包: "+i);const n=new Uint8Array(e.bytes);let s=0,r=0;async function a(){for(;s<e.blocks.length;){const o=s++,c=o*mc,u=e.blocks[o],h="./assets/"+i+"/part-"+o+"-"+u+".bin",f=await pv(async()=>{const g=await fetch(oa(h));if(!g.ok)throw Object.assign(new Error(h+" HTTP "+g.status),{status:g.status});return new Uint8Array(await g.arrayBuffer())}),d=Math.min(mc,e.bytes-c);if(f.byteLength!==d||fv(f)!==u)throw new Error("资源分包校验失败: "+h);n.set(f,c),r+=f.byteLength,t?.(r/e.bytes,"下载 "+(r/1048576).toFixed(1)+" / "+(e.bytes/1048576).toFixed(1)+" MB")}}const l=(await Promise.allSettled(Array.from({length:Math.min(6,e.blocks.length)},a))).find(o=>o.status==="rejected");if(l)throw l.reason;return n}async function Lu(i,t){Va.has(i)||Va.set(i,mv(i,t));const e=await Va.get(i),n=new DataView(e.buffer,e.byteOffset,4).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),r=4+n,a=o=>{if(!Object.hasOwn(s,o))throw new Error("资源包中缺少 "+o+" ("+i+")");const[c,u,h]=s[o];return{codec:h,data:e.subarray(r+c,r+c+u)}};async function l(o){let{codec:c,data:u}=a(o);if(c){if(typeof DecompressionStream!="function")throw new Error("浏览器不支持解压资源，请使用最新版 Chrome、Edge 或 Safari");u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),c===2&&(u=gv(u))}return u}return{async read(o,c="arrayBuffer"){const u=await l(o);return c==="json"?JSON.parse(new TextDecoder().decode(u)):u.buffer.slice(u.byteOffset,u.byteOffset+u.byteLength)},async texture(o,c){const{data:u}=a(c);if(globalThis.__NK_OFFLINE_ASSETS__){let f="";for(let d=0;d<u.length;d+=32768)f+=String.fromCharCode(...u.subarray(d,d+32768));return o.loadAsync("data:image/webp;base64,"+btoa(f))}const h=URL.createObjectURL(new Blob([u],{type:"image/webp"}));try{return await o.loadAsync(h)}finally{URL.revokeObjectURL(h)}}}}function gv(i){const t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=t.getUint32(4,!0),n=t.getUint32(8,!0),s=52+e*13+n*4;if(s+e*4!==i.length)throw new Error("NKS1 差分数据长度不符");const r=new Uint8Array(s);r.set(i.subarray(0,52));const a=new Uint32Array(e),l=(f,d,g,v)=>{let p=0;for(let m=0;m<v;m++)p+=i[f+d+m*g]<<8*m;return p};let o=0;for(let f=0;f<e;f++)a[f]=o+=l(s,f,e,4);let c=52;for(const[f,d]of[[3,2],[3,1],[2,2]]){for(let g=0;g<f;g++){const v=c+g*d*e;let p=0;for(let m=0;m<e;m++){p+=l(v,m,e,d);const x=c+(a[m]*f+g)*d;r[x]=p,d===2&&(r[x+1]=p>>>8)}}c+=e*f*d}const u=new DataView(r.buffer);let h=0;for(let f=0;f<n;f++){if(h+=l(c,f,n,4),h>=a.length)throw new Error("NKS1 索引超出顶点表");u.setUint32(c+f*4,a[h],!0)}return r}const Pr="./assets/track/";function al(i,t){const e=new DataView(i);if(e.getUint32(0,!0)!==827542350)throw new Error("NKS1 magic 不符: "+t.name);const n=e.getUint32(4,!0),s=e.getUint32(8,!0),r=[e.getFloat32(12,!0),e.getFloat32(16,!0),e.getFloat32(20,!0)],a=[e.getFloat32(24,!0),e.getFloat32(28,!0),e.getFloat32(32,!0)];if(e.getFloat32(36,!0),e.getFloat32(40,!0),e.getFloat32(44,!0),e.getFloat32(48,!0),t&&(n!==t.vertices||s!==t.triangles*3))throw new Error("NKS1 计数不符: "+t.name);const l=[a[0]-r[0],a[1]-r[1],a[2]-r[2]];let o=52;const c=new Float32Array(n*3);for(let g=0;g<n;g++){const v=o+g*6;for(let p=0;p<3;p++){const m=e.getInt16(v+p*2,!0);c[g*3+p]=r[p]+(m+32768)/65535*l[p]}}o+=n*6;const u=new Int8Array(i.slice(o,o+n*3));o+=n*3;const h=new Uint16Array(n*2);for(let g=0;g<n*2;g++)h[g]=e.getUint16(o+g*2,!0);o+=n*4;const f=new Uint32Array(s);for(let g=0;g<s;g++)f[g]=e.getUint32(o+g*4,!0);const d=new Ve;return d.setAttribute("position",new Te(c,3)),d.setAttribute("normal",new Te(u,3,!0)),d.setAttribute("uv",new Te(h,2,!0)),d.setIndex(new Te(f,1)),d.computeBoundingSphere(),d.computeBoundingBox(),d}function vv(i,t){const e=new DataView(i);if(e.getUint32(0,!0)!==826886990)throw new Error("NKI1 magic 不符");const n=e.getUint32(4,!0),s=e.getUint32(8,!0);let r=16;const a=[];for(let g=0;g<n;g++,r+=4)a.push(e.getUint32(r,!0));const l=a.map(g=>{const v=al(i.slice(r,r+g),null);return r+=g,v});if(r+s*44!==i.byteLength)throw new Error("NKI1 计数不符");const o=Array.from({length:n},()=>[]);for(let g=0;g<s;g++,r+=44){const v=e.getUint16(r,!0);if(!l[v])throw new Error("NKI1 实例引用了不存在的形状: "+v);o[v].push([e.getFloat32(r+4,!0),e.getFloat32(r+8,!0),e.getFloat32(r+12,!0),e.getFloat32(r+16,!0),e.getFloat32(r+20,!0),e.getFloat32(r+24,!0),e.getFloat32(r+28,!0),e.getFloat32(r+32,!0),e.getFloat32(r+36,!0),e.getFloat32(r+40,!0)])}t.onBeforeCompile=g=>{const v=[["MAP","vMapUv = ( mapTransform * vec3( MAP_UV + uvOffset, 1 ) ).xy;"],["NORMALMAP","vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV + uvOffset, 1 ) ).xy;"],["ROUGHNESSMAP","vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV + uvOffset, 1 ) ).xy;"],["AOMAP","vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV + uvOffset, 1 ) ).xy;"]].map(([p,m])=>"#ifdef USE_"+p+`
  `+m+`
#endif`).join(`
`);g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uvOffset;`).replace("#include <uv_vertex>",`#include <uv_vertex>
`+v)},t.customProgramCacheKey=()=>"nk-instanced-uv",t.needsUpdate=!0;const c=new X,u=new Mi,h=new X,f=new ge,d=[];return o.forEach((g,v)=>{if(!g.length)return;const p=new vu(l[v],t,g.length),m=new Float32Array(g.length*2);g.forEach(([x,y,M,R,T,A,C,O,_,S],U)=>{c.set(x,y,M),u.set(R,T,A,C),h.setScalar(O),p.setMatrixAt(U,f.compose(c,u,h)),m[U*2]=_,m[U*2+1]=S}),l[v].setAttribute("uvOffset",new Ss(m,2)),p.instanceMatrix.needsUpdate=!0,p.name="vis_"+t.name+"_"+v,p.matrixAutoUpdate=!1,p.frustumCulled=!1,d.push(p)}),d}async function _v(i){for(let t=0;;t++)try{return await i()}catch(e){if(t>=2||e.status>=400&&e.status<500)throw e;await new Promise(n=>setTimeout(n,300*(t+1)))}}function Ws(i,t="arrayBuffer"){return _v(async()=>{const e=await fetch(oa(i));if(!e.ok)throw Object.assign(new Error(i+" HTTP "+e.status),{status:e.status});return e[t]()})}async function xv(i,t){const e=await Lu("track",(I,z)=>t&&t(I*.8,z)),[n,s]=await Promise.all([Ws(Pr+"manifest.json","json"),Ws(Pr+"track.json","json")]),r=Ws(Pr+"cycles.bin").then(ev).catch(I=>(console.warn("Cycles fallback",I),null)),a=Ws(Pr+"landscape.bin").then(iv).catch(I=>(console.warn("Horizon fallback",I),null)),l=e.read("collision.bin").catch(I=>({error:I})),o=new Su,c=Math.min(8,i.capabilities.getMaxAnisotropy()),u=lv(Ws,c).catch(I=>(console.warn("Surface fallback",I),null)),h=n.materials.length*2;let f=0;const d=I=>{f++,t&&t(.8+f/h*.19,I)},g=new Map;function v(I,z){let H=g.get(I);return H||(H=e.texture(o,I).then(K=>(K.colorSpace=z?Sn:zn,K.wrapS=Vn,K.wrapT=Vn,K.anisotropy=c,K.channel=0,K.needsUpdate=!0,K)),g.set(I,H)),H}const p=6,m=new Array(n.materials.length);let x=0;async function y(){for(;x<n.materials.length;){const I=x++,z=n.materials[I];if(z.name==="foliage"&&await a){d(z.name),d("mesh:"+z.name);continue}const H=e.read(z.file),K=z.textures||{},V={name:z.name,color:16777215,roughness:.86,metalness:0},k=[];K.BaseColor&&k.push(v(K.BaseColor,!0).then(bt=>{V.map=bt})),K.Normal&&k.push(v(K.Normal,!1).then(bt=>{V.normalMap=bt})),K.Roughness&&k.push(v(K.Roughness,!1).then(bt=>{V.roughnessMap=bt,V.roughness=1})),K.AO&&k.push(v(K.AO,!1).then(bt=>{V.aoMap=bt,V.aoMapIntensity=.9})),K.Metallic&&k.push(v(K.Metallic,!1).then(bt=>{V.metalnessMap=bt,V.metalness=1})),K.Alpha&&k.push(v(K.Alpha,!1).then(bt=>{V.alphaMap=bt})),z.alphaTest&&(V.alphaTest=z.alphaTest),z.transparent&&(V.transparent=!0),z.side==="DoubleSide"&&(V.side=cn);const[nt]=await Promise.all([H,...k]);d(z.name);const j=new Gn(V);if(z.uvRange&&z.uvMin)for(const bt of["map","normalMap","roughnessMap","aoMap","metalnessMap","alphaMap"])j[bt]&&(j[bt].repeat.set(z.uvRange[0],z.uvRange[1]),j[bt].offset.set(z.uvMin[0],z.uvMin[1]));z.name==="foliage"&&(j.normalMap=null,j.alphaTest=.36,j.onBeforeCompile=bt=>{bt.fragmentShader=bt.fragmentShader.replace("#include <normal_fragment_maps>","normal = normalize(mat3(viewMatrix) * vec3(.12,1.,.16));")}),cv(j,await u);let pt;if(z.instanced)pt=vv(nt,j);else{const bt=new oe(al(nt,z),j);bt.name="vis_"+z.name,bt.matrixAutoUpdate=!1,pt=[bt]}m[I]={meshes:pt,meta:z},d("mesh:"+z.name)}}const R=(await Promise.allSettled(Array.from({length:Math.min(p,n.materials.length)},y))).find(I=>I.status==="rejected");if(R)throw R.reason;const T=m.filter(Boolean),A=await l;if(A.error)throw A.error;t&&t(1,"完成");const C=new Le;C.name="trackVisual";for(const I of T)for(const z of I.meshes)C.add(z);const O=await a;O&&C.add(O.group);const _=await r;_&&nv(C,_);const S=C.getObjectByName("vis_outer");if(S){const I=sv(S.geometry);I.name="grass",C.add(I)}const U=await u;U&&(C.userData.aggregate=U.aggregate);const D=T.find(I=>I.meta.name==="tyre");return U&&D&&(U.shade=rv(D.meshes,O?.shade)),tv(C),{manifest:n,track:s,group:C,meshes:T,collisionBuffer:A}}function ps(i){const t=new Set;i.root.traverse(e=>{if(e.isMesh){t.add(e.geometry),t.add(e.material);for(const n of Object.values(e.material))n?.isTexture&&t.add(n)}});for(const e of t)e.dispose()}async function Oo(i,t,e,n){const s=await Lu(`kart/${t}`,(O,_)=>n&&n(O*.7,_)),r=await s.read("manifest.json","json"),a=e||{},l=Math.min(8,i.capabilities.getMaxAnisotropy()),o=new Su,c=r.parts.reduce((O,_)=>O+_.bins.length,0)+r.materials.length;let u=0;const h=O=>{u++,n&&n(.7+u/c*.3,O)},f=new Map;async function d(O,_){if(!O)return null;if(!f.has(O)){const S=s.texture(o,O).then(U=>(U.colorSpace=_?Sn:zn,U.wrapS=Vn,U.wrapT=Vn,U.anisotropy=l,U.needsUpdate=!0,U));f.set(O,S)}return(await f.get(O)).clone()}const g={};for(const O of r.materials){const _=O.textures||{},S={name:O.name,color:O.color?Number(O.color):16777215,roughness:O.roughness,metalness:O.metalness},U=K=>K&&(K.repeat.set(O.uvRange[0],O.uvRange[1]),K.offset.set(O.uvMin[0],O.uvMin[1]),K),D=a[O.name+".BaseColor"]||_.BaseColor,I=a[O.name+".Normal"]||_.Normal;D&&(S.map=U(await d(D,!0))),I&&(S.normalMap=U(await d(I,!1)),S.normalScale=new Ht(.85,.85)),O.emissive&&(S.emissive=new ae(16777215),S.emissiveIntensity=O.emissive,S.map&&(S.emissiveMap=S.map)),O.side==="DoubleSide"&&(S.side=cn);const z=/^(gomas|slick|tires)$/i.test(O.name);z&&(S.roughness=.87,S.metalness=0),/^(rims|llantas|mazas|aluminium|metal|visserie|cromados)$/i.test(O.name)&&(S.roughness=.37,S.metalness=.62),/^(escape|echapp|frenos|brake_disk|motor|moteur|radiador|radiateur)$/i.test(O.name)&&(S.roughness=.57,S.metalness=.49);const H=g[O.id]=new Gn(S);z&&(H.customProgramCacheKey=()=>"slick-wear-v1",H.onBeforeCompile=K=>{K.vertexShader=`varying vec3 wheelLocal;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 wheelLocal=position;`),K.fragmentShader=`varying vec3 wheelLocal;
`+K.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          float tread=smoothstep(.112,.127,length(wheelLocal.yz));
          float fine=1.-smoothstep(.001,.004,fwidth(wheelLocal.x));
          float striation=sin(wheelLocal.x*1650.+.35*sin(wheelLocal.z*360.));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.044,.041,.038),.27*tread);
          diffuseColor.rgb*=1.+fine*tread*.13*striation;
        `)}),h("kart mat "+O.name)}const v=new Le;v.name="kartModel";const p=new Le;p.name="kartBody",v.add(p);let m=null;const x={};for(const O of r.parts){const _=new Le;_.name=O.name;for(const S of O.bins){const U=await s.read(S.file),D=al(U,{...S,name:O.name+"_"+S.material}),I=new oe(D,g[S.material]);I.name=O.name+"_"+S.material,_.add(I),h("kart "+O.name)}if(O.name==="body")p.add(_);else if(O.name==="steer")m=new Le,m.position.fromArray(O.pivot),m.add(_),v.add(m);else if(O.name.startsWith("wheel_")){const S=O.name.slice(6),U=new Le;U.position.fromArray(O.pivot);const D=new Le,I=new Le;D.add(I),I.add(_),U.add(D),v.add(U);const z=_.children.find(H=>/^(llantas|rims)$/i.test(H.material.name));if(z){const H=z.geometry.boundingBox,K=(H.max.y-H.min.y)*.5,V=new oe(new ws(K*.979,.00185,6,48),new Gn({color:11184547,roughness:.33,metalness:.7}));V.rotation.y=Math.PI/2,V.position.x=U.position.x<0?H.min.x:H.max.x,_.add(V)}x[S]={pivot:U,steerWrap:D,spinWrap:I,front:S[0]==="F",baseY:U.position.y}}}const y=Object.values(x),M=Qg(),R=Cu(M,r);v.add(M),R(0);const T=new X().fromArray(r.steer.axis).normalize(),A=r.steer.maxDeg*Math.PI/180,C=new Mi;return{root:v,modelId:t,camera:r.camera,manifest:r,groundOffsetY:r.groundOffsetY||0,setPose(O,_,S,U,D,I){v.position.set(O,_,S),v.rotation.order="YXZ",v.rotation.set(D,U,I)},update(O,_,S,U,D=_){S!=="cockpit"&&R(O,U),m&&(C.setFromAxisAngle(T,O*A),m.quaternion.copy(C));for(const I of y){const z=Math.sign(I.pivot.position.x);if(I.front){const H=U?.wheelAngle??-O*.45;I.steerWrap.rotation.y=Math.atan(Math.tan(H)/(1-z*.46*Math.tan(H)))}else I.pivot.position.y=I.baseY+(U&&z*U.latG>0?.014*U.unload:0);I.spinWrap.rotation.x=I.front?_:D}M.visible=S!=="cockpit"},setDriverColor(O){M.getObjectByName("helmetLivery").material.color.setHex(O)},setView(O){M.visible=O!=="cockpit"}}}function yv(i,t){const e=new gu,n=new ln(32,1,.05,30);e.background=new ae(1252649),e.add(new wu(15397887,13818595,2));for(const[v,p,m,x,y]of[[4,6,3,16774625,3],[-3,3,-4,9882367,4]]){const M=new Uo(x,y);M.position.set(v,p,m),e.add(M)}const s=new oe(new ir(50,50),new ai({vertexShader:`varying vec2 ground;
      void main(){ground=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 ground;
      void main(){
        vec2 p=ground;
        float pool=exp(-dot(p,p)*.19);
        vec2 cell=abs(fract(p+.5)-.5)/max(fwidth(p),vec2(.0001));
        float grid=1.-min(min(cell.x,cell.y),1.);
        float r=length(p);
        float ring=1.-smoothstep(.003,.012,abs(r-1.61));
        vec3 col=mix(vec3(.036,.054,.084),vec3(.261,.326,.404),pool);
        col+=.045*grid*pool+ring*vec3(.19,.21,.22);
        vec2 q=p*vec2(1.4,1.);
        col*=1.-.94*exp(-pow(dot(q,q)*1.22,2.));
        gl_FragColor=vec4(col,1.);
      }`}));s.rotation.x=-Math.PI/2,e.add(s);let r,a,l,o,c=!0;function u(v){if(r?.id===v.id)return;c=!0;const p=r;p?.model&&(e.remove(p.model.root),ps(p.model));const m=r={id:v.id},x=document.getElementById("model-note");x.textContent="装载车辆…",m.promise=Oo(i,v.model,v.overrides||{}).then(y=>{if(m.claimed)return y;if(m!==r){ps(y);return}return m.model=y,y.setPose(0,y.groundOffsetY,0,0,0,0),y.setView("cockpit"),e.add(y.root),x.textContent="",y}).catch(()=>{m===r&&(x.textContent="预览暂不可用，开始驾驶时重试")})}async function h(v,p){if(r?.id===v.id){const m=r;m.claimed=!0,r=null;const x=await m.promise;if(x)return e.remove(x.root),x}return Oo(i,v.model,v.overrides||{},p)}function f(){const v=innerWidth,p=innerHeight,m=v/p;if(e.environment!==t.environment&&(e.environment=t.environment,e.environmentIntensity=t.environmentIntensity,e.environmentRotation.copy(t.environmentRotation),c=!0),!c&&a===r?.model&&v===l&&p===o)return;c=!1,a=r?.model,l=v,o=p;const x=Math.max(1,1.55/m);n.position.set(-2.95*x,1.96*x,3.38*x),n.lookAt(0,.24,0),n.setViewOffset(v,p,-.175*v,0,v,p),i.render(e,n)}const d=new ln(43,1,.04,4e3);function g(v,p,m){const x=innerWidth,y=innerHeight,M=r?.model;if(!c&&a===M&&x===l&&y===o)return;a=M,l=x,o=y,c=!1;const R=p.lane.at(-16),T=p.tangents.at(-16),C=m.groundAt(R.x,R.z,R.y+1)?.y??R.y,O=Math.max(1,1.82*y/x);d.position.set(R.x-2*O,C+.87*O,R.z-2.16*O),d.lookAt(R.x,C+.48,R.z),d.setViewOffset(x,y,-.192*x,-.045*y,x,y),M&&(v.add(M.root),M.setPose(R.x,C+M.groundOffsetY,R.z,Math.atan2(T.x,T.z),0,0),M.setDriverColor(16759332),M.setView("chase")),i.render(v,d),M&&(e.add(M.root),M.setPose(0,M.groundOffsetY,0,0,0,0),M.setView("cockpit"))}return{select:u,take:h,draw:f,drawWelcome:g,invalidate(){c=!0}}}function Mv(i,t){const e=document.documentElement,n=()=>document.fullscreenElement||document.webkitFullscreenElement,s=e.requestFullscreen||e.webkitRequestFullscreen,r=document.exitFullscreen||document.webkitExitFullscreen,a=s&&r&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??!0),l=[...document.querySelectorAll("[data-fullscreen]")],o=matchMedia("(pointer: coarse)");let c=!1,u=!1,h=!0;function f(){for(const g of l)g.disabled=!a,g.hidden=!a,g.textContent=a?n()?"退出全屏":"进入全屏":"当前浏览器不支持全屏",g.setAttribute("aria-pressed",String(!!n()));if(!n()&&u){try{screen.orientation.unlock()}catch{}u=!1}requestAnimationFrame(t)}async function d(){if(!(!a||c)){c=!0;try{if(n())h=!1,await r.call(document);else if(await s.call(e),n()&&o.matches&&screen.orientation?.lock)try{await screen.orientation.lock("landscape"),u=!0}catch{}}catch{const g=document.getElementById("display-note");g.textContent="浏览器未允许全屏，可继续窗口驾驶或点击全屏按钮重试",g.hidden=!1,setTimeout(()=>{g.hidden=!0},3200)}finally{c=!1,f()}}}l.forEach(g=>g.addEventListener("click",d)),document.addEventListener("fullscreenchange",f),document.addEventListener("webkitfullscreenchange",f),window.addEventListener("keydown",g=>{g.code!=="KeyF"||g.repeat||g.altKey||g.ctrlKey||g.metaKey||g.target.closest("input,textarea,select,[contenteditable]")||(g.preventDefault(),d())}),document.getElementById("btn-start").addEventListener("click",g=>{h&&o.matches&&g.isTrusted&&!n()&&i.state==="start"&&d()},!0);for(const g of["contextmenu","selectstart","dblclick","gesturestart","gesturechange","touchmove"])document.addEventListener(g,v=>{i.state==="drive"&&v.cancelable&&v.target.closest?.("#app")&&v.preventDefault()},{capture:!0,passive:!1});f()}const Sv=/054c.*(?:05c4|09cc|0ba0|0ce6|0df2)|dualshock|dualsense|playstation|\bps[45]\b/i,gc=i=>({value:i,pressed:i>.5});function Pu(i,t){const{id:e,axes:n,buttons:s,index:r,vibrationActuator:a}=i,l=Sv.test(e)||/^(?:sony )?wireless controller$/i.test(e),o=l?"PS 手柄":"手柄";if(i.mapping==="standard")return{name:o,axes:n,buttons:s,index:r,vibrationActuator:a};if(!l||s.length<14||n.length<6)return null;const c=[s[1],s[2],s[0],s[3],...s.slice(4,12)];for(const f of[6,7]){const d=n[f-3];(d<0||d>0||s[f].pressed)&&(t[f]=!0),Number.isFinite(d)&&t[f]&&(c[f]=gc(Math.max(0,Math.min(1,(d+1)/2))))}const u=n[9]??n[6],h=Math.round((u+1)*3.5);for(const f of[[7,0,1],[3,4,5],[5,6,7],[1,2,3]])c.push(gc(Number(Math.abs((u+1)*3.5-h)<.1&&f.includes(h))));return{name:"PS 手柄 · 兼容模式",axes:n,buttons:c,index:r,vibrationActuator:a}}const bv=i=>!!Pu(i,[]);let vc,_c=new Map;function wv(i,t){const e=new Map;let n,s,r,a,l;for(const c of i){if(!c?.connected)continue;const u=c.index+"|"+c.id,h=_c.get(u),f=h?.ready||[],d=Pu(c,f);if(!d){l??(l=c.id);continue}const g=d.buttons.slice(0,16).reduce((p,m,x)=>m.pressed?p|1<<x:p,0),v=Math.max(Math.abs(d.axes[0]||0),Math.abs(d.axes[1]||0),d.buttons[6]?.value||0,d.buttons[7]?.value||0);e.set(u,{mask:g,motion:v,ready:f}),d.edges=g&~(h?.mask||0),d.key=u,s??(s=d),u===(t||vc)&&(n=d),d.edges&&(r=d),v>.18&&!(h?.motion>.18)&&(a=d)}_c=e;const o=t?n:r||a||n||s;return vc=o?.key,{pad:o,unknown:l}}const pe={motion:65,effects:75,telemetry:0,brakePoints:1,racingLine:1,shadows:1,aggregate:1,magnetic:0,dead:12,curve:140,time:420,speed:15,gas:100,brake:100,rumble:65},ol=[["magnetic","磁轴键盘",0,1,1,""],["telemetry","遥测记录",0,1,1,""],["brakePoints","刹车点",0,1,1,""],["racingLine","走线分析",0,1,1,""],["shadows","动态阴影",0,1,1,""],["aggregate","沥青颗粒",0,1,1,""],["dead","摇杆死区",0,40,1,"%"],["curve","转向曲线",100,250,5,""],["speed","高速柔化",0,50,5,"%"],["gas","油门曲线",50,200,5,""],["brake","刹车曲线",50,200,5,""],["motion","视角动态",0,100,5,"%"],["effects","环境与机械音量",0,100,5,"%"],["rumble","震动强度",0,100,5,"%"],["time","键盘打满",140,800,10," ms"]],Du="nk.controls.v1";try{const i=JSON.parse(localStorage.getItem(Du));for(const[t,,e,n]of ol)Number.isFinite(i?.[t])&&i[t]>=e&&i[t]<=n&&(pe[t]=i[t])}catch{}const xc=[["常用设置","GENERAL",["motion","effects","rumble"]],["画面质量","GRAPHICS",["shadows","aggregate"]],["操控调校","CONTROLS",["time","dead","curve","speed","gas","brake"]],["遥测复盘","TELEMETRY",["telemetry","brakePoints","racingLine"]],["输入设备","DEVICES",["magnetic"]],["驾驶指南","GUIDE",[]]],Ev=[["键盘","W / S 油门与刹车　 A / D 转向<br>R 复位　 C 视角　 M 音效　 Esc 暂停"],["Xbox 手柄","左摇杆转向　 RT 油门　 LT 刹车<br>X 复位　 Y 视角　 Start 暂停　 A 确认　 B 返回"],["PlayStation 手柄","左摇杆转向　 R2 油门　 L2 刹车<br>□ 复位　 △ 视角　 Options 暂停　 × 确认　 ○ 返回"],["触屏","左侧转向。按住右侧推杆上下滑动，推到顶部满格，松开回位。"],["磁轴键盘","驱动启用 Xbox 模拟手柄，W / S 映射 RT / LT，A / D 映射左摇杆。仅快速触发无法读取行程。<br>启用后按行程线性输入，跳过普通 WASD、曲线、死区和高速柔化。方向键仍可用。"],["计时规则","过起终点开表，按序通过三道计时门。四轮出界超过 0.3 秒、逆行或漏门会使本圈无效。"],["查看遥测","暂停后点「有效圈」切换，拖动速度图定位，点击刹车点放大，也可导出 CSV。单人有效圈保留最快圈和最近五圈。"]];function Tv(i){const[,t,e,n,s]=ol.find(r=>r[0]===i);return"<label>"+t+'<input aria-label="'+t+'" type="range" class="'+i+'" min="'+e+'" max="'+n+'" step="'+s+'"><output></output></label>'}document.querySelector(".intro-version").textContent="赛道 v8.2.0 · 练圈 1.5.0 · 2026-12-21 07:13:15 UTC";let vi="",Wr=[],Bo=-1/0,Xr=!1;const Av=["省电","均衡","自定义","高画质"];function Rv(i,t){const e=i.querySelector(".devices"),n=Wr.filter(r=>r?.connected),s=JSON.stringify([vi,...n.map(r=>[r.index,r.id,r.mapping])]);if(e.dataset.signature!==s){let r=function(a,l,o=!1){const c=document.createElement("button");c.type="button",c.textContent=l,c.disabled=o,c.setAttribute("aria-pressed",String(vi===a)),c.onclick=()=>{vi=a,Bo=-1/0},e.append(c)};e.dataset.signature=s,e.replaceChildren(),r("","自动选择"),vi&&!n.some(a=>a.index+"|"+a.id===vi)&&e.append("已断开 · 等待 "+vi+"，输入已归零");for(const a of n){const l=a.index+"|"+a.id,o=bv(a);r(l,"#"+a.index+" "+a.id+" · "+(a.mapping||"原始映射")+(o?"":" · 暂不支持"),!o),e.append(document.createElement("div"))}}n.forEach((r,a)=>{const l=(u,h)=>h+"="+u.toFixed(2),o=e.querySelectorAll("div")[a],c=(t?.index===r.index?"使用中 · ":"")+"轴 "+r.axes.map(l).join(" ")+`
按键 `+r.buttons.map((u,h)=>l(u.value,h)).join(" ");o.textContent!==c&&(o.textContent=c)})}const Es=[];let ms=0;try{const i=Number(localStorage.getItem("nk.sky"));[0,1,2].includes(i)&&(ms=i)}catch{}function zo(){for(const i of Es){const t=Xr?2:pe.shadows*2+pe.aggregate;for(const e of i.querySelectorAll("[data-quality]"))e.setAttribute("aria-pressed",String(+e.dataset.quality===t))}for(const i of Es)for(const[t,,,e,,n]of ol){const s=i.querySelector("."+t);s.value=pe[t],s.style.setProperty("--fill",(s.valueAsNumber-s.min)/(s.max-s.min)*100+"%"),s.nextElementSibling.textContent=e===1?pe[t]?"开":"关":n?pe[t]+n:(pe[t]/100).toFixed(2),s.setAttribute("aria-valuetext",s.nextElementSibling.textContent)}}for(const i of["#ctl-tabs","#ctl-tabs-pause"]){let t=function(u){a.forEach((h,f)=>{h.hidden=u!==f,l[f].setAttribute("aria-pressed",String(f===u)),h.hidden||(h.scrollTop=0)})},e=function(){zo();try{localStorage.setItem(Du,JSON.stringify(pe))}catch{}};const n=document.createElement("details"),s=document.querySelector(i),r=s.closest(".card");n.className="tune",n.innerHTML='<summary><b>游戏设置</b><span></span></summary><div class="tune-grid"><nav aria-label="设置分类">'+xc.map(([u],h)=>'<button type="button" data-page="'+h+'"><i>0'+(h+1)+"</i>"+u+"</button>").join("")+"</nav>"+xc.map(([u,h,f],d)=>'<section hidden class="adjust page-'+d+'"><h2>'+u+"<small>"+h+"</small></h2>"+f.map(Tv).join("")+"</section>").join("")+"</div>";const a=[...n.querySelectorAll(".adjust")],l=[...n.querySelectorAll("[data-page]")];l.forEach((u,h)=>u.onclick=()=>{t(h),xe&&n.open&&En(u)}),a[2].insertAdjacentHTML("beforeend","<p>曲线值越大，轻推摇杆或轻踩踏板时响应越缓。</p>"),a[3].insertAdjacentHTML("beforeend","<p>关闭记录或回到发车格会清空临时数据，已保存的有效圈保留。</p>"),a[4].classList.add("manual"),a[4].insertAdjacentHTML("beforeend",'<p>磁轴需先在驱动中映射手柄，详见驾驶指南。</p><div class="live"></div><div class="device-panel"><div class="devices"></div><p>按手柄按键激活，选择设备名锁定输入。</p><p class="frame-report"></p></div>');for(const[u,h]of Ev){const f=document.createElement("button");f.className="topic",f.textContent=u;const d=document.createElement("p");d.innerHTML=h,d.hidden=!0,f.setAttribute("aria-expanded","false"),f.onclick=()=>{d.hidden=!d.hidden,f.setAttribute("aria-expanded",String(!d.hidden)),d.hidden||d.scrollIntoView({block:"nearest"})},a[5].append(f,d)}const o=document.createElement("div");o.className="quality lighting",o.innerHTML='<b class="sky-status">赛道光照</b>'+["晴天","阴天","夕阳"].map((u,h)=>'<button type="button" data-sky="'+h+'" aria-pressed="'+(h===ms)+'">'+u+"</button>").join(""),n.querySelector(".motion").parentElement.before(o);for(const u of o.querySelectorAll("button"))u.onclick=()=>{ms=Number(u.dataset.sky);try{localStorage.setItem("nk.sky",String(ms))}catch{}window.dispatchEvent(new Event("nk-light"))};const c=document.createElement("div");c.className="quality",c.innerHTML=Av.map((u,h)=>'<button type="button" data-quality="'+h+'">'+u+"</button>").join(""),n.querySelector(".shadows").parentElement.before(c);for(const u of c.children)u.onclick=()=>{const h=Number(u.dataset.quality);if(Xr=h===2,Xr){zo();const f=n.querySelector(".shadows");f.focus(),xe===u&&En(f);return}pe.shadows=h>>1,pe.aggregate=h&1,e()};if(s.after(n),i==="#ctl-tabs"){const u=document.getElementById("open-tune");u.onclick=()=>{n.open=!0,n.querySelector("summary").focus()},n.addEventListener("toggle",()=>{!n.open&&u.getClientRects().length&&(u.focus({preventScroll:!0}),xe&&n.contains(xe)&&En(u))})}a[4].querySelector("h2").after(s),i==="#ctl-tabs-pause"&&a[3].append(document.getElementById("btn-clear")),n.addEventListener("toggle",()=>{n.querySelector("summary b").textContent=n.open?"←　返回":"游戏设置",n.open&&(t(0),l[0].parentElement.scrollTop=0,xe&&En(l[0])),r.scrollTop=0}),Es.push(n),n.oninput=u=>{u.target.matches("input[type=range]")&&(u.target.matches(".aggregate,.shadows")&&(Xr=!0),pe[u.target.classList[0]]=u.target.valueAsNumber,e())};for(const u of n.querySelectorAll('input[max="1"]'))u.onpointerdown=h=>{h.button!==0||!h.isPrimary||(h.preventDefault(),u.focus(),ll(u))}}zo();function ll(i){i.value=1-i.valueAsNumber,i.dispatchEvent(new Event("input",{bubbles:!0}))}function qr(){for(const i of Es)i.open=!1}window.addEventListener("keydown",i=>{const t=Es.find(e=>e.open);if(!t){i.code==="Enter"&&i.target.matches("summary,button:focus-visible")&&i.stopImmediatePropagation();return}if(i.code==="Escape"&&(qr(),i.preventDefault()),i.target.matches("[data-page]")&&["ArrowUp","ArrowDown","ArrowRight"].includes(i.key)){i.preventDefault();const e=[...t.querySelectorAll("[data-page]")];if(i.key==="ArrowRight")i.target.click(),t.querySelector(".adjust:not([hidden]) :is(button:enabled,input)")?.focus();else{const n=e[(e.indexOf(i.target)+(i.key==="ArrowUp"?-1:1)+e.length)%e.length];n.focus(),n.click()}}i.target.matches('input[max="1"]')&&["Enter","Space"].includes(i.code)&&(i.preventDefault(),i.repeat||ll(i.target)),i.code!=="KeyF"&&i.stopImmediatePropagation()},!0);const yc=document.getElementById("topbtns");let On=0,us=0,ko=0,Ho=0;function Cv(i){return pe.magnetic&&/^Key[WASD]$/.test(i)}function Lv(){On=0}function Pv(i,t,e,n){const s=t.state;Wr=[];let r,a,l=!0;try{l=!!navigator.getGamepads,l&&document.hasFocus()&&(Wr=navigator.getGamepads(),{pad:r,unknown:a}=wv(Wr,vi))}catch{l=!1}const o=Math.max(-1,Math.min(1,r?.axes[0]||0)),c=pe.magnetic?0:pe.dead/100;us=Math.sign(o)*Math.pow(Math.max(0,Math.abs(o)-c)/(1-c),pe.magnetic?1:pe.curve/100),pe.magnetic||(us*=1-pe.speed/100*Math.min(1,Math.max(0,(n-45)/65))*(1-Math.abs(us))),ko=(r?.buttons[7]?.value||0)**(pe.magnetic?1:pe.gas/100),Ho=(r?.buttons[6]?.value||0)**(pe.magnetic?1:pe.brake/100);const u=r?r.name.startsWith("PS ")?"sony":"xbox":"keyboard";if(yc.dataset.pad!==u&&(yc.dataset.pad=u),Iu=r?.edges||0,na=r?.vibrationActuator,(!r||s!=="paused"&&s!=="start"||ei(9))&&(xe&&En(null),Go=null,Yr=0),s==="welcome"){ei(0)&&i.emit("welcome");return}if(ei(9)?i.emit(s==="start"?"confirm":"pause"):s==="drive"?(ei(3)&&i.emit("camera"),ei(2)&&i.emit("reset")):r&&(s==="start"||s==="paused")&&Uv(r,s,i,t,e),s==="start"||s==="paused"){const h=f=>Math.round(f*100)+"%";for(const f of Es){if(!f.getClientRects().length)continue;const d=f.querySelector("summary span");f.open&&!f.querySelector(".manual").hidden&&performance.now()-Bo>100&&(Rv(f,r),Bo=performance.now());const g=vi&&!r?"锁定设备已断开":r?r.name+(na?.playEffect?" · 支持震动":" · 已连接"):a?"未识别布局 · "+a.slice(0,32):l?"按手柄 A / × 激活":"浏览器未提供手柄接口";d.textContent!==g&&(d.textContent=g),f.open&&(f.querySelector(".live").textContent=r?"摇杆 "+h(o)+" → 转向 "+h(us)+"　油门 "+h(ko)+"　刹车 "+h(Ho):pe.magnetic?"未检测到标准手柄，请检查键盘映射":g)}}}function Dv(i,t){const e=i.keys,n=Number(e.has("KeyD")||e.has("ArrowRight"))-Number(e.has("KeyA")||e.has("ArrowLeft"));let s=t;On*n<0&&(s=Math.max(0,t-Math.abs(On)*.16),On=Math.sign(On)*Math.max(0,Math.abs(On)-t/.16));const r=s/(n?pe.time/1e3:.16);On+=Math.max(-r,Math.min(r,n-On));const a=i.wheel.steer+i.tiltSteer,l=n||On?On:Math.abs(a)>Math.abs(us)?a:us;return{steer:Math.max(-1,Math.min(1,l)),throttle:Math.max(i.throttle,ko),brake:Math.max(i.brake,Ho)}}let xe,Go,Yr=0,Mc=0;function En(i){xe?.classList.remove("pad-focus"),xe=i,i&&(i.classList.add("pad-focus"),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function Iv(i,t,e,n,s){const r=i.querySelector(".adjust:not([hidden])"),a=()=>[...r.querySelectorAll("button:enabled,input[type=range]:enabled")].filter(u=>u.getClientRects().length),l=r.contains(xe);if(ei(1)){if(n.clearArmed){s();return}l?En(t):(i.open=!1,En(i.closest("#start")?document.getElementById("open-tune"):i.querySelector("summary")));return}if(ei(0)){l?xe.type==="range"?xe.max==="1"&&ll(xe):xe.click():En(a()[0]||t);return}if(!e)return;if(s(),l&&xe.type==="range"&&Math.abs(e)===2){e>0?xe.stepUp():xe.stepDown(),xe.dispatchEvent(new Event("input",{bubbles:!0}));return}const o=l?a():[...i.querySelectorAll("[data-page]")],c=o[(o.indexOf(xe)+Math.sign(e)+o.length)%o.length];l?En(c):c.click()}function Uv(i,t,e,n,s){const r=document.getElementById(t==="start"?"start":"pause"),a=r.querySelector(".tune[open]"),l=a?.querySelector("[data-page][aria-pressed=true]"),o=l||r.querySelector(t==="start"?"#btn-start":"#btn-resume"),c=()=>[...r.querySelectorAll("button:enabled,summary,input[type=range]")].filter(p=>p.getClientRects().length&&(p.tagName==="SUMMARY"||!p.closest("details:not([open])")));if(a&&!l)return;(Go!==t||a&&xe!==l&&!a.querySelector(".adjust:not([hidden])")?.contains(xe)||!xe?.isConnected||!xe.getClientRects().length||xe.tagName!=="SUMMARY"&&xe.closest("details:not([open])"))&&(En(o),Go=t);const u=p=>i.buttons[p]?.pressed,h=i.axes[0]||0,f=i.axes[1]||0,d=u(12)?-1:u(13)?1:u(14)?-2:u(15)?2:Math.max(Math.abs(h),Math.abs(f))<.58?0:Math.abs(h)>Math.abs(f)?2*Math.sign(h):Math.sign(f),g=performance.now(),v=d&&(d!==Yr||g>=Mc);if(v&&(Mc=g+(d===Yr?110:370)),Yr=d,!!xe){if(a){Iv(a,l,v?d:0,n,s);return}if(ei(1)){if(n.clearArmed){s();return}t==="paused"?e.emit("pause"):En(o)}else if(ei(0)){const p=xe.dataset.vehicle;xe.click(),p&&En(c().find(m=>m.dataset.vehicle===p))}else if(v){s();const p=c(),m=p.indexOf(xe);En(p[(m+Math.sign(d)+p.length)%p.length])}}}let Iu=0,na,Sc=0;const ei=i=>Iu&1<<i;function Nv(i,t){const e=performance.now();if(!na?.playEffect||!pe.rumble)return;const n=t.find(l=>l.type==="wall")?.impact||0;if(!n&&e<Sc)return;const s=pe.rumble/100,r=Math.min(1,n/9+i.kerb*.56)*s,a=Math.min(1,i.kerb+i.slip*.65+Math.abs(i.bump)*12)*s;if(!(r+a<.035)){Sc=e+55;try{na.playEffect("dual-rumble",{duration:n?135:65,startDelay:0,strongMagnitude:r,weakMagnitude:a})?.catch(()=>{})}catch{}}}const le={trackId:"nanning_kart_v8.2.0",storageKey:"nk_ta_v1:nanning_kart_v8.2.0:phys5",physicsHz:240,maxFrameDt:.05,kart:{mass:145,wheelbase:1.05,trackWidth:1.3,wheelRadius:.139,gears:[4.149,3.5,3.1,2.7,2.149,1.8],finalDrive:2.7,reverseRatio:-2.298,torqueLut:[[0,0],[1e3,5],[6e3,11],[8500,15],[10500,17],[12e3,18],[13200,20],[14400,14],[15700,6],[16500,5]],idleRpm:3e3,launchRpm:8e3,limiterRpm:14e3,shiftUpRpm:13400,shiftDownRpm:9500,downshiftCoastRpm:8e3,shiftUpTime:.13,shiftDownTime:.14,driveEfficiency:.92,coastTorqueRef:4,coastRpmRef:12500,tractionAccel:11,cdA:.715,airDensity:1.2,crr:.015,brakeDecel:8.4,latGripAccel:14.8,steerAssist:.95,maxSteer:28*Math.PI/180,steerBuildRate:7.5,steerReturnRate:10,reverseMaxSpeed:8/3.6,reverseAccel:2.5,reverseHoldTime:.35,bodyRadius:.42,bodyCircleOffset:.45},spawnMatrix:"AC_HOTLAP_START_0",gateKeys:["AC_TIME_0","AC_TIME_1","AC_TIME_2"],surfaces:{ROAD:{key:"ROAD",friction:.99,damping:.003,valid:!0,drivable:!0},CONCRETE:{key:"CONCRETE",friction:.96,damping:.005,valid:!0,drivable:!0},PIT:{key:"PIT",friction:.96,damping:.005,valid:!0,drivable:!0,pitLane:!0},KERB:{key:"KERB",friction:.97,damping:.015,valid:!1,drivable:!0,rumble:!0},RUMBLE:{key:"RUMBLE",friction:.93,damping:.007,valid:!1,drivable:!0,rumble:!0},GRASS:{key:"GRASS",friction:.67,damping:.065,valid:!1,drivable:!0,rough:!0},RUNOFF:{key:"RUNOFF",friction:.88,damping:.014,valid:!1,drivable:!0,rough:!0},WALL:{key:"WALL",friction:.5,damping:0,valid:!1,drivable:!1,solid:!0}}},qt=(i,t,e)=>i<t?t:i>e?e:i;function Fv(i,t=le.kart.torqueLut){if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<=t[e][0]){const[n,s]=t[e-1],[r,a]=t[e];return s+(a-s)*(i-n)/(r-n)}return t[t.length-1][1]}const xn=4;function Ov(i,t){const e=t.meshes,n=new Map,s=[],r=Y=>{let ct=n.get(Y);return ct===void 0&&(ct=s.length,n.set(Y,ct),s.push(Y)),ct};let a=0,l=0;for(const Y of e)a+=Y.vertexCount,l+=Y.indexCount;const o=l/3,c=new Uint8Array(o);let u=0;for(const Y of e){const ct=Y.indexCount/3;c.fill(r(Y.surface),u,u+ct),u+=ct}const h=Bv(i,t,a,l);let f,d;if(h)({positions:f,indices:d}=h);else{f=new Float32Array(a*3),d=new Uint32Array(l);let Y=0,ct=0;for(const ut of e){const Tt=new Float32Array(i,ut.vertexOffset,ut.vertexCount*3);f.set(Tt,Y*3);const ft=new Uint16Array(i,ut.indexOffset,ut.indexCount);for(let At=0;At<ut.indexCount;At++)d[ct+At]=ft[At]+Y;Y+=ut.vertexCount,ct+=ut.indexCount}}let g=1/0,v=-1/0,p=1/0,m=-1/0,x=1/0,y=-1/0;for(let Y=0;Y<f.length;Y+=3){const ct=f[Y],ut=f[Y+1],Tt=f[Y+2];ct<g&&(g=ct),ct>v&&(v=ct),Tt<p&&(p=Tt),Tt>m&&(m=Tt),ut<x&&(x=ut),ut>y&&(y=ut)}const M=Math.floor(g)-2,R=Math.floor(p)-2,T=Math.ceil((v-M+2)/xn),A=Math.ceil((m-R+2)/xn),C=T*A,O=new Uint32Array(C),_=new Uint16Array(o*4),S=new Uint8Array(o),U=new Uint8Array(o);for(let Y=0;Y<o;Y++)U[Y]=c[Y];const D=new Set,I=n.get("CONCRETE"),z=n.get("WALL");I!==void 0&&D.add(I),z!==void 0&&D.add(z);let H=0;for(let Y=0;Y<o;Y++){const ct=d[Y*3]*3,ut=d[Y*3+1]*3,Tt=d[Y*3+2]*3,ft=f[ct],At=f[ct+2],Xt=f[ut],Pt=f[ut+2],B=f[Tt],Zt=f[Tt+2];let Nt=ft<Xt?ft<B?ft:B:Xt<B?Xt:B,Yt=ft>Xt?ft>B?ft:B:Xt>B?Xt:B,Ft=At<Pt?At<Zt?At:Zt:Pt<Zt?Pt:Zt,Rt=At>Pt?At>Zt?At:Zt:Pt>Zt?Pt:Zt,Mt=Math.floor((Nt-M)/xn),L=Math.floor((Yt-M)/xn),b=Math.floor((Ft-R)/xn),W=Math.floor((Rt-R)/xn);Mt<0&&(Mt=0),b<0&&(b=0),L>=T&&(L=T-1),W>=A&&(W=A-1),L<Mt&&(L=Mt),W<b&&(W=b),_[Y*4]=Mt,_[Y*4+1]=L,_[Y*4+2]=b,_[Y*4+3]=W;for(let it=b;it<=W;it++){const ot=it*T;for(let st=Mt;st<=L;st++)O[ot+st]++}if(H+=(L-Mt+1)*(W-b+1),D.has(c[Y])){const it=f[ct+1],ot=f[ut+1],st=f[Tt+1],Dt=Xt-ft,gt=ot-it,wt=Pt-At,Qt=B-ft,dt=st-it,Et=Zt-At,kt=gt*Et-wt*dt,Ot=wt*Qt-Dt*Et,_t=Dt*dt-gt*Qt,ee=Math.hypot(kt,Ot,_t);ee>1e-12&&Math.abs(Ot)/ee<.55&&(S[Y]=1)}}const K=new Uint32Array(C+1);for(let Y=0;Y<C;Y++)K[Y+1]=K[Y]+O[Y];const V=K.slice(),k=new Uint32Array(H);for(let Y=0;Y<o;Y++){const ct=_[Y*4],ut=_[Y*4+1],Tt=_[Y*4+2],ft=_[Y*4+3];for(let At=Tt;At<=ft;At++){const Xt=At*T;for(let Pt=ct;Pt<=ut;Pt++){const B=Xt+Pt;k[V[B]++]=Y}}}const nt=(Y,ct)=>{let ut=Math.floor((Y-M)/xn),Tt=Math.floor((ct-R)/xn);return ut<0?ut=0:ut>=T&&(ut=T-1),Tt<0?Tt=0:Tt>=A&&(Tt=A-1),Tt*T+ut},j=n.get("WALL");function pt(Y,ct,ut=1/0){const Tt=nt(Y,ct),ft=K[Tt],At=K[Tt+1];let Xt=-1/0,Pt=-1;for(let Kt=ft;Kt<At;Kt++){const Jt=k[Kt];if(c[Jt]===j)continue;const yt=d[Jt*3]*3,J=d[Jt*3+1]*3,at=d[Jt*3+2]*3,xt=f[yt],St=f[yt+2],ne=f[J],ce=f[J+2],ve=f[at],te=f[at+2],we=(ce-te)*(xt-ve)+(ve-ne)*(St-te);if(we===0)continue;const We=((ce-te)*(Y-ve)+(ve-ne)*(ct-te))/we,Ln=((te-St)*(Y-ve)+(xt-ve)*(ct-te))/we,Si=1-We-Ln;if(We<-.002||Ln<-.002||Si<-.002)continue;const fn=We*f[yt+1]+Ln*f[J+1]+Si*f[at+1];fn<=ut&&fn>Xt&&(Xt=fn,Pt=Jt)}if(Pt<0)return null;const B=d[Pt*3]*3,Zt=d[Pt*3+1]*3,Nt=d[Pt*3+2]*3,Yt=f[B],Ft=f[B+1],Rt=f[B+2],Mt=f[Zt],L=f[Zt+1],b=f[Zt+2],W=f[Nt],it=f[Nt+1],ot=f[Nt+2],st=Mt-Yt,Dt=L-Ft,gt=b-Rt,wt=W-Yt,Qt=it-Ft,dt=ot-Rt;let Et=Dt*dt-gt*Qt,kt=gt*wt-st*dt,Ot=st*Qt-Dt*wt;kt<0&&(Et=-Et,kt=-kt,Ot=-Ot);const _t=Math.hypot(Et,kt,Ot)||1,ee=s[c[Pt]];return{y:Xt,nx:Et/_t,ny:kt/_t,nz:Ot/_t,surface:ee,surfaceId:c[Pt]}}function bt(Y,ct,ut){let Tt=null,ft=Y,At=ct;for(let Xt=0;Xt<2;Xt++){let Pt=!1,B=Math.floor((ft-ut-M)/xn),Zt=Math.floor((ft+ut-M)/xn),Nt=Math.floor((At-ut-R)/xn),Yt=Math.floor((At+ut-R)/xn);B<0&&(B=0),Nt<0&&(Nt=0),Zt>=T&&(Zt=T-1),Yt>=A&&(Yt=A-1);for(let Ft=Nt;Ft<=Yt;Ft++){const Rt=Ft*T;for(let Mt=B;Mt<=Zt;Mt++){const L=Rt+Mt,b=K[L],W=K[L+1];for(let it=b;it<W;it++){const ot=k[it];if(!S[ot])continue;const st=d[ot*3]*3,Dt=d[ot*3+1]*3,gt=d[ot*3+2]*3,wt=f[st],Qt=f[st+2],dt=f[Dt],Et=f[Dt+2],kt=f[gt],Ot=f[gt+2];let _t=1/0,ee=0,Kt=0,Jt=dt-wt,G=Et-Qt,yt=Jt*Jt+G*G,J=yt>1e-12?((ft-wt)*Jt+(At-Qt)*G)/yt:0;J=J<0?0:J>1?1:J;let at=wt+Jt*J,xt=Qt+G*J,St=(ft-at)*(ft-at)+(At-xt)*(At-xt);if(St<_t&&(_t=St,ee=at,Kt=xt),Jt=kt-dt,G=Ot-Et,yt=Jt*Jt+G*G,J=yt>1e-12?((ft-dt)*Jt+(At-Et)*G)/yt:0,J=J<0?0:J>1?1:J,at=dt+Jt*J,xt=Et+G*J,St=(ft-at)*(ft-at)+(At-xt)*(At-xt),St<_t&&(_t=St,ee=at,Kt=xt),Jt=wt-kt,G=Qt-Ot,yt=Jt*Jt+G*G,J=yt>1e-12?((ft-kt)*Jt+(At-Ot)*G)/yt:0,J=J<0?0:J>1?1:J,at=kt+Jt*J,xt=Ot+G*J,St=(ft-at)*(ft-at)+(At-xt)*(At-xt),St<_t&&(_t=St,ee=at,Kt=xt),_t<ut*ut){let ne=Math.sqrt(_t),ce,ve;if(ne>1e-6)ce=(ft-ee)/ne,ve=(At-Kt)/ne;else{const we=dt-wt,We=Et-Qt,Ln=Math.hypot(we,We)||1;ce=-We/Ln,ve=we/Ln,ne=0}const te=ut-ne+.001;ft+=ce*te,At+=ve*te,Tt={x:ft,z:At,nx:ce,nz:ve,depth:te,surface:s[c[ot]]},Pt=!0}}}}if(!Pt)break}return Tt}const rt={vertices:a,triangles:o,sections:e.length,surfaces:Object.fromEntries(s.map(Y=>[Y,0])),grid:{nx:T,nz:A,cell:xn,registrations:H,wallFaces:S.reduce((Y,ct)=>Y+ct,0)}};for(let Y=0;Y<o;Y++)rt.surfaces[s[c[Y]]]++;return{groundAt:pt,resolveCircle:bt,stats:rt,bounds:{minX:g,maxX:v,minY:x,maxY:y,minZ:p,maxZ:m},surfaceKeys:s}}function Bv(i,t,e,n){const s=new DataView(i);if(s.getUint32(0,!0)!==826493774)return null;const r=s.getUint32(4,!0),a=s.getUint32(8,!0),l=s.getUint32(12,!0),o=t.collision?.positionScale||1e4,c=new Uint8Array(i),u=16+r*32;if(a!==e||l!==n||u>c.length)throw new Error("NKC1 counts do not match track manifest");const h=new Float32Array(e*3),f=new Uint32Array(n);let d=0,g=0;for(let v=0;v<r;v++){const p=16+v*32,m=s.getFloat32(p,!0),x=s.getFloat32(p+4,!0),y=s.getFloat32(p+8,!0),M=s.getUint32(p+12,!0),R=s.getUint32(p+16,!0);if(d+M>e||g+R>n)throw new Error("Invalid NKC1 group counts");let T=u+s.getUint32(p+20,!0),A=0,C=0,O=0;const _=()=>{let U=0,D=0,I;do{if(T>=c.length)throw new Error("Truncated NKC1 vertex data");I=c[T++],U|=(I&127)<<D,D+=7}while(I&128);return U>>>1^-(U&1)};for(let U=0;U<M;U++){A+=_(),C+=_(),O+=_();const D=(d+U)*3;h[D]=m+A/o,h[D+1]=x+C/o,h[D+2]=y+O/o}T=u+s.getUint32(p+24,!0);let S=0;for(let U=0;U<R;U++)S+=_(),f[g+U]=S+d;d+=M,g+=R}if(d!==e||g!==n)throw new Error("NKC1 groups are incomplete");return{positions:h,indices:f}}function zv(i){const e=i.routes.fast_lane.map(h=>({x:h[0],y:h[1],z:h[2],s:h[3],id:h[4]})),n=e.length,s=e.map((h,f)=>{const d=e[Math.max(0,f-1)],g=e[Math.min(n-1,f+1)],v=g.x-d.x,p=g.z-d.z,m=Math.hypot(v,p)||1;return{x:v/m,z:p/m}});let r=1/0,a=-1/0,l=1/0,o=-1/0;for(const h of e)h.x<r&&(r=h.x),h.x>a&&(a=h.x),h.z<l&&(l=h.z),h.z>o&&(o=h.z);const c=e[n-1].s;function u(h,f,d=null,g=15){if(d==null){let m=0,x=1/0;for(let y=0;y<n;y++){const M=e[y].x-h,R=e[y].z-f,T=M*M+R*R;T<x&&(x=T,m=y)}return m}let v=d,p=1/0;for(let m=-g;m<=g;m++){const x=((d+m)%n+n)%n,y=e[x].x-h,M=e[x].z-f,R=y*y+M*M;R<p&&(p=R,v=x)}return v}return{lane:e,tangents:s,nearestIndex:u,bounds:{minX:r,maxX:a,minZ:l,maxZ:o},total:c}}const kv=2,cl=3e4,Uu=18e4,ia=i=>Number.isFinite(i)&&i>=cl&&i<=Uu,bc=.5;class Hv{constructor(t,e){this.course=e,this.gates=le.gateKeys.map((n,s)=>{const r=t.matrices[n+"_L"],a=t.matrices[n+"_R"];if(!r||!a)throw new Error("缺少门线矩阵 "+n);const l={x:r[12],z:r[14]},o={x:a[12],z:a[14]};let c=r[8],u=r[10];const h=Math.hypot(c,u)||1;c/=h,u/=h;const f=o.x-l.x,d=o.z-l.z,g=Math.hypot(f,d),v=e.nearestIndex((l.x+o.x)/2,(l.z+o.z)/2);return{index:s,key:n,L:l,R:o,width:g,gx:f/g,gz:d/g,nx:c,nz:u,nearest:v,s:e.lane[v].s,armed:!1,lastEvent:-1/0,tangentDot:c*e.tangents[v].x+u*e.tangents[v].z}}),this.resetAll()}resetAll(){this.state="runout",this.expected=0,this.lapNo=0,this.lapStart=0,this.sectorStart=0,this.sectors=[],this.invalid=new Set,this.lastLap=null;for(const t of this.gates)t.armed=!1,t.lastEvent=-1/0}resync(t){for(const e of this.gates){const n=(t.x-e.L.x)*e.nx+(t.z-e.L.z)*e.nz;e.armed=n<=-.8,e.lastEvent=-1/0}}addInvalid(t){this.state==="timing"&&this.invalid.add(t)}signedDist(t,e,n){return(e-t.L.x)*t.nx+(n-t.L.z)*t.nz}update(t,e,n,s,r=!1){const a=[],l=e.x-t.x,o=e.z-t.z,c=Math.hypot(l,o),u=Math.max(1,Math.ceil(c/.5));for(let h=0;h<u;h++){const f=h/u,d=(h+1)/u,g=t.x+l*f,v=t.z+o*f,p=t.x+l*d,m=t.z+o*d,x=n+(s-n)*f,y=n+(s-n)*d;for(const M of this.gates){const R=this.signedDist(M,g,v),T=this.signedDist(M,p,m);if(R<=-.8&&(M.armed=!0),R<0&&T>=0){const A=R/(R-T),C=g+(p-g)*A,O=v+(m-v)*A,_=(C-M.L.x)*M.gx+(O-M.L.z)*M.gz;_>=-bc&&_<=M.width+bc?M.armed&&!r&&x-M.lastEvent>=kv-1e-6&&y>M.lastEvent&&(M.lastEvent=x+(y-x)*A,M.armed=!1,this.handleGate(M,M.lastEvent,a)):M.armed=!1}else T<=-.8&&(M.armed=!0)}}return a}handleGate(t,e,n){const s=t.index;if(s===0){if(this.state==="runout"){this.startLap(e,n);return}this.expected!==0&&this.invalid.add("cut"),this.finishLap(e,n),this.startLap(e,n);return}this.state==="timing"&&(this.expected===s?(this.sectors.push(e-this.sectorStart),this.sectorStart=e,this.expected=(s+1)%3,n.push({type:"sector",gate:s,time:e,sectorMs:Math.round((e-this.lapStart)*1e3)})):(this.invalid.add("cut"),this.expected=(s+1)%3))}startLap(t,e){this.state="timing",this.lapNo+=1,this.lapStart=t,this.sectorStart=t,this.sectors=[],this.invalid=new Set,this.expected=1,e.push({type:"lapStart",lapNo:this.lapNo,time:t})}finishLap(t,e){const n=Math.round((t-this.lapStart)*1e3),s=[...this.invalid],r=s.length===0&&ia(n);ia(n)||s.push(n<cl?"short":"long");const a=this.sectors.slice();this.state==="timing"&&a.push(t-this.sectorStart);const l={type:"lap",lapNo:this.lapNo,lapTimeMs:n,valid:r,reasons:s,sectorsMs:a.map(o=>Math.round(o*1e3)),time:t};this.lastLap=l,e.push(l)}snapshot(t){const e=this.state==="timing";return{state:this.state,lapNo:this.lapNo,timing:e,currentMs:e?Math.max(0,Math.round((t-this.lapStart)*1e3)):0,sectorMs:e?Math.max(0,Math.round((t-this.sectorStart)*1e3)):0,sectors:this.sectors.slice(),invalidReasons:[...this.invalid],lastLap:this.lastLap,expected:this.expected}}}const Gv=36,Vv=34,Wv=1.38,Xv=1,qv=.34,os={frontB:Gv,rearB:Vv,shape:Wv,grip:Xv,scrub:qv};function wc(i){i.tireLoad=i.kerb=i.bump=i.slip=i.travel=i.kerbLoad=0,i.driveAccel=i.axleSpeed=i.longG=i.latG=i.unload=i.axleSlip=i.wheelAngle=i.cornerDrag=0,i.frontSlip=i.rearSlip=i.frontAy=i.rearAy=i.rearLeftSlip=i.rearRightSlip=0,i.frontUse=i.rearUse=i.axleDrag=i.rearDemand=i.frontDemand=0,i.frontScale=i.rearScale=1,i.frontGrip=i.rearGrip=1,i.wheelHits=[]}function Yv(i,t,e,n){const s=i.wheelHits,r=Math.abs(i.speed);let a=0;for(let f=0;f<4;f++){const d=f%2?-.52:.52,g=f<2?.48:-.48;s[f]=i.world.groundAt(i.pos.x+e*d+t*g,i.pos.z-t*d+e*g,i.pos.y+.8),le.surfaces[s[f]?.surface]?.rumble&&a++}i.travel+=r*n;const l=Math.min(1,r/16);i.kerbLoad=a/4,i.kerb=Math.sqrt(i.kerbLoad)*l;function o(f){const d=le.surfaces[f?.surface];return d?.drivable?d.friction/.99*(d.rumble?.81-.22*l:1):.25}i.frontGrip=(o(s[0])+o(s[1]))/2,i.rearGrip=(o(s[2])+o(s[3]))/2;const c=i.travel,h=l*(.0025*Math.sin(c*2.7)+.0015*Math.sin(c*5.1))+i.kerb*(.017*Math.sin(c*6.8)+.009);i.bump+=(h-i.bump)*Math.min(1,n*85)}function Kv(i,t,e,n){const[s,r,a,l]=i.wheelHits;if(!s||!r||!a||!l)return t;const o=(s.y+r.y+a.y+l.y)/4;if(Math.abs(o-t.y)>.18)return t;const c=qt((s.y+a.y-r.y-l.y)/2.08,-.25,.25),u=qt((s.y+r.y-a.y-l.y)/1.92,-.25,.25),h=1/Math.hypot(c,1,u);return{y:o,nx:-(c*n+u*e)*h,ny:h,nz:(c*e-u*n)*h,surface:t.surface}}function $v(i,t,e,n,s,r){const a=le.kart,l=Math.abs(t),o=a.wheelbase/2,c=1-Math.exp(-r/.085);i.longG+=(qt(n/9.81,-1.25,1.25)-i.longG)*c;const u=qt(.109*i.longG,-.095,.105),h=qt(i.driveAccel/a.tractionAccel,0,1),f=qt(s*3,0,1),d=qt((t-2)/3,0,1),g=a.trackWidth*.5,v=i.yawRate*g,p=Math.max(l,5),m=d*qt((Math.abs(i.latG)-.43)*.86+Math.abs(i.wheelAngle)*.34,0,.94),x=Math.sign(i.latG)*m,y=i.axleSpeed=t+d*(v*x+p*(h*.042-s*.035));i.rearLeftSlip=(y-t-v)/p,i.rearRightSlip=(y-t+v)/p,i.unload=m;const M=Math.abs(v)*(1-m*m);i.axleDrag=d*os.scrub*2*M;const R=qt(M/p*4,0,.45);i.frontDemand=.58*s,i.rearDemand=Math.min(1,Math.hypot(.52*s+.62*h,R)),i.frontScale=i.frontGrip*(1-u)*Dr(i.frontDemand),i.rearScale=i.rearGrip*(1+u)*Dr(i.rearDemand);const T=a.latGripAccel*os.grip*i.frontScale,A=a.latGripAccel*os.grip*i.rearScale,C=Math.min(a.latGripAccel,T*.98,A*.935),O=-i.steer*Math.min(a.maxSteer,Math.atan(a.wheelbase*C*a.steerAssist/Math.max(t*t,2.25)));i.wheelAngle=O;const _=l>.12?t*Math.tan(O)/a.wheelbase:0,S=o*i.yawRate-e;i.frontSlip=O-Math.atan2(e+o*i.yawRate,p),i.rearSlip=Math.atan2(S,p);const U=i.frontAy=Ec(i.frontSlip,T,os.frontB),D=i.rearAy=Ec(i.rearSlip,A,os.rearB);i.frontUse=d*Math.abs(U)/Math.max(.01,T)*Dr(i.frontDemand),i.rearUse=d*Math.abs(D)/Math.max(.01,A)*Dr(i.rearDemand),i.latG+=(d*(U+D)/19.62-i.latG)*c,i.axleSlip=d*h*qt((i.rearUse-.42)*1.8,0,1),i.cornerDrag=d*Math.max(0,U*Math.tan(O))*.5+i.axleDrag,i.tireLoad=d*Math.max(Math.abs(U)/Math.max(T,.01),Math.abs(D)/Math.max(A,.01));const I=.52*i.yawRate*(1-m*m),z=(U-D)*o/(2*.31)-I+(f*14+d*3+Math.max(0,t-14)*.95)*(_-i.yawRate),H=1.26*a.latGripAccel/Math.max(l,4);i.yawRate=qt(i.yawRate+r*(d*z+(1-d)*30*(_-i.yawRate)),-H,H),i.slip=d*qt((Math.max(Math.abs(i.frontSlip),Math.abs(i.rearSlip))-.031)*14,0,1);const K=qt(-e/r,-A,A);return e+r*(d*(U+D)/2+(1-d)*K)}function Dr(i){return Math.sqrt(Math.max(0,1-i*i))}function Ec(i,t,e){return t*Math.sin(os.shape*Math.atan(e*i))}const Wa=9.81,Tc=60/(2*Math.PI);class Zv{constructor(t){this.brakePressure=0,this.world=t,wc(this),this.pos={x:0,y:0,z:0},this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.surface="ROAD",this.normal={x:0,y:1,z:0},this.grounded=!0,this.contacts=0,this.lastWallHit=null,this.airTime=0,this.gear=1,this.rpm=le.kart.idleRpm,this.shiftTimer=0,this.shiftTotal=0,this.shiftTarget=1,this.reverseHold=0,this.shiftCount=0,this.limiterHits=0,this._driveFactor=0}placeAt(t,e,n,s=null){this.brakePressure=0,wc(this),this.pos.x=t,this.pos.z=e,this.yaw=n,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.gear=1,this.rpm=le.kart.idleRpm,this.shiftTimer=0,this.shiftTarget=1,this.reverseHold=0;const r=s!==null?s+2:500,a=this.world.groundAt(t,e,r)||this.world.groundAt(t,e,500);a?(this.pos.y=a.y,this.normal={x:a.nx,y:a.ny,z:a.nz},this.surface=a.surface,this.grounded=!0,this.airTime=0):this.grounded=!1}get speed(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}get speedKmh(){return Math.abs(this.speed)*3.6}get gearLabel(){return this.gear<0?"R":String(this.gear)}_beginShift(t,e,n,s){return this.shiftTimer>0?!1:(this.shiftTarget=t,this.shiftTimer=e,this.shiftTotal=e,this.shiftCount++,s.push({type:"shift",dir:n,from:this.gear,to:t}),!0)}step(t,e){const n=le.kart,s=[],r=qt(e.steer,-1,1),a=r-this.steer,o=(Math.abs(r)>Math.abs(this.steer)?n.steerBuildRate:n.steerReturnRate)*t;this.steer+=Math.abs(a)<=o?a:Math.sign(a)*o;const c=Math.sin(this.yaw),u=Math.cos(this.yaw);let h=this.vx*c+this.vz*u,f=this.vx*u-this.vz*c;const d=le.surfaces[this.surface]||le.surfaces.ROAD,g=d.friction/.99;Yv(this,c,u,t);let v=1;d.key==="GRASS"?v=7:d.key==="RUNOFF"?v=2.2:(d.key==="KERB"||d.key==="RUMBLE")&&(v=1.15);const p=n.crr*v,m=qt(e.throttle,0,1),x=qt(e.brake,0,1);this.brakePressure=Math.min(x,this.brakePressure+t/.14);const y=this.brakePressure;let M=0;if(this.driveAccel=0,this.gear<0?m>.05&&h>-.4&&(this.gear=1,this.shiftTimer=0,this.reverseHold=0,this.rpm=n.idleRpm):h<.35&&y>.3&&m<.05?(this.reverseHold+=t,this.reverseHold>=n.reverseHoldTime&&(this.gear=-1,this.shiftTimer=0,this.reverseHold=0,s.push({type:"shift",dir:"reverse",from:1,to:-1}))):this.reverseHold=0,this.gear<0){this.shiftTimer=0,y>.02&&h>-n.reverseMaxSpeed&&(M-=y*n.reverseAccel);const D=Math.abs(h)/n.wheelRadius*Math.abs(n.reverseRatio)*n.finalDrive*Tc;this.rpm=qt(Math.max(D,n.idleRpm),0,n.limiterRpm+400),this._driveFactor=y>.02?.5:0}else{this.shiftTimer>0&&(this.shiftTimer-=t,this.shiftTimer<=0&&(this.shiftTimer=0,this.gear=this.shiftTarget,s.push({type:"gear",gear:this.gear})));const D=n.gears[this.gear-1],I=Math.abs(h)/n.wheelRadius*D*n.finalDrive*Tc;if(this.shiftTimer<=0&&h>.8){if(I>=n.shiftUpRpm&&this.gear<n.gears.length&&m>.05)this._beginShift(this.gear+1,n.shiftUpTime,"up",s);else if(this.gear>1){const z=m>.05?n.shiftDownRpm:n.downshiftCoastRpm;I<z&&this._beginShift(this.gear-1,n.shiftDownTime,"down",s)}}if(this.shiftTimer<=0){const z=Math.max(I,n.launchRpm);if(m>0&&h>=-.3&&z<n.limiterRpm){const H=Fv(z);let K=m*H*D*n.finalDrive/n.wheelRadius*n.driveEfficiency/n.mass;const V=d.drivable?g:g*.55,k=n.tractionAccel*Math.min(V,this.rearGrip)*Math.sqrt(1-.72*this.rearUse**2);K>k&&(K=k),this.driveAccel=K,M+=K}else z>=n.limiterRpm&&m>.05&&this.limiterHits++;if(m<.02&&h>.4){const H=n.coastTorqueRef*(.35+Math.min(1,I/n.coastRpmRef));M-=(1-.75*y)*(H*D*n.finalDrive)/n.wheelRadius/n.mass}this.rpm=qt(Math.max(I,m>.05?n.launchRpm:n.idleRpm),0,n.limiterRpm+400),this._driveFactor=m>.05?1:0}else this.rpm=qt(this.rpm-9e3*t,n.idleRpm,n.limiterRpm),this._driveFactor=0;y>0&&h>.05&&(M-=y*n.brakeDecel*(d.drivable?1:.55)*Math.sqrt(1-.44*(this.frontUse**2+this.rearUse**2)/2))}const R=.5*n.airDensity*n.cdA*h*Math.abs(h)/n.mass;let T=0;Math.abs(h)>.05?T=Math.sign(h)*p*Wa:m<.02&&y<.02&&(h=0),M-=R+T+Math.sign(h)*this.kerbLoad*Math.min(4,Math.abs(h)*.19),m<.02&&y<.02&&Math.abs(h)<4&&(M-=Math.sign(h)*2.4*(1-Math.abs(h)/4));const A=h;h+=M*t,this.gear>0&&y>0&&m<.05&&A>0&&h<0&&(h=0),this.gear<0&&h<-n.reverseMaxSpeed&&(h=-n.reverseMaxSpeed),m<.02&&y<.02&&Math.abs(h)<.22&&(h=0),f=$v(this,h,f,M,y,t),h-=this.cornerDrag*t,this.vx=h*c+f*u,this.vz=h*u-f*c,this.yaw+=this.yawRate*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t;const C=Math.sin(this.yaw),O=Math.cos(this.yaw);let _=null;for(const D of[n.bodyCircleOffset,-n.bodyCircleOffset]){const I=this.pos.x+C*D,z=this.pos.z+O*D,H=this.world.resolveCircle(I,z,n.bodyRadius);if(H){this.pos.x+=H.x-I,this.pos.z+=H.z-z;const K=this.vx*H.nx+this.vz*H.nz;if(K<0){const V=-K;this.vx-=1.12*K*H.nx,this.vz-=1.12*K*H.nz,this.vx*=.965,this.vz*=.965,_={nx:H.nx,nz:H.nz,depth:H.depth,impact:V,surface:H.surface}}}}_&&(this.contacts++,this.yawRate*=.55,_.impact>1.2&&(s.push({type:"wall",..._}),this.lastWallHit=_));const S=this.world.groundAt(this.pos.x,this.pos.z,this.pos.y+.9),U=S&&Kv(this,S,c,u);if(U){const D=U.y-this.pos.y,I=(1.5+Math.abs(h)*.22)*t;this.pos.y+=Math.abs(D)<=I?D:Math.sign(D)*I,this.normal.x+=(U.nx-this.normal.x)*Math.min(1,12*t),this.normal.y+=(U.ny-this.normal.y)*Math.min(1,12*t),this.normal.z+=(U.nz-this.normal.z)*Math.min(1,12*t);const z=Math.hypot(this.normal.x,this.normal.y,this.normal.z)||1;this.normal.x/=z,this.normal.y/=z,this.normal.z/=z,this.surface=U.surface,this.grounded=!0,this.airTime=0,this.vx+=Wa*this.normal.y*this.normal.x*t,this.vz+=Wa*this.normal.y*this.normal.z*t}else this.grounded=!1,this.airTime+=t;return s}}const Jv={radius:.58,offset:.36,hitMargin:.18,maxPush:.1,restitution:.3,friction:.06,yawKick:.5,maxYawKick:2.4,maxYawNudge:.05,maxHeightGap:1.6,impulseCooldown:.1,impulseCooldownSteps:24},Ac=(i,t,e)=>i<t?t:i>e?e:i;function jv(i,t,e,n,s,r,a,l,o){let c=null;for(const u of[o.offset,-o.offset]){const h=i+e*u,f=t+n*u;for(const d of[o.offset,-o.offset]){const g=s+a*d,v=r+l*d,p=h-g,m=f-v,x=Math.hypot(p,m);(!c||x<c.d)&&(c={d:x,dx:p,dz:m,cx:(h+g)/2,cz:(f+v)/2})}}return c}function Qv(i,t,e=Jv,n=null){const s=[];if(!t||!t.length)return s;const r=e.radius*2,a=r+e.hitMargin+e.offset*2+.5,l=le.kart.mass*(1.9*1.9+1.3*1.3)/12,o=i._kartBump||(i._kartBump={calls:0,last:new Map});o.calls++;const c=n!=null&&Number.isFinite(n)?n:o.calls;for(const u of t){if(!u||!Number.isFinite(u.x)||!Number.isFinite(u.z)||!Number.isFinite(u.yaw)||u.y!=null&&Number.isFinite(u.y)&&Math.abs(u.y-i.pos.y)>e.maxHeightGap||Math.hypot(u.x-i.pos.x,u.z-i.pos.z)>a)continue;const h=Math.sin(i.yaw),f=Math.cos(i.yaw),d=Math.sin(u.yaw),g=Math.cos(u.yaw),v=jv(i.pos.x,i.pos.z,h,f,u.x,u.z,d,g,e);if(!v)continue;const p=r-v.d;if(p<=-e.hitMargin)continue;let m=h,x=f;v.d>1e-4&&(m=v.dx/v.d,x=v.dz/v.d);const y=p>0,M=y?Math.min(p,e.maxPush):0;i.pos.x+=m*M,i.pos.z+=x*M;let R=u.vx,T=u.vz;if(!Number.isFinite(R)||!Number.isFinite(T)){const V=Math.max(0,Number(u.kmh)||0)/3.6;R=d*V,T=g*V}const A=i.vx-R,C=i.vz-T,O=A*m+C*x;let _=0,S=0,U=!1;if(O<0){_=-O;const V=o.last.get(u.id);if(!(V!=null&&(n!=null&&Number.isFinite(n)?c-V<e.impulseCooldown:c-V<e.impulseCooldownSteps))){S=-(1+e.restitution)*O*.5,i.vx+=S*m,i.vz+=S*x;const nt=-x,j=m,pt=A*nt+C*j;i.vx-=nt*pt*e.friction,i.vz-=j*pt*e.friction,o.last.set(u.id,c),U=!0}}if(!y&&_<=0)continue;const D=v.cx-i.pos.x,I=v.cz-i.pos.z,z=_>0?S:M*30,H=I*z*m-D*z*x,K=Ac(H*le.kart.mass/l*e.yawKick,-e.maxYawKick,e.maxYawKick);i.yawRate+=K,i.yaw+=Ac(K*.02,-e.maxYawNudge,e.maxYawNudge),s.push({type:"kart",id:u.id,impact:_,nx:m,nz:x,depth:p,overlapping:y,applied:U})}return s}function Ye(i,t=.6,e=.2){return new Gn({color:i,roughness:t,metalness:e})}function ze(i,t,e,n,s,r,a,l=0,o=0,c=0){const u=new oe(new bn(i,t,e),n);return u.position.set(s,r,a),u.rotation.set(l,o,c),u}function t_(){const i=new Le;i.name="kart";const t=Ye(1579808,.55,.35),e=Ye(3422788,.5,.55),n=Ye(16761370,.42,.2),s=Ye(855568,.92,.02),r=Ye(789775,.9,.02),a=Ye(10134189,.32,.85),l=Ye(15922680,.3,.15),o=Ye(792096,.1,.6);i.add(ze(.82,.045,1.72,t,0,.085,0)),i.add(ze(.08,.07,1.78,e,.28,.125,0)),i.add(ze(.08,.07,1.78,e,-.28,.125,0));for(const D of[-1,1])i.add(ze(.17,.15,.86,e,D*.55,.17,-.04)),i.add(ze(.18,.022,.78,n,D*.55,.252,-.04));i.add(ze(.56,.11,.42,e,0,.155,.84)),i.add(ze(.36,.04,.3,n,0,.22,.86));const c=new oe(new Mn(.032,.032,.96,10),n);c.rotation.z=Math.PI/2,c.position.set(0,.16,1.02),i.add(c);const u=new oe(new Mn(.036,.036,1.1,10),e);u.rotation.z=Math.PI/2,u.position.set(0,.2,-1),i.add(u),i.add(ze(.34,.3,.36,a,.26,.3,-.6)),i.add(ze(.12,.1,.22,t,.44,.38,-.52));const h=new oe(new Mn(.05,.06,.42,10),a);h.rotation.x=Math.PI/2-.25,h.position.set(.34,.36,-.86),i.add(h),i.add(ze(.42,.08,.44,r,0,.2,-.3)),i.add(ze(.42,.52,.07,r,0,.46,-.52,-.22,0,0));const f=new oe(new bs(.16,.3,6,12),t);f.position.set(0,.62,-.26),f.rotation.x=-.2,i.add(f);const d=new oe(new zi(.148,20,14),l);d.position.set(0,1,-.2),i.add(d);const g=new oe(new zi(.152,16,10,0,Math.PI*.9,Math.PI*.32,Math.PI*.26),o);g.position.set(0,1,-.2),g.rotation.y=-Math.PI*.1,i.add(g);const v=ze(.05,.05,.3,n,0,1.13,-.17);i.add(v);const p=new Le;p.position.set(0,.78,.18),p.rotation.x=-.6;const m=new oe(new ws(.125,.02,8,20),t);p.add(m);const x=new oe(new Mn(.035,.035,.05,10),a);x.rotation.x=Math.PI/2,p.add(x),p.add(ze(.22,.028,.028,n,0,0,0)),i.add(p);const y=[],M=(D,I,z,H,K)=>{const V=new Mn(z,z,H,18);V.rotateZ(Math.PI/2);const k=new oe(V,s),nt=new Mn(z*.55,z*.55,H+.012,12);nt.rotateZ(Math.PI/2),k.add(new oe(nt,a));const j=new Le;j.position.set(D,z,I),j.add(k),i.add(j),y.push({pivot:j,mesh:k,r:z,front:K})};M(.65,.525,.135,.13,!0),M(-.65,.525,.135,.13,!0),M(.66,-.525,.16,.17,!1),M(-.66,-.525,.16,.17,!1);const R=new oe(new rl(.95,24),new Ls({color:0,transparent:!0,opacity:.3,depthWrite:!1}));R.rotation.x=-Math.PI/2,R.position.y=.025,i.add(R);const T=new Le;T.name="cockpit";const A=new Le;A.position.set(0,-.3,-.56),A.rotation.x=-.5;const C=new Le,O=new oe(new ws(.112,.019,10,28),Ye(1184792,.62,.25));C.add(O);for(const D of[-1,1]){const I=new oe(new bs(.022,.055,4,8),Ye(1777445,.7,.05));I.rotation.z=Math.PI/2,I.position.set(D*.112,0,0),C.add(I)}C.add(ze(.21,.022,.02,Ye(2896184,.4,.65),0,0,0)),C.add(ze(.022,.1,.02,Ye(2896184,.4,.65),0,.05,0));const _=new oe(new Mn(.03,.03,.035,12),Ye(16761370,.42,.35));_.rotation.x=Math.PI/2,C.add(_),A.add(C),T.add(A);const S=ze(.96,.1,.6,Ye(1843238,.6,.3),0,-.68,-1.18,.06,0,0);T.add(S),T.add(ze(.38,.016,.12,Ye(16761370,.45,.2),0,-.615,-.99,.06,0,0));const U=ze(.24,.06,.025,Ye(790549,.35,.4),0,-.415,-.82,-.5,0,0);T.add(U);for(let D=0;D<5;D++){const I=ze(.022,.015,.01,Ye(3093562,.3,.2),-.064+D*.032,-.405,-.806,-.5,0,0);I.name="led"+D,T.add(I)}for(const D of[-1,1]){const I=new oe(new Mn(.12,.12,.11,16),Ye(855568,.9,.02));I.geometry.rotateZ(Math.PI/2),I.position.set(D*.62,-.76,-1.26),I.name="frontWheel"+D,T.add(I)}return T.visible=!1,{kart:i,overlay:T,wheels:y,steerWheelSpin:C,cockpitLeds:[0,1,2,3,4].map(D=>T.getObjectByName("led"+D))}}class Rc{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.loading=null,this.profile=null}async start(t){if(this.ready){this.resume();return}return this.loading?this.loading:(this.profile=t,this.loading=this._init(t).catch(e=>{console.warn("[audio] init failed",e),this.ready=!1}),this.loading)}async _init(t){const e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("no AudioContext");const n=new e;this.ctx=n;const s=Object.entries(t.files||{}),r={};await Promise.all(s.map(async([v,p])=>{const m=await(await fetch(oa(`./assets/kart/${t.dir}/${p}.ogg`))).arrayBuffer();r[v]=await n.decodeAudioData(m)})),this.buffers=r,this.master=n.createGain(),this.master.gain.value=1e-4;const a=n.createDynamicsCompressor();a.threshold.value=-9,a.knee.value=6,a.ratio.value=5,a.attack.value=.004,a.release.value=.11,this.master.connect(a).connect(n.destination),this.effects=n.createGain(),this.effects.gain.value=.75,this.effects.connect(this.master),this.intake=n.createBiquadFilter(),this.intake.type="lowpass",this.intake.frequency.value=2900,this.intake.Q.value=.55,this.intake.connect(this.master),this.loops={};for(const v of["idle","mid","high","off","skid","roll"]){if(!r[v])continue;const p=n.createBufferSource();p.buffer=r[v],p.loop=!0;const m=n.createGain();m.gain.value=0,p.connect(m),m.connect(["idle","mid","high","off"].includes(v)?this.intake:this.master),p.start(0),this.loops[v]={src:p,g:m}}const l=n.createBuffer(1,n.sampleRate*2,n.sampleRate),o=l.getChannelData(0);for(let v=0;v<o.length;v++)o[v]=Math.random()*2-1;this.scrub=n.createGain(),this.scrub.gain.value=0,this.band=n.createBiquadFilter(),this.band.type="bandpass",this.band.Q.value=1.4;const c=n.createBufferSource();c.loop=!0,c.buffer=l,c.connect(this.band).connect(this.scrub).connect(this.master),c.start(),this.noise=l;const u=(v,p,m)=>{const x=n.createBufferSource(),y=n.createBiquadFilter(),M=n.createGain();return x.buffer=l,x.loop=!0,y.type=v,y.frequency.value=p,y.Q.value=m,M.gain.value=0,x.connect(y).connect(M).connect(this.effects),x.start(0,Math.random()),{filter:y,level:M}};this.wind=u("lowpass",450,.47),this.chain=u("bandpass",1100,7),this.rough=u("bandpass",190,1.5);const h=n.createOscillator();h.type="triangle";const f=n.createGain();f.gain.value=0,h.connect(f).connect(this.effects),h.start(),this.exhaust={pulse:h,bass:f};const d=n.createOscillator(),g=n.createGain();g.gain.value=0,d.connect(g).connect(this.rough.level.gain),d.start(),this.flutter=d,this.depth=g,this.ready=!0,this.resume()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}setMuted(t){this.muted=!!t,this.master&&this._set(this.master.gain,t?0:.85,.015)}_set(t,e,n=.04){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}update(t,e,n=.75){if(!this.ready||!this.ctx||this.ctx.state!=="running"||!this.profile)return;const s=le.kart,r=t.rpm,a=e.throttle,l=Math.max(1,s.limiterRpm-s.idleRpm),o=qt((r-s.idleRpm)/l,0,1.05),c={idle:0,mid:0,high:0};if(o<.3)c.idle=1;else if(o<.45){const z=(o-.3)/.15;c.idle=1-z,c.mid=z}else if(o<.68)c.mid=1;else if(o<.82){const z=(o-.68)/.14;c.mid=1-z,c.high=z}else c.high=1;const u=t.shiftTimer>0?0:qt(a,0,1),h=this.ctx.currentTime,f=qt(h-(this.lastMixTime??h),0,.1);this.lastMixTime=h,this.slowLoad=u+((this.slowLoad??0)-u)*Math.exp(-f/.19);const d=Math.max(0,u-this.slowLoad),g=qt(1-o/.55,0,1),v=u*g*.74;c.idle*=1-v,c.mid+=(1-c.mid)*v;const p=a<.05&&o>.35?.85:t.gear<0?.45:0,m=(t.shiftTimer>0?.38:1)*(.72+.38*u+.14*d)*(1-.5*p),x=this.muted?0:1;this._set(this.master.gain,x*.85,.06);const y=qt(t.speedKmh/125,0,1.2),M=t.surface==="GRASS"?1:t.surface==="RUNOFF"?.44:0,R=r/(s.limiterRpm>9e3?60:120);this._set(this.effects.gain,n),this._set(this.intake.frequency,1650+2400*o+5600*u+2e3*d,.025),this._set(this.exhaust.pulse.frequency,Math.max(32,R),.021),this._set(this.exhaust.bass.gain,.014+.056*u+.055*d,.025),this._set(this.wind.filter.frequency,270+840*y),this._set(this.wind.level.gain,.31*y*y,.12),this._set(this.chain.filter.frequency,480+1950*y),this._set(this.chain.level.gain,y*(.084+.115*u+.06*t.axleSlip)),this._set(this.rough.filter.frequency,132+190*y),this._set(this.rough.level.gain,.63*t.kerb+.48*M*y,.018),this._set(this.flutter.frequency,qt(Math.abs(t.speed)/.8,6,53),.018),this._set(this.depth.gain,.43*t.kerb,.016);const T=this.profile.refs||{idle:3600,mid:8500,high:12e3,off:1e4};this.loops.idle&&(this._set(this.loops.idle.g.gain,c.idle*.62*m),this._set(this.loops.idle.src.playbackRate,qt(r/T.idle,.65,1.45),.03)),this.loops.mid&&(this._set(this.loops.mid.g.gain,c.mid*.55*m),this._set(this.loops.mid.src.playbackRate,qt(r/T.mid+g*(.08*u+.08*d),.68,1.45),.03)),this.loops.high&&(this._set(this.loops.high.g.gain,c.high*.52*m),this._set(this.loops.high.src.playbackRate,qt(r/T.high,.72,1.3),.03)),this.loops.off&&(this._set(this.loops.off.g.gain,p*.58),this._set(this.loops.off.src.playbackRate,qt(r/T.off,.65,1.4),.03));const A=Math.abs(t.vx*Math.cos(t.yaw)-t.vz*Math.sin(t.yaw)),C=qt((t.speedKmh-5)/29,0,1),O=t.gear>0?t.brakePressure:0,_=Math.hypot(t.tireLoad,O*.77),S=C*qt((_-.25)/.8,0,1),U=Math.max(t.slip,qt((A-.65)/2.5,0,1)),D=C*qt(.38*qt((_-.78)/.32,0,1)+U,0,1);this._set(this.scrub.gain,.16*S+.07*t.kerb+.105*t.axleSlip,.035),this._set(this.band.frequency,550+C*450+650*U,.05),this.loops.skid&&(this._set(this.loops.skid.g.gain,D*.62),this._set(this.loops.skid.src.playbackRate,qt(.67+t.speedKmh/220+.23*U,.67,1.45),.05));const I=qt(t.speedKmh/120,0,1)*.3*(t.surface==="ROAD"?1:.4);this.loops.roll&&(this._set(this.loops.roll.g.gain,I),this._set(this.loops.roll.src.playbackRate,qt(t.speedKmh/70,.45,1.9),.05))}oneShot(t,e=.5,n=1){if(!this.ready||this.muted||!this.buffers||!this.buffers[t])return;const s=this.ctx,r=s.createBufferSource();r.buffer=this.buffers[t],r.playbackRate.value=n;const a=s.createGain();a.gain.value=e,r.connect(a),a.connect(this.master),r.start()}onShift(t){t.dir==="up"?this.oneShot("up",.5,.95):t.dir==="down"?this.oneShot("down",.45,1):t.dir==="reverse"&&this.oneShot("down",.4,.8)}onWall(t){if(!this.ready||this.muted||this.ctx.state!=="running")return;const e=this.ctx,n=e.currentTime;if(n-(this.lastHit??-1)<.095)return;this.lastHit=n;const s=e.createBufferSource(),r=e.createBiquadFilter(),a=e.createGain();s.buffer=this.noise,r.type="lowpass",r.frequency.setValueAtTime(760,n),r.frequency.exponentialRampToValueAtTime(90,n+.14),a.gain.setValueAtTime(qt(t*.11,.12,1.2),n),a.gain.exponentialRampToValueAtTime(.001,n+.23),s.connect(r).connect(a).connect(this.effects),s.start(),s.stop(n+.24)}}const Nu=new Set(["KeyW","ArrowUp"]),e_=new Set(["KeyS","ArrowDown","Space"]),n_=new Set(["KeyA","ArrowLeft"]),i_=new Set(["KeyD","ArrowRight"]),s_=new Set([...Nu,...e_,...n_,...i_]),r_=85,Ir=6,Cc="nkv1:controlMode",a_=32,Xa=2.5,o_=16,l_=1500,c_={gas:9,brake:12},qa=Math.PI/180;function u_(i,t,e){const n=i*qa,s=t*qa,r=Math.sin(s)*Math.cos(n),a=-Math.sin(n);let l=r,o=a;const c=(Math.round(e)%360+360)%360;return c===90?(l=-a,o=r):c===270?(l=a,o=-r):c===180&&(l=-r,o=-a),Math.atan2(l,Math.max(.25,-o))/qa}class h_{constructor(){this.keys=new Set,this.analog={gas:{value:0,pointerId:null,startY:0,travel:50,visTravel:80},brake:{value:0,pointerId:null,startY:0,travel:50,visTravel:80}},this.wheel={steer:0,angleDeg:0,dragging:!1,pointerId:null,prevAngle:0,radius:90,maxDeg:r_},this.controlMode="wheel",this.restoreTilt=!1;try{const t=typeof localStorage<"u"?localStorage.getItem(Cc):null;this.restoreTilt=t==="tilt"}catch{}this.hold={gas:{value:0,on:!1,pointerId:null},brake:{value:0,on:!1,pointerId:null}},this.tilt={listening:!1,active:!1,source:"",error:"",rawDeg:0,offset:0,value:0,lastEvent:-1/0,nextProbe:0,needOffset:!0,pending:!1},this.handlers={},this.touchSeen=!1,this.screenAngleOverride=null,this._onOrient=t=>{if(!Number.isFinite(t.beta)||!Number.isFinite(t.gamma)||Math.abs(t.beta)>180||Math.abs(t.gamma)>90)return;const e=typeof window<"u"?window.screen:null,n=this.screenAngleOverride!=null?this.screenAngleOverride:e&&e.orientation&&typeof e.orientation.angle=="number"?e.orientation.angle:typeof window<"u"&&typeof window.orientation=="number"?window.orientation:0;this.tilt.rawDeg=u_(t.beta,t.gamma,n),this.tilt.lastEvent=performance.now()}}on(t,e){var n;((n=this.handlers)[t]||(n[t]=[])).push(e)}emit(t,e){for(const n of this.handlers[t]||[])n(e)}attach(){document.body.classList.toggle("ctl-tilt",this.controlMode==="tilt"),document.body.classList.toggle("ctl-wheel",this.controlMode!=="tilt"),window.addEventListener("keydown",e=>{const n=e.target;if(n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT"||n.isContentEditable))return;const s=e.code;if(s_.has(s)){if(e.preventDefault(),!e.repeat){if(Cv(s))return;this.keys.add(s),this.playing||this.maybeStart(s)}return}e.repeat||(s==="KeyR"?(e.preventDefault(),this.emit("reset")):s==="KeyC"?(e.preventDefault(),this.emit("camera")):s==="Escape"||s==="KeyP"?(e.preventDefault(),this.emit("pause")):s==="KeyM"?(e.preventDefault(),this.emit("audio")):s==="Enter"&&(e.preventDefault(),this.emit("confirm")))}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)});const t=()=>{this.keys.clear(),this._releasePush("gas"),this._releasePush("brake"),this._releaseWheel(),this._releaseHold(),this._syncPushes&&this._syncPushes();const e=document.getElementById("wheel-zone");e&&e.classList.remove("grabbing")};window.addEventListener("blur",()=>{t(),this.emit("blur")}),window.addEventListener("orientationchange",t),document.addEventListener("visibilitychange",()=>{document.hidden&&(t(),this.emit("hidden"))}),this._attachTouch(),this.tiltStatus().needsPermission||this._listenTilt()}maybeStart(t){(Nu.has(t)||t==="Enter"||t==="Space")&&this.emit("startKey")}setControlMode(t){if(t!=="wheel"&&t!=="tilt"||t==="tilt"&&(!this.tilt.active||this._readTilt(performance.now())===null))return!1;this.restoreTilt=!1;try{localStorage.setItem(Cc,t)}catch{}return this.controlMode===t||(this.clear(),this.recalibrate(),this.controlMode=t,document.body.classList.toggle("ctl-tilt",t==="tilt"),document.body.classList.toggle("ctl-wheel",t==="wheel"),this.emit("controlmode",t)),!0}_listenTilt(){this.tilt.listening||(this.tilt.listening=!0,window.addEventListener("deviceorientation",this._onOrient))}async requestTiltPermission(){const t=this.tilt;if(!(t.pending||!this.tiltStatus().needsPermission)){t.pending=!0,this.emit("tilt");try{await window.DeviceOrientationEvent.requestPermission()==="granted"?(t.error="",this._listenTilt()):t.error="未获体感权限"}catch{t.error="体感授权失败"}finally{t.pending=!1,this.emit("tilt")}}}_readTilt(t){const e=this.tilt;if(t-e.lastEvent<l_)return e.source="sensor",e.rawDeg;const n=window.KartApp;if(n&&typeof n.getTilt=="function")try{const s=n.getTilt();if(Number.isFinite(s)&&Math.abs(s)<=180)return e.source="bridge",e.rawDeg=s,s}catch{}return e.source="",null}recalibrate(){this.tilt.needOffset=!0,this.tilt.value=0}tiltStatus(){const t=this.tilt;return{controlMode:this.controlMode,listening:t.listening,active:t.active,source:t.source,pending:t.pending,error:t.error,needsPermission:!t.listening&&!t.active&&window.isSecureContext&&typeof window.DeviceOrientationEvent?.requestPermission=="function"}}update(t,e=!1){const n=this.tilt,s=performance.now();if(e||(this.restoreTilt=!1),this.controlMode==="tilt"||s>=n.nextProbe){n.nextProbe=s+200;const r=n.source,a=this._readTilt(s);if(r!==n.source&&this.recalibrate(),n.active!==(a!==null)&&(n.active=a!==null,n.active&&this.restoreTilt&&this.setControlMode("tilt"),!n.active&&this.controlMode==="tilt"&&(this.setControlMode("wheel"),this.emit("tiltlost")),this.emit("tilt")),this.controlMode==="tilt"&&a!==null){n.needOffset&&(n.offset=a,n.needOffset=!1);const l=a-n.offset,o=Math.abs(l),c=o<=Xa?0:Math.sign(l)*Math.min(1,(o-Xa)/(a_-Xa));n.value+=(c-n.value)*Math.min(1,o_*t)}}for(const r of["gas","brake"]){const a=this.hold[r];a.value=a.on?Math.min(1,a.value+c_[r]*t):0,this._syncHold(r)}}_releaseWheel(){this.wheel.dragging=!1,this.wheel.pointerId=null,this.wheel.steer=0,this.wheel.angleDeg=0}_releasePush(t){const e=this.analog[t];e&&(e.pointerId=null,e.value=0)}_releaseHold(){for(const t of["gas","brake"]){const e=this.hold[t];e.on=!1,e.pointerId=null,e.value=0,this._syncHold(t)}}_syncHold(t){const e=this._holdEls&&this._holdEls[t];if(!e)return;const n=this.hold[t];if(e.value===n.value&&e.down===n.on)return;e.value=n.value,e.down=n.on;const s=Ir+n.value*(e.travel||0);e.el.classList.toggle("pushing",n.on),e.el.setAttribute("aria-valuenow",n.value.toFixed(2)),e.knob.style.bottom=s+"px",e.fill.style.height=s+"px"}_pushTravel(t){const e=this._pushEls&&this._pushEls[t];if(!e)return 80;const n=e.track.clientHeight-e.knob.offsetHeight-Ir*2;return Math.max(44,n)}_syncPushes(){if(this._pushEls)for(const t of["gas","brake"]){const e=this._pushEls[t];if(!e)continue;const n=this.analog[t],s=Ir+n.value*(n.visTravel||n.travel);e.knob.style.bottom=`${s.toFixed(1)}px`,e.fill.style.height=`${s.toFixed(1)}px`,e.el.setAttribute("aria-valuenow",n.value.toFixed(2)),e.el.classList.toggle("pushing",n.pointerId!==null)}}_attachTouch(){const t=()=>{document.body.classList.contains("touch")||document.body.classList.add("touch"),this.touchSeen||(this.touchSeen=!0,this.emit("touchdetected"))};window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&t()},!0),window.addEventListener("touchstart",t,{capture:!0,passive:!0}),this._pushEls={};for(const n of document.querySelectorAll("[data-push]")){const s=n.dataset.push,r={el:n,track:n.querySelector(".push-track"),knob:n.querySelector(".push-knob"),fill:n.querySelector(".push-fill")};this._pushEls[s]=r;const a=this.analog[s];n.addEventListener("pointerdown",o=>{if(o.preventDefault(),o.pointerType==="touch"&&t(),a.pointerId!==null)return;try{n.setPointerCapture(o.pointerId)}catch{}a.pointerId=o.pointerId;const c=r.track.getBoundingClientRect();a.travel=a.visTravel=this._pushTravel(s),a.bottomY=c.top+(c.height+a.travel)/2,a.value=qt((a.bottomY-o.clientY)/a.travel,0,1),this._syncPushes(),this.playing||this.maybeStart(s==="gas"?"KeyW":"Enter")}),n.addEventListener("pointermove",o=>{a.pointerId===o.pointerId&&(o.preventDefault(),a.value=qt((a.bottomY-o.clientY)/a.travel,0,1),this._syncPushes())});const l=o=>{a.pointerId===o.pointerId&&(a.pointerId=null,a.value=0,this._syncPushes())};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),n.addEventListener("lostpointercapture",l)}this._syncPushes(),this._holdEls={};for(const n of document.querySelectorAll("[data-hold]")){const s=n.dataset.hold,r=this._holdEls[s]={el:n,track:n.querySelector(".push-track"),knob:n.querySelector(".push-knob"),fill:n.querySelector(".push-fill")},a=this.hold[s];n.addEventListener("pointerdown",o=>{if(o.preventDefault(),o.pointerType==="touch"&&t(),!(a.pointerId!==null&&a.pointerId!==o.pointerId)){try{n.setPointerCapture(o.pointerId)}catch{}a.pointerId=o.pointerId,r.travel=Math.max(0,r.track.clientHeight-r.knob.offsetHeight-Ir*2),a.on=!0,this._syncHold(s),this.playing||this.maybeStart(s==="gas"?"KeyW":"Enter")}});const l=o=>{a.pointerId===o.pointerId&&(a.pointerId=null,a.on=!1,a.value=0,this._syncHold(s))};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),n.addEventListener("lostpointercapture",l),n.addEventListener("contextmenu",o=>o.preventDefault())}const e=document.getElementById("wheel-zone");if(e){const n=()=>{const a=e.getBoundingClientRect();return{x:a.left+a.width/2,y:a.top+a.height/2}},s=(a,l)=>Math.atan2(a.clientY-l.y,a.clientX-l.x)*(180/Math.PI);e.addEventListener("pointerdown",a=>{if(a.preventDefault(),this.wheel.dragging)return;a.pointerType==="touch"&&t();try{e.setPointerCapture(a.pointerId)}catch{}const l=n();this.wheel.dragging=!0,this.wheel.pointerId=a.pointerId,this.wheel.prevAngle=s(a,l),this.wheel.radius=e.getBoundingClientRect().width/2,e.classList.add("grabbing")}),e.addEventListener("pointermove",a=>{if(!this.wheel.dragging||a.pointerId!==this.wheel.pointerId)return;a.preventDefault();const l=n(),o=s(a,l);let c=o-this.wheel.prevAngle;for(;c>180;)c-=360;for(;c<-180;)c+=360;this.wheel.prevAngle=o;const u=Math.hypot(a.clientX-l.x,a.clientY-l.y),h=Math.max(u,this.wheel.radius*.45);c*=u/h,this.wheel.angleDeg=qt(this.wheel.angleDeg+c,-this.wheel.maxDeg,this.wheel.maxDeg),this.wheel.steer=this.wheel.angleDeg/this.wheel.maxDeg});const r=a=>{a.pointerId===this.wheel.pointerId&&(this._releaseWheel(),e.classList.remove("grabbing"))};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r)}}get tiltSteer(){return this.controlMode==="tilt"?this.tilt.value:0}get steer(){const t=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0);return qt(t+this.wheel.steer+this.tiltSteer,-1,1)}get throttle(){const t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0;return Math.max(t,this.analog.gas.value,this.hold.gas.value)}get brake(){const t=this.keys.has("KeyS")||this.keys.has("ArrowDown")||this.keys.has("Space")?1:0;return Math.max(t,this.analog.brake.value,this.hold.brake.value)}snapshot(){return{steer:this.steer,throttle:this.throttle,brake:this.brake}}clear(){Lv(),this.keys.clear(),this._releasePush("gas"),this._releasePush("brake"),this._releaseWheel(),this._releaseHold();const t=document.getElementById("wheel-zone");t&&t.classList.remove("grabbing"),this._syncPushes&&this._syncPushes()}}const Fu=1;function Kr(){return{v:Fu,trackId:le.trackId,sectorBest:[],best:null,top5:[],view:"cockpit",stats:{laps:0,valid:0,invalid:0,resets:0}}}function d_(i){if(!i||i.v!==Fu||i.trackId!==le.trackId)return null;const t=Kr();if(i.best&&typeof i.best.ms=="number"&&ia(i.best.ms)&&(t.best={ms:Math.round(i.best.ms),sectorsMs:Array.isArray(i.best.sectorsMs)?i.best.sectorsMs.slice(0,3):[],at:i.best.at||Date.now()},t.best.sectorsMs.length===3)){const e=t.best.sectorsMs.reduce((n,s)=>n+s,0);Math.abs(e-t.best.ms)>50&&(t.best=null)}Array.isArray(i.top5)&&(t.top5=i.top5.filter(e=>e&&typeof e.ms=="number"&&ia(e.ms)).slice(0,5)),Array.isArray(i.sectorBest)&&i.sectorBest.length===3&&i.sectorBest.every(e=>Number.isInteger(e)&&e>0&&e<18e4)&&(t.sectorBest=i.sectorBest.slice());for(const e of[t.best,...t.top5])t.sectorBest=Nc(t.sectorBest,e);return(i.view==="cockpit"||i.view==="chase")&&(t.view=i.view),i.stats&&typeof i.stats=="object"&&(t.stats={laps:i.stats.laps|0,valid:i.stats.valid|0,invalid:i.stats.invalid|0,resets:i.stats.resets|0}),t}function Lc(i){return i==="otk_kz"?le.storageKey:`${le.storageKey}:${i}`}function Pc(i=le.storageKey){let t=!0;try{const e=localStorage.getItem(i);return e?{store:d_(JSON.parse(e))||Kr(),ok:!0}:{store:Kr(),ok:!0}}catch{return t=!1,{store:Kr(),ok:t}}}function Xs(i,t=le.storageKey){try{return localStorage.setItem(t,JSON.stringify(i)),!0}catch{return!1}}function f_(i,t){i.stats.laps+=1;const e={ms:t.lapTimeMs,sectorsMs:t.sectorsMs,at:Date.now()};if(t.valid){i.sectorBest=Nc(i.sectorBest,e),i.stats.valid+=1;const n=i.best?i.best.ms:1/0,s=e.ms<n;return s&&(i.best={ms:e.ms,sectorsMs:e.sectorsMs,at:e.at}),i.top5=[...i.top5,e].sort((r,a)=>r.ms-a.ms).slice(0,5),{isBest:s,prevBest:Number.isFinite(n)?n:null}}return i.stats.invalid+=1,{isBest:!1,prevBest:null}}function p_(i){i.sectorBest=[],i.best=null,i.top5=[],i.stats.laps=0,i.stats.valid=0,i.stats.invalid=0}const ls=[{id:"otk_kz",name:"Tony Kart OTK KZ",tag:"二冲 125 · 6 挡序列式",gearsLabel:"6 挡自动",topKmh:130,desc:"厂队竞技 KZ：4.149–1.8 六挡、14,000 rpm，极速约 130 km/h。",model:"otk_kz",audioSet:"otk_kz",camera:{eye:[0,.68846,-.403113],pitchDeg:-6,fov:62},params:{mass:145,wheelRadius:.139,gears:[4.149,3.5,3.1,2.7,2.149,1.8],finalDrive:2.7,reverseRatio:-2.298,torqueLut:[[0,0],[1e3,5],[6e3,11],[8500,15],[10500,17],[12e3,18],[13200,20],[14400,14],[15700,6],[16500,5]],idleRpm:3e3,launchRpm:8e3,limiterRpm:14e3,shiftUpRpm:13400,shiftDownRpm:9500,downshiftCoastRpm:8e3,shiftUpTime:.13,shiftDownTime:.14,coastTorqueRef:4,coastRpmRef:12500,cdA:.715},audio:{dir:"otk_kz/audio",files:{idle:"kz_idle",mid:"kz_mid",high:"kz_high",off:"kz_off",skid:"skid",roll:"rolling",up:"gearup",down:"geardn"},refs:{idle:3600,mid:8500,high:12e3,off:1e4}}},{id:"acfl",name:"ACFL Gokart",tag:"二冲 IAME X30 · 单挡",gearsLabel:"单挡直驱",topKmh:97,desc:"高转二冲竞赛车：X30 扭矩曲线到 16,000 rpm，单齿比 2.855，极速约 97 km/h。",model:"acfl",audioSet:"acfl",camera:{eye:[-.00186553,.752096,-.460256],pitchDeg:0,fov:62},params:{mass:155,wheelRadius:.1275,gears:[2.855],finalDrive:2.77,reverseRatio:-2.5,torqueLut:[[0,0],[1e3,8],[2e3,8],[3e3,8],[4e3,8.4],[5e3,8.8],[6e3,9],[7e3,9.4],[8e3,10],[9e3,10.2],[1e4,12],[11e3,13.7],[12e3,14.1],[13e3,14],[13500,13.5],[14e3,13],[15e3,11.2],[16e3,9],[16050,0],[17e3,0]],idleRpm:3e3,launchRpm:1e4,limiterRpm:16e3,shiftUpRpm:17e3,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2.5,coastRpmRef:12e3,cdA:.55},audio:{dir:"acfl/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:5200,mid:9500,high:15200,off:9500}}},{id:"trkg200",name:"TRKG NO.200",tag:"四冲 200 · 单挡",gearsLabel:"单挡自动",topKmh:56,desc:"入门四冲：齿比 0.838 × 3.7，3,700 rpm 断油，极速约 56 km/h。",model:"trkg",audioSet:"gx270",camera:{eye:[-.004944,.655514,-.295577],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[.838],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[1e3,1],[1400,12],[1600,14],[2e3,18.231],[2500,18.847],[2750,17.639],[3e3,16.131],[3400,13.581],[3650,3],[3700,0]],idleRpm:1500,launchRpm:2200,limiterRpm:3700,shiftUpRpm:3701,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:1.2,coastRpmRef:3e3,cdA:.75},audio:{dir:"gx270/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1500,mid:2600,high:3500,off:1500}}},{id:"trkg206",name:"TRKG NO.206",tag:"四冲 206 · 单挡",gearsLabel:"单挡自动",topKmh:65,desc:"中阶四冲：齿比 1.149 × 3.7，6,100 rpm 断油，极速约 65 km/h。",model:"trkg",audioSet:"kart4t",overrides:{"BODY.BaseColor":"tex/body_206.webp"},camera:{eye:[-.004944,.655514,-.295577],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[1.149],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[500,6],[1e3,10],[1300,11],[2e3,12],[4300,16],[5200,11],[5500,10],[5700,6],[6100,2]],idleRpm:1500,launchRpm:3e3,limiterRpm:6100,shiftUpRpm:6101,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2,coastRpmRef:4800,cdA:.75},audio:{dir:"kart4t/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1600,mid:3300,high:5400,off:5e3}}},{id:"trkg225",name:"TRKG NO.225",tag:"四冲 225 · 单挡",gearsLabel:"单挡自动",topKmh:73,desc:"高阶四冲：齿比 1.149 × 3.7，6,500 rpm 断油，极速约 73 km/h。",model:"trkg",audioSet:"kart4t",overrides:{"BODY.BaseColor":"tex/body_225.webp"},camera:{eye:[-.004944,.699756,-.400412],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[1.149],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[500,6],[1e3,10],[1300,11],[2e3,12],[4500,20],[5500,19],[6e3,13],[6500,6.5]],idleRpm:1500,launchRpm:3500,limiterRpm:6500,shiftUpRpm:6501,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2.2,coastRpmRef:5e3,cdA:.75},audio:{dir:"kart4t/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1600,mid:3300,high:5400,off:5e3}}}];function Vo(i){return ls.find(t=>t.id===i)||null}function Dc(i){return{wheelbase:1.05,trackWidth:1.3,airDensity:1.2,crr:.015,tractionAccel:11,brakeDecel:8.4,latGripAccel:14.8,steerAssist:.95,maxSteer:28*Math.PI/180,steerBuildRate:7.5,steerReturnRate:10,reverseMaxSpeed:8/3.6,reverseAccel:2.2,reverseHoldTime:.35,bodyRadius:.42,bodyCircleOffset:.45,driveEfficiency:.92,...i.params}}function Ou(i,t){const e=String(i??"").trim(),n=typeof location<"u"?location:{protocol:"http:",host:"127.0.0.1:4173"};if(!e)return`${n.protocol==="https:"?"wss://":"ws://"}${n.host}/ws`;const s=e.replace(/：/g,":"),r=!/^[a-z]+:\/\//i.test(s);if(/\s/.test(s)||/^[:/]/.test(s))throw new Error("bad host");const a=new URL(r?"ws://"+s:s);if(!/^(?:https?|wss?):$/.test(a.protocol)||a.username||a.password||!a.hostname||a.port==="0")throw new Error("bad host");return r&&!/:\d+$/.test(s.split(/[/?#]/)[0])&&(a.port="4173"),a.protocol=/^(https|wss):$/.test(a.protocol)?"wss:":"ws:",a.pathname="/ws",a.search=a.hash="",a.href}function Ic(i,t){try{const e=new URL(Ou(i,t));return/^(?:localhost\.?|127\..*|0\.0\.0\.0|\[::1?\])$/i.test(e.hostname)?"":(e.protocol=e.protocol==="wss:"?"https:":"http:",e.pathname="/",e.search="?lan=1",e.href)}catch{return""}}class m_{constructor(){this.ws=null,this.desired=!1,this.connected=!1,this.id=null,this.color=null,this.host="",this.url="",this.profile={name:"车手",vehicle:"otk_kz"},this.handlers={},this.retryTimer=null,this.retryMs=0}on(t,e){var n;((n=this.handlers)[t]||(n[t]=[])).push(e)}emit(t,e){for(const n of this.handlers[t]||[])try{n(e)}catch(s){console.error("[lan] handler",t,s)}}connect(t,e){if(e!==void 0&&(this.host=String(e??"").trim()),this.profile={...this.profile,...t},this.desired=!0,this.retryMs=0,this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING)){this.ws.readyState===WebSocket.OPEN&&this.send({t:"join",...this.profile});return}this._open()}reconnect(t,e){this.disconnect(),this.connect(t,e)}_open(){}_scheduleRetry(){!this.desired||this.retryTimer||(this.retryMs=Math.min(3e3,this.retryMs?Math.round(this.retryMs*1.6):800),this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.desired&&this._open()},this.retryMs))}disconnect(){clearTimeout(this.openTimer),this.desired=!1,this.retryTimer&&(clearTimeout(this.retryTimer),this.retryTimer=null),this.retryMs=0;const t=this.ws;this.ws=null,this.connected=!1,this.id=null,this.color=null;try{t&&t.close()}catch{}}send(t){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(JSON.stringify(t)),!0}catch{}return!1}updateProfile(t){this.profile={...this.profile,...t},this.connected&&this.send({t:"join",...this.profile})}setReady(t){return this.send({t:"ready",on:!!t,gridSync:!0})}sendState(t){return this.send({t:"state",...t})}sendFinish(t){return this.send({t:"finish",...t})}sendSettings(t){return this.send({t:"settings",...t})}requestLobby(){return this.send({t:"lobby"})}}const Ya=new ge,Ur=new ae;function yn(i,t,e,n,s,r=0,a=0,l=0){const o=i.index?i.toNonIndexed():i;Ya.makeRotationFromEuler(new Nn(r,a,l)),Ya.setPosition(e,n,s),o.applyMatrix4(Ya),Ur.setHex(t);const c=o.attributes.position.count,u=new Float32Array(c*3);for(let h=0;h<c;h++)u[h*3]=Ur.r,u[h*3+1]=Ur.g,u[h*3+2]=Ur.b;return o.setAttribute("color",new Te(u,3)),o.attributes.uv&&o.deleteAttribute("uv"),o}let rs=null,Nr=null,Uc=0;function g_(i){const t=i||16765503,e=1843238,n=3159615,s=987412,o=[yn(new bn(.82,.05,1.7),e,0,.09,0),yn(new bn(.18,.15,.86),t,.55,.17,-.04),yn(new bn(.18,.15,.86),t,-.55,.17,-.04),yn(new bn(.56,.12,.44),t,0,.16,.84),yn(new bn(.34,.28,.34),9147293,.25,.29,-.58),yn(new Mn(.032,.032,.96,8),n,0,.17,1.02,0,0,Math.PI/2),yn(new Mn(.036,.036,1.08,8),e,0,.2,-.98,0,0,Math.PI/2),yn(new bn(.42,.08,.44),s,0,.2,-.3),yn(new bn(.42,.52,.07),s,0,.46,-.52,-.22,0,0),yn(new bs(.16,.3,4,10),1777445,0,.62,-.26,-.2,0,0),yn(new zi(.148,14,10),15659766,0,1,-.2),yn(new zi(.15,14,8,0,Math.PI*2,Math.PI*.36,Math.PI*.22),t,0,1,-.2),yn(new ws(.125,.02,6,14),e,0,.78,.18,-.6,0,0)],c=Au(o,!1);o.forEach(d=>d.dispose());const u=new oe(c,new Gn({vertexColors:!0,roughness:.62,metalness:.18}));rs||(rs=new Mn(.145,.145,.15,12),rs.rotateZ(Math.PI/2),Nr=new Gn({color:855568,roughness:.92,metalness:.02})),Uc++;const h=new Le;h.name="remoteProxy",h.add(u);const f=[];for(const[d,g,v,p]of[[.63,.52,.135,.13],[-.63,.52,.135,.13],[.64,-.52,.16,.17],[-.64,-.52,.16,.17]]){const m=new oe(rs,Nr);m.rotation.order="YXZ",m.scale.set(p/.15,v/.145,v/.145),m.position.set(d,v,g),h.add(m),f.push({mesh:m,r:v,front:g>0})}return{group:h,update(d,g){for(const v of f)v.front&&(v.mesh.rotation.y=-d*.45),v.mesh.rotation.x=g},dispose(){c.dispose(),u.material.dispose(),--Uc===0&&(rs.dispose(),Nr.dispose(),rs=Nr=null)}}}const Ka=new WeakMap;function v_(i,t,e){if(e?.modelId===t.model)return{ready:Promise.resolve(e),release(){}};Ka.has(i)||Ka.set(i,new Map);const n=Ka.get(i);let s=n.get(t.id);return s||(s={refs:0,ready:Oo(i,t.model,t.overrides)},n.set(t.id,s)),s.refs++,{ready:s.ready,release(){--s.refs||(n.delete(t.id),s.ready.then(ps,()=>{}))}}}function __(i,t){const e=i.root.clone();e.position.set(0,i.groundOffsetY,0),e.quaternion.identity(),e.visible=!0;const n=e.getObjectByName("driver");n.visible=!0;const s=Cu(n,i.manifest),r=n.getObjectByName("helmetLivery");r&&(r.material=r.material.clone(),r.material.color.setHex(t));const a=e.getObjectByName("steer")?.parent,l=new X().fromArray(i.manifest.steer.axis).normalize(),o=ta.degToRad(i.manifest.steer.maxDeg),c=i.manifest.parts.filter(u=>u.name.startsWith("wheel_")).map(u=>({spinWrap:e.getObjectByName(u.name).parent,front:u.name.startsWith("wheel_F")}));return{root:e,update(u,h){s(u),a&&a.quaternion.setFromAxisAngle(l,u*o);for(const{spinWrap:f,front:d}of c)d&&(f.parent.rotation.y=-u*.45),f.rotation.x=h},dispose(){r?.material.dispose()}}}function x_(i=16765503,t,e,n=null){const s=Vo(t),r=new Le,a=g_(i);r.add(a.group);let l=null,o=null,c=null,u=!1,h=!1;async function f(){try{o=v_(e,s,n);const d=await o.ready;if(h)return;l=__(d,i),l.root.visible=u,a.group.visible=!u,r.add(l.root)}catch(d){h||console.warn("远端车模加载失败，使用轻量车",s.id,d)}}return{group:r,radius:s?.params.wheelRadius||.145,get ready(){return c},get realModel(){return l?.root??null},update(d,g,v,p,m,x,y,M){if(h)return;r.position.set(d,g,v),u=r.position.distanceToSquared(y)<=(u?36*36:28*28),u&&!c&&s&&e&&(c=f());const R=u&&M?.groundAt(d,v,g+.8);let T=0,A=0;if(R){const C=Math.sin(p),O=Math.cos(p);T=Math.atan2(R.nx*C+R.nz*O,R.ny),A=-Math.atan2(R.nx*O-R.nz*C,R.ny)}r.rotation.set(T,p,A,"YXZ"),l&&(l.root.visible=u),a.group.visible=!l||!u,(a.group.visible?a:l).update(m,x)},dispose(){h||(h=!0,r.clear(),a.dispose(),l?.dispose(),l=null,o?.release(),o=null)}}}const tt=i=>document.getElementById(i),tn=i=>{if(i==null||!Number.isFinite(i))return"--:--.---";const t=Math.max(0,Math.round(i)),e=Math.floor(t/6e4),n=Math.floor(t%6e4/1e3),s=t%1e3;return`${e}:${String(n).padStart(2,"0")}.${String(s).padStart(3,"0")}`},Fr=i=>{const t={out:"出界",reverse:"逆行",cut:"切角/漏门",short:"少于"+cl/1e3+"秒",long:"超过"+Uu/1e3+"秒",time:"时长超限"};return i.map(e=>t[e]||e).join(" · ")},F={state:"loading",view:"cockpit",simTime:0,gateSuppressUntil:0,offTimer:0,revTime:0,revDist:0,toastUntil:0,lastLap:null,frameMs:16.7,frames:0,fps:60,fpsAcc:0,fpsFrames:0,portraitBlocked:!1,hasTouch:!1,saveOk:!0,storeDirtyAt:0,clearArmed:0,audioOn:!0,vehicleId:null,mode:"single",lan:{connected:!1,id:null,color:null,colorIdx:0,phase:"lobby",laps:3,max:7,players:[],timeLimit:0,hostId:null,goAt:0,myReady:!1,inGrid:!1,slot:-1,active:!1,finished:!1,lapsDone:0,bestMs:null,lastLap:null,rank:0,fieldSize:0,startSim:0,finishMs:null,lastSend:0,error:"",remotes:new Map,preparing:!1,tickSeen:null,hostOverride:""}},Ut=window.__diag={state:"loading",view:"cockpit",fps:0,ms:0,calls:0,tris:0,kmh:0,lapMs:0,lapState:"runout",surface:"ROAD",simTime:0,pos:[0,0,0],yaw:0,laps:0,offTrack:!1,gateEvents:0};async function y_(){const i=new URLSearchParams(location.search),t=typeof window<"u"&&window.KartApp?window.KartApp:null;t&&document.body.classList.add("app");{document.querySelector('#mode-tabs .tab[data-mode="lan"]')?.remove();const E=document.querySelector(".brand-sub");E&&(E.textContent=E.textContent.replace(" / 局域网对战","")),"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}const e=E=>!!(window.matchMedia&&window.matchMedia(E).matches),n=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""),s=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window;(i.has("touch")||e("(pointer: coarse)")||e("(hover: none)")&&s||n&&s)&&(document.body.classList.add("touch"),F.hasTouch=!0);const a=new h_;a.attach(),a.on("touchdetected",()=>{F.hasTouch=!0});function l(){const E=a.controlMode,N=a.tiltStatus();document.querySelectorAll("[data-ctl]").forEach(lt=>{lt.classList.toggle("active",lt.dataset.ctl===E),lt.dataset.ctl==="tilt"&&(lt.disabled=!N.active,lt.classList.toggle("hidden",N.needsPermission),lt.textContent=N.active?"按钮 + 体感":"体感不可用")}),document.querySelectorAll("[data-tilt-permission]").forEach(lt=>{lt.classList.toggle("hidden",!N.needsPermission),lt.disabled=N.pending,lt.textContent=N.pending?"等待授权…":N.error?"重新授权体感":"允许体感"});const q=tt("ctl-hint");q.textContent=E==="tilt"?"左刹车 · 右油门 · 倾斜手机转向（可点校准）":N.needsPermission?N.error:"",q.classList.toggle("warn",!!N.error&&N.needsPermission)}document.querySelectorAll("[data-ctl], [data-tilt-permission]").forEach(E=>{E.addEventListener("click",()=>{F.state!=="start"&&F.state!=="paused"||(E.hasAttribute("data-tilt-permission")?a.requestTiltPermission():a.setControlMode(E.dataset.ctl))})}),tt("btn-tilt-cal").addEventListener("click",()=>a.recalibrate()),a.on("tiltlost",()=>{F.state==="drive"&&te({kind:"warn",title:"体感信号中断",sub:"已切换到方向盘和推杆"})}),a.on("controlmode",l),a.on("tilt",l),l();let o=null;try{o=localStorage.getItem("nkv1:vehicle")}catch{}let c=Vo(o)||ls[0],u=Lc(c.id),h=Pc(u),f=h.store;const d=Wu(tn);F.saveOk=h.ok,F.vehicleId=c.id,Object.assign(le.kart,Dc(c));const g=tt("gl"),v=new ug({canvas:g,antialias:!0,powerPreference:"high-performance"}),p=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);v.setPixelRatio(Math.min(window.devicePixelRatio||1,p?1.25:2)),v.setSize(window.innerWidth,window.innerHeight,!1),v.outputColorSpace=Sn,v.toneMapping=kc,v.toneMappingExposure=1.08;const m=new gu;m.background=new ae(14279660),m.fog=new el(13556189,.00235);const x=new ln(62,window.innerWidth/window.innerHeight,.05,4e3);m.add(x);const y=36*Math.PI/180,M=108*Math.PI/180,R=new X(Math.sin(M)*Math.cos(y),Math.sin(y),Math.cos(M)*Math.cos(y)).normalize(),T=new wu(13953023,10980469,1.48);m.add(T);const A=new Uo(16770237,3.05);A.position.copy(R).multiplyScalar(400),m.add(A);const C=new Uo(12375295,.32);C.position.set(-R.x*300,180,-R.z*300),m.add(C);const O=Og(v,m,A,T,C,R);window.addEventListener("nk-light",()=>O(ms));const _=(E,N)=>{tt("loadbar-fill").style.width=`${Math.round(qt(E,0,1)*100)}%`,N&&(tt("loadtext").textContent=`正在装载 ${N} … ${Math.round(E*100)}%`)};let S;try{S=await xv(v,_)}catch(E){console.error(E),F.state="error",tt("loadtext").textContent="赛道加载中断，请确认主机仍在前台、两台设备连着同一 Wi-Fi";const N=tt("loaderr");N.classList.remove("hidden"),N.textContent=String(E.message||E)+" ";const q=document.createElement("button");q.className="tab",q.textContent="重新加载",q.onclick=()=>location.reload(),N.appendChild(q);return}_(1,"赛道"),m.add(S.group),await O(ms);const U=Ov(S.collisionBuffer,S.track),D=zv(S.track),I=zg(v,m,S.group,A,R,U,p);let z=new Hv(S.track,D);const H=$g(D,pe,()=>u,()=>F.mode==="single",z.gates),K=S.track.matrices[le.spawnMatrix],V={x:K[12],y:K[13],z:K[14],yaw:Math.atan2(K[8],K[10])},k=new Zv(U);k.placeAt(V.x,V.z,V.yaw,V.y),z.resync(k.pos);let nt=D.nearestIndex(k.pos.x,k.pos.z),j=null,pt=null,bt=null,rt=!1,Y=new Rc;const ct=yv(v,m);window.addEventListener("nk-light",()=>ct.invalidate());async function ut(E){rt=!0,F.state="loadingVehicle",tt("start").classList.add("hidden"),tt("hud").classList.add("hidden"),tt("loading").classList.remove("hidden"),tt("loadbar-fill").style.width="0%",tt("loadtext").textContent=`正在装载 ${E.name} …`;try{const N=await ct.take(E,(q,lt)=>{tt("loadbar-fill").style.width=`${Math.round(qt(q,0,1)*100)}%`,lt&&(tt("loadtext").textContent=`正在装载 ${E.name} · ${lt}`)});pt&&(m.remove(pt.kart),x.remove(pt.overlay),pt=null),j&&(m.remove(j.root),ps(j),j=null),j=N,j.camera={...j.camera,...E.camera||{}},j.root.traverse(q=>{q.isMesh&&(q.castShadow=!q.material.transparent,q.receiveShadow=!0)}),m.add(j.root),j.setPose(k.pos.x,k.pos.y+j.groundOffsetY,k.pos.z,V.yaw,0,0),j.setView(F.view)}catch(N){console.warn("[kart] 模型加载失败，回退程序化占位车",N),j&&(m.remove(j.root),ps(j),j=null),pt||(pt=t_(),m.add(pt.kart),x.add(pt.overlay),yt())}tt("loading").classList.add("hidden"),F.state="start",bt=j?E.id:null,rt=!1,b=performance.now()}F.view=f.view==="chase"?"chase":"cockpit",yt();const Tt=tt("minimap"),ft=Tt.getContext("2d"),At=Tt.width,Xt=Tt.height,Pt=document.createElement("canvas");Pt.width=At,Pt.height=Xt;const B=18,Zt=D.bounds,Nt=Math.min((At-B*2)/(Zt.maxX-Zt.minX),(Xt-B*2)/(Zt.maxZ-Zt.minZ)),Yt=(At-(Zt.maxX-Zt.minX)*Nt)/2-Zt.minX*Nt,Ft=(Xt-(Zt.maxZ-Zt.minZ)*Nt)/2-Zt.minZ*Nt;{const E=Pt.getContext("2d");E.lineJoin="round",E.lineCap="round",E.strokeStyle="rgba(255,255,255,0.22)",E.lineWidth=10,E.beginPath(),D.lane.forEach((N,q)=>{const lt=Yt+N.x*Nt,vt=Ft+N.z*Nt;q===0?E.moveTo(lt,vt):E.lineTo(lt,vt)}),E.closePath(),E.stroke(),E.strokeStyle="rgba(255,255,255,0.88)",E.lineWidth=4.5,E.stroke(),E.font="bold 22px Arial, sans-serif",E.textAlign="center",E.textBaseline="middle";for(const N of z.gates){const q=Yt+(N.L.x+N.R.x)*Nt/2,lt=Ft+(N.L.z+N.R.z)*Nt/2,vt=N.index===0,ht=vt?30:q+(N.index===1?83:58),Lt=lt-(N.index===1?14:20),Vt=vt?"#ffd052":"#80e4ff";E.strokeStyle=Vt,E.lineWidth=2,E.beginPath(),E.moveTo(q,lt),E.lineTo(ht,Lt),E.stroke(),E.fillStyle="#0b1420",E.fillRect(ht-19,Lt-14,38,28),E.fillStyle=Vt,E.fillText("S"+(N.index||3),ht,Lt+1),E.strokeStyle="#0b1420",E.lineWidth=2.5,E.beginPath(),E.arc(q,lt,6.5,0,Math.PI*2),E.fill(),E.stroke()}}const Rt=()=>{ft.clearRect(0,0,At,Xt),ft.drawImage(Pt,0,0);for(const q of P.remotes.values())ft.fillStyle=q.label.style.borderColor,ft.strokeStyle="#17242b",ft.lineWidth=2,ft.beginPath(),ft.arc(Yt+q.group.position.x*Nt,Ft+q.group.position.z*Nt,5,0,Math.PI*2),ft.fill(),ft.stroke();const E=Yt+k.pos.x*Nt,N=Ft+k.pos.z*Nt;ft.fillStyle=F.offTimer>.05?"#ff6b6b":"#ff7a3d",ft.strokeStyle="#fff",ft.lineWidth=2.5,ft.beginPath(),ft.arc(E,N,6.5,0,Math.PI*2),ft.fill(),ft.stroke()},Mt=1/le.physicsHz;let L=0,b=performance.now(),W=new X,it=!0,ot=!1;const st=new X;let Dt=0,gt=0,wt=0;function Qt(){d.reset(),H.clear(),k.placeAt(V.x,V.z,V.yaw,V.y),z.resync(k.pos),nt=D.nearestIndex(k.pos.x,k.pos.z),F.offTimer=0,F.revTime=0,F.revDist=0,F.gateSuppressUntil=0,F.lastLap=null,L=0,it=!0,we()}function dt(){const E=tt("vehicle-grid");F.mode==="single"&&ct.select(c),tt("car-title").textContent=c.name,tt("car-index").textContent="0"+(ls.indexOf(c)+1)+" / 05",tt("car-stats").innerHTML="<span>极速估计<b>"+c.topKmh+" km/h</b></span><span>传动<b>"+c.gearsLabel+"</b></span><span>个人最佳<b>"+(f.best?tn(f.best.ms):"--:--.---")+"</b></span>",E.innerHTML="";for(const N of ls){const q=document.createElement("button");q.type="button",q.className="vcard"+(N.id===c.id?" selected":""),q.dataset.vehicle=N.id,q.setAttribute("aria-pressed",String(N.id===c.id)),q.innerHTML="<em>0"+(ls.indexOf(N)+1)+"</em><span><b>"+N.name+"</b><small>"+N.tag+"</small></span><strong>"+N.topKmh+" <small>km/h</small></strong>",q.addEventListener("click",()=>{F.state==="start"&&!rt&&Et(N)}),E.appendChild(q)}}function Et(E){c=E;try{localStorage.setItem("nkv1:vehicle",E.id)}catch{}u=Lc(E.id);const N=Pc(u);f=N.store,F.saveOk=N.ok,F.vehicleId=E.id,F.lastLap=null,Object.assign(le.kart,Dc(E)),Qt(),z.resetAll(),z.resync(k.pos),dt(),tt("vehicle-name").textContent=E.name,F.mode==="lan"&&It()}function kt(){if(Xs(f,u),F.state==="paused"){qr(),a.clear(),ce(),Y.ctx?.close().catch(()=>{}),Y=new Rc,j&&(m.remove(j.root),ps(j),j=null),bt=null,F.state="start",tt("pause").classList.add("hidden"),tt("hud").classList.add("hidden"),tt("toast").classList.add("hidden"),tt("start").classList.remove("hidden"),Et(c);return}!t&&F.mode,location.reload()}async function Ot(){F.state!=="start"||rt||F.mode!=="single"||(qr(),J(),!(bt!==c.id&&(await ut(c),F.state!=="start"))&&(j?.setDriverColor(16759332),tt("vehicle-name").textContent=c.name,F.state="drive",tt("start").classList.add("hidden"),tt("hud").classList.remove("hidden"),b=performance.now(),L=0,F.saveOk||te({kind:"warn",title:"本地存档不可用",sub:"本次成绩不会保留"})))}function _t(){if(!(F.mode==="lan"&&F.state==="drive"))if(F.state==="drive"){F.state="paused",a.clear(),Y.suspend(),tt("pause").classList.remove("hidden"),d.review(F.mode==="single"),H.refresh();const E=f.stats;tt("pause-info").textContent=`已完成 ${E.laps} 圈 · 有效 ${E.valid} · 无效 ${E.invalid} · 复位 ${E.resets} 次`,F.lastLap&&!F.lastLap.valid&&(tt("pause-info").textContent+=" · 上一圈 "+tn(F.lastLap.lapTimeMs)+" 无效（"+Fr(F.lastLap.reasons)+"）"),ce()}else F.state==="paused"&&(qr(),F.state="drive",tt("pause").classList.add("hidden"),Y.resume(),a.clear(),b=performance.now(),L=0)}const ee=["gas","brake"].map(E=>tt("meter-"+E));function Kt(E,N){Ut.gasInput=Math.round(E*1e3)/1e3,Ut.brakeInput=Math.round(N*1e3)/1e3;for(const q of ee){const lt=q===ee[0]?E:N,vt=String(Math.round(lt*100));q.lastElementChild.textContent!==vt&&(q.lastElementChild.textContent=vt,q.querySelector("i").style.transform="scaleX("+vt/100+")")}}function Jt(){Qt(),z.resetAll(),z.resync(k.pos),F.state==="paused"?_t():a.clear(),L=0,Kt(0,0),tt("toast").classList.add("hidden")}function G(){F.view=F.view==="cockpit"?"chase":"cockpit",f.view=F.view,Xs(f,u),yt(),it=!0;for(let E=0;E<6;E++)we()}function yt(){const E=F.view==="cockpit";j&&j.setView(F.view),pt&&(pt.kart.visible=!E,pt.overlay.visible=E),tt("camera-label").textContent=E?"驾驶舱":"追尾"}function J(){if(!window.AudioContext&&!window.webkitAudioContext){tt("audio-label").textContent="无音频",tt("btn-audio").disabled=!0,F.audioOn=!1;return}const E=Y;E.start(c.audio).then(()=>E.setMuted(!F.audioOn))}function at(){tt("btn-audio").disabled||(F.audioOn=!F.audioOn,Y.setMuted(!F.audioOn),tt("audio-label").textContent=F.audioOn?"音效开":"音效关")}function xt(){const E=tt("flash");E.classList.add("on"),requestAnimationFrame(()=>E.classList.remove("on"))}function St(){if(F.state!=="drive"||F.mode==="lan"&&!F.lan.active)return;const E=D.lane.length;let N=null;for(let q=0;q<=9;q++){const lt=((nt-q)%E+E)%E,vt=D.lane[lt],ht=vt.s;if(ht>D.total-6||ht<6)continue;const Vt=U.groundAt(vt.x,vt.z,vt.y+3)||U.groundAt(vt.x,vt.z,500);if(Vt&&le.surfaces[Vt.surface]&&le.surfaces[Vt.surface].valid){N={i:lt,x:vt.x,z:vt.z,yaw:Math.atan2(D.tangents[lt].x,D.tangents[lt].z),hintY:Vt.y};break}}N||(N={i:D.nearestIndex(V.x,V.z),x:V.x,z:V.z,yaw:V.yaw,hintY:V.y}),k.placeAt(N.x,N.z,N.yaw,N.hintY),nt=N.i,H.split(),z.resync(k.pos),F.gateSuppressUntil=F.simTime+1,F.offTimer=0,F.revTime=0,F.revDist=0,a.clear(),L=0,it=!0,xt(),f.stats.resets+=1,Xs(f,u)}function ne(){const E=tt("btn-clear"),N=performance.now();if(!F.clearArmed||N-F.clearArmed>3e3){F.clearArmed=N,E.textContent="再点一次确认清空";return}if(p_(f),d.reset(),H.erase(),F.lastLap=null,Xs(f,u),ce(),F.state==="paused"){const q=f.stats;tt("pause-info").textContent=`已完成 ${q.laps} 圈 · 有效 ${q.valid} · 无效 ${q.invalid} · 复位 ${q.resets} 次`}}function ce(){F.clearArmed=0,tt("btn-clear").textContent="清空本地记录"}function ve(E){for(const N of E)if(N.type==="lapStart")Ut.gateEvents++,N.lapNo===1&&tt("toast").classList.add("hidden");else if(N.type==="lap"){if(Ut.gateEvents++,F.mode==="lan"){if(!P.inGrid||!P.active||P.finished)continue;F.lastLap=N,P.lastLap=N,P.lapsDone+=1,N.valid&&(P.bestMs==null||N.lapTimeMs<P.bestMs)&&(P.bestMs=N.lapTimeMs),te({kind:N.valid?"ok":"bad",title:`第 ${P.lapsDone}/${P.laps} 圈${N.valid?"":" · 无效"}`,time:tn(N.lapTimeMs),sub:N.valid?P.bestMs===N.lapTimeMs?"本场最快圈":`本场最快 ${tn(P.bestMs)}`:`无效原因：${Fr(N.reasons)}`}),P.lapsDone>=P.laps&&(P.finished=!0,P.finishMs=Math.round((N.time-P.startSim)*1e3),Ae.sendFinish({totalMs:P.finishMs,bestMs:P.bestMs,lapsDone:P.lapsDone}),a.clear(),te({kind:"best",title:"完赛！等待其他车手…",time:tn(P.finishMs),sub:P.bestMs!=null?`本场最快圈 ${tn(P.bestMs)}`:""}));continue}const q=d.finish(N,f),lt=f_(f,N);if(Xs(f,u),F.lastLap=N,te({kind:N.valid?lt.isBest?"best":"ok":"bad",title:N.valid?lt.isBest?"新纪录！":"有效圈":`无效圈 · ${Fr(N.reasons)}`,time:tn(N.lapTimeMs),sub:lt.isBest&&lt.prevBest?`旧最佳 ${tn(lt.prevBest)} → ${tn(N.lapTimeMs)}`:""}),tt("toast").querySelector(".tm").dataset.tone=q.colors[3],N.valid&&!document.body.classList.contains("touch")){const vt=document.createElement("div");vt.className="finish-splits",N.sectorsMs.forEach((ht,Lt)=>{const Vt=document.createElement("span");Vt.dataset.tone=q.colors[Lt],Vt.textContent="S"+(Lt+1)+" "+(ht/1e3).toFixed(3),vt.append(Vt)}),tt("toast").append(vt)}}}function te({kind:E,title:N,time:q,sub:lt}){const vt=tt("toast");vt.className=E,vt.innerHTML=`<div class="tt">${N}</div>${q?`<div class="tm mono">${q}</div>`:""}${lt?`<div class="td">${lt}</div>`:""}`,F.toastUntil=performance.now()+3200}function we(E){if(Math.sin(k.yaw),Math.cos(k.yaw),!!pt)for(const N of pt.wheels){const q=N.front;N.pivot.rotation.y=q?-k.steer*.42:0,N.mesh.rotation.x=q?Dt:gt}}function We(E){Math.sin(k.yaw),Math.cos(k.yaw),k.wheelHits.length===4&&!k.wheelHits.some(ht=>le.surfaces[ht?.surface]?.valid)?F.offTimer=Math.min(2,F.offTimer+E):F.offTimer=Math.max(0,F.offTimer-E*3),F.offTimer>.3&&z.addInvalid("out"),nt=D.nearestIndex(k.pos.x,k.pos.z,nt,15);const q=D.tangents[nt],lt=k.vx*q.x+k.vz*q.z;Math.abs(k.speed)>2&&lt<-1?(F.revTime+=E,F.revDist+=Math.max(0,-lt)*E,(F.revTime>=2.5||F.revDist>=20)&&z.addInvalid("reverse")):(F.revTime=Math.max(0,F.revTime-E*1.5),lt>=-.2&&(F.revDist=Math.max(0,F.revDist-E*2)))}function Ln(E){const N=Math.sin(k.yaw),q=Math.cos(k.yaw),lt=k.normal,vt=Math.atan2(lt.x*N+lt.z*q,lt.y),ht=-Math.atan2(lt.x*q-lt.z*N,lt.y);j?(j.setPose(k.pos.x,k.pos.y+k.bump*.6+(j.groundOffsetY||0),k.pos.z,k.yaw,vt,ht),j.update(k.steer,Dt,ot?"chase":F.view,k,gt)):pt&&(pt.kart.position.set(k.pos.x,k.pos.y,k.pos.z),pt.kart.rotation.order="YXZ",pt.kart.rotation.set(vt,k.yaw,ht),F.view==="chase"&&we())}function Si(E){const N=Math.sin(k.yaw),q=Math.cos(k.yaw),lt=le.surfaces[k.surface]||le.surfaces.ROAD,vt=k.speedKmh,ht=F.mode==="lan"&&P.inGrid&&!P.active&&P.phase==="countdown";if(ht!==ot){ot=ht;const Lt=ht?"chase":F.view;j&&j.setView(Lt),pt&&(pt.kart.visible=Lt==="chase",pt.overlay.visible=Lt==="cockpit"),it=!0}if(Ln(),!ht&&F.view==="cockpit"){const Lt=Math.atan2(k.normal.x*N+k.normal.z*q,k.normal.y),Vt=pe.motion/100,ie=Vt*qt(-k.latG*.022,-.035,.035),fe=Vt*qt(-k.longG*.032,-.032,.039),_e=Vt*(k.bump+Math.sin(F.simTime*31)*Math.min(.004,vt*5e-5)+(lt.rumble?Math.sin(F.simTime*64)*.006*Math.min(1,vt/40):0));if(j){const Me=j.camera.eye,Xe=k.pos.x+q*(Me[0]+ie)+N*(Me[2]+fe),An=k.pos.z-N*(Me[0]+ie)+q*(Me[2]+fe),sn=k.pos.y+Me[1]+_e;x.position.set(Xe,sn,An),x.up.set(0,1,0);const Ke=-Lt+j.camera.pitchDeg*Math.PI/180+Vt*qt(k.longG*.019,-.023,.018),qn=Math.cos(Ke),Be=Math.sin(Ke),Pe=20;x.lookAt(Xe+N*qn*Pe,sn+Be*Pe,An+q*qn*Pe),x.rotateZ(.55*(k.normal.x*q-k.normal.z*N)-Vt*qt(k.latG*.018,-.036,.036)),x.fov!==j.camera.fov&&(x.fov=j.camera.fov,x.updateProjectionMatrix())}else{const Me=.98+_e,Xe=k.pos.x+N*.06,An=k.pos.z+q*.06,sn=k.pos.y+Me;x.position.set(Xe,sn,An),x.up.set(0,1,0),x.lookAt(Xe+N*14,sn-.34+Math.abs(k.yawRate)*.12,An+q*14),x.rotateZ(-k.steer*.024*Math.min(1,vt/25)-qt(k.yawRate*.018,-.05,.05)),x.fov!==62&&(x.fov=62,x.updateProjectionMatrix());const Ke=pt.cockpitLeds,qn=Math.round(qt(vt/130,0,1)*5);for(let Be=0;Be<Ke.length;Be++){if(!Ke[Be])continue;const Pe=Be<3?6219432:Be===3?16765503:16739179;Ke[Be].material.color.setHex(Be<qn?Pe:3093562)}pt.steerWheelSpin.rotation.z=-k.steer*2;for(const Be of pt.overlay.children)Be.name&&Be.name.startsWith("frontWheel")&&(Be.rotation.y=-k.steer*.42)}}else{const Lt=ht?st:k.pos,Vt=ht?Math.max(6,10.4/x.aspect):3,ie=ht?3:1.3,fe=Lt.x-N*Vt,_e=Lt.y+ie,Me=Lt.z-q*Vt;if(it)W.set(fe,_e,Me),it=!1;else{const Xe=1-Math.exp(-E*9);W.x+=(fe-W.x)*Xe,W.y+=(_e-W.y)*Xe,W.z+=(Me-W.z)*Xe}x.position.copy(W),x.up.set(0,1,0),x.lookAt(Lt.x+N*.5,Lt.y+.5,Lt.z+q*.5),x.fov!==64&&(x.fov=64,x.updateProjectionMatrix())}}function fn(E){for(const N of E)N.type==="wall"?(Ut.lastWallMs=Math.round(performance.now()),Y.onWall(N.impact||5)):N.type==="kart"?(Ut.kartContacts=(Ut.kartContacts||0)+1,N.applied&&(Ut.kartHits=(Ut.kartHits||0)+1,Ut.lastKartHitMs=Math.round(performance.now()),Ut.lastKartImpact=Math.round((N.impact||0)*100)/100),N.applied&&N.impact>.5&&Y.onWall(Math.min(N.impact,12))):N.type==="shift"&&(Y.onShift(N),Ut.gearShifts=(Ut.gearShifts||0)+1)}const Ae=new m_,P=F.lan,Ds=S.track.matrices,pn=new X;function Hi(E){const N=Ds[`AC_START_${E}`]||Ds.AC_START_0,q=N[12],lt=N[14],vt=Math.atan2(N[8],N[10]),ht=U.groundAt(q,lt,(N[13]||0)+5)||U.groundAt(q,lt,500);return{x:q,y:ht?ht.y:N[13],z:lt,yaw:vt}}const oi=E=>"#"+((Number(E)||0)>>>0).toString(16).padStart(6,"0").slice(-6);function mn(E,N){const q=tt("lan-status");q&&(q.textContent=E,q.className="lan-status "+(N||"off"))}function Is(){const E=tt("lan-name");return(E&&E.value?E.value:"").replace(/[<>]/g,"").trim().slice(0,10)||"车手"}function rr(E){const N=Vo(E);return N?N.name:String(E||"")}const bi=[0,180,300,480,600,900],Gi=E=>E>0?`${Math.round(E/60)} 分钟`:"不限时",w=()=>P.connected&&P.id!=null&&P.hostId===P.id;function $(){const E=tt("lan-settings");if(!E)return;E.classList.toggle("readonly",!w());const N=tt("ls-laps");N&&(N.textContent=String(P.laps));const q=tt("ls-time");q&&(q.textContent=Gi(P.timeLimit));const lt=tt("ls-owner");if(lt)if(!P.connected)lt.textContent="";else if(w())lt.textContent="你是房主，可修改";else{const ht=(P.players||[]).find(Lt=>Lt.id===P.hostId);lt.textContent=ht?`房主：${ht.name} 设置中`:"等待房主"}const vt=tt("lan-hint");vt&&(vt.textContent=`同一 Wi-Fi 最多 7 人 · 至少 2 人，全员准备后发车 · ${P.laps} 圈${P.timeLimit?" · 限时 "+Gi(P.timeLimit):""}`)}function Q(E){F.mode!=="lan"||!w()||P.phase!=="lobby"||Ae.sendSettings(E)}function et(E){let N=bi.indexOf(P.timeLimit);N<0&&(N=bi.findIndex(lt=>lt>=P.timeLimit)),N<0&&(N=bi.length-1);const q=bi[qt(N+E,0,bi.length-1)];q!==P.timeLimit&&Q({timeLimitSec:q})}function Z(){const E=tt("lan-roster");if(!E)return;const N=P.players||[];if(!N.length){E.innerHTML='<div class="lan-empty">暂无车手：同一 Wi-Fi 下其他手机/电脑打开本页即可加入</div>';return}E.innerHTML="";for(const q of N){const lt=document.createElement("div");lt.className="lan-player"+(q.id===P.id?" me":"")+(q.ready?" ready":"");let vt;P.phase==="lobby"||P.phase==="finished"?vt=q.ready?"已准备":"未准备":q.spectator?vt="下局":q.finished?vt="完赛":vt=`圈 ${q.lapsDone||0}`,lt.innerHTML=`<span class="dot" style="background:${oi(q.color)}"></span><span class="pname"></span><span class="pveh"></span><span class="pstate"></span>`,lt.querySelector(".pname").textContent=q.name+(q.id===P.id?"（我）":""),lt.querySelector(".pname").classList.toggle("host",q.id===P.hostId),lt.querySelector(".pveh").textContent=rr(q.vehicle),lt.querySelector(".pstate").textContent=vt,E.appendChild(lt)}}function mt(){Z(),$();const E=tt("btn-ready");if(!E)return;const N=F.mode==="lan"&&P.connected&&P.phase==="lobby"&&!P.inGrid;if(E.disabled=!N,E.textContent=P.myReady?"取消准备":"准备",E.classList.toggle("accent-ready",!!P.myReady),P.error){mn(P.error,"off");return}P.connected&&(P.phase==="countdown"||P.phase==="racing"?mn(P.inGrid?"比赛中":"比赛进行中 · 等待下一局","wait"):P.phase==="finished"?mn("结算中","wait"):P.connected&&mn(`已连接${he()} · ${P.players.length}/${P.max} 人`,"ok"))}function It(){if(!(F.mode!=="lan"||!P.connected)){Ae.updateProfile({name:Is(),vehicle:c.id});try{localStorage.setItem("nkv1:playerName",Is())}catch{}}}function Bt(){if(!t)return null;let E="",N=4173;try{E=String(t.getLanIp&&t.getLanIp()||"")}catch{}try{N=Number(t.getPort?t.getPort():0)||4173}catch{}return{ip:E,port:N}}let zt;const jt=()=>t&&!P.hostOverride?"朋友用同一 Wi-Fi 在浏览器打开 · 请保持主机在前台":"将网址发给同一 Wi-Fi 下的朋友，用浏览器打开";function $t(){tt("lan-host-row").classList.toggle("hidden",!t);const E=t&&!P.hostOverride?Bt():null,N=E?E.ip&&Ic(E.ip+":"+E.port):Ic(P.hostOverride),q=tt("lan-self-addr"),lt=tt("lan-link");q.classList.toggle("hidden",!N&&!E),q.classList.toggle("off",!N),tt("btn-lan-copy").classList.toggle("hidden",!N),(lt.textContent!==N||!N)&&(clearTimeout(zt),lt.textContent=N,tt("lan-copy-status").textContent=N?jt():"未检测到局域网地址，请连接 Wi-Fi 或开启手机热点")}async function Gt(){$t();const E=tt("lan-link"),N=E.textContent;if(!N)return;let q=!1;try{t?.copyLanUrl&&(q=t.copyLanUrl(N)===!0),!q&&navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(N),q=!0)}catch{}if(!q){const lt=window.getSelection(),vt=document.createRange();vt.selectNodeContents(E),lt.removeAllRanges(),lt.addRange(vt);try{q=document.execCommand("copy")}catch{}q&&lt.removeAllRanges()}E.textContent===N&&(tt("lan-copy-status").textContent=q?"已复制网址，发给朋友用浏览器打开":"请长按上方网址，选择复制",clearTimeout(zt),zt=setTimeout(()=>{tt("lan-copy-status").textContent=jt()},3200))}const he=()=>P.hostOverride?" "+new URL(Ou(P.hostOverride)).host:"";function ye(E){}function be(E){const N=P.remotes.get(E);N&&(m.remove(N.group),N.vis.dispose(),N.label&&N.label.parentNode&&N.label.parentNode.removeChild(N.label),P.remotes.delete(E))}function Oe(){for(const N of[...P.remotes.keys()])be(N);const E=tt("lan-labels");E&&(E.innerHTML="")}function ue(E,N,q){const lt=x_(N?.color??16777215,N?.vehicle,v,c.id===N?.vehicle?j:null);lt.group.position.set(q.x,q.y,q.z),lt.group.rotation.order="YXZ",lt.group.rotation.set(0,q.yaw,0),m.add(lt.group);const vt=document.createElement("div");vt.className="lan-tag",vt.style.borderColor=oi(N?N.color:16777215),vt.textContent=N?N.name:"车手",vt.style.display="none",tt("lan-labels").appendChild(vt);const ht={id:E,vis:lt,group:lt.group,label:vt,samples:[{t:performance.now(),x:q.x,y:q.y,z:q.z,yaw:q.yaw,steer:0,kmh:0}],spin:0,lastSeen:performance.now(),name:N?N.name:E};return P.remotes.set(E,ht),ht}function Wt(E){if(!P.remotes.size)return;const N=performance.now(),q=N-110,lt=window.innerWidth,vt=window.innerHeight;let ht=null,Lt=15;x.updateMatrixWorld();for(const Vt of P.remotes.values()){const ie=Vt.samples;if(!ie.length)continue;let fe=ie[0],_e=ie[0];if(N-ie[ie.length-1].t>450||ie.length===1)_e=ie[ie.length-1],fe=_e;else{for(let Pe=0;Pe<ie.length-1;Pe++)if(ie[Pe].t<=q&&ie[Pe+1].t>=q){fe=ie[Pe],_e=ie[Pe+1];break}fe===_e&&(_e=ie[ie.length-1],fe=ie[Math.max(0,ie.length-2)])}const Me=_e.t>fe.t?qt((q-fe.t)/(_e.t-fe.t),0,1):1,Xe=fe.x+(_e.x-fe.x)*Me,An=fe.y+(_e.y-fe.y)*Me,sn=fe.z+(_e.z-fe.z)*Me;let Ke=_e.yaw-fe.yaw;for(;Ke>Math.PI;)Ke-=Math.PI*2;for(;Ke<-Math.PI;)Ke+=Math.PI*2;const qn=fe.yaw+Ke*Me;if(Vt.spin+=(_e.kmh||0)/3.6/Vt.vis.radius*E,Vt.vis.update(Xe,An,sn,qn,(fe.steer||0)*(1-Me)+(_e.steer||0)*Me,Vt.spin,x.position,U),pn.set(Xe,An+1.22,sn).project(x),pn.z>-1&&pn.z<1&&Math.abs(pn.x)<1&&Math.abs(pn.y)<1)Vt.label.hasAttribute("data-arrow")&&(delete Vt.label.dataset.arrow,delete Vt.label.dataset.distance),Vt.label.style.display="block",Vt.label.style.left=`${((pn.x*.5+.5)*lt).toFixed(1)}px`,Vt.label.style.top=`${((-pn.y*.5+.5)*vt).toFixed(1)}px`;else{Vt.label.style.display="none";const Pe=Math.hypot(Xe-k.pos.x,sn-k.pos.z);P.active&&Pe<Lt&&(ht=Vt,Lt=Pe)}}if(ht){const Vt=pn.copy(ht.group.position).applyMatrix4(x.matrixWorldInverse),ie=Vt.x<0,fe=Vt.z>Math.abs(Vt.x)*2?"↓":ie?Vt.z>0?"↙":"←":Vt.z>0?"↘":"→",_e=Math.round(Lt)+" m";ht.label.dataset.arrow!==fe&&(ht.label.dataset.arrow=fe),ht.label.dataset.distance!==_e&&(ht.label.dataset.distance=_e),ht.label.style.display="block",ht.label.style.left="50%",ht.label.style.top="12%"}}const Ie=[];function de(){Ie.length=0;const E=performance.now();for(const N of P.remotes.values()){if(E-N.lastSeen>600)continue;const q=N.samples[N.samples.length-1];if(!q)continue;const lt=Math.min(.2,Math.max(0,(E-q.t)/1e3)),vt=Math.max(0,(q.kmh||0)/3.6),ht=Math.sin(q.yaw),Lt=Math.cos(q.yaw);Ie.push({id:N.id,x:q.x+ht*vt*lt,y:q.y,z:q.z+Lt*vt*lt,yaw:q.yaw,vx:ht*vt,vz:Lt*vt})}return Ie}function gn(){P.inGrid=!1,P.active=!1,P.preparing=!1,P.tickSeen=null,P.finished=!1,P.lapsDone=0,P.bestMs=null,P.lastLap=null,P.rank=0,P.fieldSize=0,Oe(),a.clear(),tt("lan-results").classList.add("hidden"),tt("lan-countdown").classList.add("hidden"),tt("pause").classList.add("hidden"),tt("hud").classList.add("hidden"),tt("start").classList.remove("hidden"),tt("toast").classList.add("hidden"),F.state="start",mt()}function li(E){F.mode==="lan"&&(P.inGrid=!1,P.active=!1,P.preparing=!1,P.tickSeen=null,P.finished=!1,Oe(),a.clear(),tt("lan-countdown").classList.add("hidden"),tt("lan-results").classList.add("hidden"),tt("hud").classList.add("hidden"),tt("start").classList.remove("hidden"),F.state="start",mn(E,"off"),mt())}async function en(E){F.mode="lan";const N=(E.grid||[]).find(Lt=>Lt.id===P.id);if(P.slot=N?N.slot:-1,P.inGrid=!!N,P.laps=E.laps||P.laps,P.timeLimit=E.timeLimit||0,P.round=E.round,P.fiveLights=E.lights===5,P.phase="countdown",P.tickSeen=null,P.preparing=!1,!N){mt();return}if(bt!==c.id){P.preparing=!0;try{await ut(c)}finally{P.preparing=!1}}if(P.phase!=="countdown"&&P.phase!=="racing"||!P.inGrid||E.round!==P.round)return;Oe(),j?.setDriverColor(P.color??16759332);const q=Hi(N.slot),lt=E.grid.find(Lt=>Lt.slot===(N.slot^1)),vt=lt?Hi(lt.slot):q;st.set((q.x+vt.x)/2,q.y,(q.z+vt.z)/2),k.placeAt(q.x,q.z,q.yaw,q.y),z.resetAll(),z.resync(k.pos),nt=D.nearestIndex(k.pos.x,k.pos.z),F.lastLap=null,F.offTimer=0,F.revTime=0,F.revDist=0,F.gateSuppressUntil=0,F.offTimer=0,L=0,it=!0,Dt=0,gt=0,a.clear(),P.active=!1,P.finished=!1,P.lapsDone=0,P.bestMs=null,P.lastLap=null,P.rank=0,P.fieldSize=(E.grid||[]).length,P.finishMs=null,P.startSim=F.simTime,P.lastSend=0,tt("start").classList.add("hidden"),tt("lan-results").classList.add("hidden"),tt("hud").classList.remove("hidden"),tt("hint-center").classList.add("hidden"),F.state="drive";for(const Lt of E.grid||[]){if(Lt.id===P.id)continue;const Vt=(P.players||[]).find(fe=>fe.id===Lt.id)||null,ie=Hi(Lt.slot);ue(Lt.id,Vt,{x:ie.x,y:ie.y,z:ie.z,yaw:ie.yaw})}P.tickSeen===0||P.phase==="racing"?wi():(Tn(P.fiveLights?0:6-(P.tickSeen||E.secs||3)),P.fiveLights&&Ae.send({t:"gridReady",round:E.round})),b=performance.now();const ht=q.yaw;x.position.set(q.x,q.y+.9,q.z),x.lookAt(q.x+Math.sin(ht)*14,q.y+.64,q.z+Math.cos(ht)*14)}const Vi=Array.from(document.querySelectorAll("#lan-lights i"));let Re;function Tn(E,N=!1){clearTimeout(Re);const q=tt("lan-countdown");q.classList.remove("hidden"),q.classList.toggle("go",N),Vi.forEach((vt,ht)=>vt.classList.toggle("lit",ht<E));const lt=N?"熄灯发车":E?"红灯 "+E+" / 5":"等待车手就位";tt("lan-lights").setAttribute("aria-label",lt),tt("lan-count-sub").textContent=N?"":E?"熄灯发车 · "+P.laps+" 圈"+(P.timeLimit?" · "+Gi(P.timeLimit):""):"等待车手就位",N&&(Re=setTimeout(()=>q.classList.add("hidden"),460))}function wi(){P.active||(Tn(0,!0),P.active=!0,P.phase="racing",P.startSim=F.simTime,P.goAt=performance.now(),b=performance.now(),L=0,J())}Ae.on("status",E=>{F.mode==="lan"&&(P.connected=E.state==="open",E.state==="connecting"?P.error||mn(P.hostOverride?"连接"+he()+" …":t?"连接本机房间…":"连接中…","wait"):E.state==="closed"?(P.players=[],P.id=null,P.myReady=!1,P.error||(P.error="重连中，请检查同一 Wi-Fi、主机前台和设备隔离设置"),(P.inGrid||F.state==="drive"||F.state==="results")&&li("与房间断开，已退出本局")):E.state==="error"?(P.error=E.error||"连接失败",mn(P.error,"off")):E.state==="open"&&(P.error="",mn("已连接","ok")),mt())}),Ae.on("welcome",E=>{P.id=E.id,P.color=E.color,P.colorIdx=E.colorIdx,P.laps=E.laps||3,P.max=E.max||7,P.phase=E.phase||"lobby",P.timeLimit=E.timeLimit||0,P.hostId=E.hostId||null,P.error="",mt()}),Ae.on("lobby",E=>{P.phase=E.phase||P.phase,P.laps=E.laps||P.laps,P.timeLimit=E.timeLimit||0,P.hostId=E.hostId||null,P.players=E.players||[];const N=P.players.find(q=>q.id===P.id);P.myReady=!!(N&&N.ready),E.phase==="lobby"&&gn(),mt()}),Ae.on("countdown",E=>{F.mode==="lan"&&(P.phase="countdown",P.laps=E.laps||P.laps,P.timeLimit=E.timeLimit||0,tt("lan-countdown").classList.add("hidden"),en(E).catch(N=>{console.error(N),mn("进入比赛失败","off")}))}),Ae.on("tick",E=>{!P.inGrid||P.phase!=="countdown"||E.round!==P.round||(E.n>0?(P.tickSeen=E.n,P.preparing||Tn(E.lit??6-E.n)):P.fiveLights||(P.tickSeen=0,P.preparing||wi()))}),Ae.on("go",E=>{!P.inGrid||P.phase!=="countdown"||E.round!==P.round||(P.tickSeen=0,P.preparing||wi())}),Ae.on("state",E=>{if(F.mode!=="lan"||!P.inGrid||P.preparing)return;const N=E.p||[],q=E.order||[],lt=q.indexOf(P.id);lt>=0&&(P.rank=lt+1),P.fieldSize=q.length||P.fieldSize;const vt=performance.now();for(const ht of N){if(ht.id===P.id||ht.hasState===!1||![ht.x,ht.y,ht.z,ht.yaw].every(Number.isFinite)||ht.x===0&&ht.y===0&&ht.z===0)continue;let Lt=P.remotes.get(ht.id);if(!Lt){const Vt=P.players.find(ie=>ie.id===ht.id)||ht;Lt=ue(ht.id,Vt,ht)}Lt.samples.push({t:vt,x:ht.x,y:ht.y,z:ht.z,yaw:ht.yaw,steer:ht.steer,kmh:ht.kmh,finished:ht.finished}),Lt.samples.length>12&&Lt.samples.shift(),Lt.lastSeen=vt}for(const ht of[...P.remotes.keys()])!N.some(Lt=>Lt.id===ht)&&vt-P.remotes.get(ht).lastSeen>3e3&&be(ht)}),Ae.on("playerLeft",E=>be(E.id)),Ae.on("error",E=>{P.error=E.error||"房间错误",mn(P.error,"off"),mt()}),Ae.on("raceEnd",E=>{if(F.mode!=="lan")return;P.phase="finished",P.active=!1,P.preparing=!1,P.inGrid=!1,a.clear(),tt("lan-countdown").classList.add("hidden"),tt("hud").classList.add("hidden"),Oe();const N=tt("lan-results-list");N.innerHTML="";const q=document.createElement("div");q.className="res-sub";const lt={all:"全员完赛",grace:"完赛宽限到时",timeout:"比赛时间到"}[E.reason]||"";E.timeLimit&&(P.timeLimit=E.timeLimit),q.textContent=`${E.laps||P.laps} 圈${P.timeLimit?" · 限时 "+Gi(P.timeLimit):""} · ${(E.results||[]).length} 人${lt?" · "+lt:""}`,N.appendChild(q);let vt=null;for(const ht of E.results||[]){const Lt=document.createElement("div");Lt.className="res-row"+(ht.id===P.id?" me":"")+(ht.finished?"":" dnf"),Lt.innerHTML=`<span class="res-rank">${ht.rank}</span><span class="res-dot" style="background:${oi(ht.color)}"></span><span class="res-name"></span><span class="res-veh"></span><span class="res-time"></span><span class="res-best"></span>`,Lt.querySelector(".res-name").textContent=ht.name+(ht.id===P.id?"（我）":""),Lt.querySelector(".res-veh").textContent=rr(ht.vehicle),Lt.querySelector(".res-time").textContent=ht.finished&&ht.totalMs!=null?tn(ht.totalMs):`未完成 ${ht.lapsDone||0}/${E.laps||P.laps}`,Lt.querySelector(".res-best").textContent=ht.bestMs!=null?`最快 ${tn(ht.bestMs)}`:"最快 --",N.appendChild(Lt),ht.id===P.id&&(vt=ht.rank)}if(vt){const ht=document.createElement("div");ht.className="res-sub",ht.style.marginTop="8px",ht.textContent=`你的名次：第 ${vt} 名`,N.appendChild(ht)}tt("lan-results").classList.remove("hidden"),F.state="results",mt()});function nn(E){if(ct.invalidate(),E==="lan"||E!=="single"&&E!=="lan"||F.mode===E||F.state!=="start")return;F.mode=E,document.querySelectorAll("#mode-tabs .tab").forEach(q=>q.classList.toggle("active",q.dataset.mode===E));const N=document.querySelector(".start-card");if(N&&N.classList.toggle("lan-mode",E==="lan"),tt("single-actions").classList.toggle("hidden",E==="lan"),tt("lan-panel").classList.toggle("hidden",E!=="lan"),E==="lan"){if(t){const q=tt("lan-host");q&&(q.value=P.hostOverride||"")}t&&P.hostOverride}else Ae.disconnect(),P.connected=!1,P.inGrid=!1,P.active=!1,P.finished=!1,P.myReady=!1,P.players=[],Oe(),tt("lan-countdown").classList.add("hidden"),tt("lan-results").classList.add("hidden"),Qt(),z.resetAll(),z.resync(k.pos),F.lastLap=null,mt()}const Us=Bg();function ar(E){requestAnimationFrame(ar);const N=Math.min(Math.max((E-b)/1e3,.001),le.maxFrameDt);b=E,Pv(a,F,ce,k.speedKmh),a.update(N,F.state==="start"),F.frames++,F.frameMs+=(N*1e3-F.frameMs)*.08,F.fpsAcc+=N,F.fpsFrames++,F.fpsAcc>=.5&&(F.fps=F.fpsFrames/F.fpsAcc,F.fpsAcc=0,F.fpsFrames=0);const q=F.mode==="lan"&&F.state==="drive"&&!P.active,lt=F.state==="drive"&&!F.portraitBlocked&&!q;if(lt){L+=N;let Lt=0;const Vt=F.mode==="lan"&&P.finished?{steer:0,throttle:0,brake:.4}:Dv(a,N),ie=F.mode==="lan"&&P.inGrid&&P.remotes.size?de():null;for(;L>=Mt&&Lt<16;){const fe=k.pos.x,_e=k.pos.z,Me=k.step(Mt,Vt);if(ie&&ie.length)for(const Ke of Qv(k,ie,void 0,F.simTime))Me.push(Ke);F.simTime+=Mt;const Xe=k.speed*Mt/le.kart.wheelRadius;Dt+=Xe,gt+=k.axleSpeed*Mt/le.kart.wheelRadius;const An=F.simTime<F.gateSuppressUntil,sn=z.update({x:fe,z:_e},{x:k.pos.x,z:k.pos.z},F.simTime-Mt,F.simTime,An);H.record(F.simTime,k,Vt,sn),ve(sn),fn(Me),Nv(k,Me),L-=Mt,Lt++}L>Mt*8&&(L=0,wt++),We(N),Kt(Vt.throttle,Vt.brake),Y.update(k,Vt,pe.effects/100)}if((F.state==="drive"||F.state==="paused"||F.state==="start")&&(j||pt)?Si(lt?N:0):(F.state==="loading"||F.state==="loadingVehicle"||!j&&!pt)&&(x.position.set(V.x,V.y+.9,V.z),x.lookAt(V.x+Math.sin(V.yaw)*14,V.y+.64,V.z+Math.cos(V.yaw)*14)),F.mode==="lan"&&P.inGrid&&P.active){const Lt=performance.now();if(Lt-P.lastSend>=50){P.lastSend=Lt;const Vt=D.lane[nt]?D.lane[nt].s:0;Ae.sendState({x:k.pos.x,y:k.pos.y,z:k.pos.z,yaw:Math.atan2(Math.sin(k.yaw),Math.cos(k.yaw)),steer:k.steer,kmh:k.speedKmh,s:Vt,lapsDone:P.lapsDone,finished:P.finished})}}if(F.mode==="lan"&&Wt(F.state==="drive"?N:0),a.controlMode==="tilt"){const Lt=tt("tilt-dot");Lt&&(Lt.style.left=`${(50+a.tilt.value*46).toFixed(1)}%`);const Vt=tt("tilt-text");if(Vt){const ie=`体感转向 ${a.tilt.value>.02?"右":a.tilt.value<-.02?"左":""} ${Math.round(Math.abs(a.tilt.value)*100)}%`;Vt.textContent!==ie&&(Vt.textContent=ie)}}or(),I(x,F.state==="drive"||F.state==="paused",pe.shadows,pe.aggregate),F.state==="welcome"?ct.drawWelcome(m,D,U):F.mode==="single"&&F.state==="start"?ct.draw():F.state!=="error"&&v.render(m,x),Ut.state=F.state,Ut.view=F.view,Ut.fps=Math.round(F.fps*10)/10,Ut.ms=Math.round(F.frameMs*100)/100,Ut.calls=v.info.render.calls,Ut.tris=v.info.render.triangles,Ut.kmh=Math.round(k.speedKmh*10)/10,Ut.lapState=z.state,Ut.lapMs=z.state==="timing"?Math.round((F.simTime-z.lapStart)*1e3):0,Ut.lapNo=z.lapNo,Ut.surface=k.surface,Ut.simTime=Math.round(F.simTime*1e3)/1e3,Ut.pos=[Math.round(k.pos.x*100)/100,Math.round(k.pos.y*100)/100,Math.round(k.pos.z*100)/100],Ut.yaw=Math.round(k.yaw*1e3)/1e3,Ut.yawRate=Math.round(k.yawRate*1e3)/1e3,Ut.yawRate=Math.round(k.yawRate*1e3)/1e3,Ut.offTrack=F.offTimer>.05,Ut.gear=k.gear,Ut.rpm=Math.round(k.rpm),Ut.shifts=k.shiftCount;const vt=tt("steer-wheel"),ht=a.wheel.dragging?a.wheel.angleDeg:k.steer*a.wheel.maxDeg;vt&&(vt.style.transform=`rotate(${ht.toFixed(1)}deg)`),Ut.wheelSteer=Math.round(a.wheel.steer*1e3)/1e3,Ut.wheelDeg=Math.round(ht*10)/10,Ut.controlMode=a.controlMode,Ut.tiltActive=a.tilt.active,Ut.tiltSource=a.tilt.source,Ut.tiltValue=Math.round(a.tilt.value*1e3)/1e3,Ut.tiltDeg=Math.round(a.tilt.rawDeg*10)/10,Ut.tiltOffset=Math.round(a.tilt.offset*10)/10,Ut.holdGas=Math.round(a.hold.gas.value*1e3)/1e3,Ut.holdBrake=Math.round(a.hold.brake.value*1e3)/1e3,Ut.kartHits=Ut.kartHits||0,Ut.audio=Y.ready&&Y.ctx&&Y.ctx.state==="running"?"running":Y.ready?Y.ctx&&Y.ctx.state:"off",Ut.mode=F.mode,Ut.lanHost=P.hostOverride,Ut.lanUrl=Ae.url||"",Ut.app=!!t,Ut.lanPhase=P.phase,Ut.lanActive=P.active,Ut.lanRemotes=P.remotes.size,Ut.lanRealModels=0;for(const Lt of P.remotes.values())Lt.vis.realModel?.visible&&Ut.lanRealModels++;Ut.lanRank=P.rank,Ut.lanTimeLimit=P.timeLimit,Ut.lanHostId=P.hostId,Ut.lanIsHost=w(),Ut.lanLapsDone=P.lapsDone,Ut.lanFinished=P.finished,Ut.lanCountdown=tt("lan-countdown").classList.contains("hidden")?"":tt("lan-lights").getAttribute("aria-label"),Ut.lanLights=Ut.lanCountdown?Vi.filter(Lt=>Lt.classList.contains("lit")).length:0,Ut.lighting=m.userData.lighting,Ut.vehicle=F.vehicleId,Ut.modelId=j?j.modelId:null,Ut.laps=f.stats.laps,Ut.stepOverflow=wt,Us(E,lt,Ut)}function or(){if(F.state==="welcome"||F.state==="loading"||F.state==="start"||F.state==="loadingVehicle"||F.state==="error")return;const E=z.snapshot(F.simTime),N=tt("t-cur"),q=tt("timing");E.timing?N.textContent=tn(E.currentMs):N.textContent="--:--.---";const lt=E.timing&&E.invalidReasons.length>0;q.classList.toggle("invalid",lt);const vt=F.mode==="lan"&&P.inGrid;tt("t-best").textContent=vt?P.bestMs!=null?tn(P.bestMs):"--:--.---":f.best?tn(f.best.ms):"--:--.---";const ht=vt?P.lastLap:F.lastLap;tt("t-last").textContent=ht?`${tn(ht.lapTimeMs)}${ht.valid?"":" ✕"}`:"--:--.---",d.update(E,f,ht,F.mode==="single");const Lt=tt("chip-state"),Vt=tt("chip-off"),ie=tt("chip-invalid"),fe=F.mode==="lan"&&F.state==="drive"&&!P.active;F.mode==="lan"&&P.finished?Lt.textContent="已完赛 · 等待其他车手":E.timing?Lt.textContent=`第 ${E.lapNo} 圈 · 计时中`:fe?Lt.textContent="等待发车":k.speedKmh<1.5?Lt.textContent=F.mode==="lan"?"踩油门起步":"准备发车":Lt.textContent="助跑中 · 过线开表";const _e=tt("chip-rank");if(F.mode==="lan"&&F.state==="drive"&&P.inGrid&&P.rank>0){const Ns=P.fieldSize||(P.players?P.players.length:0),Hu=P.finished?"已完赛":fe?"发车准备":`圈 ${Math.min(P.lapsDone,P.laps)}/${P.laps}`;_e.textContent=`第 ${P.rank}/${Ns} 名 · ${Hu}`,_e.classList.remove("hidden")}else _e.classList.add("hidden");Vt.classList.toggle("hidden",!(F.offTimer>.06));const Me=tt("chip-time");if(Me)if(F.mode==="lan"&&P.inGrid&&P.active&&P.timeLimit>0){const Ns=Math.max(0,P.timeLimit-(performance.now()-P.goAt)/1e3);Me.textContent=`剩余 ${Math.floor(Ns/60)}:${String(Math.floor(Ns%60)).padStart(2,"0")}`,Me.classList.toggle("warn",Ns<30),Me.classList.remove("hidden")}else Me.classList.add("hidden");E.timing&&E.invalidReasons.length?(ie.classList.remove("hidden"),ie.textContent=`无效: ${Fr(E.invalidReasons)}`):ie.classList.add("hidden"),tt("speed").textContent=String(Math.round(k.speedKmh)),tt("gear").textContent=k.gearLabel,tt("rpm").textContent=String(Math.round(k.rpm));const Xe=le.kart.idleRpm||0,An=Math.max(1,le.kart.limiterRpm||1),sn=qt((k.rpm-Xe)/Math.max(1,An-Xe),0,1),Ke=tt("rpmfill");Ke.style.width=`${Math.round(sn*100)}%`,Ke.classList.toggle("hot",sn>.92);const qn=tt("surface-chip"),Be=le.surfaces[k.surface]||le.surfaces.ROAD;qn.textContent=Be.valid?Be.key:`${Be.key} · 无效路面`,qn.classList.toggle("off",!Be.valid);const Pe=tt("hint-center");F.mode==="lan"?Pe.classList.add("hidden"):F.state==="drive"&&E.state==="runout"&&k.speedKmh<1.5?(Pe.classList.remove("hidden"),Pe.textContent="踩油门起步"):F.state==="drive"&&E.state==="runout"?(Pe.classList.remove("hidden"),Pe.textContent="冲向起终点线开始计时"):Pe.classList.add("hidden");const ku=tt("toast");F.toastUntil&&performance.now()>F.toastUntil&&(ku.classList.add("hidden"),F.toastUntil=0),F.state==="drive"&&Rt()}a.on("startKey",()=>{F.state==="start"?Ot():F.state==="paused"&&_t()}),a.on("reset",St),a.on("camera",()=>{F.state==="drive"&&G()}),a.on("pause",()=>{(F.state==="drive"||F.state==="paused")&&_t()}),a.on("confirm",()=>{F.state==="start"?Ot():F.state==="paused"&&_t()}),a.on("blur",()=>{F.state==="drive"&&_t()}),a.on("hidden",()=>{F.state==="drive"&&_t()}),a.on("audio",()=>{F.state==="drive"&&at()}),tt("btn-start").addEventListener("click",Ot),tt("btn-camera").addEventListener("click",()=>{F.state==="drive"&&G()}),tt("btn-reset").addEventListener("click",St),tt("btn-pause").addEventListener("click",_t),tt("btn-audio").addEventListener("click",()=>{F.state==="drive"&&at()}),tt("btn-resume").addEventListener("click",_t),tt("btn-togrid").addEventListener("click",Jt),tt("btn-clear").addEventListener("click",ne),tt("btn-change-car").addEventListener("click",kt),document.querySelectorAll("#mode-tabs .tab").forEach(E=>{E.addEventListener("click",()=>{F.state==="start"&&!rt&&nn(E.dataset.mode)})}),tt("btn-ready").addEventListener("click",()=>{F.mode==="lan"&&P.connected&&P.phase==="lobby"&&!P.inGrid&&(J(),Ae.setReady(!P.myReady))}),tt("lan-name").addEventListener("input",()=>It()),tt("ls-laps-dec").addEventListener("click",()=>Q({laps:qt(P.laps-1,1,9)})),tt("ls-laps-inc").addEventListener("click",()=>Q({laps:qt(P.laps+1,1,9)})),tt("ls-time-dec").addEventListener("click",()=>et(-1)),tt("ls-time-inc").addEventListener("click",()=>et(1)),tt("btn-lan-lobby").addEventListener("click",()=>{F.mode==="lan"&&Ae.requestLobby()}),tt("btn-lan-join").addEventListener("click",()=>{F.mode!=="lan"||F.state!=="start"||(tt("lan-host")&&tt("lan-host").value,void 0)}),tt("btn-lan-self").addEventListener("click",()=>{F.mode!=="lan"||F.state!=="start"||tt("lan-host")&&(tt("lan-host").value="")}),tt("lan-host").addEventListener("keydown",E=>{E.key==="Enter"&&(E.preventDefault(),tt("btn-lan-join").click())}),tt("btn-lan-copy").addEventListener("click",Gt),t&&(document.addEventListener("visibilitychange",()=>{!document.hidden&&F.mode==="lan"&&$t()}),$t(),setInterval(()=>{F.mode==="lan"&&F.state==="start"&&$t()},4e3));{let E="";try{E=localStorage.getItem("nkv1:playerName")||""}catch{}E&&(tt("lan-name").value=E.replace(/[<>]/g,"").slice(0,10))}const la=()=>{ct.invalidate();const E=window.innerWidth,N=window.innerHeight;v.setSize(E,N,!1),x.aspect=E/N,x.updateProjectionMatrix();const q=N>E*1.05&&Math.min(E,N)<700;F.portraitBlocked=q,tt("portrait").classList.toggle("hidden",!q)};window.addEventListener("resize",la),la(),Mv(F,la);const Bu=jg();function ca(){F.state!=="welcome"||F.portraitBlocked||(a.clear(),F.state="start",tt("welcome").classList.add("hidden"),tt("start").classList.remove("hidden"),ct.invalidate(),Bu?.())}tt("welcome").addEventListener("click",ca),a.on("welcome",ca),window.addEventListener("keydown",E=>{F.state!=="welcome"||E.repeat||E.metaKey||E.ctrlKey||E.altKey||["Enter","NumpadEnter","Space","KeyW","ArrowUp"].includes(E.code)&&(E.preventDefault(),E.stopImmediatePropagation(),ca())},!0),window.__game={get state(){return F.state},get view(){return F.view},get ready(){return F.state==="welcome"||F.state==="start"||F.state==="drive"||F.state==="paused"},diag:Ut,input:a,kart:k,world:U,course:D,lap:()=>z,store:()=>f,app:F,start:Ot,reset:St,toggleCamera:G,togglePause:_t,returnToGrid:Jt,worldStats:U.stats,get kartModelLoaded(){return!!j},get vehicleId(){return F.vehicleId},get mode(){return F.mode},setMode:nn,connectLanRoom:ye,get lanHost(){return P.hostOverride},get lanIsHost(){return w()},sendLanSettings:Q,setControlMode(E){a.setControlMode(E),l()},lanClient:Ae,get lan(){return P},vehicles:ls,kartModel:()=>j,changeVehicle:kt,audioReady:()=>Y.ready,setView(E){(E==="cockpit"||E==="chase")&&(F.view=E,yt(),it=!0)},debugPlace(E,N=0){let q=0;for(let ht=0;ht<D.lane.length;ht++)D.lane[ht].s<=E&&(q=ht);const lt=D.lane[q],vt=D.tangents[q];return k.placeAt(lt.x,lt.z,Math.atan2(vt.x,vt.z),lt.y+3),nt=q,z.resync(k.pos),it=!0,N>0&&(k.vx=vt.x*(N/3.6),k.vz=vt.z*(N/3.6)),{idx:q,s:lt.s,pos:[k.pos.x,k.pos.y,k.pos.z]}},forceLap(E,N=!0,q=null){const lt=Math.round(E/3),vt={type:"lap",lapNo:(F.lastLap?.lapNo||0)+1,lapTimeMs:E,valid:N,reasons:N?[]:["out"],sectorsMs:q??[lt,lt,E-2*lt],time:F.simTime};return ve([vt]),vt}},dt(),tt("vehicle-name").textContent=c.name,F.state="start",tt("loading").classList.add("hidden"),tt("start").classList.remove("hidden");const zu=!1;F.state="welcome",tt("start").classList.add("hidden"),tt("welcome").classList.remove("hidden"),b=performance.now(),requestAnimationFrame(ar)}y_().catch(i=>{console.error(i),F.state="error",document.body.innerHTML=`<div style="padding:40px;color:#ff9c9c;font-family:monospace;white-space:pre-wrap">初始化失败：${String(i&&i.stack||i)}</div>`});
