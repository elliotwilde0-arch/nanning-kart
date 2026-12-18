(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const So="169",xh=0,Xo=1,Mh=2,gc=1,vc=2,Xn=3,ci=0,sn=1,Cn=2,oi=0,is=1,qo=2,Yo=3,Ko=4,yh=5,Ti=100,Sh=101,bh=102,Eh=103,wh=104,Th=200,Ah=201,Rh=202,Ch=203,Ra=204,Ca=205,Lh=206,Ph=207,Dh=208,Ih=209,Uh=210,Nh=211,Fh=212,Oh=213,zh=214,La=0,Pa=1,Da=2,os=3,Ia=4,Ua=5,Na=6,Fa=7,_c=0,Bh=1,kh=2,li=0,Hh=1,Gh=2,Vh=3,xc=4,Wh=5,Xh=6,qh=7,Mc=300,ls=301,cs=302,Oa=303,za=304,Fr=306,hi=1e3,Ci=1001,Ba=1002,cn=1003,Yh=1004,$s=1005,Sn=1006,Hr=1007,ai=1008,Kn=1009,yc=1010,Sc=1011,zs=1012,bo=1013,Li=1014,Fn=1015,Gs=1016,Eo=1017,wo=1018,hs=1020,bc=35902,Ec=1021,wc=1022,bn=1023,Tc=1024,Ac=1025,ss=1026,us=1027,Or=1028,To=1029,Rc=1030,Ao=1031,Ro=1033,yr=33776,Sr=33777,br=33778,Er=33779,ka=35840,Ha=35841,Ga=35842,Va=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,Ka=37809,$a=37810,Za=37811,Ja=37812,ja=37813,Qa=37814,to=37815,eo=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,wr=36492,oo=36494,lo=36495,Cc=36283,co=36284,ho=36285,uo=36286,Kh=3200,$h=3201,Lc=0,Zh=1,Nn="",gn="srgb",di="srgb-linear",Co="display-p3",zr="display-p3-linear",Pr="linear",Ee="srgb",Dr="rec709",Ir="p3",Oi=7680,$o=519,Jh=512,jh=513,Qh=514,Pc=515,tu=516,eu=517,nu=518,iu=519,Zo=35044,Jo="300 es",Yn=2e3,Ur=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jo=1234567;const Us=Math.PI/180,Bs=180/Math.PI;function ms(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function Lo(i,t){return(i%t+t)%t}function su(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ru(i,t,e){return i!==t?(e-i)/(t-i):0}function Ns(i,t,e){return(1-e)*i+e*t}function au(i,t,e,n){return Ns(i,t,1-Math.exp(-e*n))}function ou(i,t=1){return t-Math.abs(Lo(i,t*2)-t)}function lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function uu(i,t){return i+Math.random()*(t-i)}function du(i){return i*(.5-Math.random())}function fu(i){i!==void 0&&(jo=i);let t=jo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pu(i){return i*Us}function mu(i){return i*Bs}function gu(i){return(i&i-1)===0&&i!==0}function vu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _u(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Dc={DEG2RAD:Us,RAD2DEG:Bs,generateUUID:ms,clamp:Ge,euclideanModulo:Lo,mapLinear:su,inverseLerp:ru,lerp:Ns,damp:au,pingpong:ou,smoothstep:lu,smootherstep:cu,randInt:hu,randFloat:uu,randFloatSpread:du,seededRandom:fu,degToRad:pu,radToDeg:mu,isPowerOfTwo:gu,ceilPowerOfTwo:vu,floorPowerOfTwo:_u,setQuaternionFromProperEuler:xu,normalize:en,denormalize:Qi};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,n,s,r,a,o,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],y=s[4],M=s[7],D=s[2],T=s[5],E=s[8];return r[0]=a*_+o*x+l*D,r[3]=a*m+o*y+l*T,r[6]=a*p+o*M+l*E,r[1]=c*_+h*x+u*D,r[4]=c*m+h*y+u*T,r[7]=c*p+h*M+u*E,r[2]=d*_+f*x+g*D,r[5]=d*m+f*y+g*T,r[8]=d*p+f*M+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Gr.makeScale(t,e)),this}rotate(t){return this.premultiply(Gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Gr=new re;function Ic(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mu(){const i=ks("canvas");return i.style.display="block",i}const Qo={};function Tr(i){i in Qo||(Qo[i]=!0,console.warn(i))}function yu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Su(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const tl=new re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),el=new re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Es={[di]:{transfer:Pr,primaries:Dr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[gn]:{transfer:Ee,primaries:Dr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[zr]:{transfer:Pr,primaries:Ir,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(el),fromReference:i=>i.applyMatrix3(tl)},[Co]:{transfer:Ee,primaries:Ir,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(el),fromReference:i=>i.applyMatrix3(tl).convertLinearToSRGB()}},Eu=new Set([di,zr]),ve={enabled:!0,_workingColorSpace:di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Eu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Es[t].toReference,s=Es[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Es[i].primaries},getTransfer:function(i){return i===Nn?Pr:Es[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Es[t].luminanceCoefficients)}};function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zi;class wu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=ks("canvas")),zi.width=t.width,zi.height=t.height;const n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tu=0;class Uc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wr(s[a].image)):r.push(Wr(s[a]))}else r=Wr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Au=0;class Je extends ps{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=Ci,s=Ci,r=Sn,a=ai,o=bn,l=Kn,c=Je.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ms(),this.name="",this.source=new Uc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hi:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hi:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Mc;Je.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(f+1)/2,D=(p+1)/2,T=(h+d)/4,E=(u+_)/4,w=(g+m)/4;return y>M&&y>D?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=E/n):M>D?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=w/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=E/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ru extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Uc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends Ru{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nc extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cu extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const D=Math.sqrt(y),T=Math.atan2(D,p*x);m=Math.sin(m*T)/D,o=Math.sin(o*T)/D}const M=o*x;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xr.copy(this).projectOnVector(t),this.sub(Xr)}reflect(t){return this.sub(Xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xr=new k,nl=new fi;class Di{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),Js.subVectors(this.max,ws),Bi.subVectors(t.a,ws),ki.subVectors(t.b,ws),Hi.subVectors(t.c,ws),Jn.subVectors(ki,Bi),jn.subVectors(Hi,ki),vi.subVectors(Bi,Hi);let e=[0,-Jn.z,Jn.y,0,-jn.z,jn.y,0,-vi.z,vi.y,Jn.z,0,-Jn.x,jn.z,0,-jn.x,vi.z,0,-vi.x,-Jn.y,Jn.x,0,-jn.y,jn.x,0,-vi.y,vi.x,0];return!qr(e,Bi,ki,Hi,Js)||(e=[1,0,0,0,1,0,0,0,1],!qr(e,Bi,ki,Hi,Js))?!1:(js.crossVectors(Jn,jn),e=[js.x,js.y,js.z],qr(e,Bi,ki,Hi,Js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new k,new k,new k,new k,new k,new k,new k,new k],Tn=new k,Zs=new Di,Bi=new k,ki=new k,Hi=new k,Jn=new k,jn=new k,vi=new k,ws=new k,Js=new k,js=new k,_i=new k;function qr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Lu=new Di,Ts=new k,Yr=new k;class Vs{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Yr)),this.expandByPoint(Ts.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new k,Kr=new k,Qs=new k,Qn=new k,$r=new k,tr=new k,Zr=new k;class Pu{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kr.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Kr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Qs),o=Qn.dot(this.direction),l=-Qn.dot(Qs),c=Qn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kr).addScaledVector(Qs,d),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){$r.subVectors(e,t),tr.subVectors(n,t),Zr.crossVectors($r,tr);let a=this.direction.dot(Zr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,t);const l=o*this.direction.dot(tr.crossVectors(Qn,tr));if(l<0)return null;const c=o*this.direction.dot($r.cross(Qn));if(c<0||l+c>a)return null;const h=-o*Qn.dot(Zr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Du,t,Iu)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),ti.crossVectors(n,un),ti.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ti.crossVectors(n,un)),ti.normalize(),er.crossVectors(un,ti),s[0]=ti.x,s[4]=er.x,s[8]=un.x,s[1]=ti.y,s[5]=er.y,s[9]=un.y,s[2]=ti.z,s[6]=er.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],y=n[7],M=n[11],D=n[15],T=s[0],E=s[4],w=s[8],H=s[12],v=s[1],S=s[5],U=s[9],O=s[13],G=s[2],q=s[6],B=s[10],$=s[14],L=s[3],dt=s[7],J=s[11],lt=s[15];return r[0]=a*T+o*v+l*G+c*L,r[4]=a*E+o*S+l*q+c*dt,r[8]=a*w+o*U+l*B+c*J,r[12]=a*H+o*O+l*$+c*lt,r[1]=h*T+u*v+d*G+f*L,r[5]=h*E+u*S+d*q+f*dt,r[9]=h*w+u*U+d*B+f*J,r[13]=h*H+u*O+d*$+f*lt,r[2]=g*T+_*v+m*G+p*L,r[6]=g*E+_*S+m*q+p*dt,r[10]=g*w+_*U+m*B+p*J,r[14]=g*H+_*O+m*$+p*lt,r[3]=x*T+y*v+M*G+D*L,r[7]=x*E+y*S+M*q+D*dt,r[11]=x*w+y*U+M*B+D*J,r[15]=x*H+y*O+M*$+D*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,M=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,D=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=e*x+n*y+s*M+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=x*E,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*E,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*E,t[4]=y*E,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*E,t[8]=M*E,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*E,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*E,t[12]=D*E,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*E,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,x=l*c,y=l*h,M=l*u,D=n.x,T=n.y,E=n.z;return s[0]=(1-(_+p))*D,s[1]=(f+M)*D,s[2]=(g-y)*D,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+y)*E,s[9]=(m-x)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);const c=1/r,h=1/a,u=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===Yn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ur)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h;let g,_;if(o===Yn)g=(a+r)*u,_=-2*u;else if(o===Ur)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new k,An=new Me,Du=new k(0,0,0),Iu=new k(1,1,1),ti=new k,er=new k,un=new k,il=new Me,sl=new fi;class Pn{constructor(t=0,e=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(il,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sl.setFromEuler(this),this.setFromQuaternion(sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Fc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Uu=0;const rl=new k,Vi=new fi,Gn=new Me,nr=new k,As=new k,Nu=new k,Fu=new fi,al=new k(1,0,0),ol=new k(0,1,0),ll=new k(0,0,1),cl={type:"added"},Ou={type:"removed"},Wi={type:"childadded",child:null},Jr={type:"childremoved",child:null};class We extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new k,e=new Pn,n=new fi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new re}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(al,t)}rotateY(t){return this.rotateOnAxis(ol,t)}rotateZ(t){return this.rotateOnAxis(ll,t)}translateOnAxis(t,e){return rl.copy(t).applyQuaternion(this.quaternion),this.position.add(rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(al,t)}translateY(t){return this.translateOnAxis(ol,t)}translateZ(t){return this.translateOnAxis(ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(As,nr,this.up):Gn.lookAt(nr,As,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ou),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,Nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}We.DEFAULT_UP=new k(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new k,Vn=new k,jr=new k,Wn=new k,Xi=new k,qi=new k,hl=new k,Qr=new k,ta=new k,ea=new k,na=new Le,ia=new Le,sa=new Le;class Ln{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),Vn.subVectors(n,e),jr.subVectors(t,e);const a=Rn.dot(Rn),o=Rn.dot(Vn),l=Rn.dot(jr),c=Vn.dot(Vn),h=Vn.dot(jr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(t,e),ia.fromBufferAttribute(t,n),sa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(na,r.x),a.addScaledVector(ia,r.y),a.addScaledVector(sa,r.z),a}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Vn.subVectors(t,e),Rn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Rn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,n),qi.subVectors(r,n),Qr.subVectors(t,n);const l=Xi.dot(Qr),c=qi.dot(Qr);if(l<=0&&c<=0)return e.copy(n);ta.subVectors(t,s);const h=Xi.dot(ta),u=qi.dot(ta);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Xi,a);ea.subVectors(t,r);const f=Xi.dot(ea),g=qi.dot(ea);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(qi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return hl.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(hl,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ir={h:0,s:0,l:0};function ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Lo(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ra(a,r,t+1/3),this.g=ra(a,r,t),this.b=ra(a,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=Oc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return ve.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Ge(Ze.r*255,0,255))*65536+Math.round(Ge(Ze.g*255,0,255))*256+Math.round(Ge(Ze.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=gn){ve.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,s=Ze.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(ir);const n=Ns(ei.h,ir.h,e),s=Ns(ei.s,ir.s,e),r=Ns(ei.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new ie;ie.NAMES=Oc;let zu=0;class Ws extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=is,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$o&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Po extends Ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new k,sr=new It;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zo,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zo&&(t.usage=this.usage),t}}class zc extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bc extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ye extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Bu=0;const Mn=new Me,aa=new We,Yi=new k,dn=new Di,Rs=new Di,ke=new k;class je extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ic(t)?Bc:zc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ye(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(dn.min,Rs.min),dn.expandByPoint(ke),ke.addVectors(dn.max,Rs.max),dn.expandByPoint(ke)):(dn.expandByPoint(Rs.min),dn.expandByPoint(Rs.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),ke.add(Yi)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new k,l[w]=new k;const c=new k,h=new k,u=new k,d=new It,f=new It,g=new It,_=new k,m=new k;function p(w,H,v){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,H),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,H),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(S),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(S),o[w].add(_),o[H].add(_),o[v].add(_),l[w].add(m),l[H].add(m),l[v].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,H=x.length;w<H;++w){const v=x[w],S=v.start,U=v.count;for(let O=S,G=S+U;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new k,M=new k,D=new k,T=new k;function E(w){D.fromBufferAttribute(s,w),T.copy(D);const H=o[w];y.copy(H),y.sub(D.multiplyScalar(D.dot(H))).normalize(),M.crossVectors(T,H);const S=M.dot(l[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,S)}for(let w=0,H=x.length;w<H;++w){const v=x[w],S=v.start,U=v.count;for(let O=S,G=S+U;O<G;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ul=new Me,xi=new Pu,rr=new Vs,dl=new k,ar=new k,or=new k,lr=new k,oa=new k,cr=new k,fl=new k,hr=new k;class le extends We{constructor(t=new je,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(oa.fromBufferAttribute(u,t),a?cr.addScaledVector(oa,h):cr.addScaledVector(oa.sub(e),h))}e.add(cr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(rr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(rr,dl)===null||xi.origin.distanceToSquared(dl)>(t.far-t.near)**2))&&(ul.copy(r).invert(),xi.copy(t.ray).applyMatrix4(ul),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,D=y;M<D;M+=3){const T=o.getX(M),E=o.getX(M+1),w=o.getX(M+2);s=ur(this,p,t,n,c,h,u,T,E,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=ur(this,a,t,n,c,h,u,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,D=y;M<D;M+=3){const T=M,E=M+1,w=M+2;s=ur(this,p,t,n,c,h,u,T,E,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,y=m+1,M=m+2;s=ur(this,a,t,n,c,h,u,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ku(i,t,e,n,s,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ci,o),l===null)return null;hr.copy(o),hr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ar),i.getVertexPosition(l,or),i.getVertexPosition(c,lr);const h=ku(i,t,e,n,ar,or,lr,fl);if(h){const u=new k;Ln.getBarycoord(fl,ar,or,lr,u),s&&(h.uv=Ln.getInterpolatedAttribute(s,o,l,c,u,new It)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,o,l,c,u,new It)),a&&(h.normal=Ln.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};Ln.getNormal(ar,or,lr,d.normal),h.face=d,h.barycoord=u}return h}class vn extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(_,m,p,x,y,M,D,T,E,w,H){const v=M/E,S=D/w,U=M/2,O=D/2,G=T/2,q=E+1,B=w+1;let $=0,L=0;const dt=new k;for(let J=0;J<B;J++){const lt=J*S-O;for(let Ht=0;Ht<q;Ht++){const ee=Ht*v-U;dt[_]=ee*x,dt[m]=lt*y,dt[p]=G,c.push(dt.x,dt.y,dt.z),dt[_]=0,dt[m]=0,dt[p]=T>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(Ht/E),u.push(1-J/w),$+=1}}for(let J=0;J<w;J++)for(let lt=0;lt<E;lt++){const Ht=d+lt+q*J,ee=d+lt+q*(J+1),tt=d+(lt+1)+q*(J+1),Y=d+(lt+1)+q*J;l.push(Ht,ee,Y),l.push(ee,tt,Y),L+=6}o.addGroup(f,L,H),f+=L,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Hu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const Gu={clone:ds,merge:nn};var Vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends Ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vu,this.fragmentShader=Wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Hc extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new k,pl=new It,ml=new It;class ln extends Hc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,pl,ml),e.subVectors(ml,pl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ki=-90,$i=1;class Xu extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Ki,$i,t,e);s.layers=this.layers,this.add(s);const r=new ln(Ki,$i,t,e);r.layers=this.layers,this.add(r);const a=new ln(Ki,$i,t,e);a.layers=this.layers,this.add(a);const o=new ln(Ki,$i,t,e);o.layers=this.layers,this.add(o);const l=new ln(Ki,$i,t,e);l.layers=this.layers,this.add(l);const c=new ln(Ki,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Gc extends Je{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qu extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:oi});r.uniforms.tEquirect.value=e;const a=new le(s,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=Sn),new Xu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const la=new k,Yu=new k,Ku=new re;class Ei{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=la.subVectors(n,e).cross(Yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(la),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ku.getNormalMatrix(t),s=this.coplanarPoint(la).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Vs,dr=new k;class Do{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],x=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,m-f,M-p).normalize(),n[1].setComponents(l+r,d+c,m+f,M+p).normalize(),n[2].setComponents(l+a,d+h,m+g,M+x).normalize(),n[3].setComponents(l-a,d-h,m-g,M-x).normalize(),n[4].setComponents(l-o,d-u,m-_,M-y).normalize(),e===Yn)n[5].setComponents(l+o,d+u,m+_,M+y).normalize();else if(e===Ur)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(dr.x=s.normal.x>0?t.max.x:t.min.x,dr.y=s.normal.y>0?t.max.y:t.min.y,dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Vc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $u(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Xs extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*d-a;for(let y=0;y<c;y++){const M=y*u-r;g.push(M,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const y=x+c*p,M=x+c*(p+1),D=x+1+c*(p+1),T=x+1+c*p;f.push(y,M,T),f.push(M,D,T)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cd=`#ifdef USE_IRIDESCENCE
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
#endif`,hd=`#ifdef USE_BUMPMAP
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xd=`#define PI 3.141592653589793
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
} // validated`,Md=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Td="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`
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
}`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Od=`#ifdef USE_GRADIENTMAP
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
}`,zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yd=`PhysicalMaterial material;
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
#endif`,Kd=`struct PhysicalMaterial {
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
}`,$d=`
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ef=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,af=`#if defined( USE_POINTS_UV )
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
#endif`,of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`#ifdef USE_MORPHTARGETS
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
#endif`,ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xf=`#ifdef USE_NORMALMAP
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
#endif`,Mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ef=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nf=`float getShadowMask() {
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
}`,Ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Of=`#ifdef USE_SKINNING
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
#endif`,zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wf=`#ifdef USE_TRANSMISSION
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
#endif`,Xf=`#ifdef USE_TRANSMISSION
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jf=`uniform sampler2D t2D;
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`#include <common>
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
}`,ip=`#if DEPTH_PACKING == 3200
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
}`,sp=`#define DISTANCE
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
}`,rp=`#define DISTANCE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`uniform float scale;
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#define LAMBERT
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
}`,fp=`#define LAMBERT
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
}`,pp=`#define MATCAP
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
}`,mp=`#define MATCAP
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
}`,gp=`#define NORMAL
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
}`,vp=`#define NORMAL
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
}`,_p=`#define PHONG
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
}`,xp=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,yp=`#define STANDARD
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
}`,Sp=`#define TOON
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
}`,bp=`#define TOON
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
}`,Ep=`uniform float size;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ap=`uniform vec3 color;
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
}`,Rp=`uniform float rotation;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Zu,alphahash_pars_fragment:Ju,alphamap_fragment:ju,alphamap_pars_fragment:Qu,alphatest_fragment:td,alphatest_pars_fragment:ed,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:ad,beginnormal_vertex:od,bsdfs:ld,iridescence_fragment:cd,bumpmap_pars_fragment:hd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:fd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:gd,color_pars_vertex:vd,color_vertex:_d,common:xd,cube_uv_reflection_fragment:Md,defaultnormal_vertex:yd,displacementmap_pars_vertex:Sd,displacementmap_vertex:bd,emissivemap_fragment:Ed,emissivemap_pars_fragment:wd,colorspace_fragment:Td,colorspace_pars_fragment:Ad,envmap_fragment:Rd,envmap_common_pars_fragment:Cd,envmap_pars_fragment:Ld,envmap_pars_vertex:Pd,envmap_physical_pars_fragment:Gd,envmap_vertex:Dd,fog_vertex:Id,fog_pars_vertex:Ud,fog_fragment:Nd,fog_pars_fragment:Fd,gradientmap_pars_fragment:Od,lightmap_pars_fragment:zd,lights_lambert_fragment:Bd,lights_lambert_pars_fragment:kd,lights_pars_begin:Hd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Wd,lights_phong_fragment:Xd,lights_phong_pars_fragment:qd,lights_physical_fragment:Yd,lights_physical_pars_fragment:Kd,lights_fragment_begin:$d,lights_fragment_maps:Zd,lights_fragment_end:Jd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:Qd,logdepthbuf_pars_vertex:tf,logdepthbuf_vertex:ef,map_fragment:nf,map_pars_fragment:sf,map_particle_fragment:rf,map_particle_pars_fragment:af,metalnessmap_fragment:of,metalnessmap_pars_fragment:lf,morphinstance_vertex:cf,morphcolor_vertex:hf,morphnormal_vertex:uf,morphtarget_pars_vertex:df,morphtarget_vertex:ff,normal_fragment_begin:pf,normal_fragment_maps:mf,normal_pars_fragment:gf,normal_pars_vertex:vf,normal_vertex:_f,normalmap_pars_fragment:xf,clearcoat_normal_fragment_begin:Mf,clearcoat_normal_fragment_maps:yf,clearcoat_pars_fragment:Sf,iridescence_pars_fragment:bf,opaque_fragment:Ef,packing:wf,premultiplied_alpha_fragment:Tf,project_vertex:Af,dithering_fragment:Rf,dithering_pars_fragment:Cf,roughnessmap_fragment:Lf,roughnessmap_pars_fragment:Pf,shadowmap_pars_fragment:Df,shadowmap_pars_vertex:If,shadowmap_vertex:Uf,shadowmask_pars_fragment:Nf,skinbase_vertex:Ff,skinning_pars_vertex:Of,skinning_vertex:zf,skinnormal_vertex:Bf,specularmap_fragment:kf,specularmap_pars_fragment:Hf,tonemapping_fragment:Gf,tonemapping_pars_fragment:Vf,transmission_fragment:Wf,transmission_pars_fragment:Xf,uv_pars_fragment:qf,uv_pars_vertex:Yf,uv_vertex:Kf,worldpos_vertex:$f,background_vert:Zf,background_frag:Jf,backgroundCube_vert:jf,backgroundCube_frag:Qf,cube_vert:tp,cube_frag:ep,depth_vert:np,depth_frag:ip,distanceRGBA_vert:sp,distanceRGBA_frag:rp,equirect_vert:ap,equirect_frag:op,linedashed_vert:lp,linedashed_frag:cp,meshbasic_vert:hp,meshbasic_frag:up,meshlambert_vert:dp,meshlambert_frag:fp,meshmatcap_vert:pp,meshmatcap_frag:mp,meshnormal_vert:gp,meshnormal_frag:vp,meshphong_vert:_p,meshphong_frag:xp,meshphysical_vert:Mp,meshphysical_frag:yp,meshtoon_vert:Sp,meshtoon_frag:bp,points_vert:Ep,points_frag:wp,shadow_vert:Tp,shadow_frag:Ap,sprite_vert:Rp,sprite_frag:Cp},Et={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Un={basic:{uniforms:nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ie(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:nn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:nn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ie(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:nn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:nn([Et.points,Et.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:nn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:nn([Et.common,Et.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:nn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:nn([Et.sprite,Et.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:nn([Et.common,Et.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:nn([Et.lights,Et.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Un.physical={uniforms:nn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const fr={r:0,b:0,g:0},yi=new Pn,Lp=new Me;function Pp(i,t,e,n,s,r,a){const o=new ie(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const M=g(x);M===null?p(o,l):M&&M.isColor&&(p(M,1),y=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===Fr)?(h===void 0&&(h=new le(new vn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:ds(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(y.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(yi)),h.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ee,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new le(new Xs(2,2),new zn({name:"BackgroundMaterial",uniforms:ds(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(fr,kc(i)),n.buffers.color.setClear(fr.r,fr.g,fr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m}}function Dp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(v,S,U,O,G){let q=!1;const B=u(O,U,S);r!==B&&(r=B,c(r.object)),q=f(v,O,U,G),q&&g(v,O,U,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(v,S,U,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,S,U){const O=U.wireframe===!0;let G=n[v.id];G===void 0&&(G={},n[v.id]=G);let q=G[S.id];q===void 0&&(q={},G[S.id]=q);let B=q[O];return B===void 0&&(B=d(l()),q[O]=B),B}function d(v){const S=[],U=[],O=[];for(let G=0;G<e;G++)S[G]=0,U[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:U,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,S,U,O){const G=r.attributes,q=S.attributes;let B=0;const $=U.getAttributes();for(const L in $)if($[L].location>=0){const J=G[L];let lt=q[L];if(lt===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(v,S,U,O){const G={},q=S.attributes;let B=0;const $=U.getAttributes();for(const L in $)if($[L].location>=0){let J=q[L];J===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(J=v.instanceColor));const lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),G[L]=lt,B++}r.attributes=G,r.attributesNum=B,r.index=O}function _(){const v=r.newAttributes;for(let S=0,U=v.length;S<U;S++)v[S]=0}function m(v){p(v,0)}function p(v,S){const U=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;U[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),G[v]!==S&&(i.vertexAttribDivisor(v,S),G[v]=S)}function x(){const v=r.newAttributes,S=r.enabledAttributes;for(let U=0,O=S.length;U<O;U++)S[U]!==v[U]&&(i.disableVertexAttribArray(U),S[U]=0)}function y(v,S,U,O,G,q,B){B===!0?i.vertexAttribIPointer(v,S,U,G,q):i.vertexAttribPointer(v,S,U,O,G,q)}function M(v,S,U,O){_();const G=O.attributes,q=U.getAttributes(),B=S.defaultAttributeValues;for(const $ in q){const L=q[$];if(L.location>=0){let dt=G[$];if(dt===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(dt=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(dt=v.instanceColor)),dt!==void 0){const J=dt.normalized,lt=dt.itemSize,Ht=t.get(dt);if(Ht===void 0)continue;const ee=Ht.buffer,tt=Ht.type,Y=Ht.bytesPerElement,ut=tt===i.INT||tt===i.UNSIGNED_INT||dt.gpuType===bo;if(dt.isInterleavedBufferAttribute){const at=dt.data,pt=at.stride,gt=dt.offset;if(at.isInstancedInterleavedBuffer){for(let wt=0;wt<L.locationSize;wt++)p(L.location+wt,at.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<L.locationSize;wt++)m(L.location+wt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let wt=0;wt<L.locationSize;wt++)y(L.location+wt,lt/L.locationSize,tt,J,pt*Y,(gt+lt/L.locationSize*wt)*Y,ut)}else{if(dt.isInstancedBufferAttribute){for(let at=0;at<L.locationSize;at++)p(L.location+at,dt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let at=0;at<L.locationSize;at++)m(L.location+at);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let at=0;at<L.locationSize;at++)y(L.location+at,lt/L.locationSize,tt,J,lt*Y,lt/L.locationSize*at*Y,ut)}}else if(B!==void 0){const J=B[$];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(L.location,J);break;case 3:i.vertexAttrib3fv(L.location,J);break;case 4:i.vertexAttrib4fv(L.location,J);break;default:i.vertexAttrib1fv(L.location,J)}}}}x()}function D(){w();for(const v in n){const S=n[v];for(const U in S){const O=S[U];for(const G in O)h(O[G].object),delete O[G];delete S[U]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const S=n[v.id];for(const U in S){const O=S[U];for(const G in O)h(O[G].object),delete O[G];delete S[U]}delete n[v.id]}function E(v){for(const S in n){const U=n[S];if(U[v.id]===void 0)continue;const O=U[v.id];for(const G in O)h(O[G].object),delete O[G];delete U[v.id]}}function w(){H(),a=!0,r!==s&&(r=s,c(r.object))}function H(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:H,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Ip(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<d.length;_++)e.update(g,n,d[_])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const w=E===Gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Fn&&!w)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:D,maxSamples:T}}function Np(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ei,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let M=p.clippingState||null;l.value=M,M=h(g,d,y,f);for(let D=0;D!==y;++D)M[D]=e[D];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==_;++y,M+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Fp(i){let t=new WeakMap;function e(a,o){return o===Oa?a.mapping=ls:o===za&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Oa||o===za)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new qu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Wc extends Hc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const es=4,gl=[.125,.215,.35,.446,.526,.582],Ai=20,ca=new Wc,vl=new ie;let ha=null,ua=0,da=0,fa=!1;const wi=(1+Math.sqrt(5))/2,Zi=1/wi,_l=[new k(-wi,Zi,0),new k(wi,Zi,0),new k(-Zi,0,wi),new k(Zi,0,wi),new k(0,wi,-Zi),new k(0,wi,Zi),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class fo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ha,ua,da),this._renderer.xr.enabled=fa,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Gs,format:bn,colorSpace:di,depthBuffer:!1},s=xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Op(r)),this._blurMaterial=zp(r,t,e)}return s}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,s){const o=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vl),h.toneMapping=li,h.autoClear=!1;const f=new Po({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new le(new vn,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(vl),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;pr(s,x*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ml());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_l[(s-r-1)%_l.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new le(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ai-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ai;m>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const p=[];let x=0;for(let E=0;E<Ai;++E){const w=E/_,H=Math.exp(-w*w/2);p.push(H),E===0?x+=H:E<m&&(x+=2*H)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const M=this._sizeLods[s],D=3*M*(s>y-es?s-y+es:0),T=4*(this._cubeSize-M);pr(e,D,T,3*M,2*M),l.setRenderTarget(e),l.render(u,ca)}}function Op(i){const t=[],e=[],n=[];let s=i;const r=i-es+1+gl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-es?l=gl[a-i+es-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),y=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){const E=T%3*2/3-1,w=T>2?0:-1,H=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];x.set(H,_*g*T),y.set(d,m*g*T);const v=[T,T,T,T,T,T];M.set(v,p*g*T)}const D=new je;D.setAttribute("position",new Ve(x,_)),D.setAttribute("uv",new Ve(y,m)),D.setAttribute("faceIndex",new Ve(M,p)),t.push(D),s>es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xl(i,t,e){const n=new Pi(i,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zp(i,t,e){const n=new Float32Array(Ai),s=new k(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Io(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ml(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Io(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function yl(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Io(){return`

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
	`}function Bp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Oa||l===za,h=l===ls||l===cs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new fo(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new fo(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function kp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hp(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,M=x.length;y<M;y+=3){const D=x[y+0],T=x[y+1],E=x[y+2];d.push(D,T,T,E,E,D)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,M=x.length/3-1;y<M;y+=3){const D=y+0,T=y+1,E=y+2;d.push(D,T,T,E,E,D)}}else return;const m=new(Ic(d)?Bc:zc)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Gp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x];for(let x=0;x<_.length;x++)e.update(p,n,_[x])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wp(i,t,e){const n=new WeakMap,s=new Le;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let D=o.attributes.position.count*M,T=1;D>t.maxTextureSize&&(T=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const E=new Float32Array(D*T*4*u),w=new Nc(E,D,T,u);w.type=Fn,w.needsUpdate=!0;const H=M*4;for(let S=0;S<u;S++){const U=p[S],O=x[S],G=y[S],q=D*T*4*S;for(let B=0;B<U.count;B++){const $=B*H;g===!0&&(s.fromBufferAttribute(U,B),E[q+$+0]=s.x,E[q+$+1]=s.y,E[q+$+2]=s.z,E[q+$+3]=0),_===!0&&(s.fromBufferAttribute(O,B),E[q+$+4]=s.x,E[q+$+5]=s.y,E[q+$+6]=s.z,E[q+$+7]=0),m===!0&&(s.fromBufferAttribute(G,B),E[q+$+8]=s.x,E[q+$+9]=s.y,E[q+$+10]=s.z,E[q+$+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new It(D,T)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Xc extends Je{constructor(t,e,n,s,r,a,o,l,c,h=ss){if(h!==ss&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=Li),n===void 0&&h===us&&(n=hs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qc=new Je,Sl=new Xc(1,1),Yc=new Nc,Kc=new Cu,$c=new Gc,bl=[],El=[],wl=new Float32Array(16),Tl=new Float32Array(9),Al=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=bl[s];if(r===void 0&&(r=new Float32Array(s),bl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Br(i,t){let e=El[t];e===void 0&&(e=new Int32Array(t),El[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function $p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Zp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Al.set(n),i.uniformMatrix2fv(this.addr,!1,Al),ze(e,n)}}function Jp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Tl.set(n),i.uniformMatrix3fv(this.addr,!1,Tl),ze(e,n)}}function jp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;wl.set(n),i.uniformMatrix4fv(this.addr,!1,wl),ze(e,n)}}function Qp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function im(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sl.compareFunction=Pc,r=Sl):r=qc,e.setTexture2D(t||r,s)}function lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kc,s)}function cm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$c,s)}function hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yc,s)}function um(i){switch(i){case 5126:return qp;case 35664:return Yp;case 35665:return Kp;case 35666:return $p;case 35674:return Zp;case 35675:return Jp;case 35676:return jp;case 5124:case 35670:return Qp;case 35667:case 35671:return tm;case 35668:case 35672:return em;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}function dm(i,t){i.uniform1fv(this.addr,t)}function fm(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function pm(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function mm(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function gm(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vm(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _m(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xm(i,t){i.uniform1iv(this.addr,t)}function Mm(i,t){i.uniform2iv(this.addr,t)}function ym(i,t){i.uniform3iv(this.addr,t)}function Sm(i,t){i.uniform4iv(this.addr,t)}function bm(i,t){i.uniform1uiv(this.addr,t)}function Em(i,t){i.uniform2uiv(this.addr,t)}function wm(i,t){i.uniform3uiv(this.addr,t)}function Tm(i,t){i.uniform4uiv(this.addr,t)}function Am(i,t,e){const n=this.cache,s=t.length,r=Br(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||qc,r[a])}function Rm(i,t,e){const n=this.cache,s=t.length,r=Br(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kc,r[a])}function Cm(i,t,e){const n=this.cache,s=t.length,r=Br(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||$c,r[a])}function Lm(i,t,e){const n=this.cache,s=t.length,r=Br(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yc,r[a])}function Pm(i){switch(i){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return vm;case 35676:return _m;case 5124:case 35670:return xm;case 35667:case 35671:return Mm;case 35668:case 35672:return ym;case 35669:case 35673:return Sm;case 5125:return bm;case 36294:return Em;case 36295:return wm;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Lm}}class Dm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=um(e.type)}}class Im{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pm(e.type)}}class Um{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function Rl(i,t){i.seq.push(t),i.map[t.id]=t}function Nm(i,t,e){const n=i.name,s=n.length;for(pa.lastIndex=0;;){const r=pa.exec(n),a=pa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rl(e,c===void 0?new Dm(o,i,t):new Im(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Um(o),Rl(e,u)),e=u}}}class Ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Nm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Cl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Fm=37297;let Om=0;function zm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Bm(i){const t=ve.getPrimaries(ve.workingColorSpace),e=ve.getPrimaries(i);let n;switch(t===e?n="":t===Ir&&e===Dr?n="LinearDisplayP3ToLinearSRGB":t===Dr&&e===Ir&&(n="LinearSRGBToLinearDisplayP3"),i){case di:case zr:return[n,"LinearTransferOETF"];case gn:case Co:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ll(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zm(i.getShaderSource(t),a)}else return s}function km(i,t){const e=Bm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Hm(i,t){let e;switch(t){case Hh:e="Linear";break;case Gh:e="Reinhard";break;case Vh:e="Cineon";break;case xc:e="ACESFilmic";break;case Xh:e="AgX";break;case qh:e="Neutral";break;case Wh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mr=new k;function Gm(){ve.getLuminanceCoefficients(mr);const i=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Wm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Is(i){return i!==""}function Pl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(i){return i.replace(qm,Km)}const Ym=new Map;function Km(i,t){let e=se[t];if(e===void 0){const n=Ym.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return po(e)}const $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Il(i){return i.replace($m,Zm)}function Zm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ul(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function jm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function t0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _c:t="ENVMAP_BLENDING_MULTIPLY";break;case Bh:t="ENVMAP_BLENDING_MIX";break;case kh:t="ENVMAP_BLENDING_ADD";break}return t}function e0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function n0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Jm(e),c=jm(e),h=Qm(e),u=t0(e),d=e0(e),f=Vm(e),g=Wm(r),_=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?se.tonemapping_pars_fragment:"",e.toneMapping!==li?Hm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),a=po(a),a=Pl(a,e),a=Dl(a,e),o=po(o),o=Pl(o,e),o=Dl(o,e),a=Il(a),o=Il(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+a,M=x+p+o,D=Cl(s,s.VERTEX_SHADER,y),T=Cl(s,s.FRAGMENT_SHADER,M);s.attachShader(_,D),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(S){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(D).trim(),G=s.getShaderInfoLog(T).trim();let q=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,T);else{const $=Ll(s,D,"vertex"),L=Ll(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+$+`
`+L)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||G==="")&&(B=!1);B&&(S.diagnostics={runnable:q,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(D),s.deleteShader(T),w=new Ar(s,_),H=Xm(s,_)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let H;this.getAttributes=function(){return H===void 0&&E(this),H};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Fm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Om++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=T,this}let i0=0;class s0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new r0(t),e.set(t,n)),n}}class r0{constructor(t){this.id=i0++,this.code=t,this.usedTimes=0}}function a0(i,t,e,n,s,r,a){const o=new Fc,l=new s0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,U,O,G){const q=O.fog,B=G.geometry,$=v.isMeshStandardMaterial?O.environment:null,L=(v.isMeshStandardMaterial?e:t).get(v.envMap||$),dt=L&&L.mapping===Fr?L.image.height:null,J=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ht=lt!==void 0?lt.length:0;let ee=0;B.morphAttributes.position!==void 0&&(ee=1),B.morphAttributes.normal!==void 0&&(ee=2),B.morphAttributes.color!==void 0&&(ee=3);let tt,Y,ut,at;if(J){const Ae=Un[J];tt=Ae.vertexShader,Y=Ae.fragmentShader}else tt=v.vertexShader,Y=v.fragmentShader,l.update(v),ut=l.getVertexShaderID(v),at=l.getFragmentShaderID(v);const pt=i.getRenderTarget(),gt=G.isInstancedMesh===!0,wt=G.isBatchedMesh===!0,Xt=!!v.map,Ft=!!v.matcap,F=!!L,ne=!!v.aoMap,qt=!!v.lightMap,Qt=!!v.bumpMap,Bt=!!v.normalMap,ae=!!v.displacementMap,Tt=!!v.emissiveMap,C=!!v.metalnessMap,b=!!v.roughnessMap,K=v.anisotropy>0,it=v.clearcoat>0,rt=v.dispersion>0,nt=v.iridescence>0,Ct=v.sheen>0,vt=v.transmission>0,yt=K&&!!v.anisotropyMap,$t=it&&!!v.clearcoatMap,ht=it&&!!v.clearcoatNormalMap,St=it&&!!v.clearcoatRoughnessMap,Ut=nt&&!!v.iridescenceMap,Pt=nt&&!!v.iridescenceThicknessMap,xt=Ct&&!!v.sheenColorMap,Zt=Ct&&!!v.sheenRoughnessMap,kt=!!v.specularMap,Vt=!!v.specularColorMap,z=!!v.specularIntensityMap,_t=vt&&!!v.transmissionMap,Z=vt&&!!v.thicknessMap,st=!!v.gradientMap,ft=!!v.alphaMap,Mt=v.alphaTest>0,Jt=!!v.alphaHash,pe=!!v.extensions;let he=li;v.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(he=i.toneMapping);const te={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:tt,fragmentShader:Y,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:at,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:wt,batchingColor:wt&&G._colorsTexture!==null,instancing:gt,instancingColor:gt&&G.instanceColor!==null,instancingMorph:gt&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:di,alphaToCoverage:!!v.alphaToCoverage,map:Xt,matcap:Ft,envMap:F,envMapMode:F&&L.mapping,envMapCubeUVHeight:dt,aoMap:ne,lightMap:qt,bumpMap:Qt,normalMap:Bt,displacementMap:f&&ae,emissiveMap:Tt,normalMapObjectSpace:Bt&&v.normalMapType===Zh,normalMapTangentSpace:Bt&&v.normalMapType===Lc,metalnessMap:C,roughnessMap:b,anisotropy:K,anisotropyMap:yt,clearcoat:it,clearcoatMap:$t,clearcoatNormalMap:ht,clearcoatRoughnessMap:St,dispersion:rt,iridescence:nt,iridescenceMap:Ut,iridescenceThicknessMap:Pt,sheen:Ct,sheenColorMap:xt,sheenRoughnessMap:Zt,specularMap:kt,specularColorMap:Vt,specularIntensityMap:z,transmission:vt,transmissionMap:_t,thicknessMap:Z,gradientMap:st,opaque:v.transparent===!1&&v.blending===is&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:Jt,combine:v.combine,mapUv:Xt&&m(v.map.channel),aoMapUv:ne&&m(v.aoMap.channel),lightMapUv:qt&&m(v.lightMap.channel),bumpMapUv:Qt&&m(v.bumpMap.channel),normalMapUv:Bt&&m(v.normalMap.channel),displacementMapUv:ae&&m(v.displacementMap.channel),emissiveMapUv:Tt&&m(v.emissiveMap.channel),metalnessMapUv:C&&m(v.metalnessMap.channel),roughnessMapUv:b&&m(v.roughnessMap.channel),anisotropyMapUv:yt&&m(v.anisotropyMap.channel),clearcoatMapUv:$t&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ht&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&m(v.sheenRoughnessMap.channel),specularMapUv:kt&&m(v.specularMap.channel),specularColorMapUv:Vt&&m(v.specularColorMap.channel),specularIntensityMapUv:z&&m(v.specularIntensityMap.channel),transmissionMapUv:_t&&m(v.transmissionMap.channel),thicknessMapUv:Z&&m(v.thicknessMap.channel),alphaMapUv:ft&&m(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Bt||K),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(Xt||ft),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Xt&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Cn,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&v.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const U in v.defines)S.push(U),S.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(y(S,v),M(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function M(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),v.push(o.mask)}function D(v){const S=_[v.type];let U;if(S){const O=Un[S];U=Gu.clone(O.uniforms)}else U=v.uniforms;return U}function T(v,S){let U;for(let O=0,G=h.length;O<G;O++){const q=h[O];if(q.cacheKey===S){U=q,++U.usedTimes;break}}return U===void 0&&(U=new n0(i,S,v,r),h.push(U)),U}function E(v){if(--v.usedTimes===0){const S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function w(v){l.remove(v)}function H(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:D,acquireProgram:T,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:H}}function o0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function l0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||l0),n.length>1&&n.sort(d||Nl),s.length>1&&s.sort(d||Nl)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function c0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Fl,i.set(n,[a])):s>=r.length?(a=new Fl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function h0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ie};break;case"SpotLight":e={position:new k,direction:new k,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function u0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let d0=0;function f0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p0(i){const t=new h0,e=u0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new Me,a=new Me;function o(c){let h=0,u=0,d=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,y=0,M=0,D=0,T=0,E=0;c.sort(f0);for(let H=0,v=c.length;H<v;H++){const S=c[H],U=S.color,O=S.intensity,G=S.distance,q=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(S.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(S.sh.coefficients[B],O);E++}else if(S.isDirectionalLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const $=S.shadow,L=e.get(S);L.shadowIntensity=$.intensity,L.shadowBias=$.bias,L.shadowNormalBias=$.normalBias,L.shadowRadius=$.radius,L.shadowMapSize=$.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=S.shadow.matrix,x++}n.directional[f]=B,f++}else if(S.isSpotLight){const B=t.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(U).multiplyScalar(O),B.distance=G,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[_]=B;const $=S.shadow;if(S.map&&(n.spotLightMap[D]=S.map,D++,$.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[_]=$.matrix,S.castShadow){const L=e.get(S);L.shadowIntensity=$.intensity,L.shadowBias=$.bias,L.shadowNormalBias=$.normalBias,L.shadowRadius=$.radius,L.shadowMapSize=$.mapSize,n.spotShadow[_]=L,n.spotShadowMap[_]=q,M++}_++}else if(S.isRectAreaLight){const B=t.get(S);B.color.copy(U).multiplyScalar(O),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=B,m++}else if(S.isPointLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){const $=S.shadow,L=e.get(S);L.shadowIntensity=$.intensity,L.shadowBias=$.bias,L.shadowNormalBias=$.normalBias,L.shadowRadius=$.radius,L.shadowMapSize=$.mapSize,L.shadowCameraNear=$.camera.near,L.shadowCameraFar=$.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=S.shadow.matrix,y++}n.point[g]=B,g++}else if(S.isHemisphereLight){const B=t.get(S);B.skyColor.copy(S.color).multiplyScalar(O),B.groundColor.copy(S.groundColor).multiplyScalar(O),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==x||w.numPointShadows!==y||w.numSpotShadows!==M||w.numSpotMaps!==D||w.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,w.directionalLength=f,w.pointLength=g,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=x,w.numPointShadows=y,w.numSpotShadows=M,w.numSpotMaps=D,w.numLightProbes=E,n.version=d0++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Ol(i){const t=new p0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function m0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ol(i),t.set(s,[o])):r>=a.length?(o=new Ol(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class g0 extends Ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class v0 extends Ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`;function M0(i,t,e){let n=new Do;const s=new It,r=new It,a=new Le,o=new g0({depthPacking:$h}),l=new v0,c={},h=e.maxTextureSize,u={[ci]:sn,[sn]:ci,[Cn]:Cn},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:_0,fragmentShader:x0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new je;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new le(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc;let p=this.type;this.render=function(T,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const H=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),U=i.state;U.setBlending(oi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==Xn&&this.type===Xn,G=p===Xn&&this.type!==Xn;for(let q=0,B=T.length;q<B;q++){const $=T[q],L=$.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const dt=L.getFrameExtents();if(s.multiply(dt),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,L.mapSize.y=r.y)),L.map===null||O===!0||G===!0){const lt=this.type!==Xn?{minFilter:cn,magFilter:cn}:{};L.map!==null&&L.map.dispose(),L.map=new Pi(s.x,s.y,lt),L.map.texture.name=$.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();const J=L.getViewportCount();for(let lt=0;lt<J;lt++){const Ht=L.getViewport(lt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),U.viewport(a),L.updateMatrices($,lt),n=L.getFrustum(),M(E,w,L.camera,$,this.type)}L.isPointLightShadow!==!0&&this.type===Xn&&x(L,w),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(H,v,S)};function x(T,E){const w=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Pi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,w,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,w,f,_,null)}function y(T,E,w,H){let v=null;const S=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)v=S;else if(v=w.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=v.uuid,O=E.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let q=G[O];q===void 0&&(q=v.clone(),G[O]=q,E.addEventListener("dispose",D)),v=q}if(v.visible=E.visible,v.wireframe=E.wireframe,H===Xn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const U=i.properties.get(v);U.light=w}return v}function M(T,E,w,H,v){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const O=t.update(T),G=T.material;if(Array.isArray(G)){const q=O.groups;for(let B=0,$=q.length;B<$;B++){const L=q[B],dt=G[L.materialIndex];if(dt&&dt.visible){const J=y(T,dt,H,v);T.onBeforeShadow(i,T,E,w,O,J,L),i.renderBufferDirect(w,null,O,J,T,L),T.onAfterShadow(i,T,E,w,O,J,L)}}}else if(G.visible){const q=y(T,G,H,v);T.onBeforeShadow(i,T,E,w,O,q,null),i.renderBufferDirect(w,null,O,q,T,null),T.onAfterShadow(i,T,E,w,O,q,null)}}const U=T.children;for(let O=0,G=U.length;O<G;O++)M(U[O],E,w,H,v)}function D(T){T.target.removeEventListener("dispose",D);for(const w in c){const H=c[w],v=T.target.uuid;v in H&&(H[v].dispose(),delete H[v])}}}const y0={[La]:Pa,[Da]:Na,[Ia]:Fa,[os]:Ua,[Pa]:La,[Na]:Da,[Fa]:Ia,[Ua]:os};function S0(i){function t(){let z=!1;const _t=new Le;let Z=null;const st=new Le(0,0,0,0);return{setMask:function(ft){Z!==ft&&!z&&(i.colorMask(ft,ft,ft,ft),Z=ft)},setLocked:function(ft){z=ft},setClear:function(ft,Mt,Jt,pe,he){he===!0&&(ft*=pe,Mt*=pe,Jt*=pe),_t.set(ft,Mt,Jt,pe),st.equals(_t)===!1&&(i.clearColor(ft,Mt,Jt,pe),st.copy(_t))},reset:function(){z=!1,Z=null,st.set(-1,0,0,0)}}}function e(){let z=!1,_t=!1,Z=null,st=null,ft=null;return{setReversed:function(Mt){_t=Mt},setTest:function(Mt){Mt?ut(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Mt){Z!==Mt&&!z&&(i.depthMask(Mt),Z=Mt)},setFunc:function(Mt){if(_t&&(Mt=y0[Mt]),st!==Mt){switch(Mt){case La:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Mt}},setLocked:function(Mt){z=Mt},setClear:function(Mt){ft!==Mt&&(i.clearDepth(Mt),ft=Mt)},reset:function(){z=!1,Z=null,st=null,ft=null}}}function n(){let z=!1,_t=null,Z=null,st=null,ft=null,Mt=null,Jt=null,pe=null,he=null;return{setTest:function(te){z||(te?ut(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(te){_t!==te&&!z&&(i.stencilMask(te),_t=te)},setFunc:function(te,Ae,Be){(Z!==te||st!==Ae||ft!==Be)&&(i.stencilFunc(te,Ae,Be),Z=te,st=Ae,ft=Be)},setOp:function(te,Ae,Be){(Mt!==te||Jt!==Ae||pe!==Be)&&(i.stencilOp(te,Ae,Be),Mt=te,Jt=Ae,pe=Be)},setLocked:function(te){z=te},setClear:function(te){he!==te&&(i.clearStencil(te),he=te)},reset:function(){z=!1,_t=null,Z=null,st=null,ft=null,Mt=null,Jt=null,pe=null,he=null}}}const s=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],f=null,g=!1,_=null,m=null,p=null,x=null,y=null,M=null,D=null,T=new ie(0,0,0),E=0,w=!1,H=null,v=null,S=null,U=null,O=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,B=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),q=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=B>=2);let L=null,dt={};const J=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),Ht=new Le().fromArray(J),ee=new Le().fromArray(lt);function tt(z,_t,Z,st){const ft=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(z,Mt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<Z;Jt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(_t+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return Mt}const Y={};Y[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),r.setFunc(os),qt(!1),Qt(Xo),ut(i.CULL_FACE),F(oi);function ut(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function at(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function pt(z,_t){return h[z]!==_t?(i.bindFramebuffer(z,_t),h[z]=_t,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_t),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function gt(z,_t){let Z=d,st=!1;if(z){Z=u.get(_t),Z===void 0&&(Z=[],u.set(_t,Z));const ft=z.textures;if(Z.length!==ft.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Jt=ft.length;Mt<Jt;Mt++)Z[Mt]=i.COLOR_ATTACHMENT0+Mt;Z.length=ft.length,st=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,st=!0);st&&i.drawBuffers(Z)}function wt(z){return f!==z?(i.useProgram(z),f=z,!0):!1}const Xt={[Ti]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[bh]:i.FUNC_REVERSE_SUBTRACT};Xt[Eh]=i.MIN,Xt[wh]=i.MAX;const Ft={[Th]:i.ZERO,[Ah]:i.ONE,[Rh]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Ph]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Fh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function F(z,_t,Z,st,ft,Mt,Jt,pe,he,te){if(z===oi){g===!0&&(at(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),z!==yh){if(z!==_||te!==w){if((m!==Ti||y!==Ti)&&(i.blendEquation(i.FUNC_ADD),m=Ti,y=Ti),te)switch(z){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case Yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}p=null,x=null,M=null,D=null,T.set(0,0,0),E=0,_=z,w=te}return}ft=ft||_t,Mt=Mt||Z,Jt=Jt||st,(_t!==m||ft!==y)&&(i.blendEquationSeparate(Xt[_t],Xt[ft]),m=_t,y=ft),(Z!==p||st!==x||Mt!==M||Jt!==D)&&(i.blendFuncSeparate(Ft[Z],Ft[st],Ft[Mt],Ft[Jt]),p=Z,x=st,M=Mt,D=Jt),(pe.equals(T)===!1||he!==E)&&(i.blendColor(pe.r,pe.g,pe.b,he),T.copy(pe),E=he),_=z,w=!1}function ne(z,_t){z.side===Cn?at(i.CULL_FACE):ut(i.CULL_FACE);let Z=z.side===sn;_t&&(Z=!Z),qt(Z),z.blending===is&&z.transparent===!1?F(oi):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);const st=z.stencilWrite;a.setTest(st),st&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ae(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(z){H!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),H=z)}function Qt(z){z!==xh?(ut(i.CULL_FACE),z!==v&&(z===Xo?i.cullFace(i.BACK):z===Mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),v=z}function Bt(z){z!==S&&(q&&i.lineWidth(z),S=z)}function ae(z,_t,Z){z?(ut(i.POLYGON_OFFSET_FILL),(U!==_t||O!==Z)&&(i.polygonOffset(_t,Z),U=_t,O=Z)):at(i.POLYGON_OFFSET_FILL)}function Tt(z){z?ut(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+G-1),L!==z&&(i.activeTexture(z),L=z)}function b(z,_t,Z){Z===void 0&&(L===null?Z=i.TEXTURE0+G-1:Z=L);let st=dt[Z];st===void 0&&(st={type:void 0,texture:void 0},dt[Z]=st),(st.type!==z||st.texture!==_t)&&(L!==Z&&(i.activeTexture(Z),L=Z),i.bindTexture(z,_t||Y[z]),st.type=z,st.texture=_t)}function K(){const z=dt[L];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(z){Ht.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ht.copy(z))}function xt(z){ee.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ee.copy(z))}function Zt(z,_t){let Z=l.get(_t);Z===void 0&&(Z=new WeakMap,l.set(_t,Z));let st=Z.get(z);st===void 0&&(st=i.getUniformBlockIndex(_t,z.name),Z.set(z,st))}function kt(z,_t){const st=l.get(_t).get(z);o.get(_t)!==st&&(i.uniformBlockBinding(_t,st,z.__bindingPointIndex),o.set(_t,st))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},L=null,dt={},h={},u=new WeakMap,d=[],f=null,g=!1,_=null,m=null,p=null,x=null,y=null,M=null,D=null,T=new ie(0,0,0),E=0,w=!1,H=null,v=null,S=null,U=null,O=null,Ht.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ut,disable:at,bindFramebuffer:pt,drawBuffers:gt,useProgram:wt,setBlending:F,setMaterial:ne,setFlipSided:qt,setCullFace:Qt,setLineWidth:Bt,setPolygonOffset:ae,setScissorTest:Tt,activeTexture:C,bindTexture:b,unbindTexture:K,compressedTexImage2D:it,compressedTexImage3D:rt,texImage2D:St,texImage3D:Ut,updateUBOMapping:Zt,uniformBlockBinding:kt,texStorage2D:$t,texStorage3D:ht,texSubImage2D:nt,texSubImage3D:Ct,compressedTexSubImage2D:vt,compressedTexSubImage3D:yt,scissor:Pt,viewport:xt,reset:Vt}}function zl(i,t,e,n){const s=b0(n);switch(e){case Ec:return i*t;case Tc:return i*t;case Ac:return i*t*2;case Or:return i*t/s.components*s.byteLength;case To:return i*t/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case wc:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Ro:return i*t*4/s.components*s.byteLength;case yr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Va:return Math.max(i,16)*Math.max(t,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wr:case oo:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cc:case co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b0(i){switch(i){case Kn:case yc:return{byteLength:1,components:1};case zs:case Sc:case Gs:return{byteLength:2,components:1};case Eo:case wo:return{byteLength:2,components:4};case Li:case bo:case Fn:return{byteLength:4,components:1};case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function E0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):ks("canvas")}function _(C,b,K){let it=1;const rt=Tt(C);if((rt.width>K||rt.height>K)&&(it=K/Math.max(rt.width,rt.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const nt=Math.floor(it*rt.width),Ct=Math.floor(it*rt.height);u===void 0&&(u=g(nt,Ct));const vt=b?g(nt,Ct):u;return vt.width=nt,vt.height=Ct,vt.getContext("2d").drawImage(C,0,0,nt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+nt+"x"+Ct+")."),vt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function m(C){return C.generateMipmaps&&C.minFilter!==cn&&C.minFilter!==Sn}function p(C){i.generateMipmap(C)}function x(C,b,K,it,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let nt=b;if(b===i.RED&&(K===i.FLOAT&&(nt=i.R32F),K===i.HALF_FLOAT&&(nt=i.R16F),K===i.UNSIGNED_BYTE&&(nt=i.R8)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.R8UI),K===i.UNSIGNED_SHORT&&(nt=i.R16UI),K===i.UNSIGNED_INT&&(nt=i.R32UI),K===i.BYTE&&(nt=i.R8I),K===i.SHORT&&(nt=i.R16I),K===i.INT&&(nt=i.R32I)),b===i.RG&&(K===i.FLOAT&&(nt=i.RG32F),K===i.HALF_FLOAT&&(nt=i.RG16F),K===i.UNSIGNED_BYTE&&(nt=i.RG8)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RG8UI),K===i.UNSIGNED_SHORT&&(nt=i.RG16UI),K===i.UNSIGNED_INT&&(nt=i.RG32UI),K===i.BYTE&&(nt=i.RG8I),K===i.SHORT&&(nt=i.RG16I),K===i.INT&&(nt=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),K===i.UNSIGNED_INT&&(nt=i.RGB32UI),K===i.BYTE&&(nt=i.RGB8I),K===i.SHORT&&(nt=i.RGB16I),K===i.INT&&(nt=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),K===i.UNSIGNED_INT&&(nt=i.RGBA32UI),K===i.BYTE&&(nt=i.RGBA8I),K===i.SHORT&&(nt=i.RGBA16I),K===i.INT&&(nt=i.RGBA32I)),b===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),b===i.RGBA){const Ct=rt?Pr:ve.getTransfer(it);K===i.FLOAT&&(nt=i.RGBA32F),K===i.HALF_FLOAT&&(nt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(nt=Ct===Ee?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(C,b){let K;return C?b===null||b===Li||b===hs?K=i.DEPTH24_STENCIL8:b===Fn?K=i.DEPTH32F_STENCIL8:b===zs&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===hs?K=i.DEPTH_COMPONENT24:b===Fn?K=i.DEPTH_COMPONENT32F:b===zs&&(K=i.DEPTH_COMPONENT16),K}function M(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function D(C){const b=C.target;b.removeEventListener("dispose",D),E(b),b.isVideoTexture&&h.delete(b)}function T(C){const b=C.target;b.removeEventListener("dispose",T),H(b)}function E(C){const b=n.get(C);if(b.__webglInit===void 0)return;const K=C.source,it=d.get(K);if(it){const rt=it[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(C),Object.keys(it).length===0&&d.delete(K)}n.remove(C)}function w(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const K=C.source,it=d.get(K);delete it[b.__cacheKey],a.memory.textures--}function H(C){const b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let rt=0;rt<b.__webglFramebuffer[it].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[it][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)i.deleteFramebuffer(b.__webglFramebuffer[it]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const K=C.textures;for(let it=0,rt=K.length;it<rt;it++){const nt=n.get(K[it]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(K[it])}n.remove(C)}let v=0;function S(){v=0}function U(){const C=v;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),v+=1,C}function O(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function G(C,b){const K=n.get(C);if(C.isVideoTexture&&Bt(C),C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){const it=C.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(K,C,b);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function q(C,b){const K=n.get(C);if(C.version>0&&K.__version!==C.version){ee(K,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function B(C,b){const K=n.get(C);if(C.version>0&&K.__version!==C.version){ee(K,C,b);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function $(C,b){const K=n.get(C);if(C.version>0&&K.__version!==C.version){tt(K,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}const L={[hi]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},dt={[cn]:i.NEAREST,[Yh]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Hr]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},J={[Jh]:i.NEVER,[iu]:i.ALWAYS,[jh]:i.LESS,[Pc]:i.LEQUAL,[Qh]:i.EQUAL,[nu]:i.GEQUAL,[tu]:i.GREATER,[eu]:i.NOTEQUAL};function lt(C,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===Hr||b.magFilter===$s||b.magFilter===ai||b.minFilter===Sn||b.minFilter===Hr||b.minFilter===$s||b.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,L[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,L[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,L[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,dt[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==$s&&b.minFilter!==ai||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ht(C,b){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",D));const it=b.source;let rt=d.get(it);rt===void 0&&(rt={},d.set(it,rt));const nt=O(b);if(nt!==C.__cacheKey){rt[nt]===void 0&&(rt[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),rt[nt].usedTimes++;const Ct=rt[C.__cacheKey];Ct!==void 0&&(rt[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(b)),C.__cacheKey=nt,C.__webglTexture=rt[nt].texture}return K}function ee(C,b,K){let it=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=i.TEXTURE_3D);const rt=Ht(C,b),nt=b.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+K);const Ct=n.get(nt);if(nt.version!==Ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+K);const vt=ve.getPrimaries(ve.workingColorSpace),yt=b.colorSpace===Nn?null:ve.getPrimaries(b.colorSpace),$t=b.colorSpace===Nn||vt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ht=_(b.image,!1,s.maxTextureSize);ht=ae(b,ht);const St=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type);let Pt=x(b.internalFormat,St,Ut,b.colorSpace,b.isVideoTexture);lt(it,b);let xt;const Zt=b.mipmaps,kt=b.isVideoTexture!==!0,Vt=Ct.__version===void 0||rt===!0,z=nt.dataReady,_t=M(b,ht);if(b.isDepthTexture)Pt=y(b.format===us,b.type),Vt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Pt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Pt,ht.width,ht.height,0,St,Ut,null));else if(b.isDataTexture)if(Zt.length>0){kt&&Vt&&e.texStorage2D(i.TEXTURE_2D,_t,Pt,Zt[0].width,Zt[0].height);for(let Z=0,st=Zt.length;Z<st;Z++)xt=Zt[Z],kt?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,St,Ut,xt.data):e.texImage2D(i.TEXTURE_2D,Z,Pt,xt.width,xt.height,0,St,Ut,xt.data);b.generateMipmaps=!1}else kt?(Vt&&e.texStorage2D(i.TEXTURE_2D,_t,Pt,ht.width,ht.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,St,Ut,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,ht.width,ht.height,0,St,Ut,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Pt,Zt[0].width,Zt[0].height,ht.depth);for(let Z=0,st=Zt.length;Z<st;Z++)if(xt=Zt[Z],b.format!==bn)if(St!==null)if(kt){if(z)if(b.layerUpdates.size>0){const ft=zl(xt.width,xt.height,b.format,b.type);for(const Mt of b.layerUpdates){const Jt=xt.data.subarray(Mt*ft/xt.data.BYTES_PER_ELEMENT,(Mt+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Mt,xt.width,xt.height,1,St,Jt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,xt.width,xt.height,ht.depth,St,xt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Pt,xt.width,xt.height,ht.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,xt.width,xt.height,ht.depth,St,Ut,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Pt,xt.width,xt.height,ht.depth,0,St,Ut,xt.data)}else{kt&&Vt&&e.texStorage2D(i.TEXTURE_2D,_t,Pt,Zt[0].width,Zt[0].height);for(let Z=0,st=Zt.length;Z<st;Z++)xt=Zt[Z],b.format!==bn?St!==null?kt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,St,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,St,Ut,xt.data):e.texImage2D(i.TEXTURE_2D,Z,Pt,xt.width,xt.height,0,St,Ut,xt.data)}else if(b.isDataArrayTexture)if(kt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Pt,ht.width,ht.height,ht.depth),z)if(b.layerUpdates.size>0){const Z=zl(ht.width,ht.height,b.format,b.type);for(const st of b.layerUpdates){const ft=ht.data.subarray(st*Z/ht.data.BYTES_PER_ELEMENT,(st+1)*Z/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ht.width,ht.height,1,St,Ut,ft)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,Ut,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,ht.width,ht.height,ht.depth,0,St,Ut,ht.data);else if(b.isData3DTexture)kt?(Vt&&e.texStorage3D(i.TEXTURE_3D,_t,Pt,ht.width,ht.height,ht.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,Ut,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,ht.width,ht.height,ht.depth,0,St,Ut,ht.data);else if(b.isFramebufferTexture){if(Vt)if(kt)e.texStorage2D(i.TEXTURE_2D,_t,Pt,ht.width,ht.height);else{let Z=ht.width,st=ht.height;for(let ft=0;ft<_t;ft++)e.texImage2D(i.TEXTURE_2D,ft,Pt,Z,st,0,St,Ut,null),Z>>=1,st>>=1}}else if(Zt.length>0){if(kt&&Vt){const Z=Tt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Pt,Z.width,Z.height)}for(let Z=0,st=Zt.length;Z<st;Z++)xt=Zt[Z],kt?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,St,Ut,xt):e.texImage2D(i.TEXTURE_2D,Z,Pt,St,Ut,xt);b.generateMipmaps=!1}else if(kt){if(Vt){const Z=Tt(ht);e.texStorage2D(i.TEXTURE_2D,_t,Pt,Z.width,Z.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ut,ht)}else e.texImage2D(i.TEXTURE_2D,0,Pt,St,Ut,ht);m(b)&&p(it),Ct.__version=nt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function tt(C,b,K){if(b.image.length!==6)return;const it=Ht(C,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+K);const nt=n.get(rt);if(rt.version!==nt.__version||it===!0){e.activeTexture(i.TEXTURE0+K);const Ct=ve.getPrimaries(ve.workingColorSpace),vt=b.colorSpace===Nn?null:ve.getPrimaries(b.colorSpace),yt=b.colorSpace===Nn||Ct===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const $t=b.isCompressedTexture||b.image[0].isCompressedTexture,ht=b.image[0]&&b.image[0].isDataTexture,St=[];for(let st=0;st<6;st++)!$t&&!ht?St[st]=_(b.image[st],!0,s.maxCubemapSize):St[st]=ht?b.image[st].image:b.image[st],St[st]=ae(b,St[st]);const Ut=St[0],Pt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Zt=x(b.internalFormat,Pt,xt,b.colorSpace),kt=b.isVideoTexture!==!0,Vt=nt.__version===void 0||it===!0,z=rt.dataReady;let _t=M(b,Ut);lt(i.TEXTURE_CUBE_MAP,b);let Z;if($t){kt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Zt,Ut.width,Ut.height);for(let st=0;st<6;st++){Z=St[st].mipmaps;for(let ft=0;ft<Z.length;ft++){const Mt=Z[ft];b.format!==bn?Pt!==null?kt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft,0,0,Mt.width,Mt.height,Pt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft,Zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft,0,0,Mt.width,Mt.height,Pt,xt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft,Zt,Mt.width,Mt.height,0,Pt,xt,Mt.data)}}}else{if(Z=b.mipmaps,kt&&Vt){Z.length>0&&_t++;const st=Tt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(ht){kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,St[st].width,St[st].height,Pt,xt,St[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,St[st].width,St[st].height,0,Pt,xt,St[st].data);for(let ft=0;ft<Z.length;ft++){const Jt=Z[ft].image[st].image;kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft+1,0,0,Jt.width,Jt.height,Pt,xt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft+1,Zt,Jt.width,Jt.height,0,Pt,xt,Jt.data)}}else{kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Pt,xt,St[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Pt,xt,St[st]);for(let ft=0;ft<Z.length;ft++){const Mt=Z[ft];kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft+1,0,0,Pt,xt,Mt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft+1,Zt,Pt,xt,Mt.image[st])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),nt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Y(C,b,K,it,rt,nt){const Ct=r.convert(K.format,K.colorSpace),vt=r.convert(K.type),yt=x(K.internalFormat,Ct,vt,K.colorSpace);if(!n.get(b).__hasExternalTextures){const ht=Math.max(1,b.width>>nt),St=Math.max(1,b.height>>nt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,nt,yt,ht,St,b.depth,0,Ct,vt,null):e.texImage2D(rt,nt,yt,ht,St,0,Ct,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Qt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,rt,n.get(K).__webglTexture,0,qt(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,rt,n.get(K).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const it=b.depthTexture,rt=it&&it.isDepthTexture?it.type:null,nt=y(b.stencilBuffer,rt),Ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=qt(b);Qt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,nt,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,nt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,C)}else{const it=b.textures;for(let rt=0;rt<it.length;rt++){const nt=it[rt],Ct=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),yt=x(nt.internalFormat,Ct,vt,nt.colorSpace),$t=qt(b);K&&Qt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,yt,b.width,b.height):Qt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const it=n.get(b.depthTexture).__webglTexture,rt=qt(b);if(b.depthTexture.format===ss)Qt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(b.depthTexture.format===us)Qt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function pt(C){const b=n.get(C),K=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const it=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){const rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",rt)};it.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=it}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");at(b.__webglFramebuffer,C)}else if(K){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=i.createRenderbuffer(),ut(b.__webglDepthbuffer[it],C,!1);else{const rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ut(b.__webglDepthbuffer,C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(C,b,K){const it=n.get(C);b!==void 0&&Y(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&pt(C)}function wt(C){const b=C.texture,K=n.get(C),it=n.get(b);C.addEventListener("dispose",T);const rt=C.textures,nt=C.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=b.version,a.memory.textures++),nt){K.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[vt]=[];for(let yt=0;yt<b.mipmaps.length;yt++)K.__webglFramebuffer[vt][yt]=i.createFramebuffer()}else K.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)K.__webglFramebuffer[vt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let vt=0,yt=rt.length;vt<yt;vt++){const $t=n.get(rt[vt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Qt(C)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let vt=0;vt<rt.length;vt++){const yt=rt[vt];K.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[vt]);const $t=r.convert(yt.format,yt.colorSpace),ht=r.convert(yt.type),St=x(yt.internalFormat,$t,ht,yt.colorSpace,C.isXRRenderTarget===!0),Ut=qt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,K.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(K.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),lt(i.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)Y(K.__webglFramebuffer[vt][yt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,yt);else Y(K.__webglFramebuffer[vt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let vt=0,yt=rt.length;vt<yt;vt++){const $t=rt[vt],ht=n.get($t);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),lt(i.TEXTURE_2D,$t),Y(K.__webglFramebuffer,C,$t,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),m($t)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,it.__webglTexture),lt(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)Y(K.__webglFramebuffer[yt],C,b,i.COLOR_ATTACHMENT0,vt,yt);else Y(K.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,vt,0);m(b)&&p(vt),e.unbindTexture()}C.depthBuffer&&pt(C)}function Xt(C){const b=C.textures;for(let K=0,it=b.length;K<it;K++){const rt=b[K];if(m(rt)){const nt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ct=n.get(rt).__webglTexture;e.bindTexture(nt,Ct),p(nt),e.unbindTexture()}}}const Ft=[],F=[];function ne(C){if(C.samples>0){if(Qt(C)===!1){const b=C.textures,K=C.width,it=C.height;let rt=i.COLOR_BUFFER_BIT;const nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(C),vt=b.length>1;if(vt)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[yt]);const $t=n.get(b[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,K,it,0,0,K,it,rt,i.NEAREST),l===!0&&(Ft.length=0,F.length=0,Ft.push(i.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ft.push(nt),F.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[yt]);const $t=n.get(b[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function qt(C){return Math.min(s.maxSamples,C.samples)}function Qt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Bt(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function ae(C,b){const K=C.colorSpace,it=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==di&&K!==Nn&&(ve.getTransfer(K)===Ee?(it!==bn||rt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}function Tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=S,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=B,this.setTextureCube=$,this.rebindTextures=gt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Qt}function w0(i,t){function e(n,s=Nn){let r;const a=ve.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===bo)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===wc)return i.RGB;if(n===bn)return i.RGBA;if(n===Tc)return i.LUMINANCE;if(n===Ac)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Or)return i.RED;if(n===To)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===yr||n===Sr||n===br||n===Er)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ha||n===Ga||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Ka||n===$a||n===Za||n===Ja||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===oo||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wr)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===co||n===ho||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class T0 extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ce extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const A0={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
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

}`;class L0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zn({vertexShader:R0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P0 extends ps{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new L0,m=e.getContextAttributes();let p=null,x=null;const y=[],M=[],D=new It;let T=null;const E=new ln;E.layers.enable(1),E.viewport=new Le;const w=new ln;w.layers.enable(2),w.viewport=new Le;const H=[E,w],v=new T0;v.layers.enable(1),v.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Y=y[tt];return Y===void 0&&(Y=new ma,y[tt]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(tt){let Y=y[tt];return Y===void 0&&(Y=new ma,y[tt]=Y),Y.getGripSpace()},this.getHand=function(tt){let Y=y[tt];return Y===void 0&&(Y=new ma,y[tt]=Y),Y.getHandSpace()};function O(tt){const Y=M.indexOf(tt.inputSource);if(Y===-1)return;const ut=y[Y];ut!==void 0&&(ut.update(tt.inputSource,tt.frame,c||a),ut.dispatchEvent({type:tt.type,data:tt.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",q);for(let tt=0;tt<y.length;tt++){const Y=M[tt];Y!==null&&(M[tt]=null,y[tt].disconnect(Y))}S=null,U=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Pi(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,ut=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=m.stencil?us:ss,ut=m.stencil?hs:Li);const pt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Pi(d.textureWidth,d.textureHeight,{format:bn,type:Kn,depthTexture:new Xc(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(tt){for(let Y=0;Y<tt.removed.length;Y++){const ut=tt.removed[Y],at=M.indexOf(ut);at>=0&&(M[at]=null,y[at].disconnect(ut))}for(let Y=0;Y<tt.added.length;Y++){const ut=tt.added[Y];let at=M.indexOf(ut);if(at===-1){for(let gt=0;gt<y.length;gt++)if(gt>=M.length){M.push(ut),at=gt;break}else if(M[gt]===null){M[gt]=ut,at=gt;break}if(at===-1)break}const pt=y[at];pt&&pt.connect(ut)}}const B=new k,$=new k;function L(tt,Y,ut){B.setFromMatrixPosition(Y.matrixWorld),$.setFromMatrixPosition(ut.matrixWorld);const at=B.distanceTo($),pt=Y.projectionMatrix.elements,gt=ut.projectionMatrix.elements,wt=pt[14]/(pt[10]-1),Xt=pt[14]/(pt[10]+1),Ft=(pt[9]+1)/pt[5],F=(pt[9]-1)/pt[5],ne=(pt[8]-1)/pt[0],qt=(gt[8]+1)/gt[0],Qt=wt*ne,Bt=wt*qt,ae=at/(-ne+qt),Tt=ae*-ne;if(Y.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Tt),tt.translateZ(ae),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),pt[10]===-1)tt.projectionMatrix.copy(Y.projectionMatrix),tt.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const C=wt+ae,b=Xt+ae,K=Qt-Tt,it=Bt+(at-Tt),rt=Ft*Xt/b*C,nt=F*Xt/b*C;tt.projectionMatrix.makePerspective(K,it,rt,nt,C,b),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function dt(tt,Y){Y===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Y.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Y=tt.near,ut=tt.far;_.texture!==null&&(_.depthNear>0&&(Y=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),v.near=w.near=E.near=Y,v.far=w.far=E.far=ut,(S!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,U=v.far);const at=tt.parent,pt=v.cameras;dt(v,at);for(let gt=0;gt<pt.length;gt++)dt(pt[gt],at);pt.length===2?L(v,E,w):v.projectionMatrix.copy(E.projectionMatrix),J(tt,v,at)};function J(tt,Y,ut){ut===null?tt.matrix.copy(Y.matrixWorld):(tt.matrix.copy(ut.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Y.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Y.projectionMatrix),tt.projectionMatrixInverse.copy(Y.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Bs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let lt=null;function Ht(tt,Y){if(h=Y.getViewerPose(c||a),g=Y,h!==null){const ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let at=!1;ut.length!==v.cameras.length&&(v.cameras.length=0,at=!0);for(let gt=0;gt<ut.length;gt++){const wt=ut[gt];let Xt=null;if(f!==null)Xt=f.getViewport(wt);else{const F=u.getViewSubImage(d,wt);Xt=F.viewport,gt===0&&(t.setRenderTargetTextures(x,F.colorTexture,d.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(x))}let Ft=H[gt];Ft===void 0&&(Ft=new ln,Ft.layers.enable(gt),Ft.viewport=new Le,H[gt]=Ft),Ft.matrix.fromArray(wt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(wt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),gt===0&&(v.matrix.copy(Ft.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),at===!0&&v.cameras.push(Ft)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){const gt=u.getDepthInformation(ut[0]);gt&&gt.isValid&&gt.texture&&_.init(t,gt,s.renderState)}}for(let ut=0;ut<y.length;ut++){const at=M[ut],pt=y[ut];at!==null&&pt!==void 0&&pt.update(at,Y,c||a)}lt&&lt(tt,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const ee=new Vc;ee.setAnimationLoop(Ht),this.setAnimationLoop=function(tt){lt=tt},this.dispose=function(){}}}const Si=new Pn,D0=new Me;function I0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,Si.copy(M),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(Si)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const M=y.program;n.uniformBlockBinding(x,M)}function c(x,y){let M=s[x.id];M===void 0&&(g(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",m));const D=y.program;n.updateUBOMapping(x,D);const T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){const y=u();x.__bindingPointIndex=y;const M=i.createBuffer(),D=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=s[x.id],M=x.uniforms,D=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,E=M.length;T<E;T++){const w=Array.isArray(M[T])?M[T]:[M[T]];for(let H=0,v=w.length;H<v;H++){const S=w[H];if(f(S,T,H,D)===!0){const U=S.__offset,O=Array.isArray(S.value)?S.value:[S.value];let G=0;for(let q=0;q<O.length;q++){const B=O[q],$=_(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,U+G,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,M,D){const T=x.value,E=y+"_"+M;if(D[E]===void 0)return typeof T=="number"||typeof T=="boolean"?D[E]=T:D[E]=T.clone(),!0;{const w=D[E];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return D[E]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(x){const y=x.uniforms;let M=0;const D=16;for(let E=0,w=y.length;E<w;E++){const H=Array.isArray(y[E])?y[E]:[y[E]];for(let v=0,S=H.length;v<S;v++){const U=H[v],O=Array.isArray(U.value)?U.value:[U.value];for(let G=0,q=O.length;G<q;G++){const B=O[G],$=_(B),L=M%D,dt=L%$.boundary,J=L+dt;M+=dt,J!==0&&D-J<$.storage&&(M+=D-J),U.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=$.storage}}}const T=M%D;return T>0&&(M+=D-T),x.__size=M,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class N0{constructor(t={}){const{canvas:e=Mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=li,this.toneMappingExposure=1;const y=this;let M=!1,D=0,T=0,E=null,w=-1,H=null;const v=new Le,S=new Le;let U=null;const O=new ie(0);let G=0,q=e.width,B=e.height,$=1,L=null,dt=null;const J=new Le(0,0,q,B),lt=new Le(0,0,q,B);let Ht=!1;const ee=new Do;let tt=!1,Y=!1;const ut=new Me,at=new Me,pt=new k,gt=new Le,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Ft(){return E===null?$:1}let F=n;function ne(A,W){return e.getContext(A,W)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${So}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),F===null){const W="webgl2";if(F=ne(W,A),F===null)throw ne(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let qt,Qt,Bt,ae,Tt,C,b,K,it,rt,nt,Ct,vt,yt,$t,ht,St,Ut,Pt,xt,Zt,kt,Vt,z;function _t(){qt=new kp(F),qt.init(),kt=new w0(F,qt),Qt=new Up(F,qt,t,kt),Bt=new S0(F),Qt.reverseDepthBuffer&&Bt.buffers.depth.setReversed(!0),ae=new Vp(F),Tt=new o0,C=new E0(F,qt,Bt,Tt,Qt,kt,ae),b=new Fp(y),K=new Bp(y),it=new $u(F),Vt=new Dp(F,it),rt=new Hp(F,it,ae,Vt),nt=new Xp(F,rt,it,ae),Pt=new Wp(F,Qt,C),ht=new Np(Tt),Ct=new a0(y,b,K,qt,Qt,Vt,ht),vt=new I0(y,Tt),yt=new c0,$t=new m0(qt),Ut=new Pp(y,b,K,Bt,nt,d,l),St=new M0(y,nt,Qt),z=new U0(F,ae,Qt,Bt),xt=new Ip(F,qt,ae),Zt=new Gp(F,qt,ae),ae.programs=Ct.programs,y.capabilities=Qt,y.extensions=qt,y.properties=Tt,y.renderLists=yt,y.shadowMap=St,y.state=Bt,y.info=ae}_t();const Z=new P0(y,F);this.xr=Z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(q,B,!1))},this.getSize=function(A){return A.set(q,B)},this.setSize=function(A,W,j=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,B=W,e.width=Math.floor(A*$),e.height=Math.floor(W*$),j===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(q*$,B*$).floor()},this.setDrawingBufferSize=function(A,W,j){q=A,B=W,$=j,e.width=Math.floor(A*j),e.height=Math.floor(W*j),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(v)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,W,j,et){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,W,j,et),Bt.viewport(v.copy(J).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(lt)},this.setScissor=function(A,W,j,et){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,W,j,et),Bt.scissor(S.copy(lt).multiplyScalar($).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){Bt.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){L=A},this.setTransparentSort=function(A){dt=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(A=!0,W=!0,j=!0){let et=0;if(A){let X=!1;if(E!==null){const mt=E.texture.format;X=mt===Ro||mt===Ao||mt===To}if(X){const mt=E.texture.type,At=mt===Kn||mt===Li||mt===zs||mt===hs||mt===Eo||mt===wo,Dt=Ut.getClearColor(),Nt=Ut.getClearAlpha(),Gt=Dt.r,Yt=Dt.g,Ot=Dt.b;At?(f[0]=Gt,f[1]=Yt,f[2]=Ot,f[3]=Nt,F.clearBufferuiv(F.COLOR,0,f)):(g[0]=Gt,g[1]=Yt,g[2]=Ot,g[3]=Nt,F.clearBufferiv(F.COLOR,0,g))}else et|=F.COLOR_BUFFER_BIT}W&&(et|=F.DEPTH_BUFFER_BIT,F.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(et|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),yt.dispose(),$t.dispose(),Tt.dispose(),b.dispose(),K.dispose(),nt.dispose(),Vt.dispose(),z.dispose(),Ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",En),Z.removeEventListener("sessionend",pi),ue.stop()};function st(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const A=ae.autoReset,W=St.enabled,j=St.autoUpdate,et=St.needsUpdate,X=St.type;_t(),ae.autoReset=A,St.enabled=W,St.autoUpdate=j,St.needsUpdate=et,St.type=X}function Mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Jt(A){const W=A.target;W.removeEventListener("dispose",Jt),pe(W)}function pe(A){he(A),Tt.remove(A)}function he(A){const W=Tt.get(A).programs;W!==void 0&&(W.forEach(function(j){Ct.releaseProgram(j)}),A.isShaderMaterial&&Ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,j,et,X,mt){W===null&&(W=wt);const At=X.isMesh&&X.matrixWorld.determinant()<0,Dt=mi(A,W,j,et,X);Bt.setMaterial(et,At);let Nt=j.index,Gt=1;if(et.wireframe===!0){if(Nt=rt.getWireframeAttribute(j),Nt===void 0)return;Gt=2}const Yt=j.drawRange,Ot=j.attributes.position;let me=Yt.start*Gt,_e=(Yt.start+Yt.count)*Gt;mt!==null&&(me=Math.max(me,mt.start*Gt),_e=Math.min(_e,(mt.start+mt.count)*Gt)),Nt!==null?(me=Math.max(me,0),_e=Math.min(_e,Nt.count)):Ot!=null&&(me=Math.max(me,0),_e=Math.min(_e,Ot.count));const xe=_e-me;if(xe<0||xe===1/0)return;Vt.setup(X,et,Dt,j,Nt);let qe,de=xt;if(Nt!==null&&(qe=it.get(Nt),de=Zt,de.setIndex(qe)),X.isMesh)et.wireframe===!0?(Bt.setLineWidth(et.wireframeLinewidth*Ft()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(X.isLine){let zt=et.linewidth;zt===void 0&&(zt=1),Bt.setLineWidth(zt*Ft()),X.isLineSegments?de.setMode(F.LINES):X.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else X.isPoints?de.setMode(F.POINTS):X.isSprite&&de.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)de.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))de.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const zt=X._multiDrawStarts,Ue=X._multiDrawCounts,fe=X._multiDrawCount,hn=Nt?it.get(Nt).bytesPerElement:1,Zn=Tt.get(et).currentProgram.getUniforms();for(let Ye=0;Ye<fe;Ye++)Zn.setValue(F,"_gl_DrawID",Ye),de.render(zt[Ye]/hn,Ue[Ye])}else if(X.isInstancedMesh)de.renderInstances(me,xe,X.count);else if(j.isInstancedBufferGeometry){const zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ue=Math.min(j.instanceCount,zt);de.renderInstances(me,xe,Ue)}else de.render(me,xe)};function te(A,W,j){A.transparent===!0&&A.side===Cn&&A.forceSinglePass===!1?(A.side=sn,A.needsUpdate=!0,Qe(A,W,j),A.side=ci,A.needsUpdate=!0,Qe(A,W,j),A.side=Cn):Qe(A,W,j)}this.compile=function(A,W,j=null){j===null&&(j=A),m=$t.get(j),m.init(W),x.push(m),j.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),A!==j&&A.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const et=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const mt=X.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){const Dt=mt[At];te(Dt,j,X),et.add(Dt)}else te(mt,j,X),et.add(mt)}),x.pop(),m=null,et},this.compileAsync=function(A,W,j=null){const et=this.compile(A,W,j);return new Promise(X=>{function mt(){if(et.forEach(function(At){Tt.get(At).currentProgram.isReady()&&et.delete(At)}),et.size===0){X(A);return}setTimeout(mt,10)}qt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ae=null;function Be(A){Ae&&Ae(A)}function En(){ue.stop()}function pi(){ue.start()}const ue=new Vc;ue.setAnimationLoop(Be),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(A){Ae=A,Z.setAnimationLoop(A),A===null?ue.stop():ue.start()},Z.addEventListener("sessionstart",En),Z.addEventListener("sessionend",pi),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(W),W=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,W,E),m=$t.get(A,x.length),m.init(W),x.push(m),at.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ee.setFromProjectionMatrix(at),Y=this.localClippingEnabled,tt=ht.init(this.clippingPlanes,Y),_=yt.get(A,p.length),_.init(),p.push(_),Z.enabled===!0&&Z.isPresenting===!0){const mt=y.xr.getDepthSensingMesh();mt!==null&&P(mt,W,-1/0,y.sortObjects)}P(A,W,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(L,dt),Xt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Xt&&Ut.addToRenderList(_,A),this.info.render.frame++,tt===!0&&ht.beginShadows();const j=m.state.shadowsArray;St.render(j,A,W),tt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=_.opaque,X=_.transmissive;if(m.setupLights(),W.isArrayCamera){const mt=W.cameras;if(X.length>0)for(let At=0,Dt=mt.length;At<Dt;At++){const Nt=mt[At];wn(et,X,A,Nt)}Xt&&Ut.render(A);for(let At=0,Dt=mt.length;At<Dt;At++){const Nt=mt[At];vs(_,A,Nt,Nt.viewport)}}else X.length>0&&wn(et,X,A,W),Xt&&Ut.render(A),vs(_,A,W);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(y,A,W),Vt.resetDefaultState(),w=-1,H=null,x.pop(),x.length>0?(m=x[x.length-1],tt===!0&&ht.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function P(A,W,j,et){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ee.intersectsSprite(A)){et&&gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);const At=nt.update(A),Dt=A.material;Dt.visible&&_.push(A,At,Dt,j,gt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ee.intersectsObject(A))){const At=nt.update(A),Dt=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),gt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),gt.copy(At.boundingSphere.center)),gt.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(Dt)){const Nt=At.groups;for(let Gt=0,Yt=Nt.length;Gt<Yt;Gt++){const Ot=Nt[Gt],me=Dt[Ot.materialIndex];me&&me.visible&&_.push(A,At,me,j,gt.z,Ot)}}else Dt.visible&&_.push(A,At,Dt,j,gt.z,null)}}const mt=A.children;for(let At=0,Dt=mt.length;At<Dt;At++)P(mt[At],W,j,et)}function vs(A,W,j,et){const X=A.opaque,mt=A.transmissive,At=A.transparent;m.setupLightsView(j),tt===!0&&ht.setGlobalState(y.clippingPlanes,j),et&&Bt.viewport(v.copy(et)),X.length>0&&$n(X,W,j),mt.length>0&&$n(mt,W,j),At.length>0&&$n(At,W,j),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function wn(A,W,j,et){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new Pi(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Gs:Kn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const mt=m.state.transmissionRenderTarget[et.id],At=et.viewport||v;mt.setSize(At.z,At.w);const Dt=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(O),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Xt&&Ut.render(j);const Nt=y.toneMapping;y.toneMapping=li;const Gt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),tt===!0&&ht.setGlobalState(y.clippingPlanes,et),$n(A,j,et),C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ot=0,me=W.length;Ot<me;Ot++){const _e=W[Ot],xe=_e.object,qe=_e.geometry,de=_e.material,zt=_e.group;if(de.side===Cn&&xe.layers.test(et.layers)){const Ue=de.side;de.side=sn,de.needsUpdate=!0,Ii(xe,j,et,qe,de,zt),de.side=Ue,de.needsUpdate=!0,Yt=!0}}Yt===!0&&(C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt))}y.setRenderTarget(Dt),y.setClearColor(O,G),Gt!==void 0&&(et.viewport=Gt),y.toneMapping=Nt}function $n(A,W,j){const et=W.isScene===!0?W.overrideMaterial:null;for(let X=0,mt=A.length;X<mt;X++){const At=A[X],Dt=At.object,Nt=At.geometry,Gt=et===null?At.material:et,Yt=At.group;Dt.layers.test(j.layers)&&Ii(Dt,W,j,Nt,Gt,Yt)}}function Ii(A,W,j,et,X,mt){A.onBeforeRender(y,W,j,et,X,mt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(y,W,j,et,A,mt),X.transparent===!0&&X.side===Cn&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,y.renderBufferDirect(j,W,et,X,A,mt),X.side=ci,X.needsUpdate=!0,y.renderBufferDirect(j,W,et,X,A,mt),X.side=Cn):y.renderBufferDirect(j,W,et,X,A,mt),A.onAfterRender(y,W,j,et,X,mt)}function Qe(A,W,j){W.isScene!==!0&&(W=wt);const et=Tt.get(A),X=m.state.lights,mt=m.state.shadowsArray,At=X.state.version,Dt=Ct.getParameters(A,X.state,mt,W,j),Nt=Ct.getProgramCacheKey(Dt);let Gt=et.programs;et.environment=A.isMeshStandardMaterial?W.environment:null,et.fog=W.fog,et.envMap=(A.isMeshStandardMaterial?K:b).get(A.envMap||et.environment),et.envMapRotation=et.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",Jt),Gt=new Map,et.programs=Gt);let Yt=Gt.get(Nt);if(Yt!==void 0){if(et.currentProgram===Yt&&et.lightsStateVersion===At)return xs(A,Dt),Yt}else Dt.uniforms=Ct.getUniforms(A),A.onBeforeCompile(Dt,y),Yt=Ct.acquireProgram(Dt,Nt),Gt.set(Nt,Yt),et.uniforms=Dt.uniforms;const Ot=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=ht.uniform),xs(A,Dt),et.needsLights=gi(A),et.lightsStateVersion=At,et.needsLights&&(Ot.ambientLightColor.value=X.state.ambient,Ot.lightProbe.value=X.state.probe,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.directionalShadowMap.value=X.state.directionalShadowMap,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotShadowMap.value=X.state.spotShadowMap,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMap.value=X.state.pointShadowMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix),et.currentProgram=Yt,et.uniformsList=null,Yt}function _s(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Ar.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function xs(A,W){const j=Tt.get(A);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function mi(A,W,j,et,X){W.isScene!==!0&&(W=wt),C.resetTextureUnits();const mt=W.fog,At=et.isMeshStandardMaterial?W.environment:null,Dt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:di,Nt=(et.isMeshStandardMaterial?K:b).get(et.envMap||At),Gt=et.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Yt=!!j.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ot=!!j.morphAttributes.position,me=!!j.morphAttributes.normal,_e=!!j.morphAttributes.color;let xe=li;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(xe=y.toneMapping);const qe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,de=qe!==void 0?qe.length:0,zt=Tt.get(et),Ue=m.state.lights;if(tt===!0&&(Y===!0||A!==H)){const tn=A===H&&et.id===w;ht.setState(et,A,tn)}let fe=!1;et.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Ue.state.version||zt.outputColorSpace!==Dt||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Nt||et.fog===!0&&zt.fog!==mt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ht.numPlanes||zt.numIntersection!==ht.numIntersection)||zt.vertexAlphas!==Gt||zt.vertexTangents!==Yt||zt.morphTargets!==Ot||zt.morphNormals!==me||zt.morphColors!==_e||zt.toneMapping!==xe||zt.morphTargetsCount!==de)&&(fe=!0):(fe=!0,zt.__version=et.version);let hn=zt.currentProgram;fe===!0&&(hn=Qe(et,W,X));let Zn=!1,Ye=!1,Ni=!1;const Se=hn.getUniforms(),_n=zt.uniforms;if(Bt.useProgram(hn.program)&&(Zn=!0,Ye=!0,Ni=!0),et.id!==w&&(w=et.id,Ye=!0),Zn||H!==A){Qt.reverseDepthBuffer?(ut.copy(A.projectionMatrix),Su(ut),bu(ut),Se.setValue(F,"projectionMatrix",ut)):Se.setValue(F,"projectionMatrix",A.projectionMatrix),Se.setValue(F,"viewMatrix",A.matrixWorldInverse);const tn=Se.map.cameraPosition;tn!==void 0&&tn.setValue(F,pt.setFromMatrixPosition(A.matrixWorld)),Qt.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Se.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,Ye=!0,Ni=!0)}if(X.isSkinnedMesh){Se.setOptional(F,X,"bindMatrix"),Se.setOptional(F,X,"bindMatrixInverse");const tn=X.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Se.setValue(F,"boneTexture",tn.boneTexture,C))}X.isBatchedMesh&&(Se.setOptional(F,X,"batchingTexture"),Se.setValue(F,"batchingTexture",X._matricesTexture,C),Se.setOptional(F,X,"batchingIdTexture"),Se.setValue(F,"batchingIdTexture",X._indirectTexture,C),Se.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Se.setValue(F,"batchingColorTexture",X._colorsTexture,C));const Fi=j.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&Pt.update(X,j,hn),(Ye||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,Se.setValue(F,"receiveShadow",X.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(_n.envMap.value=Nt,_n.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&W.environment!==null&&(_n.envMapIntensity.value=W.environmentIntensity),Ye&&(Se.setValue(F,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&Ui(_n,Ni),mt&&et.fog===!0&&vt.refreshFogUniforms(_n,mt),vt.refreshMaterialUniforms(_n,et,$,B,m.state.transmissionRenderTarget[A.id]),Ar.upload(F,_s(zt),_n,C)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ar.upload(F,_s(zt),_n,C),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Se.setValue(F,"center",X.center),Se.setValue(F,"modelViewMatrix",X.modelViewMatrix),Se.setValue(F,"normalMatrix",X.normalMatrix),Se.setValue(F,"modelMatrix",X.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const tn=et.uniformsGroups;for(let Ms=0,ys=tn.length;Ms<ys;Ms++){const Ys=tn[Ms];z.update(Ys,hn),z.bind(Ys,hn)}}return hn}function Ui(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function gi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,W,j){Tt.get(A.texture).__webglTexture=W,Tt.get(A.depthTexture).__webglTexture=j;const et=Tt.get(A);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=j===void 0,et.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){const j=Tt.get(A);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,j=0){E=A,D=W,T=j;let et=!0,X=null,mt=!1,At=!1;if(A){const Nt=Tt.get(A);if(Nt.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(F.FRAMEBUFFER,null),et=!1;else if(Nt.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Nt.__hasExternalTextures)C.rebindTextures(A,Tt.get(A.texture).__webglTexture,Tt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ot=A.depthTexture;if(Nt.__boundDepthTexture!==Ot){if(Ot!==null&&Tt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const Gt=A.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(At=!0);const Yt=Tt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?X=Yt[W][j]:X=Yt[W],mt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?X=Tt.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[j]:X=Yt,v.copy(A.viewport),S.copy(A.scissor),U=A.scissorTest}else v.copy(J).multiplyScalar($).floor(),S.copy(lt).multiplyScalar($).floor(),U=Ht;if(Bt.bindFramebuffer(F.FRAMEBUFFER,X)&&et&&Bt.drawBuffers(A,X),Bt.viewport(v),Bt.scissor(S),Bt.setScissorTest(U),mt){const Nt=Tt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,j)}else if(At){const Nt=Tt.get(A.texture),Gt=W||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.__webglTexture,j||0,Gt)}w=-1},this.readRenderTargetPixels=function(A,W,j,et,X,mt,At){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){Bt.bindFramebuffer(F.FRAMEBUFFER,Dt);try{const Nt=A.texture,Gt=Nt.format,Yt=Nt.type;if(!Qt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-et&&j>=0&&j<=A.height-X&&F.readPixels(W,j,et,X,kt.convert(Gt),kt.convert(Yt),mt)}finally{const Nt=E!==null?Tt.get(E).__webglFramebuffer:null;Bt.bindFramebuffer(F.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(A,W,j,et,X,mt,At){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){const Nt=A.texture,Gt=Nt.format,Yt=Nt.type;if(!Qt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-et&&j>=0&&j<=A.height-X){Bt.bindFramebuffer(F.FRAMEBUFFER,Dt);const Ot=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ot),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(W,j,et,X,kt.convert(Gt),kt.convert(Yt),0);const me=E!==null?Tt.get(E).__webglFramebuffer:null;Bt.bindFramebuffer(F.FRAMEBUFFER,me);const _e=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yu(F,_e,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ot),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.deleteBuffer(Ot),F.deleteSync(_e),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,j=0){A.isTexture!==!0&&(Tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);const et=Math.pow(2,-j),X=Math.floor(A.image.width*et),mt=Math.floor(A.image.height*et),At=W!==null?W.x:0,Dt=W!==null?W.y:0;C.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,At,Dt,X,mt),Bt.unbindTexture()},this.copyTextureToTexture=function(A,W,j=null,et=null,X=0){A.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,A=arguments[1],W=arguments[2],X=arguments[3]||0,j=null);let mt,At,Dt,Nt,Gt,Yt;j!==null?(mt=j.max.x-j.min.x,At=j.max.y-j.min.y,Dt=j.min.x,Nt=j.min.y):(mt=A.image.width,At=A.image.height,Dt=0,Nt=0),et!==null?(Gt=et.x,Yt=et.y):(Gt=0,Yt=0);const Ot=kt.convert(W.format),me=kt.convert(W.type);C.setTexture2D(W,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);const _e=F.getParameter(F.UNPACK_ROW_LENGTH),xe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),qe=F.getParameter(F.UNPACK_SKIP_PIXELS),de=F.getParameter(F.UNPACK_SKIP_ROWS),zt=F.getParameter(F.UNPACK_SKIP_IMAGES),Ue=A.isCompressedTexture?A.mipmaps[X]:A.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Ue.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ue.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Nt),A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,X,Gt,Yt,mt,At,Ot,me,Ue.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,X,Gt,Yt,Ue.width,Ue.height,Ot,Ue.data):F.texSubImage2D(F.TEXTURE_2D,X,Gt,Yt,mt,At,Ot,me,Ue),F.pixelStorei(F.UNPACK_ROW_LENGTH,_e),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,qe),F.pixelStorei(F.UNPACK_SKIP_ROWS,de),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt),X===0&&W.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),Bt.unbindTexture()},this.copyTextureToTexture3D=function(A,W,j=null,et=null,X=0){A.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,et=arguments[1]||null,A=arguments[2],W=arguments[3],X=arguments[4]||0);let mt,At,Dt,Nt,Gt,Yt,Ot,me,_e;const xe=A.isCompressedTexture?A.mipmaps[X]:A.image;j!==null?(mt=j.max.x-j.min.x,At=j.max.y-j.min.y,Dt=j.max.z-j.min.z,Nt=j.min.x,Gt=j.min.y,Yt=j.min.z):(mt=xe.width,At=xe.height,Dt=xe.depth,Nt=0,Gt=0,Yt=0),et!==null?(Ot=et.x,me=et.y,_e=et.z):(Ot=0,me=0,_e=0);const qe=kt.convert(W.format),de=kt.convert(W.type);let zt;if(W.isData3DTexture)C.setTexture3D(W,0),zt=F.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)C.setTexture2DArray(W,0),zt=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);const Ue=F.getParameter(F.UNPACK_ROW_LENGTH),fe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),hn=F.getParameter(F.UNPACK_SKIP_PIXELS),Zn=F.getParameter(F.UNPACK_SKIP_ROWS),Ye=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Nt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Gt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt),A.isDataTexture||A.isData3DTexture?F.texSubImage3D(zt,X,Ot,me,_e,mt,At,Dt,qe,de,xe.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,X,Ot,me,_e,mt,At,Dt,qe,xe.data):F.texSubImage3D(zt,X,Ot,me,_e,mt,At,Dt,qe,de,xe),F.pixelStorei(F.UNPACK_ROW_LENGTH,Ue),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,hn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ye),X===0&&W.generateMipmaps&&F.generateMipmap(zt),Bt.unbindTexture()},this.initRenderTarget=function(A){Tt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Bt.unbindTexture()},this.resetState=function(){D=0,T=0,E=null,Bt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Co?"display-p3":"srgb",e.unpackColorSpace=ve.workingColorSpace===zr?"display-p3":"srgb"}}class Uo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new Uo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zc extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Jc extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=cn,h=cn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mo extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new Me,Bl=new Me,gr=[],kl=new Di,F0=new Me,Cs=new le,Ls=new Vs;class jc extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),kl.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Ls.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),t.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),Bl.multiplyMatrices(n,Ji),Cs.matrixWorld=Bl,Cs.raycast(t,gr);for(let a=0,o=gr.length;a<o;a++){const l=gr[a];l.instanceId=r,l.object=this,e.push(l)}gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jc(new Float32Array(s*this.count),s,this.count,Or,Fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new It:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,s=[],r=[],a=[],o=new k,l=new Me;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class No extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new It){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class O0 extends No{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Fo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const vr=new k,ga=new Fo,va=new Fo,_a=new Fo;class z0 extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vr.subVectors(s[0],s[1]).add(s[0]),c=vr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ga.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),va.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),_a.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ga.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),va.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_a.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ga.calc(l),va.calc(l),_a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function B0(i,t){const e=1-i;return e*e*t}function k0(i,t){return 2*(1-i)*i*t}function H0(i,t){return i*i*t}function Fs(i,t,e,n){return B0(i,t)+k0(i,e)+H0(i,n)}function G0(i,t){const e=1-i;return e*e*e*t}function V0(i,t){const e=1-i;return 3*e*e*i*t}function W0(i,t){return 3*(1-i)*i*i*t}function X0(i,t){return i*i*i*t}function Os(i,t,e,n,s){return G0(i,t)+V0(i,e)+W0(i,n)+X0(i,s)}class Qc extends Bn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class q0 extends Bn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y),Os(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class th extends Bn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Y0 extends Bn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends Bn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(t,s.x,r.x,a.x),Fs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class K0 extends Bn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(t,s.x,r.x,a.x),Fs(t,s.y,r.y,a.y),Fs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nh extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Hl(o,l.x,c.x,h.x,u.x),Hl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new It().fromArray(s))}return this}}var Gl=Object.freeze({__proto__:null,ArcCurve:O0,CatmullRomCurve3:z0,CubicBezierCurve:Qc,CubicBezierCurve3:q0,EllipseCurve:No,LineCurve:th,LineCurve3:Y0,QuadraticBezierCurve:eh,QuadraticBezierCurve3:K0,SplineCurve:nh});class $0 extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}}class Z0 extends $0{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new th(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new eh(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Qc(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new No(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Oo extends je{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ge(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new It,f=new k,g=new k,_=new k;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){const y=n+x*h*s,M=Math.sin(y),D=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*D,a.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),o.push(d.x,d.y);const E=l[3*T+0]*M,w=l[3*T+1],H=l[3*T+0]*D;c.push(E,w,H)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const M=y+x*t.length,D=M,T=M+t.length,E=M+t.length+1,w=M+1;r.push(D,T,w),r.push(E,w,T)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.points,t.segments,t.phiStart,t.phiLength)}}class fs extends Oo{constructor(t=1,e=1,n=4,s=8){const r=new Z0;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new fs(t.radius,t.length,t.capSegments,t.radialSegments)}}class zo extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new k,h=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class mn extends je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function x(){const M=new k,D=new k;let T=0;const E=(e-t)/n;for(let w=0;w<=r;w++){const H=[],v=w/r,S=v*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,G=O*l+o,q=Math.sin(G),B=Math.cos(G);D.x=S*q,D.y=-v*n+m,D.z=S*B,u.push(D.x,D.y,D.z),M.set(q,E,B).normalize(),d.push(M.x,M.y,M.z),f.push(O,1-v),H.push(g++)}_.push(H)}for(let w=0;w<s;w++)for(let H=0;H<r;H++){const v=_[H][w],S=_[H+1][w],U=_[H+1][w+1],O=_[H][w+1];t>0&&(h.push(v,S,O),T+=3),e>0&&(h.push(S,U,O),T+=3)}c.addGroup(p,T,0),p+=T}function y(M){const D=g,T=new It,E=new k;let w=0;const H=M===!0?t:e,v=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const S=g;for(let U=0;U<=s;U++){const G=U/s*l+o,q=Math.cos(G),B=Math.sin(G);E.x=H*B,E.y=m*v,E.z=H*q,u.push(E.x,E.y,E.z),d.push(0,v,0),T.x=q*.5+.5,T.y=B*.5*v+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){const O=D+U,G=S+U;M===!0?h.push(G,G+1,O):h.push(G+1,G,O),w+=3}c.addGroup(p,w,M===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bo extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new k,M=new k,D=new k;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],M),f(e[T+2],D),l(y,M,D,x)}function l(x,y,M,D){const T=D+1,E=[];for(let w=0;w<=T;w++){E[w]=[];const H=x.clone().lerp(M,w/T),v=y.clone().lerp(M,w/T),S=T-w;for(let U=0;U<=S;U++)U===0&&w===T?E[w][U]=H:E[w][U]=H.clone().lerp(v,U/S)}for(let w=0;w<T;w++)for(let H=0;H<2*(T-w)-1;H++){const v=Math.floor(H/2);H%2===0?(d(E[w][v+1]),d(E[w+1][v]),d(E[w][v])):(d(E[w][v+1]),d(E[w+1][v+1]),d(E[w+1][v]))}}function c(x){const y=new k;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const x=new k;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=m(x)/2/Math.PI+.5,D=p(x)/Math.PI+.5;a.push(M,1-D)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const y=a[x+0],M=a[x+2],D=a[x+4],T=Math.max(y,M,D),E=Math.min(y,M,D);T>.9&&E<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),D<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const x=new k,y=new k,M=new k,D=new k,T=new It,E=new It,w=new It;for(let H=0,v=0;H<r.length;H+=9,v+=6){x.set(r[H+0],r[H+1],r[H+2]),y.set(r[H+3],r[H+4],r[H+5]),M.set(r[H+6],r[H+7],r[H+8]),T.set(a[v+0],a[v+1]),E.set(a[v+2],a[v+3]),w.set(a[v+4],a[v+5]),D.copy(x).add(y).add(M).divideScalar(3);const S=m(D);_(T,v+0,x,S),_(E,v+2,y,S),_(w,v+4,M,S)}}function _(x,y,M,D){D<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=D/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.vertices,t.indices,t.radius,t.details)}}class ko extends Bo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ko(t.radius,t.detail)}}class ui extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new k,d=new k,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){const T=D/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+M,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=h[p][x+1],M=h[p][x],D=h[p+1][x],T=h[p+1][x+1];(p!==0||a>0)&&f.push(y,M,T),(p!==n-1||l<Math.PI)&&f.push(M,D,T)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hs extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new k,u=new k,d=new k;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(_,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class On extends Ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Vl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class J0{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const j0=new J0;class Ho{constructor(t){this.manager=t!==void 0?t:j0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";class Q0 extends Ho{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Vl.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=ks("img");function l(){h(),Vl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class ih extends Ho{constructor(t){super(t)}load(t,e,n,s){const r=new Je,a=new Q0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class sh extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rh extends sh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xa=new Me,Wl=new k,Xl=new k;class tg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class eg extends tg{constructor(){super(new Wc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class go extends sh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new eg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);function ng(i,t,e,n,s,r,a){i.shadowMap.enabled=!0,i.shadowMap.type=vc;const o=a?768:2048;n.castShadow=!0,n.shadow.mapSize.set(o,o),Object.assign(n.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:180}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-16e-5,n.shadow.normalBias=.026,t.add(n.target),e.traverse(T=>{T.isMesh&&(T.receiveShadow=!0,T.castShadow=T.isInstancedMesh||/architecture|gantry|fence|foliage|hardware|panels|signage|tyre|parts/.test(T.name))});const l=2,c=a?1:2,h=a?280:720,u=new ko(1),d=new On({roughness:.93,flatShading:!0});d.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float rangeXZ=distance(cameraPosition.xz,instanceMatrix[3].xz);
      transformed*=1.-smoothstep(${a?"1.3,2.0":"2.7,4.0"},rangeXZ);
    `)};const f=new We,g=new ie,_=new Map,m=[],p=new k(0,1,0),x=new k;function y(T,E){const w=m.pop()||new jc(u,d,h);w.name="Asphalt aggregate",w.receiveShadow=!0;let H=Math.imul(T,73856093)^Math.imul(E,19349663);const v=()=>((H=Math.imul(H,1664525)+1013904223|0)>>>0)/4294967296;let S=0;for(let U=0;U<h;U++){const O=(T+v())*l,G=(E+v())*l,q=.003+v()**2*.008,B=v()*Math.PI,$=.046+v()**2*.15,L=r.groundAt(O,G);L?.surface==="ROAD"&&(f.position.set(O,L.y+2e-4,G),f.quaternion.setFromUnitVectors(p,x.set(L.nx,L.ny,L.nz)),f.rotateY(B),f.scale.set(q,q*.31,q*.68),f.updateMatrix(),w.setMatrixAt(S,f.matrix),w.setColorAt(S++,g.setRGB($,$*.97,$*.92)))}w.count=S,w.instanceMatrix.needsUpdate=!0,S&&(w.instanceColor.needsUpdate=!0),w.computeBoundingSphere(),w.visible=S>0,t.add(w),_.set(T+","+E,{mesh:w,i:T,j:E})}let M,D;return function(E,w,H,v){const S=E.position,U=84/o;n.target.position.set(...[S.x,S.y,S.z].map(q=>Math.round(q/U)*U)),n.position.copy(n.target.position).addScaledVector(s,90),n.castShadow=!!H;const O=Math.floor(S.x/l),G=Math.floor(S.z/l);if(!w||!v){for(const{mesh:q}of _.values())q.visible=!1;M=void 0;return}if(!(O===M&&G===D)){M=O,D=G;for(const[q,B]of _)Math.abs(B.i-O)>c||Math.abs(B.j-G)>c?(t.remove(B.mesh),m.push(B.mesh),_.delete(q)):B.mesh.visible=B.mesh.count>0;for(let q=O-c;q<=O+c;q++)for(let B=G-c;B<=G+c;B++)_.has(q+","+B)||y(q,B)}}}function ig(i,t){const e=document.createElement("section");e.id="analysis",e.hidden=!0,e.innerHTML=`<div class="trace-head"><strong>驾驶复盘</strong><button class="ghost" id="trace-switch"></button><button class="ghost" id="trace-save">导出 CSV</button></div>
    <div class="trace-stats"></div><canvas width="1120" height="490"></canvas>
    <div class="trace-key"></div><canvas class="trend" width="1120" height="136"></canvas><div class="trend-key"></div><div class="trace-list"></div>`,document.getElementById("btn-resume").after(e);const n=M=>e.querySelector(M),s=n("canvas"),r=s.getContext("2d"),a=n("#trace-switch");let o=[],l=[],c=!1,h=0,u=0,d=!0,f=-1;function g(){o=[],l=[],c=!1,h=0,d=!0,f=-1}function _(M,D,T,E){if(!t.telemetry||(E.some(q=>q.type==="lapStart")&&(l=o,o=[],d=!0,h=0),M<h&&!d))return;o.length||(u=M),h=M+.05-1e-6;const{x:w,z:H}=D.pos,v=o.at(-1),S=i.nearestIndex(w,H),U=i.lane[S],O=i.tangents[S],G=d||!v?0:Math.hypot(v.x-w,v.z-H);o.push({time:M-u,x:w,z:H,speed:D.speedKmh,gas:T.throttle,brake:T.brake,steer:T.steer,distance:(v?.distance||0)+G,offset:(w-U.x)*O.z-(H-U.z)*O.x,split:+d}),d=!1,o.length>=12e3&&(o.splice(0,3e3),o[0].split=1)}function m(M){const D=[];let T;for(const E of M)(E.split||E.brake<.05)&&(T=null),!T&&E.brake>=.12&&E.speed>3&&(T={from:E,to:E},D.push(T)),T&&(T.to=E);return D}const p=M=>Math.round(M);function x(){const M=c?l:o,D=t.brakePoints?m(M):[],T=t.racingLine,E=M.at(-1);a.hidden=!l.length,a.textContent=c?"查看当前段":"查看上一段",n("#trace-save").disabled=!E,n(".trace-stats").textContent=E?(c?"上一段":"当前段")+"　"+(E.time-M[0].time).toFixed(1)+" 秒　"+p(E.distance-M[0].distance)+" m　最高 "+p(Math.max(...M.map(J=>J.speed)))+" km/h"+(T?"　平均偏离中心 "+(M.reduce((J,lt)=>J+Math.abs(lt.offset),0)/M.length).toFixed(2)+" m":""):"开始驾驶后记录数据，过起终点自动分段。",s.hidden=!E||!(T||t.brakePoints),n(".trace-key").textContent=s.hidden?"":"灰色 · 赛道中心"+(T?"　青色 · 实际走线":"")+(t.brakePoints?"　红色 · 制动区间　数字 · 起刹点":"");const w=n(".trend");if(w.hidden=!E,n(".trend-key").textContent=E?"蓝色 · 速度　绿色 · 油门　橙色 · 刹车　横轴 · 时间":"",E){const J=w.getContext("2d");J.clearRect(0,0,1120,136);const lt=Math.max(10,Math.ceil(Math.max(...M.map(tt=>tt.speed))/10)*10),Ht=M[0].time,ee=Math.max(E.time-Ht,.01);J.font="20px monospace",J.fillStyle="#abc0d6",J.fillText(lt+" km/h",10,27),J.fillText("0",10,116);for(const tt of[16,66,116])J.fillStyle="#32445b",J.fillRect(120,tt,980,1);for(const[tt,Y,ut]of[["gas","#58e7a0",1],["brake","#ff8659",1],["speed","#6cbaff",lt]]){J.beginPath();for(const at of M){const pt=120+(at.time-Ht)*980/ee,gt=116-at[tt]*100/ut;at.split?J.moveTo(pt,gt):J.lineTo(pt,gt)}J.strokeStyle=Y,J.lineWidth=3,J.stroke()}}const H=n(".trace-list"),v=[...H.children];if(H.replaceChildren(),s.hidden)return;const S=D[f]?.from,{minX:U,maxX:O,minZ:G,maxZ:q}=i.bounds,B=S?9:Math.min(1020/(q-G),410/(O-U)),$=J=>560-(J.z-(S?.z??(G+q)/2))*B,L=J=>245+(J.x-(S?.x??(U+O)/2))*B;r.clearRect(0,0,1120,490),r.lineJoin=r.lineCap="round";function dt(J,lt,Ht,ee){r.beginPath();let tt=!1;for(const Y of J)!tt||Y.split?r.moveTo($(Y),L(Y)):r.lineTo($(Y),L(Y)),tt=!ee||ee(Y),tt||r.moveTo($(Y),L(Y));r.strokeStyle=lt,r.lineWidth=Ht,r.stroke()}dt([...i.lane,i.lane[0]],"#465972",S?12:9),T&&dt(M,"#42e6da",4),t.brakePoints&&(dt(M,"#ff745d",6,J=>J.brake>=.12),D.length||(H.textContent="暂无刹车点 · 车速超过 3 km/h 且制动达到 12% 时标记")),D.forEach(({from:J,to:lt},Ht)=>{const ee=$(J),tt=L(J);r.fillStyle="#ff745d",r.beginPath(),r.arc(ee,tt,16,0,Math.PI*2),r.fill(),r.fillStyle="#101a26",r.font="bold 21px sans-serif",r.textAlign="center",r.fillText(Ht+1,ee,tt+7);const Y=v[Ht]||document.createElement("button");Y.textContent=(f===Ht?"返回全图":"B"+(Ht+1))+"　"+p(J.distance)+" m　"+p(J.speed)+" → "+p(lt.speed)+" km/h　制动 "+(lt.distance-J.distance).toFixed(1)+" m"+(T?"　起刹偏移 "+Math.abs(J.offset).toFixed(1)+" m":""),Y.onclick=()=>{f=f===Ht?-1:Ht,x(),s.scrollIntoView({block:"nearest"})},H.append(Y)})}a.onclick=()=>{c=!c,f=-1,x()},n("#trace-save").onclick=()=>{const M=c?l:o;if(!M.length)return;const D=["time_s,x_m,z_m,speed_kmh,throttle,brake,steer,distance_m,offset_m,segment_start",...M.map(E=>Object.values(E).map(w=>w.toFixed(4)).join(","))],T=document.createElement("a");T.href=URL.createObjectURL(new Blob([D.join(`\r
`)],{type:"text/csv"})),T.download="kart-"+Date.now()+".csv",T.click(),setTimeout(()=>URL.revokeObjectURL(T.href),1e4)};function y(){t.telemetry||g(),e.hidden=!t.telemetry,c=!1,f=-1,e.hidden?(n(".trace-list").replaceChildren(),n("#trace-save").disabled=!0):x()}return document.getElementById("pause").addEventListener("input",y),{record:_,clear:g,refresh:y,split(){d=!0}}}function sg(){const t=new Float32Array(384e3),e=2*Math.PI,n=h=>440*2**((h-69)/12);let s=51;const r=()=>(s=Math.imul(s,1664525)+1013904223|0)/2147483648;function a(h,u,d){const f=Math.round(h*24e3/8);for(let g=0;g<u*24e3;g++){const _=g/24e3;t[(f+g)%t.length]+=d(_)*Math.min(1,(u-_)*70)}}function o(h,u,d,f,g){const _=e*n(u);a(h,d,m=>{const p=_*m;return f*Math.min(1,m*180)*Math.exp(-m*g)*(Math.sin(p)+.34*Math.sin(2.004*p)+.15*Math.sin(3*p)*Math.exp(-9*m))})}const l=[[38,53,57,60,64],[34,53,57,62,65],[41,53,57,60,67],[36,52,55,60,62]],c=[[69,72,76,74],[69,65,62,69],[72,76,79,76],[74,72,67,64],[69,72,77,76],[74,69,65,62],[67,69,72,76],[74,67,64,69]];for(let h=0;h<8;h++){const u=h*16,[d,...f]=l[h%4];for(const g of[0,4,8,12])a(u+g,.33,_=>.48*Math.exp(-13*_)*Math.sin(e*(49*_+1.45*(1-Math.exp(-44*_))))),(g===4||g===12)&&a(u+g,.18,_=>Math.exp(-21*_)*(.24*r()+.09*Math.sin(e*184*_)));for(let g=0;g<16;g+=2){let _=0;a(u+g,.09,m=>{const p=r(),x=p-_;return _=p,x*(g%4?.073:.026)*Math.exp(-49*m)})}for(const g of[0,3,6,8,10,14])o(u+g,d+(g===10?12:0),g===0?.32:.21,.24,4);for(const g of f)o(u+.5,g,1.65,.058,2.4),o(u+9,g,.69,.045,4);c[h].forEach((g,_)=>{const m=u+[2,5,8,14][_];o(m,g,.63,.135,6),o(m+3,g,.52,.042,7)})}return{rate:24e3,data:t}}function rg(){const i=document.getElementById("music-switch"),t=document.getElementById("start"),e=window.AudioContext||window.webkitAudioContext;if(!e){i.hidden=!0;return}let n=!0,s,r,a,o;try{n=localStorage.getItem("nk.garage.music")!=="off"}catch{}function l(){i.textContent=n?"音乐关闭":"音乐开启",i.setAttribute("aria-pressed",String(n))}function c(){if(clearTimeout(a),!(n&&!document.hidden&&!t.classList.contains("hidden"))){s&&(r.gain.setTargetAtTime(0,s.currentTime,.055),a=setTimeout(()=>s.suspend().catch(()=>{}),340)),l();return}if(!s){s=new e,s.onstatechange=l,r=s.createGain(),r.gain.value=0,r.connect(s.destination),o=s.createBufferSource();const{rate:d,data:f}=sg();o.buffer=s.createBuffer(1,f.length,d),o.buffer.getChannelData(0).set(f),o.loop=!0,o.connect(r),o.start()}s.state!=="running"&&s.resume().catch(l),r.gain.setTargetAtTime(.32,s.currentTime,.12),l()}i.onclick=()=>{n=!n;try{localStorage.setItem("nk.garage.music",n?"on":"off")}catch{}c()};function h(u){n&&s?.state!=="running"&&!i.contains(u.target)&&c()}return t.addEventListener("pointerup",h,!0),t.addEventListener("click",h,!0),document.addEventListener("keydown",u=>{t.classList.contains("hidden")||h(u)},!0),document.addEventListener("visibilitychange",c),new MutationObserver(c).observe(t,{attributes:!0,attributeFilter:["class"]}),c(),c}function ah(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new je;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=ql(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const g=ql(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ql(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ve(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Te=k,oh=new Te(0,1,0),yn=1581101,ii=3622490,an=856859,Dn=15725558,Ps=14631985,Xe=(i,t,e,n,s,r)=>new ui(1,12,8).scale(n,s,r).translate(i,t,e);function Pe(i,t=20,e=0,n=Math.PI*2,s=null){const r=[],a=[],o=n-e>6.28,l=o?t:t+1;i.forEach(([h,u,d,f=0],g)=>{for(let _=0;_<l;_++){const m=e+(n-e)*_/t;if(r.push(u*Math.sin(m),h+(s?s(m):0),f+d*Math.cos(m)),g&&_<t){const p=(g-1)*l+_,x=(g-1)*l+(_+1)%l;a.push(p,x,p+l,x,x+l,p+l)}}});const c=new je;return c.setAttribute("position",new ye(r,3)),c.setIndex(a),c.computeVertexNormals(),c}function si(i,t,e,n=e){const s=t.clone().sub(i),r=i.clone().lerp(t,.5);return new fs(e,s.length(),3,10).scale(1,1,n/e).applyQuaternion(new fi().setFromUnitVectors(oh,s.normalize())).translate(r.x,r.y,r.z)}function bi(i,t,e,n){const s=n.map(([a,o])=>{a.deleteAttribute("uv");const l=new ie(o),c=new Ve(new Float32Array(a.attributes.position.count*3),3);for(let h=0;h<c.count;h++)c.setXYZ(h,l.r,l.g,l.b);return a.setAttribute("color",c)}),r=new le(ah(s),e);return r.name=t,i.add(r),r}function ag(i){const t=new Ce;t.name="driver";const e=new On({vertexColors:!0,roughness:.83}),n=new On({vertexColors:!0,roughness:.29,metalness:.09}),s=[[Pe([[.12,.1,.07,-.24],[.2,.155,.112,-.245],[.32,.132,.102,-.27],[.43,.153,.104,-.275],[.522,.194,.108,-.267],[.558,.181,.1,-.264],[.588,.099,.085,-.258],[.59,.05,.05,-.258]]),yn],[Pe([[.36,.143,.111,-.272],[.43,.16,.111,-.275],[.496,.183,.113,-.27]],20),ii],[Pe([[.5,.19,.114,-.27],[.532,.197,.114,-.267],[.556,.186,.106,-.264],[.576,.14,.088,-.261]],20),Dn],[Pe([[.471,.178,.116,-.27],[.492,.187,.116,-.27]],20),Ps],[Pe([[.27,.152,.113,-.257],[.311,.145,.11,-.269]]),an],[Xe(0,.59,-.25,.092,.084,.085),an],[Pe([[.556,.138,.107,-.258],[.575,.126,.103,-.257],[.605,.102,.093,-.247]]),yn],[si(new Te(0,.325,-.166),new Te(0,.51,-.151),.0055),an],[si(new Te(0,.509,-.15),new Te(0,.554,-.152),.004),ii],[Pe([[.6,.106,.096,-.247],[.61,.099,.091,-.247]]),Dn]];for(const x of[-1,1]){const y=new Te(.101*x,.184,-.213),M=new Te(.175*x,.321,.113),D=new Te(.187*x,.135,.48);s.push([si(y,M,.081),yn],[si(M,D,.055,.061),ii],[Xe(M.x,.326,.124,.08,.066,.081),an],[si(new Te(.175*x,.229,-.16),new Te(.248*x,.343,.105),.011),Dn],[si(new Te(.24*x,.299,.12),new Te(.242*x,.161,.458),.008),Ps],[Pe([[.062,.043,.088],[.072,.053,.1],[.098,.058,.095],[.145,.052,.082],[.192,.048,.048],[.213,.035,.038]],12).rotateX(-.55).translate(D.x,.033,.556),an],[Xe(D.x,.18,.51,.054,.024,.044),Ps],[Xe(D.x,.188,.533,.052,.018,.024),Dn],[si(new Te(.118*x,.362,-.206),new Te(.135*x,.477,-.195),.006),yn],[si(new Te(.117*x,.36,-.336),new Te(.142*x,.489,-.343),.005),yn],[Xe(x*.184,.516,-.251,.071,.071,.079),yn],[Xe(x*.18,.554,-.253,.065,.037,.074),Dn])}bi(t,"suit",e,s);const r=new Ce;r.name="helmet",r.position.set(0,.733,-.243),t.add(r);const a=[[-.136,.064,.083,.012],[-.127,.104,.123,.02],[-.087,.122,.152,.027],[-.035,.13,.15,.016],[.036,.133,.149,.004],[.084,.12,.132,.001],[.118,.091,.099,0],[.138,.052,.059,0],[.146,.001,.001,0]];function o(x,y,M,D=()=>0,T=.0018){const E=Math.max(8,Math.ceil((M-y)*10)),w=Pe(x.map(v=>[v,1,1]),E,y,M,D),H=w.attributes.position;for(let v=0;v<H.count;v++){const S=H.getY(v),U=a.findIndex($=>$[0]>=S),O=a[U-1],G=a[U],q=(S-O[0])/(G[0]-O[0]),B=$=>O[$]+(G[$]-O[$])*q;H.setXYZ(v,H.getX(v)*(B(1)+T),S,H.getZ(v)*(B(2)+T)+B(3))}return w.computeVertexNormals(),w}const l=[[Pe(a,48),Dn],[Pe([[-.146,.067,.088,.012],[-.137,.093,.11,.018],[-.121,.111,.134,.02]],36),an],[Pe([[-.059,.13,.157,.021],[-.043,.134,.156,.016],[.052,.137,.151,.002],[.064,.132,.147,.002]],32,-1.47,1.47),an],[o([-.107,-.091,-.077],-.305,.305),an],[o([-.099,-.095],-.237,.237,void 0,.0035),ii],[o([-.088,-.084],-.244,.244,void 0,.0035),ii],[o([.058,.066,.074],-1.27,1.27,void 0,.003),yn],[Pe([[.042,.136,.154,.002],[.063,.14,.165,.002],[.068,.128,.145,.002]],16,2.14,4.14),an]];for(const x of[-1,1])l.push([Xe(.131*x,.004,.021,.011,.029,.03),an],[Xe(.141*x,.004,.021,.006,.014,.014),ii],[Xe(.145*x,.004,.021,.004,.006,.006),Dn],[Xe(.057*x,.103,.08,.018,.009,.027),an],[o([-.065,-.061],x*.8-.112,x*.8+.112),yn],[Xe(.05*x,.024,-.135,.02,.007,.012),an]);bi(r,"helmetShell",n,l);const c=new On({color:16759332,vertexColors:!0,roughness:.32,metalness:.1}),h=x=>.02*Math.cos(2*x),u=[.073,.084,.093,.107,.118,.125,.138,.145];bi(r,"helmetLivery",c,[[o([-.068,-.057,-.044],1.49,4.793,h),16777215],[o([-.038,-.03],1.49,4.793,h),16777215],[o(u,-.25,.25),16777215],[o(u,Math.PI-.25,Math.PI+.25),16777215],[o([-.118,-.108],-1.12,1.12),16777215]]);const d=Pe([[-.043,.135,.162,.015],[-.026,.139,.166,.012],[.035,.14,.162,.006],[.05,.136,.156,.005]],32,-1.31,1.31),f=new On({vertexColors:!0,roughness:.16,metalness:.1}),g=bi(r,"visor",f,[[d,16777215]]),_=g.geometry.attributes.color,m=g.geometry.attributes.position,p=[1122871,2506329,6721961,2439501].map(x=>new ie(x));for(let x=0;x<_.count;x++){const y=p[Math.floor(x/33)],M=1-.6*Math.abs(m.getX(x))/.14;_.setXYZ(x,y.r*M,y.g*M,y.b*M)}for(const x of[-1,1])bi(t,"upper"+x,e,[[Pe([[-.14,.033,.031],[0,.068,.068],[.35,.065,.067],[.9,.05,.053],[1.14,.024,.024]],12),yn],[Pe([[.18,.069,.069],[.34,.068,.069]],12),Dn],[Pe([[.39,.067,.068],[.47,.066,.068]],12),Ps]]),bi(t,"lower"+x,e,[[Xe(0,0,0,.056,.195,.056),yn],[Pe([[-.1,.042,.042],[.07,.055,.055],[.35,.052,.052],[1,.035,.035]],12),ii],[Pe([[.29,.055,.055],[.325,.055,.055]],12),yn],[Pe([[.66,.046,.046],[.88,.041,.041]],12),an],[Pe([[.75,.045,.045],[.8,.044,.044]],12),Dn]]),bi(t,"glove"+x,e,[[Xe(0,0,0,.048,.067,.048),an],[Xe(x*.014,.005,-.018,.04,.05,.036),Dn],[Xe(-x*.033,.016,-.024,.024,.04,.022),yn],[Xe(0,.046,.007,.041,.022,.038),Ps],...[-.032,-.01,.012,.034].map(y=>[Xe(-x*.012,y,.029,.035,.012,.024),ii])]);return t}function lh(i,t){const e=new Te().fromArray(t.parts.find(u=>u.name==="steer").pivot),n=new Te().fromArray(t.steer.axis).normalize(),s=Dc.degToRad(t.steer.maxDeg),r=i.getObjectByName("helmet"),a=new Te,o=new Te,l=new Te,c=[-1,1].map(u=>({s:u,shoulder:new Te(.189*u,.518,-.25),grip:e.y>.36?new Te(.155*u,.043,-.052):new Te(.137*u,.192,-.222),glove:i.getObjectByName("glove"+u),upper:i.getObjectByName("upper"+u),lower:i.getObjectByName("lower"+u)}));function h(u,d,f){a.subVectors(f,d),u.position.copy(d),u.scale.y=a.length(),u.quaternion.setFromUnitVectors(oh,a.normalize())}return u=>{r.rotation.set(.045,-u*.23,u*.09,"YXZ");for(const{s:d,shoulder:f,grip:g,glove:_,upper:m,lower:p}of c){_.quaternion.setFromAxisAngle(n,u*s);const x=_.position.copy(g).applyQuaternion(_.quaternion).add(e);a.subVectors(x,f);const y=a.length()*.5;a.normalize(),o.set(d*.6,-1,-.15),o.addScaledVector(a,-o.dot(a)).normalize(),l.lerpVectors(f,x,.5).addScaledVector(o,Math.sqrt(Math.max(.001,.278**2-y**2))),h(m,f,l),h(p,l,x)}}}async function og(i,t){const[e,n]=await Promise.all(["grain","rubber"].map(l=>i("./assets/track/"+l+".bin"))),s=new Uint8Array(n),r=new Uint8Array(2048*4096);let a=0;for(let l=0;l<s.length;){const c=s[l++];c?r[a++]=c:a+=s[l++]+256*s[l++]}if(a!==r.length||e.byteLength!==512*512*4)throw Error("Invalid surface detail data");function o(l,c,h,u,d){const f=new Jc(l,c,h,u);return d&&(f.wrapS=f.wrapT=hi),f.generateMipmaps=!0,f.minFilter=ai,f.magFilter=Sn,f.anisotropy=Math.min(t,4),f.needsUpdate=!0,f}return{grain:o(new Uint8Array(e),512,512,bn,!0),rubber:o(r,2048,4096,Or,!1)}}const Yl={road:`
    float tire = texture2D(nkRubber,(nkXZ+vec2(144.,288.))/vec2(256.,512.)).r;
    vec3 base = diffuseColor.rgb;
    float gray = dot(base,vec3(.299,.587,.114));
    base=mix(base,vec3(gray)*vec3(1.015,1.,.975),.72);
    base=mix(base,vec3(.32,.315,.31),.38);
    diffuseColor.rgb=base*(.69+.70*grain+.24*patches)*(1.-tire*.84);
    nkRough=.84-.29*tire+.11*grain;
  `,kerb:`
    float chip=smoothstep(.23,.46,grain+patches*.35);
    vec3 paint=diffuseColor.rgb;
    paint=mix(vec3(dot(paint,vec3(.3,.59,.11))),paint,1.2);
    diffuseColor.rgb=mix(max(paint,vec3(.012)),vec3(.28,.25,.21),chip*.72)*(.92+.48*grain+.22*patches);
    nkRough=.68+chip*.23+.14*grain;
  `,runoff:`
    float fleck=smoothstep(.19,.45,grain);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),.32)*(.88+.67*grain+.35*patches)+fleck*.045;
    nkRough=.94;
  `,outer:`
    float straw=texture2D(nkGrain,nkXZ*.083).a-.5;
    vec3 turf=mix(vec3(.108,.159,.046),vec3(.33,.269,.102),smoothstep(-.32,.43,patches+straw*.54));
    diffuseColor.rgb=mix(diffuseColor.rgb,turf,.76)*(.99+(fine.a-.5)*1.12+grain*.46+patches*.31);
    nkRough=.97;
  `};function lg(i,t){const e=i.name==="verge"?"outer":i.name;if(!t||!Yl[e])return;const n={road:2.45,kerb:1.8,runoff:3.3,outer:3.8}[e];i.customProgramCacheKey=()=>"nk-surface-"+e,i.onBeforeCompile=s=>{s.uniforms.nkGrain={value:t.grain},s.uniforms.nkRubber={value:t.rubber},s.vertexShader=`varying vec2 nkXZ;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
nkXZ=position.xz;`),s.fragmentShader=`varying vec2 nkXZ; uniform sampler2D nkGrain,nkRubber;
`+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec4 fine=texture2D(nkGrain,nkXZ/${n});
        float grain=fine.b-.5;
        float patches=texture2D(nkGrain,mat2(.8,-.6,.6,.8)*nkXZ*.023).b-.5;
        float nkRough=.9;
        ${Yl[e]}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=clamp(mix(roughnessFactor,nkRough,.82),.4,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(fine.r-.5,0.,fine.g-.5)*.39);`)}}function Go(i){const t=globalThis.__NK_OFFLINE_ASSETS__;if(!t)return i;const e=i.replace(/^\.\//,"");return t[e]||i}const cg={bytes:12034587,blocks:["69c5dd85","7e48855b","4abcf4c9","919171ff","4534f9c4","5e8b644d","6f0516fb","63fa7bc5","396f9b00","a88bfb19","c3b7732f","fbcfbbb8","a1c88c51","358c6698","3e3e0338","131737af","c1782721","2011ab43","3e65c5ce","c199a6a4","8f06008b","7bdd5134","3f9f842a","97ae5c90","b59b3378","1db5fdc3","fcfea4e3","675bcfee","22ad7c97","4299877a","4de595a5"]},hg={"kart/acfl":{bytes:3814315,blocks:["734b5571","49bb962a","dfe659a9","d702523f","20f682ee","7fe63ca2","d56bd844","6aedcc28","4decb876","b2bc26d6"]},"kart/otk_kz":{bytes:3067483,blocks:["e93dacb8","e5997d88","7fc3d2c8","071e5e48","fb79dc37","3362ed9e","66db0eeb","d4686ff9"]},"kart/trkg":{bytes:3706610,blocks:["d4ce0735","a8e9128b","72b73269","e189e2d5","2d3c765d","1471ca58","455900aa","0db1ccfe","1de49299","4683c7df"]},track:cg},Kl=393216,Ma=new Map;function ug(i){let t=2166136261;for(const e of i)t=Math.imul(t^e,16777619);return(t>>>0).toString(16).padStart(8,"0")}function dg(i){return(async()=>{for(let t=0;;t++)try{return await i()}catch(e){if(t>=2||e.status>=400&&e.status<500)throw e;await new Promise(n=>setTimeout(n,300*(t+1)))}})()}async function fg(i,t){const e=hg[i];if(!e)throw new Error("未知资源包: "+i);const n=new Uint8Array(e.bytes);let s=0,r=0;async function a(){for(;s<e.blocks.length;){const l=s++,c=l*Kl,h=e.blocks[l],u="./assets/"+i+"/part-"+l+"-"+h+".bin",d=await dg(async()=>{const g=await fetch(Go(u));if(!g.ok)throw Object.assign(new Error(u+" HTTP "+g.status),{status:g.status});return new Uint8Array(await g.arrayBuffer())}),f=Math.min(Kl,e.bytes-c);if(d.byteLength!==f||ug(d)!==h)throw new Error("资源分包校验失败: "+u);n.set(d,c),r+=d.byteLength,t?.(r/e.bytes,"下载 "+(r/1048576).toFixed(1)+" / "+(e.bytes/1048576).toFixed(1)+" MB")}}const o=(await Promise.allSettled(Array.from({length:Math.min(6,e.blocks.length)},a))).find(l=>l.status==="rejected");if(o)throw o.reason;return n}async function ch(i,t){Ma.has(i)||Ma.set(i,fg(i,t));const e=await Ma.get(i),n=new DataView(e.buffer,e.byteOffset,4).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),r=4+n,a=l=>{if(!Object.hasOwn(s,l))throw new Error("资源包中缺少 "+l+" ("+i+")");const[c,h,u]=s[l];return{codec:u,data:e.subarray(r+c,r+c+h)}};async function o(l){let{codec:c,data:h}=a(l);if(c){if(typeof DecompressionStream!="function")throw new Error("浏览器不支持解压资源，请使用最新版 Chrome、Edge 或 Safari");h=new Uint8Array(await new Response(new Blob([h]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),c===2&&(h=pg(h))}return h}return{async read(l,c="arrayBuffer"){const h=await o(l);return c==="json"?JSON.parse(new TextDecoder().decode(h)):h.buffer.slice(h.byteOffset,h.byteOffset+h.byteLength)},async texture(l,c){const{data:h}=a(c);if(globalThis.__NK_OFFLINE_ASSETS__){let d="";for(let f=0;f<h.length;f+=32768)d+=String.fromCharCode(...h.subarray(f,f+32768));return l.loadAsync("data:image/webp;base64,"+btoa(d))}const u=URL.createObjectURL(new Blob([h],{type:"image/webp"}));try{return await l.loadAsync(u)}finally{URL.revokeObjectURL(u)}}}}function pg(i){const t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=t.getUint32(4,!0),n=t.getUint32(8,!0),s=52+e*13+n*4;if(s+e*4!==i.length)throw new Error("NKS1 差分数据长度不符");const r=new Uint8Array(s);r.set(i.subarray(0,52));const a=new Uint32Array(e),o=(d,f,g,_)=>{let m=0;for(let p=0;p<_;p++)m+=i[d+f+p*g]<<8*p;return m};let l=0;for(let d=0;d<e;d++)a[d]=l+=o(s,d,e,4);let c=52;for(const[d,f]of[[3,2],[3,1],[2,2]]){for(let g=0;g<d;g++){const _=c+g*f*e;let m=0;for(let p=0;p<e;p++){m+=o(_,p,e,f);const x=c+(a[p]*d+g)*f;r[x]=m,f===2&&(r[x+1]=m>>>8)}}c+=e*d*f}const h=new DataView(r.buffer);let u=0;for(let d=0;d<n;d++){if(u+=o(c,d,n,4),u>=a.length)throw new Error("NKS1 索引超出顶点表");h.setUint32(c+d*4,a[u],!0)}return r}const $l="./assets/track/";function Vo(i,t){const e=new DataView(i);if(e.getUint32(0,!0)!==827542350)throw new Error("NKS1 magic 不符: "+t.name);const n=e.getUint32(4,!0),s=e.getUint32(8,!0),r=[e.getFloat32(12,!0),e.getFloat32(16,!0),e.getFloat32(20,!0)],a=[e.getFloat32(24,!0),e.getFloat32(28,!0),e.getFloat32(32,!0)];if(e.getFloat32(36,!0),e.getFloat32(40,!0),e.getFloat32(44,!0),e.getFloat32(48,!0),t&&(n!==t.vertices||s!==t.triangles*3))throw new Error("NKS1 计数不符: "+t.name);const o=[a[0]-r[0],a[1]-r[1],a[2]-r[2]];let l=52;const c=new Float32Array(n*3);for(let g=0;g<n;g++){const _=l+g*6;for(let m=0;m<3;m++){const p=e.getInt16(_+m*2,!0);c[g*3+m]=r[m]+(p+32768)/65535*o[m]}}l+=n*6;const h=new Int8Array(i.slice(l,l+n*3));l+=n*3;const u=new Uint16Array(n*2);for(let g=0;g<n*2;g++)u[g]=e.getUint16(l+g*2,!0);l+=n*4;const d=new Uint32Array(s);for(let g=0;g<s;g++)d[g]=e.getUint32(l+g*4,!0);const f=new je;return f.setAttribute("position",new Ve(c,3)),f.setAttribute("normal",new Ve(h,3,!0)),f.setAttribute("uv",new Ve(u,2,!0)),f.setIndex(new Ve(d,1)),f.computeBoundingSphere(),f.computeBoundingBox(),f}function mg(i,t){const e=new DataView(i);if(e.getUint32(0,!0)!==826886990)throw new Error("NKI1 magic 不符");const n=e.getUint32(4,!0),s=e.getUint32(8,!0);let r=16;const a=[];for(let g=0;g<n;g++,r+=4)a.push(e.getUint32(r,!0));const o=a.map(g=>{const _=Vo(i.slice(r,r+g),null);return r+=g,_});if(r+s*44!==i.byteLength)throw new Error("NKI1 计数不符");const l=Array.from({length:n},()=>[]);for(let g=0;g<s;g++,r+=44){const _=e.getUint16(r,!0);if(!o[_])throw new Error("NKI1 实例引用了不存在的形状: "+_);l[_].push([e.getFloat32(r+4,!0),e.getFloat32(r+8,!0),e.getFloat32(r+12,!0),e.getFloat32(r+16,!0),e.getFloat32(r+20,!0),e.getFloat32(r+24,!0),e.getFloat32(r+28,!0),e.getFloat32(r+32,!0),e.getFloat32(r+36,!0),e.getFloat32(r+40,!0)])}t.onBeforeCompile=g=>{const _=[["MAP","vMapUv = ( mapTransform * vec3( MAP_UV + uvOffset, 1 ) ).xy;"],["NORMALMAP","vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV + uvOffset, 1 ) ).xy;"],["ROUGHNESSMAP","vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV + uvOffset, 1 ) ).xy;"],["AOMAP","vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV + uvOffset, 1 ) ).xy;"]].map(([m,p])=>"#ifdef USE_"+m+`
  `+p+`
#endif`).join(`
`);g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uvOffset;`).replace("#include <uv_vertex>",`#include <uv_vertex>
`+_)},t.customProgramCacheKey=()=>"nk-instanced-uv",t.needsUpdate=!0;const c=new k,h=new fi,u=new k,d=new Me,f=[];return l.forEach((g,_)=>{if(!g.length)return;const m=new jc(o[_],t,g.length),p=new Float32Array(g.length*2);g.forEach(([x,y,M,D,T,E,w,H,v,S],U)=>{c.set(x,y,M),h.set(D,T,E,w),u.setScalar(H),m.setMatrixAt(U,d.compose(c,h,u)),p[U*2]=v,p[U*2+1]=S}),o[_].setAttribute("uvOffset",new mo(p,2)),m.instanceMatrix.needsUpdate=!0,m.name="vis_"+t.name+"_"+_,m.matrixAutoUpdate=!1,m.frustumCulled=!1,f.push(m)}),f}async function gg(i){for(let t=0;;t++)try{return await i()}catch(e){if(t>=2||e.status>=400&&e.status<500)throw e;await new Promise(n=>setTimeout(n,300*(t+1)))}}function ya(i,t="arrayBuffer"){return gg(async()=>{const e=await fetch(Go(i));if(!e.ok)throw Object.assign(new Error(i+" HTTP "+e.status),{status:e.status});return e[t]()})}async function vg(i,t){const e=await ch("track",(E,w)=>t&&t(E*.8,w)),[n,s]=await Promise.all([ya($l+"manifest.json","json"),ya($l+"track.json","json")]),r=e.read("collision.bin").catch(E=>({error:E})),a=new ih,o=Math.min(8,i.capabilities.getMaxAnisotropy()),l=og(ya,o).catch(E=>(console.warn("Surface fallback",E),null)),c=n.materials.length*2;let h=0;const u=E=>{h++,t&&t(.8+h/c*.19,E)},d=new Map;function f(E,w){let H=d.get(E);return H||(H=e.texture(a,E).then(v=>(v.colorSpace=w?gn:Nn,v.wrapS=hi,v.wrapT=hi,v.anisotropy=o,v.channel=0,v.needsUpdate=!0,v)),d.set(E,H)),H}const g=6,_=new Array(n.materials.length);let m=0;async function p(){for(;m<n.materials.length;){const E=m++,w=n.materials[E],H=e.read(w.file),v=w.textures||{},S={name:w.name,color:16777215,roughness:.86,metalness:0},U=[];v.BaseColor&&U.push(f(v.BaseColor,!0).then(B=>{S.map=B})),v.Normal&&U.push(f(v.Normal,!1).then(B=>{S.normalMap=B})),v.Roughness&&U.push(f(v.Roughness,!1).then(B=>{S.roughnessMap=B,S.roughness=1})),v.AO&&U.push(f(v.AO,!1).then(B=>{S.aoMap=B,S.aoMapIntensity=.9})),v.Metallic&&U.push(f(v.Metallic,!1).then(B=>{S.metalnessMap=B,S.metalness=1})),v.Alpha&&U.push(f(v.Alpha,!1).then(B=>{S.alphaMap=B})),w.alphaTest&&(S.alphaTest=w.alphaTest),w.transparent&&(S.transparent=!0),w.side==="DoubleSide"&&(S.side=Cn);const[O]=await Promise.all([H,...U]);u(w.name);const G=new On(S);if(w.uvRange&&w.uvMin)for(const B of["map","normalMap","roughnessMap","aoMap","metalnessMap","alphaMap"])G[B]&&(G[B].repeat.set(w.uvRange[0],w.uvRange[1]),G[B].offset.set(w.uvMin[0],w.uvMin[1]));lg(G,await l);let q;if(w.instanced)q=mg(O,G);else{const B=new le(Vo(O,w),G);B.name="vis_"+w.name,B.matrixAutoUpdate=!1,q=[B]}_[E]={meshes:q,meta:w},u("mesh:"+w.name)}}const y=(await Promise.allSettled(Array.from({length:Math.min(g,n.materials.length)},p))).find(E=>E.status==="rejected");if(y)throw y.reason;const M=_.filter(Boolean),D=await r;if(D.error)throw D.error;t&&t(1,"完成");const T=new Ce;T.name="trackVisual";for(const E of M)for(const w of E.meshes)T.add(w);return{manifest:n,track:s,group:T,meshes:M,collisionBuffer:D}}function as(i){const t=new Set;i.root.traverse(e=>{if(e.isMesh){t.add(e.geometry),t.add(e.material);for(const n of Object.values(e.material))n?.isTexture&&t.add(n)}});for(const e of t)e.dispose()}async function vo(i,t,e,n){const s=await ch(`kart/${t}`,(w,H)=>n&&n(w*.7,H)),r=await s.read("manifest.json","json"),a=e||{},o=Math.min(8,i.capabilities.getMaxAnisotropy()),l=new ih,c=r.parts.reduce((w,H)=>w+H.bins.length,0)+r.materials.length;let h=0;const u=w=>{h++,n&&n(.7+h/c*.3,w)},d=new Map;async function f(w,H){if(!w)return null;if(!d.has(w)){const v=s.texture(l,w).then(S=>(S.colorSpace=H?gn:Nn,S.wrapS=hi,S.wrapT=hi,S.anisotropy=o,S.needsUpdate=!0,S));d.set(w,v)}return d.get(w)}const g={};for(const w of r.materials){const H=w.textures||{},v={name:w.name,color:w.color?Number(w.color):16777215,roughness:w.roughness,metalness:w.metalness},S=G=>G&&(G.repeat.set(w.uvRange[0],w.uvRange[1]),G.offset.set(w.uvMin[0],w.uvMin[1]),G),U=a[w.name+".BaseColor"]||H.BaseColor,O=a[w.name+".Normal"]||H.Normal;U&&(v.map=S(await f(U,!0))),O&&(v.normalMap=S(await f(O,!1)),v.normalScale=new It(.85,.85)),w.emissive&&(v.emissive=new ie(16777215),v.emissiveIntensity=w.emissive,v.map&&(v.emissiveMap=v.map)),w.side==="DoubleSide"&&(v.side=Cn),g[w.id]=new On(v),u("kart mat "+w.name)}const _=new Ce;_.name="kartModel";const m=new Ce;m.name="kartBody",_.add(m);let p=null;const x={};for(const w of r.parts){const H=new Ce;H.name=w.name;for(const v of w.bins){const S=await s.read(v.file),U=Vo(S,{...v,name:w.name+"_"+v.material}),O=new le(U,g[v.material]);O.name=w.name+"_"+v.material,H.add(O),u("kart "+w.name)}if(w.name==="body")m.add(H);else if(w.name==="steer")p=new Ce,p.position.fromArray(w.pivot),p.add(H),_.add(p);else if(w.name.startsWith("wheel_")){const v=w.name.slice(6),S=new Ce;S.position.fromArray(w.pivot);const U=new Ce,O=new Ce;U.add(O),O.add(H),S.add(U),_.add(S),x[v]={pivot:S,steerWrap:U,spinWrap:O,front:v[0]==="F"}}}const y=ag(),M=lh(y,r);_.add(y),M(0);const D=new k().fromArray(r.steer.axis).normalize(),T=r.steer.maxDeg*Math.PI/180,E=new fi;return{root:_,modelId:t,camera:r.camera,manifest:r,groundOffsetY:r.groundOffsetY||0,setPose(w,H,v,S,U,O){_.position.set(w,H,v),_.rotation.order="YXZ",_.rotation.set(U,S,O)},update(w,H,v){v!=="cockpit"&&M(w),p&&(E.setFromAxisAngle(D,w*T),p.quaternion.copy(E));for(const S of Object.keys(x)){const U=x[S];U.front&&(U.steerWrap.rotation.y=-w*.45),U.spinWrap.rotation.x=H}y.visible=v!=="cockpit"},setDriverColor(w){y.getObjectByName("helmetLivery").material.color.setHex(w)},setView(w){y.visible=w!=="cockpit"}}}function _g(i){const t=new Zc,e=new ln(32,1,.05,30);t.background=new ie(1252649),t.add(new rh(15397887,13818595,2));for(const[g,_,m,p,x]of[[4,6,3,16774625,3],[-3,3,-4,9882367,4]]){const y=new go(p,x);y.position.set(g,_,m),t.add(y)}const n=new le(new Xs(50,50),new zn({vertexShader:`varying vec2 ground;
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
      }`}));n.rotation.x=-Math.PI/2,t.add(n);let s,r,a,o,l=!0;function c(g){if(s?.id===g.id)return;l=!0;const _=s;_?.model&&(t.remove(_.model.root),as(_.model));const m=s={id:g.id},p=document.getElementById("model-note");p.textContent="装载车辆…",m.promise=vo(i,g.model,g.overrides||{}).then(x=>{if(m.claimed)return x;if(m!==s){as(x);return}return m.model=x,x.setPose(0,x.groundOffsetY,0,0,0,0),x.setView("cockpit"),t.add(x.root),p.textContent="",x}).catch(()=>{m===s&&(p.textContent="预览暂不可用，开始驾驶时重试")})}async function h(g,_){if(s?.id===g.id){const m=s;m.claimed=!0,s=null;const p=await m.promise;if(p)return t.remove(p.root),p}return vo(i,g.model,g.overrides||{},_)}function u(){const g=innerWidth,_=innerHeight,m=g/_;if(!l&&r===s?.model&&g===a&&_===o)return;l=!1,r=s?.model,a=g,o=_;const p=Math.max(1,1.55/m);e.position.set(-2.95*p,1.96*p,3.38*p),e.lookAt(0,.24,0),e.setViewOffset(g,_,-.175*g,0,g,_),i.render(t,e)}const d=new ln(43,1,.04,4e3);function f(g,_,m){const p=innerWidth,x=innerHeight,y=s?.model;if(!l&&r===y&&p===a&&x===o)return;r=y,a=p,o=x,l=!1;const M=_.lane.at(-16),D=_.tangents.at(-16),E=m.groundAt(M.x,M.z,M.y+1)?.y??M.y,w=Math.max(1,1.82*x/p);d.position.set(M.x-2*w,E+.87*w,M.z-2.16*w),d.lookAt(M.x,E+.48,M.z),d.setViewOffset(p,x,-.192*p,-.045*x,p,x),y&&(g.add(y.root),y.setPose(M.x,E+y.groundOffsetY,M.z,Math.atan2(D.x,D.z),0,0),y.setDriverColor(16759332),y.setView("chase")),i.render(g,d),y&&(t.add(y.root),y.setPose(0,y.groundOffsetY,0,0,0,0),y.setView("cockpit"))}return{select:c,take:h,draw:u,drawWelcome:f,invalidate(){l=!0}}}function xg(i,t){const e=document.documentElement,n=()=>document.fullscreenElement||document.webkitFullscreenElement,s=e.requestFullscreen||e.webkitRequestFullscreen,r=document.exitFullscreen||document.webkitExitFullscreen,a=s&&r&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??!0),o=[...document.querySelectorAll("[data-fullscreen]")],l=matchMedia("(pointer: coarse)");let c=!1,h=!1,u=!0;function d(){for(const g of o)g.disabled=!a,g.hidden=!a,g.textContent=a?n()?"退出全屏":"进入全屏":"当前浏览器不支持全屏",g.setAttribute("aria-pressed",String(!!n()));if(!n()&&h){try{screen.orientation.unlock()}catch{}h=!1}requestAnimationFrame(t)}async function f(){if(!(!a||c)){c=!0;try{if(n())u=!1,await r.call(document);else if(await s.call(e),n()&&l.matches&&screen.orientation?.lock)try{await screen.orientation.lock("landscape"),h=!0}catch{}}catch{const g=document.getElementById("display-note");g.textContent="浏览器未允许全屏，可继续窗口驾驶或点击全屏按钮重试",g.hidden=!1,setTimeout(()=>{g.hidden=!0},3200)}finally{c=!1,d()}}}o.forEach(g=>g.addEventListener("click",f)),document.addEventListener("fullscreenchange",d),document.addEventListener("webkitfullscreenchange",d),window.addEventListener("keydown",g=>{g.code!=="KeyF"||g.repeat||g.altKey||g.ctrlKey||g.metaKey||g.target.closest("input,textarea,select,[contenteditable]")||(g.preventDefault(),f())}),document.getElementById("btn-start").addEventListener("click",g=>{u&&l.matches&&g.isTrusted&&!n()&&i.state==="start"&&f()},!0);for(const g of["contextmenu","selectstart","dblclick","gesturestart","gesturechange","touchmove"])document.addEventListener(g,_=>{i.state==="drive"&&_.cancelable&&_.target.closest?.("#app")&&_.preventDefault()},{capture:!0,passive:!1});d()}const Mg=/054c.*(?:05c4|09cc|0ba0|0ce6|0df2)|dualshock|dualsense|playstation|\bps[45]\b/i,Zl=i=>({value:i,pressed:i>.5});function yg(i,t){const{id:e,axes:n,buttons:s,index:r,vibrationActuator:a}=i,o=Mg.test(e)||/^(?:sony )?wireless controller$/i.test(e),l=o?"PS 手柄":"手柄";if(i.mapping==="standard")return{name:l,axes:n,buttons:s,index:r,vibrationActuator:a};if(!o||s.length<14||n.length<6)return null;const c=[s[1],s[2],s[0],s[3],...s.slice(4,12)];for(const d of[6,7]){const f=n[d-3];(f<0||f>0||s[d].pressed)&&(t[d]=!0),Number.isFinite(f)&&t[d]&&(c[d]=Zl(Math.max(0,Math.min(1,(f+1)/2))))}const h=n[9]??n[6],u=Math.round((h+1)*3.5);for(const d of[[7,0,1],[3,4,5],[5,6,7],[1,2,3]])c.push(Zl(Number(Math.abs((h+1)*3.5-u)<.1&&d.includes(u))));return{name:"PS 手柄 · 兼容模式",axes:n,buttons:c,index:r,vibrationActuator:a}}let Jl,jl=new Map;function Sg(i){const t=new Map;let e,n,s,r,a;for(const l of i){if(!l?.connected)continue;const c=l.index+"|"+l.id,h=jl.get(c),u=h?.ready||[],d=yg(l,u);if(!d){a??(a=l.id);continue}const f=d.buttons.slice(0,16).reduce((_,m,p)=>m.pressed?_|1<<p:_,0),g=Math.max(Math.abs(d.axes[0]||0),Math.abs(d.axes[1]||0),d.buttons[6]?.value||0,d.buttons[7]?.value||0);t.set(c,{mask:f,motion:g,ready:u}),d.edges=f&~(h?.mask||0),d.key=c,n??(n=d),c===Jl&&(e=d),d.edges&&(s=d),g>.18&&!(h?.motion>.18)&&(r=d)}jl=t;const o=s||r||e||n;return Jl=o?.key,{pad:o,unknown:a}}const we={telemetry:0,brakePoints:1,racingLine:1,shadows:1,aggregate:1,magnetic:0,dead:12,curve:140,time:420,speed:15,gas:100,brake:100,rumble:65},Wo=[["magnetic","磁轴键盘",0,1,1,""],["telemetry","遥测记录",0,1,1,""],["brakePoints","刹车点",0,1,1,""],["racingLine","走线分析",0,1,1,""],["shadows","动态阴影",0,1,1,""],["aggregate","沥青颗粒",0,1,1,""],["dead","摇杆死区",0,40,1,"%"],["curve","转向曲线",100,250,5,""],["speed","高速柔化",0,50,5,"%"],["gas","油门曲线",50,200,5,""],["brake","刹车曲线",50,200,5,""],["rumble","震动强度",0,100,5,"%"],["time","键盘打满",140,800,10," ms"]],hh="nk.controls.v1";try{const i=JSON.parse(localStorage.getItem(hh));for(const[t,,e,n]of Wo)Number.isFinite(i?.[t])&&i[t]>=e&&i[t]<=n&&(we[t]=i[t])}catch{}const bg=['<aside class="magnetic-help"><strong>磁轴键盘设置须知</strong>',"<br>先在键盘驱动中启用 Xbox 模拟手柄（XInput）。仅开启快速触发无法读取行程。","<br>W → RT（油门）　S → LT（刹车）<br>A / D → 左摇杆向左 / 向右","<br>开启后按行程线性控制，忽略普通 WASD 和手柄曲线、死区及高速柔化。方向键仍可用。","<br>轻按按键查看上方百分比。无响应时请断开其他手柄并检查映射。换回普通键盘或手柄时请关闭此项。</aside>"].join(""),qs=[];function uh(){for(const i of qs)for(const[t,,,e,,n]of Wo){const s=i.querySelector("."+t);s.value=we[t],s.nextElementSibling.textContent=e===1?we[t]?"开":"关":n?we[t]+n:(we[t]/100).toFixed(2)}}for(const i of["#ctl-tabs","#ctl-tabs-pause"]){const t=document.createElement("details"),e=document.querySelector(i),n=e.closest(".card");if(t.className="tune",t.innerHTML='<summary><b>操控设置</b><span></span></summary><div class="tune-grid"><section class="adjust"><h2>操控设置</h2><div class="live"></div>'+Wo.map(([s,r,a,o,l])=>"<label>"+r+'<input type="range" class="'+s+'" min="'+a+'" max="'+o+'" step="'+l+'"><output></output></label>'+(s==="magnetic"?bg:"")).join("")+'<p>左右调节，A / × 确认，B / ○ 撤销或返回。曲线越大，前段越柔和。</p></section><section class="manual"><h3>触屏</h3><p>左侧转向，点按右侧推杆选择开度，顶部满格，上下滑动微调，松开回位。</p><h3>手柄</h3><p>左摇杆转向 · RT 油门 · LT 刹车<br>X 复位 · Y 视角 · Start 暂停</p><h3>PS4 / PS5 手柄</h3><p>× 确认 · ○ 返回 · Options 发车或暂停<br>左摇杆转向 · R2 油门 · L2 刹车<br>□ 复位 · △ 视角。连接后按 × 激活，多手柄可按键切换。</p><h3>键盘</h3><p>W / S 油门和刹车 · A / D 转向<br>R 复位 · C 视角 · M 音效 · Esc 暂停</p><h3>遥测与复盘</h3><p>开启遥测记录后，暂停可查看走线、点击刹车点放大或导出 CSV。仅保留当前和上一段，关闭记录或返回发车格会清空。刹车点与走线开关只影响显示。</p><h3>计时规则</h3><p>通过起终点开表，按序过三道计时门。四轮出界超过 0.3 秒、逆行或漏门会使本圈无效。</p></section></div>',e.after(t),i==="#ctl-tabs"){const s=document.getElementById("open-tune");s.onclick=()=>{t.open=!0,t.querySelector("summary").focus()},t.addEventListener("toggle",()=>{!t.open&&s.getClientRects().length&&(s.focus({preventScroll:!0}),Ie&&t.contains(Ie)&&ri(s))})}t.querySelector("h3").after(e),i==="#ctl-tabs-pause"&&t.querySelector(".manual").append(document.getElementById("btn-clear")),t.addEventListener("toggle",()=>{t.querySelector("summary b").textContent=t.open?"← 返回":"操控设置",n.scrollTop=0,qn=null}),qs.push(t),t.oninput=s=>{we[s.target.classList[0]]=s.target.valueAsNumber,uh();try{localStorage.setItem(hh,JSON.stringify(we))}catch{}},t.onkeydown=s=>{s.key.startsWith("Arrow")&&s.stopPropagation()}}uh();function Rr(){for(const i of qs)i.open=!1;qn=null}window.addEventListener("keydown",i=>{if(!qs.find(e=>e.open)){i.code==="Enter"&&i.target.matches("summary,button:focus-visible")&&i.stopImmediatePropagation();return}i.code==="Escape"&&(Rr(),i.preventDefault()),i.code!=="KeyF"&&i.stopImmediatePropagation()},!0);let In=0,ns=0,_o=0,xo=0;function Eg(i){return we.magnetic&&/^Key[WASD]$/.test(i)}function wg(){In=0}function Tg(i,t,e,n){const s=t.state;let r,a,o=!0;try{o=!!navigator.getGamepads,o&&document.hasFocus()&&({pad:r,unknown:a}=Sg(navigator.getGamepads()))}catch{o=!1}const l=Math.max(-1,Math.min(1,r?.axes[0]||0)),c=we.magnetic?0:we.dead/100;if(ns=Math.sign(l)*Math.pow(Math.max(0,Math.abs(l)-c)/(1-c),we.magnetic?1:we.curve/100),we.magnetic||(ns*=1-we.speed/100*Math.min(1,Math.max(0,(n-45)/65))*(1-Math.abs(ns))),_o=(r?.buttons[7]?.value||0)**(we.magnetic?1:we.gas/100),xo=(r?.buttons[6]?.value||0)**(we.magnetic?1:we.brake/100),dh=r?.edges||0,Nr=r?.vibrationActuator,(!r||s!=="paused"&&s!=="start"||Ri(9))&&(Ie&&ri(null),Mo=null,qn=null,Cr=0),s==="welcome"){Ri(0)&&i.emit("welcome");return}if(Ri(9)?i.emit(s==="start"?"confirm":"pause"):s==="drive"?(Ri(3)&&i.emit("camera"),Ri(2)&&i.emit("reset")):r&&(s==="start"||s==="paused")&&Rg(r,s,i,t,e),s==="start"||s==="paused"){const h=u=>Math.round(u*100)+"%";for(const u of qs){if(!u.getClientRects().length)continue;const d=u.querySelector("summary span"),f=r?r.name+(Nr?.playEffect?" · 支持震动":" · 已连接"):a?"未识别布局 · "+a.slice(0,32):o?"按手柄 A / × 激活":"浏览器未提供手柄接口";d.textContent!==f&&(d.textContent=f),u.open&&(u.querySelector(".live").textContent=r?"摇杆 "+h(l)+" → 转向 "+h(ns)+"　油门 "+h(_o)+"　刹车 "+h(xo):we.magnetic?"未检测到标准手柄，请检查键盘映射":f)}}}function Ag(i,t){const e=i.keys,n=Number(e.has("KeyD")||e.has("ArrowRight"))-Number(e.has("KeyA")||e.has("ArrowLeft"));let s=t;In*n<0&&(s=Math.max(0,t-Math.abs(In)*.16),In=Math.sign(In)*Math.max(0,Math.abs(In)-t/.16));const r=s/(n?we.time/1e3:.16);In+=Math.max(-r,Math.min(r,n-In));const a=i.wheel.steer+i.tiltSteer,o=n||In?In:Math.abs(a)>Math.abs(ns)?a:ns;return{steer:Math.max(-1,Math.min(1,o)),throttle:Math.max(i.throttle,_o),brake:Math.max(i.brake,xo)}}let Ie,Mo,Cr=0,Ql=0,qn;function ri(i){Ie?.classList.remove("pad-focus"),Ie=i,i&&(i.classList.add("pad-focus"),i.scrollIntoView({block:"nearest",inline:"nearest"}))}function Rg(i,t,e,n,s){const r=document.getElementById(t==="start"?"start":"pause"),a=r.querySelector("details[open] summary")||r.querySelector(t==="start"?"#btn-start":"#btn-resume"),o=()=>[...r.querySelectorAll("button:enabled,summary,input[type=range]")].filter(m=>m.getClientRects().length&&(m.tagName==="SUMMARY"||!m.closest("details:not([open])")));(Mo!==t||!Ie?.isConnected||!Ie.getClientRects().length||Ie.tagName!=="SUMMARY"&&Ie.closest("details:not([open])"))&&(ri(a),Mo=t);const l=m=>i.buttons[m]?.pressed,c=i.axes[0]||0,h=i.axes[1]||0,u=l(12)?-1:l(13)?1:l(14)?-2:l(15)?2:Math.max(Math.abs(c),Math.abs(h))<.58?0:Math.abs(c)>Math.abs(h)?2*Math.sign(c):Math.sign(h),d=performance.now(),f=u&&(u!==Cr||d>=Ql);if(f&&(Ql=d+(u===Cr?110:370)),Cr=u,!Ie)return;const g=Ie.type==="range",_=()=>Ie.dispatchEvent(new Event("input",{bubbles:!0}));if(Ri(1)){if(n.clearArmed){s();return}if(qn){Ie.value=qn.value,_(),qn=null;return}const m=r.querySelector("details[open]");m?(m.open=!1,ri(m.querySelector("summary"))):t==="paused"?e.emit("pause"):ri(a)}else if(Ri(0))if(qn=null,g)ri(Ie);else{const m=Ie.dataset.vehicle;Ie.click(),m&&ri(o().find(p=>p.dataset.vehicle===m))}else if(f)if(g&&Math.abs(u)===2)qn??(qn={value:Ie.value}),u>0?Ie.stepUp():Ie.stepDown(),_();else{s(),qn=null;const m=o(),p=m.indexOf(Ie);ri(m[(p+Math.sign(u)+m.length)%m.length])}}let dh=0,Nr,tc=0;const Ri=i=>dh&1<<i;function Cg(i,t){const e=performance.now();if(!Nr?.playEffect||!we.rumble)return;const n=t.find(o=>o.type==="wall")?.impact||0;if(!n&&e<tc)return;const s=we.rumble/100,r=Math.min(1,n/9+i.kerb*.56)*s,a=Math.min(1,i.kerb+i.slip*.65+Math.abs(i.bump)*12)*s;if(!(r+a<.035)){tc=e+55;try{Nr.playEffect("dual-rumble",{duration:n?135:65,startDelay:0,strongMagnitude:r,weakMagnitude:a})?.catch(()=>{})}catch{}}}const ce={trackId:"nanning_kart_v8.2.0",storageKey:"nk_ta_v1:nanning_kart_v8.2.0:phys3",physicsHz:240,maxFrameDt:.05,kart:{mass:145,wheelbase:1.05,trackWidth:1.3,wheelRadius:.139,gears:[4.149,3.5,3.1,2.7,2.149,1.8],finalDrive:2.7,reverseRatio:-2.298,torqueLut:[[0,0],[1e3,5],[6e3,11],[8500,15],[10500,17],[12e3,18],[13200,20],[14400,14],[15700,6],[16500,5]],idleRpm:3e3,launchRpm:8e3,limiterRpm:14e3,shiftUpRpm:13400,shiftDownRpm:9500,downshiftCoastRpm:8e3,shiftUpTime:.13,shiftDownTime:.14,driveEfficiency:.92,coastTorqueRef:4,coastRpmRef:12500,tractionAccel:11,cdA:.715,airDensity:1.2,crr:.015,brakeDecel:8.4,latGripAccel:14.8,steerAssist:.95,maxSteer:28*Math.PI/180,steerBuildRate:7.5,steerReturnRate:10,reverseMaxSpeed:8/3.6,reverseAccel:2.5,reverseHoldTime:.35,bodyRadius:.42,bodyCircleOffset:.45},spawnMatrix:"AC_HOTLAP_START_0",gateKeys:["AC_TIME_0","AC_TIME_1","AC_TIME_2"],surfaces:{ROAD:{key:"ROAD",friction:.99,damping:.003,valid:!0,drivable:!0},CONCRETE:{key:"CONCRETE",friction:.96,damping:.005,valid:!0,drivable:!0},PIT:{key:"PIT",friction:.96,damping:.005,valid:!0,drivable:!0,pitLane:!0},KERB:{key:"KERB",friction:.97,damping:.015,valid:!1,drivable:!0,rumble:!0},RUMBLE:{key:"RUMBLE",friction:.93,damping:.007,valid:!1,drivable:!0,rumble:!0},GRASS:{key:"GRASS",friction:.67,damping:.065,valid:!1,drivable:!0,rough:!0},RUNOFF:{key:"RUNOFF",friction:.88,damping:.014,valid:!1,drivable:!0,rough:!0},WALL:{key:"WALL",friction:.5,damping:0,valid:!1,drivable:!1,solid:!0}}},Kt=(i,t,e)=>i<t?t:i>e?e:i;function Lg(i,t=ce.kart.torqueLut){if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<=t[e][0]){const[n,s]=t[e-1],[r,a]=t[e];return s+(a-s)*(i-n)/(r-n)}return t[t.length-1][1]}const fn=4;function Pg(i,t){const e=t.meshes,n=new Map,s=[],r=Y=>{let ut=n.get(Y);return ut===void 0&&(ut=s.length,n.set(Y,ut),s.push(Y)),ut};let a=0,o=0;for(const Y of e)a+=Y.vertexCount,o+=Y.indexCount;const l=o/3,c=new Uint8Array(l);let h=0;for(const Y of e){const ut=Y.indexCount/3;c.fill(r(Y.surface),h,h+ut),h+=ut}const u=Dg(i,t,a,o);let d,f;if(u)({positions:d,indices:f}=u);else{d=new Float32Array(a*3),f=new Uint32Array(o);let Y=0,ut=0;for(const at of e){const pt=new Float32Array(i,at.vertexOffset,at.vertexCount*3);d.set(pt,Y*3);const gt=new Uint16Array(i,at.indexOffset,at.indexCount);for(let wt=0;wt<at.indexCount;wt++)f[ut+wt]=gt[wt]+Y;Y+=at.vertexCount,ut+=at.indexCount}}let g=1/0,_=-1/0,m=1/0,p=-1/0,x=1/0,y=-1/0;for(let Y=0;Y<d.length;Y+=3){const ut=d[Y],at=d[Y+1],pt=d[Y+2];ut<g&&(g=ut),ut>_&&(_=ut),pt<m&&(m=pt),pt>p&&(p=pt),at<x&&(x=at),at>y&&(y=at)}const M=Math.floor(g)-2,D=Math.floor(m)-2,T=Math.ceil((_-M+2)/fn),E=Math.ceil((p-D+2)/fn),w=T*E,H=new Uint32Array(w),v=new Uint16Array(l*4),S=new Uint8Array(l),U=new Uint8Array(l);for(let Y=0;Y<l;Y++)U[Y]=c[Y];const O=new Set,G=n.get("CONCRETE"),q=n.get("WALL");G!==void 0&&O.add(G),q!==void 0&&O.add(q);let B=0;for(let Y=0;Y<l;Y++){const ut=f[Y*3]*3,at=f[Y*3+1]*3,pt=f[Y*3+2]*3,gt=d[ut],wt=d[ut+2],Xt=d[at],Ft=d[at+2],F=d[pt],ne=d[pt+2];let qt=gt<Xt?gt<F?gt:F:Xt<F?Xt:F,Qt=gt>Xt?gt>F?gt:F:Xt>F?Xt:F,Bt=wt<Ft?wt<ne?wt:ne:Ft<ne?Ft:ne,ae=wt>Ft?wt>ne?wt:ne:Ft>ne?Ft:ne,Tt=Math.floor((qt-M)/fn),C=Math.floor((Qt-M)/fn),b=Math.floor((Bt-D)/fn),K=Math.floor((ae-D)/fn);Tt<0&&(Tt=0),b<0&&(b=0),C>=T&&(C=T-1),K>=E&&(K=E-1),C<Tt&&(C=Tt),K<b&&(K=b),v[Y*4]=Tt,v[Y*4+1]=C,v[Y*4+2]=b,v[Y*4+3]=K;for(let it=b;it<=K;it++){const rt=it*T;for(let nt=Tt;nt<=C;nt++)H[rt+nt]++}if(B+=(C-Tt+1)*(K-b+1),O.has(c[Y])){const it=d[ut+1],rt=d[at+1],nt=d[pt+1],Ct=Xt-gt,vt=rt-it,yt=Ft-wt,$t=F-gt,ht=nt-it,St=ne-wt,Ut=vt*St-yt*ht,Pt=yt*$t-Ct*St,xt=Ct*ht-vt*$t,Zt=Math.hypot(Ut,Pt,xt);Zt>1e-12&&Math.abs(Pt)/Zt<.55&&(S[Y]=1)}}const $=new Uint32Array(w+1);for(let Y=0;Y<w;Y++)$[Y+1]=$[Y]+H[Y];const L=$.slice(),dt=new Uint32Array(B);for(let Y=0;Y<l;Y++){const ut=v[Y*4],at=v[Y*4+1],pt=v[Y*4+2],gt=v[Y*4+3];for(let wt=pt;wt<=gt;wt++){const Xt=wt*T;for(let Ft=ut;Ft<=at;Ft++){const F=Xt+Ft;dt[L[F]++]=Y}}}const J=(Y,ut)=>{let at=Math.floor((Y-M)/fn),pt=Math.floor((ut-D)/fn);return at<0?at=0:at>=T&&(at=T-1),pt<0?pt=0:pt>=E&&(pt=E-1),pt*T+at},lt=n.get("WALL");function Ht(Y,ut,at=1/0){const pt=J(Y,ut),gt=$[pt],wt=$[pt+1];let Xt=-1/0,Ft=-1;for(let kt=gt;kt<wt;kt++){const Vt=dt[kt];if(c[Vt]===lt)continue;const _t=f[Vt*3]*3,Z=f[Vt*3+1]*3,st=f[Vt*3+2]*3,ft=d[_t],Mt=d[_t+2],Jt=d[Z],pe=d[Z+2],he=d[st],te=d[st+2],Ae=(pe-te)*(ft-he)+(he-Jt)*(Mt-te);if(Ae===0)continue;const Be=((pe-te)*(Y-he)+(he-Jt)*(ut-te))/Ae,En=((te-Mt)*(Y-he)+(ft-he)*(ut-te))/Ae,pi=1-Be-En;if(Be<-.002||En<-.002||pi<-.002)continue;const ue=Be*d[_t+1]+En*d[Z+1]+pi*d[st+1];ue<=at&&ue>Xt&&(Xt=ue,Ft=Vt)}if(Ft<0)return null;const F=f[Ft*3]*3,ne=f[Ft*3+1]*3,qt=f[Ft*3+2]*3,Qt=d[F],Bt=d[F+1],ae=d[F+2],Tt=d[ne],C=d[ne+1],b=d[ne+2],K=d[qt],it=d[qt+1],rt=d[qt+2],nt=Tt-Qt,Ct=C-Bt,vt=b-ae,yt=K-Qt,$t=it-Bt,ht=rt-ae;let St=Ct*ht-vt*$t,Ut=vt*yt-nt*ht,Pt=nt*$t-Ct*yt;Ut<0&&(St=-St,Ut=-Ut,Pt=-Pt);const xt=Math.hypot(St,Ut,Pt)||1,Zt=s[c[Ft]];return{y:Xt,nx:St/xt,ny:Ut/xt,nz:Pt/xt,surface:Zt,surfaceId:c[Ft]}}function ee(Y,ut,at){let pt=null,gt=Y,wt=ut;for(let Xt=0;Xt<2;Xt++){let Ft=!1,F=Math.floor((gt-at-M)/fn),ne=Math.floor((gt+at-M)/fn),qt=Math.floor((wt-at-D)/fn),Qt=Math.floor((wt+at-D)/fn);F<0&&(F=0),qt<0&&(qt=0),ne>=T&&(ne=T-1),Qt>=E&&(Qt=E-1);for(let Bt=qt;Bt<=Qt;Bt++){const ae=Bt*T;for(let Tt=F;Tt<=ne;Tt++){const C=ae+Tt,b=$[C],K=$[C+1];for(let it=b;it<K;it++){const rt=dt[it];if(!S[rt])continue;const nt=f[rt*3]*3,Ct=f[rt*3+1]*3,vt=f[rt*3+2]*3,yt=d[nt],$t=d[nt+2],ht=d[Ct],St=d[Ct+2],Ut=d[vt],Pt=d[vt+2];let xt=1/0,Zt=0,kt=0,Vt=ht-yt,z=St-$t,_t=Vt*Vt+z*z,Z=_t>1e-12?((gt-yt)*Vt+(wt-$t)*z)/_t:0;Z=Z<0?0:Z>1?1:Z;let st=yt+Vt*Z,ft=$t+z*Z,Mt=(gt-st)*(gt-st)+(wt-ft)*(wt-ft);if(Mt<xt&&(xt=Mt,Zt=st,kt=ft),Vt=Ut-ht,z=Pt-St,_t=Vt*Vt+z*z,Z=_t>1e-12?((gt-ht)*Vt+(wt-St)*z)/_t:0,Z=Z<0?0:Z>1?1:Z,st=ht+Vt*Z,ft=St+z*Z,Mt=(gt-st)*(gt-st)+(wt-ft)*(wt-ft),Mt<xt&&(xt=Mt,Zt=st,kt=ft),Vt=yt-Ut,z=$t-Pt,_t=Vt*Vt+z*z,Z=_t>1e-12?((gt-Ut)*Vt+(wt-Pt)*z)/_t:0,Z=Z<0?0:Z>1?1:Z,st=Ut+Vt*Z,ft=Pt+z*Z,Mt=(gt-st)*(gt-st)+(wt-ft)*(wt-ft),Mt<xt&&(xt=Mt,Zt=st,kt=ft),xt<at*at){let Jt=Math.sqrt(xt),pe,he;if(Jt>1e-6)pe=(gt-Zt)/Jt,he=(wt-kt)/Jt;else{const Ae=ht-yt,Be=St-$t,En=Math.hypot(Ae,Be)||1;pe=-Be/En,he=Ae/En,Jt=0}const te=at-Jt+.001;gt+=pe*te,wt+=he*te,pt={x:gt,z:wt,nx:pe,nz:he,depth:te,surface:s[c[rt]]},Ft=!0}}}}if(!Ft)break}return pt}const tt={vertices:a,triangles:l,sections:e.length,surfaces:Object.fromEntries(s.map(Y=>[Y,0])),grid:{nx:T,nz:E,cell:fn,registrations:B,wallFaces:S.reduce((Y,ut)=>Y+ut,0)}};for(let Y=0;Y<l;Y++)tt.surfaces[s[c[Y]]]++;return{groundAt:Ht,resolveCircle:ee,stats:tt,bounds:{minX:g,maxX:_,minY:x,maxY:y,minZ:m,maxZ:p},surfaceKeys:s}}function Dg(i,t,e,n){const s=new DataView(i);if(s.getUint32(0,!0)!==826493774)return null;const r=s.getUint32(4,!0),a=s.getUint32(8,!0),o=s.getUint32(12,!0),l=t.collision?.positionScale||1e4,c=new Uint8Array(i),h=16+r*32;if(a!==e||o!==n||h>c.length)throw new Error("NKC1 counts do not match track manifest");const u=new Float32Array(e*3),d=new Uint32Array(n);let f=0,g=0;for(let _=0;_<r;_++){const m=16+_*32,p=s.getFloat32(m,!0),x=s.getFloat32(m+4,!0),y=s.getFloat32(m+8,!0),M=s.getUint32(m+12,!0),D=s.getUint32(m+16,!0);if(f+M>e||g+D>n)throw new Error("Invalid NKC1 group counts");let T=h+s.getUint32(m+20,!0),E=0,w=0,H=0;const v=()=>{let U=0,O=0,G;do{if(T>=c.length)throw new Error("Truncated NKC1 vertex data");G=c[T++],U|=(G&127)<<O,O+=7}while(G&128);return U>>>1^-(U&1)};for(let U=0;U<M;U++){E+=v(),w+=v(),H+=v();const O=(f+U)*3;u[O]=p+E/l,u[O+1]=x+w/l,u[O+2]=y+H/l}T=h+s.getUint32(m+24,!0);let S=0;for(let U=0;U<D;U++)S+=v(),d[g+U]=S+f;f+=M,g+=D}if(f!==e||g!==n)throw new Error("NKC1 groups are incomplete");return{positions:u,indices:d}}function Ig(i){const e=i.routes.fast_lane.map(u=>({x:u[0],y:u[1],z:u[2],s:u[3],id:u[4]})),n=e.length,s=e.map((u,d)=>{const f=e[Math.max(0,d-1)],g=e[Math.min(n-1,d+1)],_=g.x-f.x,m=g.z-f.z,p=Math.hypot(_,m)||1;return{x:_/p,z:m/p}});let r=1/0,a=-1/0,o=1/0,l=-1/0;for(const u of e)u.x<r&&(r=u.x),u.x>a&&(a=u.x),u.z<o&&(o=u.z),u.z>l&&(l=u.z);const c=e[n-1].s;function h(u,d,f=null,g=15){if(f==null){let p=0,x=1/0;for(let y=0;y<n;y++){const M=e[y].x-u,D=e[y].z-d,T=M*M+D*D;T<x&&(x=T,p=y)}return p}let _=f,m=1/0;for(let p=-g;p<=g;p++){const x=((f+p)%n+n)%n,y=e[x].x-u,M=e[x].z-d,D=y*y+M*M;D<m&&(m=D,_=x)}return _}return{lane:e,tangents:s,nearestIndex:h,bounds:{minX:r,maxX:a,minZ:o,maxZ:l},total:c}}const Ug=2,ec=60,nc=180,ic=.5;class Ng{constructor(t,e){this.course=e,this.gates=ce.gateKeys.map((n,s)=>{const r=t.matrices[n+"_L"],a=t.matrices[n+"_R"];if(!r||!a)throw new Error("缺少门线矩阵 "+n);const o={x:r[12],z:r[14]},l={x:a[12],z:a[14]};let c=r[8],h=r[10];const u=Math.hypot(c,h)||1;c/=u,h/=u;const d=l.x-o.x,f=l.z-o.z,g=Math.hypot(d,f),_=e.nearestIndex((o.x+l.x)/2,(o.z+l.z)/2);return{index:s,key:n,L:o,R:l,width:g,gx:d/g,gz:f/g,nx:c,nz:h,nearest:_,s:e.lane[_].s,armed:!1,lastEvent:-1/0,tangentDot:c*e.tangents[_].x+h*e.tangents[_].z}}),this.resetAll()}resetAll(){this.state="runout",this.expected=0,this.lapNo=0,this.lapStart=0,this.sectorStart=0,this.sectors=[],this.invalid=new Set,this.lastLap=null;for(const t of this.gates)t.armed=!1,t.lastEvent=-1/0}resync(t){for(const e of this.gates){const n=(t.x-e.L.x)*e.nx+(t.z-e.L.z)*e.nz;e.armed=n<=-.8,e.lastEvent=-1/0}}addInvalid(t){this.state==="timing"&&this.invalid.add(t)}signedDist(t,e,n){return(e-t.L.x)*t.nx+(n-t.L.z)*t.nz}update(t,e,n,s,r=!1){const a=[],o=e.x-t.x,l=e.z-t.z,c=Math.hypot(o,l),h=Math.max(1,Math.ceil(c/.5));for(let u=0;u<h;u++){const d=u/h,f=(u+1)/h,g=t.x+o*d,_=t.z+l*d,m=t.x+o*f,p=t.z+l*f,x=n+(s-n)*d,y=n+(s-n)*f;for(const M of this.gates){const D=this.signedDist(M,g,_),T=this.signedDist(M,m,p);if(D<=-.8&&(M.armed=!0),D<0&&T>=0){const E=D/(D-T),w=g+(m-g)*E,H=_+(p-_)*E,v=(w-M.L.x)*M.gx+(H-M.L.z)*M.gz;v>=-ic&&v<=M.width+ic?M.armed&&!r&&x-M.lastEvent>=Ug-1e-6&&y>M.lastEvent&&(M.lastEvent=x+(y-x)*E,M.armed=!1,this.handleGate(M,M.lastEvent,a)):M.armed=!1}else T<=-.8&&(M.armed=!0)}}return a}handleGate(t,e,n){const s=t.index;if(s===0){if(this.state==="runout"){this.startLap(e,n);return}this.expected!==0&&this.invalid.add("cut"),this.finishLap(e,n),this.startLap(e,n);return}this.state==="timing"&&(this.expected===s?(this.sectors.push(e-this.sectorStart),this.sectorStart=e,this.expected=(s+1)%3,n.push({type:"sector",gate:s,time:e,sectorMs:Math.round((e-this.lapStart)*1e3)})):(this.invalid.add("cut"),this.expected=(s+1)%3))}startLap(t,e){this.state="timing",this.lapNo+=1,this.lapStart=t,this.sectorStart=t,this.sectors=[],this.invalid=new Set,this.expected=1,e.push({type:"lapStart",lapNo:this.lapNo,time:t})}finishLap(t,e){const n=t-this.lapStart,s=[...this.invalid],r=s.length===0&&n>=ec&&n<=nc;s.length===0&&(n<ec||n>nc)&&s.push("time");const a=this.sectors.slice();this.state==="timing"&&a.push(t-this.sectorStart);const o={type:"lap",lapNo:this.lapNo,lapTimeMs:Math.round(n*1e3),valid:r,reasons:s,sectorsMs:a.map(l=>Math.round(l*1e3)),time:t};this.lastLap=o,e.push(o)}snapshot(t){const e=this.state==="timing";return{state:this.state,lapNo:this.lapNo,timing:e,currentMs:e?Math.max(0,Math.round((t-this.lapStart)*1e3)):0,sectorMs:e?Math.max(0,Math.round((t-this.sectorStart)*1e3)):0,sectors:this.sectors.slice(),invalidReasons:[...this.invalid],lastLap:this.lastLap,expected:this.expected}}}function sc(i){i.tireLoad=i.kerb=i.bump=i.slip=i.travel=i.kerbLoad=0,i.frontGrip=i.rearGrip=1,i.wheelHits=[]}function Fg(i,t,e,n){const s=i.wheelHits,r=Math.abs(i.speed);let a=0;for(let d=0;d<4;d++){const f=d%2?-.52:.52,g=d<2?.48:-.48;s[d]=i.world.groundAt(i.pos.x+e*f+t*g,i.pos.z-t*f+e*g,i.pos.y+.8),ce.surfaces[s[d]?.surface]?.rumble&&a++}i.travel+=r*n;const o=Math.min(1,r/16);i.kerbLoad=a/4,i.kerb=Math.sqrt(i.kerbLoad)*o;function l(d){const f=ce.surfaces[d?.surface];return f?.drivable?f.friction/.99*(f.rumble?.81-.22*o:1):.25}i.frontGrip=(l(s[0])+l(s[1]))/2,i.rearGrip=(l(s[2])+l(s[3]))/2;const c=i.travel,u=o*(.0025*Math.sin(c*2.7)+.0015*Math.sin(c*5.1))+i.kerb*(.017*Math.sin(c*6.8)+.009);i.bump+=(u-i.bump)*Math.min(1,n*85)}function Og(i,t,e,n){const[s,r,a,o]=i.wheelHits;if(!s||!r||!a||!o)return t;const l=(s.y+r.y+a.y+o.y)/4;if(Math.abs(l-t.y)>.18)return t;const c=Kt((s.y+a.y-r.y-o.y)/2.08,-.25,.25),h=Kt((s.y+r.y-a.y-o.y)/1.92,-.25,.25),u=1/Math.hypot(c,1,h);return{y:l,nx:-(c*n+h*e)*u,ny:u,nz:(c*e-h*n)*u,surface:t.surface}}function zg(i,t,e,n,s,r){const a=ce.kart,o=Math.abs(t),l=a.wheelbase/2,c=Kt(n*.006,-.06,.09),h=a.latGripAccel*i.frontGrip*(1-c)*(1-.15*s**2),u=a.latGripAccel*i.rearGrip*(1+c)*(1-.045*s**2-.1*Math.max(0,n/11)**2),d=Kt(s*3,0,1),f=a.latGripAccel+d*(Math.min(h,u,a.latGripAccel)*.96-a.latGripAccel),g=-i.steer*Math.min(a.maxSteer,Math.atan(a.wheelbase*f*a.steerAssist/Math.max(t*t,2.25))),_=o>.12?t*Math.tan(g)/a.wheelbase:0,m=Kt((t-2)/3,0,1),p=t*Math.tan(g)-e-l*i.yawRate,x=l*i.yawRate-e,y=Kt(48*p,-h,h),M=Kt(48*x,-u,u);i.cornerDrag=m*Math.max(0,y*Math.tan(g))*.5,i.tireLoad=m*Math.max(Math.abs(y)/Math.max(h,.01),Math.abs(M)/Math.max(u,.01));const D=(y-M)*l/(2*.31)+d*9*(_-i.yawRate),T=1.26*a.latGripAccel/Math.max(o,4);i.yawRate=Kt(i.yawRate+r*(m*D+(1-m)*30*(_-i.yawRate)),-T,T),i.slip=m*Kt((Math.max(Math.abs(p),Math.abs(x))-.32)*1.3,0,1);const E=Kt(-e/r,-u,u);return e+r*(m*(y+M)/2+(1-m)*E)}const Sa=9.81,rc=60/(2*Math.PI);class Bg{constructor(t){this.brakePressure=0,this.world=t,sc(this),this.pos={x:0,y:0,z:0},this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.surface="ROAD",this.normal={x:0,y:1,z:0},this.grounded=!0,this.contacts=0,this.lastWallHit=null,this.airTime=0,this.gear=1,this.rpm=ce.kart.idleRpm,this.shiftTimer=0,this.shiftTotal=0,this.shiftTarget=1,this.reverseHold=0,this.shiftCount=0,this.limiterHits=0,this._driveFactor=0}placeAt(t,e,n,s=null){this.brakePressure=0,sc(this),this.pos.x=t,this.pos.z=e,this.yaw=n,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.gear=1,this.rpm=ce.kart.idleRpm,this.shiftTimer=0,this.shiftTarget=1,this.reverseHold=0;const r=s!==null?s+2:500,a=this.world.groundAt(t,e,r)||this.world.groundAt(t,e,500);a?(this.pos.y=a.y,this.normal={x:a.nx,y:a.ny,z:a.nz},this.surface=a.surface,this.grounded=!0,this.airTime=0):this.grounded=!1}get speed(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}get speedKmh(){return Math.abs(this.speed)*3.6}get gearLabel(){return this.gear<0?"R":String(this.gear)}_beginShift(t,e,n,s){return this.shiftTimer>0?!1:(this.shiftTarget=t,this.shiftTimer=e,this.shiftTotal=e,this.shiftCount++,s.push({type:"shift",dir:n,from:this.gear,to:t}),!0)}step(t,e){const n=ce.kart,s=[],r=Kt(e.steer,-1,1),a=r-this.steer,l=(Math.abs(r)>Math.abs(this.steer)?n.steerBuildRate:n.steerReturnRate)*t;this.steer+=Math.abs(a)<=l?a:Math.sign(a)*l;const c=Math.sin(this.yaw),h=Math.cos(this.yaw);let u=this.vx*c+this.vz*h,d=this.vx*h-this.vz*c;const f=ce.surfaces[this.surface]||ce.surfaces.ROAD,g=f.friction/.99;Fg(this,c,h,t);let _=1;f.key==="GRASS"?_=7:f.key==="RUNOFF"?_=2.2:(f.key==="KERB"||f.key==="RUMBLE")&&(_=1.15);const m=n.crr*_,p=Kt(e.throttle,0,1),x=Kt(e.brake,0,1);this.brakePressure=Math.min(x,this.brakePressure+t/.14);const y=this.brakePressure;let M=0;if(this.gear<0?p>.05&&u>-.4&&(this.gear=1,this.shiftTimer=0,this.reverseHold=0,this.rpm=n.idleRpm):u<.35&&y>.3&&p<.05?(this.reverseHold+=t,this.reverseHold>=n.reverseHoldTime&&(this.gear=-1,this.shiftTimer=0,this.reverseHold=0,s.push({type:"shift",dir:"reverse",from:1,to:-1}))):this.reverseHold=0,this.gear<0){this.shiftTimer=0,y>.02&&u>-n.reverseMaxSpeed&&(M-=y*n.reverseAccel);const O=Math.abs(u)/n.wheelRadius*Math.abs(n.reverseRatio)*n.finalDrive*rc;this.rpm=Kt(Math.max(O,n.idleRpm),0,n.limiterRpm+400),this._driveFactor=y>.02?.5:0}else{this.shiftTimer>0&&(this.shiftTimer-=t,this.shiftTimer<=0&&(this.shiftTimer=0,this.gear=this.shiftTarget,s.push({type:"gear",gear:this.gear})));const O=n.gears[this.gear-1],G=Math.abs(u)/n.wheelRadius*O*n.finalDrive*rc;if(this.shiftTimer<=0&&u>.8){if(G>=n.shiftUpRpm&&this.gear<n.gears.length&&p>.05)this._beginShift(this.gear+1,n.shiftUpTime,"up",s);else if(this.gear>1){const q=p>.05?n.shiftDownRpm:n.downshiftCoastRpm;G<q&&this._beginShift(this.gear-1,n.shiftDownTime,"down",s)}}if(this.shiftTimer<=0){const q=Math.max(G,n.launchRpm);if(p>0&&u>=-.3&&q<n.limiterRpm){const B=Lg(q);let $=p*B*O*n.finalDrive/n.wheelRadius*n.driveEfficiency/n.mass;const L=f.drivable?g:g*.55,dt=n.tractionAccel*Math.min(L,this.rearGrip);$>dt&&($=dt),M+=$}else q>=n.limiterRpm&&p>.05&&this.limiterHits++;if(p<.02&&u>.4){const B=n.coastTorqueRef*(.35+Math.min(1,G/n.coastRpmRef));M-=(1-.75*y)*(B*O*n.finalDrive)/n.wheelRadius/n.mass}this.rpm=Kt(Math.max(G,p>.05?n.launchRpm:n.idleRpm),0,n.limiterRpm+400),this._driveFactor=p>.05?1:0}else this.rpm=Kt(this.rpm-9e3*t,n.idleRpm,n.limiterRpm),this._driveFactor=0;y>0&&u>.05&&(M-=y*n.brakeDecel*(f.drivable?1:.55))}const D=.5*n.airDensity*n.cdA*u*Math.abs(u)/n.mass;let T=0;Math.abs(u)>.05?T=Math.sign(u)*m*Sa:p<.02&&y<.02&&(u=0),M-=D+T+Math.sign(u)*this.kerbLoad*Math.min(4,Math.abs(u)*.19),p<.02&&y<.02&&Math.abs(u)<4&&(M-=Math.sign(u)*2.4*(1-Math.abs(u)/4));const E=u;u+=M*t,this.gear>0&&y>0&&p<.05&&E>0&&u<0&&(u=0),this.gear<0&&u<-n.reverseMaxSpeed&&(u=-n.reverseMaxSpeed),p<.02&&y<.02&&Math.abs(u)<.22&&(u=0),d=zg(this,u,d,M,y,t),u-=this.cornerDrag*t,this.vx=u*c+d*h,this.vz=u*h-d*c,this.yaw+=this.yawRate*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t;const w=Math.sin(this.yaw),H=Math.cos(this.yaw);let v=null;for(const O of[n.bodyCircleOffset,-n.bodyCircleOffset]){const G=this.pos.x+w*O,q=this.pos.z+H*O,B=this.world.resolveCircle(G,q,n.bodyRadius);if(B){this.pos.x+=B.x-G,this.pos.z+=B.z-q;const $=this.vx*B.nx+this.vz*B.nz;if($<0){const L=-$;this.vx-=1.12*$*B.nx,this.vz-=1.12*$*B.nz,this.vx*=.965,this.vz*=.965,v={nx:B.nx,nz:B.nz,depth:B.depth,impact:L,surface:B.surface}}}}v&&(this.contacts++,this.yawRate*=.55,v.impact>1.2&&(s.push({type:"wall",...v}),this.lastWallHit=v));const S=this.world.groundAt(this.pos.x,this.pos.z,this.pos.y+.9),U=S&&Og(this,S,c,h);if(U){const O=U.y-this.pos.y,G=(1.5+Math.abs(u)*.22)*t;this.pos.y+=Math.abs(O)<=G?O:Math.sign(O)*G,this.normal.x+=(U.nx-this.normal.x)*Math.min(1,12*t),this.normal.y+=(U.ny-this.normal.y)*Math.min(1,12*t),this.normal.z+=(U.nz-this.normal.z)*Math.min(1,12*t);const q=Math.hypot(this.normal.x,this.normal.y,this.normal.z)||1;this.normal.x/=q,this.normal.y/=q,this.normal.z/=q,this.surface=U.surface,this.grounded=!0,this.airTime=0,this.vx+=Sa*this.normal.y*this.normal.x*t,this.vz+=Sa*this.normal.y*this.normal.z*t}else this.grounded=!1,this.airTime+=t;return s}}const kg={radius:.58,offset:.36,hitMargin:.18,maxPush:.1,restitution:.3,friction:.06,yawKick:.5,maxYawKick:2.4,maxYawNudge:.05,maxHeightGap:1.6,impulseCooldown:.1,impulseCooldownSteps:24},ac=(i,t,e)=>i<t?t:i>e?e:i;function Hg(i,t,e,n,s,r,a,o,l){let c=null;for(const h of[l.offset,-l.offset]){const u=i+e*h,d=t+n*h;for(const f of[l.offset,-l.offset]){const g=s+a*f,_=r+o*f,m=u-g,p=d-_,x=Math.hypot(m,p);(!c||x<c.d)&&(c={d:x,dx:m,dz:p,cx:(u+g)/2,cz:(d+_)/2})}}return c}function Gg(i,t,e=kg,n=null){const s=[];if(!t||!t.length)return s;const r=e.radius*2,a=r+e.hitMargin+e.offset*2+.5,o=ce.kart.mass*(1.9*1.9+1.3*1.3)/12,l=i._kartBump||(i._kartBump={calls:0,last:new Map});l.calls++;const c=n!=null&&Number.isFinite(n)?n:l.calls;for(const h of t){if(!h||!Number.isFinite(h.x)||!Number.isFinite(h.z)||!Number.isFinite(h.yaw)||h.y!=null&&Number.isFinite(h.y)&&Math.abs(h.y-i.pos.y)>e.maxHeightGap||Math.hypot(h.x-i.pos.x,h.z-i.pos.z)>a)continue;const u=Math.sin(i.yaw),d=Math.cos(i.yaw),f=Math.sin(h.yaw),g=Math.cos(h.yaw),_=Hg(i.pos.x,i.pos.z,u,d,h.x,h.z,f,g,e);if(!_)continue;const m=r-_.d;if(m<=-e.hitMargin)continue;let p=u,x=d;_.d>1e-4&&(p=_.dx/_.d,x=_.dz/_.d);const y=m>0,M=y?Math.min(m,e.maxPush):0;i.pos.x+=p*M,i.pos.z+=x*M;let D=h.vx,T=h.vz;if(!Number.isFinite(D)||!Number.isFinite(T)){const L=Math.max(0,Number(h.kmh)||0)/3.6;D=f*L,T=g*L}const E=i.vx-D,w=i.vz-T,H=E*p+w*x;let v=0,S=0,U=!1;if(H<0){v=-H;const L=l.last.get(h.id);if(!(L!=null&&(n!=null&&Number.isFinite(n)?c-L<e.impulseCooldown:c-L<e.impulseCooldownSteps))){S=-(1+e.restitution)*H*.5,i.vx+=S*p,i.vz+=S*x;const J=-x,lt=p,Ht=E*J+w*lt;i.vx-=J*Ht*e.friction,i.vz-=lt*Ht*e.friction,l.last.set(h.id,c),U=!0}}if(!y&&v<=0)continue;const O=_.cx-i.pos.x,G=_.cz-i.pos.z,q=v>0?S:M*30,B=G*q*p-O*q*x,$=ac(B*ce.kart.mass/o*e.yawKick,-e.maxYawKick,e.maxYawKick);i.yawRate+=$,i.yaw+=ac($*.02,-e.maxYawNudge,e.maxYawNudge),s.push({type:"kart",id:h.id,impact:v,nx:p,nz:x,depth:m,overlapping:y,applied:U})}return s}function He(i,t=.6,e=.2){return new On({color:i,roughness:t,metalness:e})}function Fe(i,t,e,n,s,r,a,o=0,l=0,c=0){const h=new le(new vn(i,t,e),n);return h.position.set(s,r,a),h.rotation.set(o,l,c),h}function Vg(){const i=new Ce;i.name="kart";const t=He(1579808,.55,.35),e=He(3422788,.5,.55),n=He(16761370,.42,.2),s=He(855568,.92,.02),r=He(789775,.9,.02),a=He(10134189,.32,.85),o=He(15922680,.3,.15),l=He(792096,.1,.6);i.add(Fe(.82,.045,1.72,t,0,.085,0)),i.add(Fe(.08,.07,1.78,e,.28,.125,0)),i.add(Fe(.08,.07,1.78,e,-.28,.125,0));for(const O of[-1,1])i.add(Fe(.17,.15,.86,e,O*.55,.17,-.04)),i.add(Fe(.18,.022,.78,n,O*.55,.252,-.04));i.add(Fe(.56,.11,.42,e,0,.155,.84)),i.add(Fe(.36,.04,.3,n,0,.22,.86));const c=new le(new mn(.032,.032,.96,10),n);c.rotation.z=Math.PI/2,c.position.set(0,.16,1.02),i.add(c);const h=new le(new mn(.036,.036,1.1,10),e);h.rotation.z=Math.PI/2,h.position.set(0,.2,-1),i.add(h),i.add(Fe(.34,.3,.36,a,.26,.3,-.6)),i.add(Fe(.12,.1,.22,t,.44,.38,-.52));const u=new le(new mn(.05,.06,.42,10),a);u.rotation.x=Math.PI/2-.25,u.position.set(.34,.36,-.86),i.add(u),i.add(Fe(.42,.08,.44,r,0,.2,-.3)),i.add(Fe(.42,.52,.07,r,0,.46,-.52,-.22,0,0));const d=new le(new fs(.16,.3,6,12),t);d.position.set(0,.62,-.26),d.rotation.x=-.2,i.add(d);const f=new le(new ui(.148,20,14),o);f.position.set(0,1,-.2),i.add(f);const g=new le(new ui(.152,16,10,0,Math.PI*.9,Math.PI*.32,Math.PI*.26),l);g.position.set(0,1,-.2),g.rotation.y=-Math.PI*.1,i.add(g);const _=Fe(.05,.05,.3,n,0,1.13,-.17);i.add(_);const m=new Ce;m.position.set(0,.78,.18),m.rotation.x=-.6;const p=new le(new Hs(.125,.02,8,20),t);m.add(p);const x=new le(new mn(.035,.035,.05,10),a);x.rotation.x=Math.PI/2,m.add(x),m.add(Fe(.22,.028,.028,n,0,0,0)),i.add(m);const y=[],M=(O,G,q,B,$)=>{const L=new mn(q,q,B,18);L.rotateZ(Math.PI/2);const dt=new le(L,s),J=new mn(q*.55,q*.55,B+.012,12);J.rotateZ(Math.PI/2),dt.add(new le(J,a));const lt=new Ce;lt.position.set(O,q,G),lt.add(dt),i.add(lt),y.push({pivot:lt,mesh:dt,r:q,front:$})};M(.65,.525,.135,.13,!0),M(-.65,.525,.135,.13,!0),M(.66,-.525,.16,.17,!1),M(-.66,-.525,.16,.17,!1);const D=new le(new zo(.95,24),new Po({color:0,transparent:!0,opacity:.3,depthWrite:!1}));D.rotation.x=-Math.PI/2,D.position.y=.025,i.add(D);const T=new Ce;T.name="cockpit";const E=new Ce;E.position.set(0,-.3,-.56),E.rotation.x=-.5;const w=new Ce,H=new le(new Hs(.112,.019,10,28),He(1184792,.62,.25));w.add(H);for(const O of[-1,1]){const G=new le(new fs(.022,.055,4,8),He(1777445,.7,.05));G.rotation.z=Math.PI/2,G.position.set(O*.112,0,0),w.add(G)}w.add(Fe(.21,.022,.02,He(2896184,.4,.65),0,0,0)),w.add(Fe(.022,.1,.02,He(2896184,.4,.65),0,.05,0));const v=new le(new mn(.03,.03,.035,12),He(16761370,.42,.35));v.rotation.x=Math.PI/2,w.add(v),E.add(w),T.add(E);const S=Fe(.96,.1,.6,He(1843238,.6,.3),0,-.68,-1.18,.06,0,0);T.add(S),T.add(Fe(.38,.016,.12,He(16761370,.45,.2),0,-.615,-.99,.06,0,0));const U=Fe(.24,.06,.025,He(790549,.35,.4),0,-.415,-.82,-.5,0,0);T.add(U);for(let O=0;O<5;O++){const G=Fe(.022,.015,.01,He(3093562,.3,.2),-.064+O*.032,-.405,-.806,-.5,0,0);G.name="led"+O,T.add(G)}for(const O of[-1,1]){const G=new le(new mn(.12,.12,.11,16),He(855568,.9,.02));G.geometry.rotateZ(Math.PI/2),G.position.set(O*.62,-.76,-1.26),G.name="frontWheel"+O,T.add(G)}return T.visible=!1,{kart:i,overlay:T,wheels:y,steerWheelSpin:w,cockpitLeds:[0,1,2,3,4].map(O=>T.getObjectByName("led"+O))}}class oc{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.loading=null,this.profile=null}async start(t){if(this.ready){this.resume();return}return this.loading?this.loading:(this.profile=t,this.loading=this._init(t).catch(e=>{console.warn("[audio] init failed",e),this.ready=!1}),this.loading)}async _init(t){const e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("no AudioContext");const n=new e;this.ctx=n;const s=Object.entries(t.files||{}),r={};await Promise.all(s.map(async([c,h])=>{const u=await(await fetch(Go(`./assets/kart/${t.dir}/${h}.ogg`))).arrayBuffer();r[c]=await n.decodeAudioData(u)})),this.buffers=r,this.master=n.createGain(),this.master.gain.value=1e-4,this.master.connect(n.destination),this.loops={};for(const c of["idle","mid","high","off","skid","roll"]){if(!r[c])continue;const h=n.createBufferSource();h.buffer=r[c],h.loop=!0;const u=n.createGain();u.gain.value=0,h.connect(u),u.connect(this.master),h.start(0),this.loops[c]={src:h,g:u}}const a=n.createBuffer(1,n.sampleRate*2,n.sampleRate),o=a.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=Math.random()*2-1;this.scrub=n.createGain(),this.scrub.gain.value=0,this.band=n.createBiquadFilter(),this.band.type="bandpass",this.band.Q.value=1.4;const l=n.createBufferSource();l.loop=!0,l.buffer=a,l.connect(this.band).connect(this.scrub).connect(this.master),l.start(),this.ready=!0,this.resume()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}setMuted(t){this.muted=!!t}_set(t,e,n=.04){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}update(t,e){if(!this.ready||!this.ctx||this.ctx.state!=="running"||!this.profile)return;const n=ce.kart,s=t.rpm,r=e.throttle,a=Math.max(1,n.limiterRpm-n.idleRpm),o=Kt((s-n.idleRpm)/a,0,1.05),l={idle:0,mid:0,high:0};if(o<.3)l.idle=1;else if(o<.45){const S=(o-.3)/.15;l.idle=1-S,l.mid=S}else if(o<.68)l.mid=1;else if(o<.82){const S=(o-.68)/.14;l.mid=1-S,l.high=S}else l.high=1;const c=t.shiftTimer>0?0:Kt(r,0,1),h=this.ctx.currentTime,u=Kt(h-(this.lastMixTime??h),0,.1);this.lastMixTime=h,this.slowLoad=c+((this.slowLoad??0)-c)*Math.exp(-u/.19);const d=Math.max(0,c-this.slowLoad),f=Kt(1-o/.55,0,1),g=c*f*.74;l.idle*=1-g,l.mid+=(1-l.mid)*g;const _=r<.05&&o>.35?.85:t.gear<0?.45:0,m=(.72+.38*c+.14*d)*(1-.5*_),p=this.muted?0:1;this._set(this.master.gain,p*.85,.06);const x=this.profile.refs||{idle:3600,mid:8500,high:12e3,off:1e4};this.loops.idle&&(this._set(this.loops.idle.g.gain,l.idle*.62*m),this._set(this.loops.idle.src.playbackRate,Kt(s/x.idle,.65,1.45),.03)),this.loops.mid&&(this._set(this.loops.mid.g.gain,l.mid*.55*m),this._set(this.loops.mid.src.playbackRate,Kt(s/x.mid+f*(.08*c+.08*d),.68,1.45),.03)),this.loops.high&&(this._set(this.loops.high.g.gain,l.high*.52*m),this._set(this.loops.high.src.playbackRate,Kt(s/x.high,.72,1.3),.03)),this.loops.off&&(this._set(this.loops.off.g.gain,_*.58),this._set(this.loops.off.src.playbackRate,Kt(s/x.off,.65,1.4),.03));const y=Math.abs(t.vx*Math.cos(t.yaw)-t.vz*Math.sin(t.yaw)),M=Kt((t.speedKmh-5)/29,0,1),D=t.gear>0?t.brakePressure:0,T=Math.hypot(t.tireLoad,D*.77),E=M*Kt((T-.25)/.8,0,1),w=Math.max(t.slip,Kt((y-.65)/2.5,0,1)),H=M*Kt(.38*Kt((T-.78)/.32,0,1)+w,0,1);this._set(this.scrub.gain,.14*E+.07*t.kerb,.035),this._set(this.band.frequency,550+M*450+650*w,.05),this.loops.skid&&(this._set(this.loops.skid.g.gain,H*.62),this._set(this.loops.skid.src.playbackRate,Kt(.67+t.speedKmh/220+.23*w,.67,1.45),.05));const v=Kt(t.speedKmh/120,0,1)*.3*(t.surface==="ROAD"?1:.4);this.loops.roll&&(this._set(this.loops.roll.g.gain,v),this._set(this.loops.roll.src.playbackRate,Kt(t.speedKmh/70,.45,1.9),.05))}oneShot(t,e=.5,n=1){if(!this.ready||this.muted||!this.buffers||!this.buffers[t])return;const s=this.ctx,r=s.createBufferSource();r.buffer=this.buffers[t],r.playbackRate.value=n;const a=s.createGain();a.gain.value=e,r.connect(a),a.connect(this.master),r.start()}onShift(t){t.dir==="up"?this.oneShot("up",.5,.95):t.dir==="down"?this.oneShot("down",.45,1):t.dir==="reverse"&&this.oneShot("down",.4,.8)}onWall(t){this.oneShot("down",Kt(t/18,.15,.55),.55)}}const fh=new Set(["KeyW","ArrowUp"]),Wg=new Set(["KeyS","ArrowDown","Space"]),Xg=new Set(["KeyA","ArrowLeft"]),qg=new Set(["KeyD","ArrowRight"]),Yg=new Set([...fh,...Wg,...Xg,...qg]),Kg=85,_r=6,lc="nkv1:controlMode",$g=32,ba=2.5,Zg=16,Jg=1500,jg={gas:9,brake:12},Ea=Math.PI/180;function Qg(i,t,e){const n=i*Ea,s=t*Ea,r=Math.sin(s)*Math.cos(n),a=-Math.sin(n);let o=r,l=a;const c=(Math.round(e)%360+360)%360;return c===90?(o=-a,l=r):c===270?(o=a,l=-r):c===180&&(o=-r,l=-a),Math.atan2(o,Math.max(.25,-l))/Ea}class tv{constructor(){this.keys=new Set,this.analog={gas:{value:0,pointerId:null,startY:0,travel:50,visTravel:80},brake:{value:0,pointerId:null,startY:0,travel:50,visTravel:80}},this.wheel={steer:0,angleDeg:0,dragging:!1,pointerId:null,prevAngle:0,radius:90,maxDeg:Kg},this.controlMode="wheel",this.restoreTilt=!1;try{const t=typeof localStorage<"u"?localStorage.getItem(lc):null;this.restoreTilt=t==="tilt"}catch{}this.hold={gas:{value:0,on:!1,pointerId:null},brake:{value:0,on:!1,pointerId:null}},this.tilt={listening:!1,active:!1,source:"",error:"",rawDeg:0,offset:0,value:0,lastEvent:-1/0,nextProbe:0,needOffset:!0,pending:!1},this.handlers={},this.touchSeen=!1,this.screenAngleOverride=null,this._onOrient=t=>{if(!Number.isFinite(t.beta)||!Number.isFinite(t.gamma)||Math.abs(t.beta)>180||Math.abs(t.gamma)>90)return;const e=typeof window<"u"?window.screen:null,n=this.screenAngleOverride!=null?this.screenAngleOverride:e&&e.orientation&&typeof e.orientation.angle=="number"?e.orientation.angle:typeof window<"u"&&typeof window.orientation=="number"?window.orientation:0;this.tilt.rawDeg=Qg(t.beta,t.gamma,n),this.tilt.lastEvent=performance.now()}}on(t,e){var n;((n=this.handlers)[t]||(n[t]=[])).push(e)}emit(t,e){for(const n of this.handlers[t]||[])n(e)}attach(){document.body.classList.toggle("ctl-tilt",this.controlMode==="tilt"),document.body.classList.toggle("ctl-wheel",this.controlMode!=="tilt"),window.addEventListener("keydown",e=>{const n=e.target;if(n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT"||n.isContentEditable))return;const s=e.code;if(Yg.has(s)){if(e.preventDefault(),!e.repeat){if(Eg(s))return;this.keys.add(s),this.playing||this.maybeStart(s)}return}e.repeat||(s==="KeyR"?(e.preventDefault(),this.emit("reset")):s==="KeyC"?(e.preventDefault(),this.emit("camera")):s==="Escape"||s==="KeyP"?(e.preventDefault(),this.emit("pause")):s==="KeyM"?(e.preventDefault(),this.emit("audio")):s==="Enter"&&(e.preventDefault(),this.emit("confirm")))}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)});const t=()=>{this.keys.clear(),this._releasePush("gas"),this._releasePush("brake"),this._releaseWheel(),this._releaseHold(),this._syncPushes&&this._syncPushes();const e=document.getElementById("wheel-zone");e&&e.classList.remove("grabbing")};window.addEventListener("blur",()=>{t(),this.emit("blur")}),window.addEventListener("orientationchange",t),document.addEventListener("visibilitychange",()=>{document.hidden&&(t(),this.emit("hidden"))}),this._attachTouch(),this.tiltStatus().needsPermission||this._listenTilt()}maybeStart(t){(fh.has(t)||t==="Enter"||t==="Space")&&this.emit("startKey")}setControlMode(t){if(t!=="wheel"&&t!=="tilt"||t==="tilt"&&(!this.tilt.active||this._readTilt(performance.now())===null))return!1;this.restoreTilt=!1;try{localStorage.setItem(lc,t)}catch{}return this.controlMode===t||(this.clear(),this.recalibrate(),this.controlMode=t,document.body.classList.toggle("ctl-tilt",t==="tilt"),document.body.classList.toggle("ctl-wheel",t==="wheel"),this.emit("controlmode",t)),!0}_listenTilt(){this.tilt.listening||(this.tilt.listening=!0,window.addEventListener("deviceorientation",this._onOrient))}async requestTiltPermission(){const t=this.tilt;if(!(t.pending||!this.tiltStatus().needsPermission)){t.pending=!0,this.emit("tilt");try{await window.DeviceOrientationEvent.requestPermission()==="granted"?(t.error="",this._listenTilt()):t.error="未获体感权限"}catch{t.error="体感授权失败"}finally{t.pending=!1,this.emit("tilt")}}}_readTilt(t){const e=this.tilt;if(t-e.lastEvent<Jg)return e.source="sensor",e.rawDeg;const n=window.KartApp;if(n&&typeof n.getTilt=="function")try{const s=n.getTilt();if(Number.isFinite(s)&&Math.abs(s)<=180)return e.source="bridge",e.rawDeg=s,s}catch{}return e.source="",null}recalibrate(){this.tilt.needOffset=!0,this.tilt.value=0}tiltStatus(){const t=this.tilt;return{controlMode:this.controlMode,listening:t.listening,active:t.active,source:t.source,pending:t.pending,error:t.error,needsPermission:!t.listening&&!t.active&&window.isSecureContext&&typeof window.DeviceOrientationEvent?.requestPermission=="function"}}update(t,e=!1){const n=this.tilt,s=performance.now();if(e||(this.restoreTilt=!1),this.controlMode==="tilt"||s>=n.nextProbe){n.nextProbe=s+200;const r=n.source,a=this._readTilt(s);if(r!==n.source&&this.recalibrate(),n.active!==(a!==null)&&(n.active=a!==null,n.active&&this.restoreTilt&&this.setControlMode("tilt"),!n.active&&this.controlMode==="tilt"&&(this.setControlMode("wheel"),this.emit("tiltlost")),this.emit("tilt")),this.controlMode==="tilt"&&a!==null){n.needOffset&&(n.offset=a,n.needOffset=!1);const o=a-n.offset,l=Math.abs(o),c=l<=ba?0:Math.sign(o)*Math.min(1,(l-ba)/($g-ba));n.value+=(c-n.value)*Math.min(1,Zg*t)}}for(const r of["gas","brake"]){const a=this.hold[r];a.value=a.on?Math.min(1,a.value+jg[r]*t):0,this._syncHold(r)}}_releaseWheel(){this.wheel.dragging=!1,this.wheel.pointerId=null,this.wheel.steer=0,this.wheel.angleDeg=0}_releasePush(t){const e=this.analog[t];e&&(e.pointerId=null,e.value=0)}_releaseHold(){for(const t of["gas","brake"]){const e=this.hold[t];e.on=!1,e.pointerId=null,e.value=0,this._syncHold(t)}}_syncHold(t){const e=this._holdEls&&this._holdEls[t];if(!e)return;const n=this.hold[t];if(e.value===n.value&&e.down===n.on)return;e.value=n.value,e.down=n.on;const s=_r+n.value*(e.travel||0);e.el.classList.toggle("pushing",n.on),e.el.setAttribute("aria-valuenow",n.value.toFixed(2)),e.knob.style.bottom=s+"px",e.fill.style.height=s+"px"}_pushTravel(t){const e=this._pushEls&&this._pushEls[t];if(!e)return 80;const n=e.track.clientHeight-e.knob.offsetHeight-_r*2;return Math.max(44,n)}_syncPushes(){if(this._pushEls)for(const t of["gas","brake"]){const e=this._pushEls[t];if(!e)continue;const n=this.analog[t],s=_r+n.value*(n.visTravel||n.travel);e.knob.style.bottom=`${s.toFixed(1)}px`,e.fill.style.height=`${s.toFixed(1)}px`,e.el.setAttribute("aria-valuenow",n.value.toFixed(2)),e.el.classList.toggle("pushing",n.pointerId!==null)}}_attachTouch(){const t=()=>{document.body.classList.contains("touch")||document.body.classList.add("touch"),this.touchSeen||(this.touchSeen=!0,this.emit("touchdetected"))};window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&t()},!0),window.addEventListener("touchstart",t,{capture:!0,passive:!0}),this._pushEls={};for(const n of document.querySelectorAll("[data-push]")){const s=n.dataset.push,r={el:n,track:n.querySelector(".push-track"),knob:n.querySelector(".push-knob"),fill:n.querySelector(".push-fill")};this._pushEls[s]=r;const a=this.analog[s];n.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.pointerType==="touch"&&t(),a.pointerId!==null)return;try{n.setPointerCapture(l.pointerId)}catch{}a.pointerId=l.pointerId;const c=r.track.getBoundingClientRect();a.travel=a.visTravel=this._pushTravel(s),a.bottomY=c.top+(c.height+a.travel)/2,a.value=Kt((a.bottomY-l.clientY)/a.travel,0,1),this._syncPushes(),this.playing||this.maybeStart(s==="gas"?"KeyW":"Enter")}),n.addEventListener("pointermove",l=>{a.pointerId===l.pointerId&&(l.preventDefault(),a.value=Kt((a.bottomY-l.clientY)/a.travel,0,1),this._syncPushes())});const o=l=>{a.pointerId===l.pointerId&&(a.pointerId=null,a.value=0,this._syncPushes())};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o)}this._syncPushes(),this._holdEls={};for(const n of document.querySelectorAll("[data-hold]")){const s=n.dataset.hold,r=this._holdEls[s]={el:n,track:n.querySelector(".push-track"),knob:n.querySelector(".push-knob"),fill:n.querySelector(".push-fill")},a=this.hold[s];n.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.pointerType==="touch"&&t(),!(a.pointerId!==null&&a.pointerId!==l.pointerId)){try{n.setPointerCapture(l.pointerId)}catch{}a.pointerId=l.pointerId,r.travel=Math.max(0,r.track.clientHeight-r.knob.offsetHeight-_r*2),a.on=!0,this._syncHold(s),this.playing||this.maybeStart(s==="gas"?"KeyW":"Enter")}});const o=l=>{a.pointerId===l.pointerId&&(a.pointerId=null,a.on=!1,a.value=0,this._syncHold(s))};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o),n.addEventListener("contextmenu",l=>l.preventDefault())}const e=document.getElementById("wheel-zone");if(e){const n=()=>{const a=e.getBoundingClientRect();return{x:a.left+a.width/2,y:a.top+a.height/2}},s=(a,o)=>Math.atan2(a.clientY-o.y,a.clientX-o.x)*(180/Math.PI);e.addEventListener("pointerdown",a=>{if(a.preventDefault(),this.wheel.dragging)return;a.pointerType==="touch"&&t();try{e.setPointerCapture(a.pointerId)}catch{}const o=n();this.wheel.dragging=!0,this.wheel.pointerId=a.pointerId,this.wheel.prevAngle=s(a,o),this.wheel.radius=e.getBoundingClientRect().width/2,e.classList.add("grabbing")}),e.addEventListener("pointermove",a=>{if(!this.wheel.dragging||a.pointerId!==this.wheel.pointerId)return;a.preventDefault();const o=n(),l=s(a,o);let c=l-this.wheel.prevAngle;for(;c>180;)c-=360;for(;c<-180;)c+=360;this.wheel.prevAngle=l;const h=Math.hypot(a.clientX-o.x,a.clientY-o.y),u=Math.max(h,this.wheel.radius*.45);c*=h/u,this.wheel.angleDeg=Kt(this.wheel.angleDeg+c,-this.wheel.maxDeg,this.wheel.maxDeg),this.wheel.steer=this.wheel.angleDeg/this.wheel.maxDeg});const r=a=>{a.pointerId===this.wheel.pointerId&&(this._releaseWheel(),e.classList.remove("grabbing"))};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r)}}get tiltSteer(){return this.controlMode==="tilt"?this.tilt.value:0}get steer(){const t=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0);return Kt(t+this.wheel.steer+this.tiltSteer,-1,1)}get throttle(){const t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0;return Math.max(t,this.analog.gas.value,this.hold.gas.value)}get brake(){const t=this.keys.has("KeyS")||this.keys.has("ArrowDown")||this.keys.has("Space")?1:0;return Math.max(t,this.analog.brake.value,this.hold.brake.value)}snapshot(){return{steer:this.steer,throttle:this.throttle,brake:this.brake}}clear(){wg(),this.keys.clear(),this._releasePush("gas"),this._releasePush("brake"),this._releaseWheel(),this._releaseHold();const t=document.getElementById("wheel-zone");t&&t.classList.remove("grabbing"),this._syncPushes&&this._syncPushes()}}const ph=1,cc=6e4,hc=18e4;function Lr(){return{v:ph,trackId:ce.trackId,best:null,top5:[],view:"cockpit",stats:{laps:0,valid:0,invalid:0,resets:0}}}function ev(i){if(!i||i.v!==ph||i.trackId!==ce.trackId)return null;const t=Lr();if(i.best&&typeof i.best.ms=="number"&&i.best.ms>=cc&&i.best.ms<=hc&&(t.best={ms:Math.round(i.best.ms),sectorsMs:Array.isArray(i.best.sectorsMs)?i.best.sectorsMs.slice(0,3):[],at:i.best.at||Date.now()},t.best.sectorsMs.length===3)){const e=t.best.sectorsMs.reduce((n,s)=>n+s,0);Math.abs(e-t.best.ms)>50&&(t.best=null)}return Array.isArray(i.top5)&&(t.top5=i.top5.filter(e=>e&&typeof e.ms=="number"&&e.ms>=cc&&e.ms<=hc).slice(0,5)),(i.view==="cockpit"||i.view==="chase")&&(t.view=i.view),i.stats&&typeof i.stats=="object"&&(t.stats={laps:i.stats.laps|0,valid:i.stats.valid|0,invalid:i.stats.invalid|0,resets:i.stats.resets|0}),t}function uc(i){return i==="otk_kz"?ce.storageKey:`${ce.storageKey}:${i}`}function dc(i=ce.storageKey){let t=!0;try{const e=localStorage.getItem(i);return e?{store:ev(JSON.parse(e))||Lr(),ok:!0}:{store:Lr(),ok:!0}}catch{return t=!1,{store:Lr(),ok:t}}}function Ds(i,t=ce.storageKey){try{return localStorage.setItem(t,JSON.stringify(i)),!0}catch{return!1}}function nv(i,t){i.stats.laps+=1;const e={ms:t.lapTimeMs,sectorsMs:t.sectorsMs,at:Date.now()};if(t.valid){i.stats.valid+=1;const n=i.best?i.best.ms:1/0,s=e.ms<n;return s&&(i.best={ms:e.ms,sectorsMs:e.sectorsMs,at:e.at}),i.top5=[...i.top5,e].sort((r,a)=>r.ms-a.ms).slice(0,5),{isBest:s,prevBest:Number.isFinite(n)?n:null}}return i.stats.invalid+=1,{isBest:!1,prevBest:null}}function iv(i){i.best=null,i.top5=[],i.stats.laps=0,i.stats.valid=0,i.stats.invalid=0}const ts=[{id:"otk_kz",name:"Tony Kart OTK KZ",tag:"二冲 125 · 6 挡序列式",gearsLabel:"6 挡自动",topKmh:130,desc:"厂队竞技 KZ：4.149–1.8 六挡、14,000 rpm，极速约 130 km/h。",model:"otk_kz",audioSet:"otk_kz",camera:{eye:[0,.68846,-.403113],pitchDeg:-6,fov:62},params:{mass:145,wheelRadius:.139,gears:[4.149,3.5,3.1,2.7,2.149,1.8],finalDrive:2.7,reverseRatio:-2.298,torqueLut:[[0,0],[1e3,5],[6e3,11],[8500,15],[10500,17],[12e3,18],[13200,20],[14400,14],[15700,6],[16500,5]],idleRpm:3e3,launchRpm:8e3,limiterRpm:14e3,shiftUpRpm:13400,shiftDownRpm:9500,downshiftCoastRpm:8e3,shiftUpTime:.13,shiftDownTime:.14,coastTorqueRef:4,coastRpmRef:12500,cdA:.715},audio:{dir:"otk_kz/audio",files:{idle:"kz_idle",mid:"kz_mid",high:"kz_high",off:"kz_off",skid:"skid",roll:"rolling",up:"gearup",down:"geardn"},refs:{idle:3600,mid:8500,high:12e3,off:1e4}}},{id:"acfl",name:"ACFL Gokart",tag:"二冲 IAME X30 · 单挡",gearsLabel:"单挡直驱",topKmh:97,desc:"高转二冲竞赛车：X30 扭矩曲线到 16,000 rpm，单齿比 2.855，极速约 97 km/h。",model:"acfl",audioSet:"acfl",camera:{eye:[-.00186553,.752096,-.460256],pitchDeg:0,fov:62},params:{mass:155,wheelRadius:.1275,gears:[2.855],finalDrive:2.77,reverseRatio:-2.5,torqueLut:[[0,0],[1e3,8],[2e3,8],[3e3,8],[4e3,8.4],[5e3,8.8],[6e3,9],[7e3,9.4],[8e3,10],[9e3,10.2],[1e4,12],[11e3,13.7],[12e3,14.1],[13e3,14],[13500,13.5],[14e3,13],[15e3,11.2],[16e3,9],[16050,0],[17e3,0]],idleRpm:3e3,launchRpm:1e4,limiterRpm:16e3,shiftUpRpm:17e3,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2.5,coastRpmRef:12e3,cdA:.55},audio:{dir:"acfl/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:5200,mid:9500,high:15200,off:9500}}},{id:"trkg200",name:"TRKG NO.200",tag:"四冲 200 · 单挡",gearsLabel:"单挡自动",topKmh:56,desc:"入门四冲：齿比 0.838 × 3.7，3,700 rpm 断油，极速约 56 km/h。",model:"trkg",audioSet:"gx270",camera:{eye:[-.004944,.655514,-.295577],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[.838],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[1e3,1],[1400,12],[1600,14],[2e3,18.231],[2500,18.847],[2750,17.639],[3e3,16.131],[3400,13.581],[3650,3],[3700,0]],idleRpm:1500,launchRpm:2200,limiterRpm:3700,shiftUpRpm:3701,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:1.2,coastRpmRef:3e3,cdA:.75},audio:{dir:"gx270/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1500,mid:2600,high:3500,off:1500}}},{id:"trkg206",name:"TRKG NO.206",tag:"四冲 206 · 单挡",gearsLabel:"单挡自动",topKmh:65,desc:"中阶四冲：齿比 1.149 × 3.7，6,100 rpm 断油，极速约 65 km/h。",model:"trkg",audioSet:"kart4t",overrides:{"BODY.BaseColor":"tex/body_206.webp"},camera:{eye:[-.004944,.655514,-.295577],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[1.149],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[500,6],[1e3,10],[1300,11],[2e3,12],[4300,16],[5200,11],[5500,10],[5700,6],[6100,2]],idleRpm:1500,launchRpm:3e3,limiterRpm:6100,shiftUpRpm:6101,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2,coastRpmRef:4800,cdA:.75},audio:{dir:"kart4t/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1600,mid:3300,high:5400,off:5e3}}},{id:"trkg225",name:"TRKG NO.225",tag:"四冲 225 · 单挡",gearsLabel:"单挡自动",topKmh:73,desc:"高阶四冲：齿比 1.149 × 3.7，6,500 rpm 断油，极速约 73 km/h。",model:"trkg",audioSet:"kart4t",overrides:{"BODY.BaseColor":"tex/body_225.webp"},camera:{eye:[-.004944,.699756,-.400412],pitchDeg:-6,fov:62},params:{mass:155,wheelRadius:.1275,gears:[1.149],finalDrive:3.7,reverseRatio:-2.5,torqueLut:[[0,0],[500,6],[1e3,10],[1300,11],[2e3,12],[4500,20],[5500,19],[6e3,13],[6500,6.5]],idleRpm:1500,launchRpm:3500,limiterRpm:6500,shiftUpRpm:6501,shiftDownRpm:0,downshiftCoastRpm:0,shiftUpTime:0,shiftDownTime:0,coastTorqueRef:2.2,coastRpmRef:5e3,cdA:.75},audio:{dir:"kart4t/audio",files:{idle:"idle",mid:"mid",high:"high",off:"off",skid:"skid",roll:"roll"},refs:{idle:1600,mid:3300,high:5400,off:5e3}}}];function yo(i){return ts.find(t=>t.id===i)||null}function fc(i){return{wheelbase:1.05,trackWidth:1.3,airDensity:1.2,crr:.015,tractionAccel:11,brakeDecel:8.4,latGripAccel:14.8,steerAssist:.95,maxSteer:28*Math.PI/180,steerBuildRate:7.5,steerReturnRate:10,reverseMaxSpeed:8/3.6,reverseAccel:2.2,reverseHoldTime:.35,bodyRadius:.42,bodyCircleOffset:.45,driveEfficiency:.92,...i.params}}function mh(i,t){const e=String(i??"").trim(),n=typeof location<"u"?location:{protocol:"http:",host:"127.0.0.1:4173"};if(!e)return`${n.protocol==="https:"?"wss://":"ws://"}${n.host}/ws`;const s=e.replace(/：/g,":"),r=!/^[a-z]+:\/\//i.test(s);if(/\s/.test(s)||/^[:/]/.test(s))throw new Error("bad host");const a=new URL(r?"ws://"+s:s);if(!/^(?:https?|wss?):$/.test(a.protocol)||a.username||a.password||!a.hostname||a.port==="0")throw new Error("bad host");return r&&!/:\d+$/.test(s.split(/[/?#]/)[0])&&(a.port="4173"),a.protocol=/^(https|wss):$/.test(a.protocol)?"wss:":"ws:",a.pathname="/ws",a.search=a.hash="",a.href}function pc(i,t){try{const e=new URL(mh(i,t));return/^(?:localhost\.?|127\..*|0\.0\.0\.0|\[::1?\])$/i.test(e.hostname)?"":(e.protocol=e.protocol==="wss:"?"https:":"http:",e.pathname="/",e.search="?lan=1",e.href)}catch{return""}}class sv{constructor(){this.ws=null,this.desired=!1,this.connected=!1,this.id=null,this.color=null,this.host="",this.url="",this.profile={name:"车手",vehicle:"otk_kz"},this.handlers={},this.retryTimer=null,this.retryMs=0}on(t,e){var n;((n=this.handlers)[t]||(n[t]=[])).push(e)}emit(t,e){for(const n of this.handlers[t]||[])try{n(e)}catch(s){console.error("[lan] handler",t,s)}}connect(t,e){if(e!==void 0&&(this.host=String(e??"").trim()),this.profile={...this.profile,...t},this.desired=!0,this.retryMs=0,this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING)){this.ws.readyState===WebSocket.OPEN&&this.send({t:"join",...this.profile});return}this._open()}reconnect(t,e){this.disconnect(),this.connect(t,e)}_open(){}_scheduleRetry(){!this.desired||this.retryTimer||(this.retryMs=Math.min(3e3,this.retryMs?Math.round(this.retryMs*1.6):800),this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.desired&&this._open()},this.retryMs))}disconnect(){clearTimeout(this.openTimer),this.desired=!1,this.retryTimer&&(clearTimeout(this.retryTimer),this.retryTimer=null),this.retryMs=0;const t=this.ws;this.ws=null,this.connected=!1,this.id=null,this.color=null;try{t&&t.close()}catch{}}send(t){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(JSON.stringify(t)),!0}catch{}return!1}updateProfile(t){this.profile={...this.profile,...t},this.connected&&this.send({t:"join",...this.profile})}setReady(t){return this.send({t:"ready",on:!!t,gridSync:!0})}sendState(t){return this.send({t:"state",...t})}sendFinish(t){return this.send({t:"finish",...t})}sendSettings(t){return this.send({t:"settings",...t})}requestLobby(){return this.send({t:"lobby"})}}const wa=new Me,xr=new ie;function pn(i,t,e,n,s,r=0,a=0,o=0){const l=i.index?i.toNonIndexed():i;wa.makeRotationFromEuler(new Pn(r,a,o)),wa.setPosition(e,n,s),l.applyMatrix4(wa),xr.setHex(t);const c=l.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h[u*3]=xr.r,h[u*3+1]=xr.g,h[u*3+2]=xr.b;return l.setAttribute("color",new Ve(h,3)),l.attributes.uv&&l.deleteAttribute("uv"),l}let ji=null,Mr=null,mc=0;function rv(i){const t=i||16765503,e=1843238,n=3159615,s=987412,l=[pn(new vn(.82,.05,1.7),e,0,.09,0),pn(new vn(.18,.15,.86),t,.55,.17,-.04),pn(new vn(.18,.15,.86),t,-.55,.17,-.04),pn(new vn(.56,.12,.44),t,0,.16,.84),pn(new vn(.34,.28,.34),9147293,.25,.29,-.58),pn(new mn(.032,.032,.96,8),n,0,.17,1.02,0,0,Math.PI/2),pn(new mn(.036,.036,1.08,8),e,0,.2,-.98,0,0,Math.PI/2),pn(new vn(.42,.08,.44),s,0,.2,-.3),pn(new vn(.42,.52,.07),s,0,.46,-.52,-.22,0,0),pn(new fs(.16,.3,4,10),1777445,0,.62,-.26,-.2,0,0),pn(new ui(.148,14,10),15659766,0,1,-.2),pn(new ui(.15,14,8,0,Math.PI*2,Math.PI*.36,Math.PI*.22),t,0,1,-.2),pn(new Hs(.125,.02,6,14),e,0,.78,.18,-.6,0,0)],c=ah(l,!1);l.forEach(f=>f.dispose());const h=new le(c,new On({vertexColors:!0,roughness:.62,metalness:.18}));ji||(ji=new mn(.145,.145,.15,12),ji.rotateZ(Math.PI/2),Mr=new On({color:855568,roughness:.92,metalness:.02})),mc++;const u=new Ce;u.name="remoteProxy",u.add(h);const d=[];for(const[f,g,_,m]of[[.63,.52,.135,.13],[-.63,.52,.135,.13],[.64,-.52,.16,.17],[-.64,-.52,.16,.17]]){const p=new le(ji,Mr);p.rotation.order="YXZ",p.scale.set(m/.15,_/.145,_/.145),p.position.set(f,_,g),u.add(p),d.push({mesh:p,r:_,front:g>0})}return{group:u,update(f,g){for(const _ of d)_.front&&(_.mesh.rotation.y=-f*.45),_.mesh.rotation.x=g},dispose(){c.dispose(),h.material.dispose(),--mc===0&&(ji.dispose(),Mr.dispose(),ji=Mr=null)}}}const Ta=new WeakMap;function av(i,t,e){if(e?.modelId===t.model)return{ready:Promise.resolve(e),release(){}};Ta.has(i)||Ta.set(i,new Map);const n=Ta.get(i);let s=n.get(t.id);return s||(s={refs:0,ready:vo(i,t.model,t.overrides)},n.set(t.id,s)),s.refs++,{ready:s.ready,release(){--s.refs||(n.delete(t.id),s.ready.then(as,()=>{}))}}}function ov(i,t){const e=i.root.clone();e.position.set(0,i.groundOffsetY,0),e.quaternion.identity(),e.visible=!0;const n=e.getObjectByName("driver");n.visible=!0;const s=lh(n,i.manifest),r=n.getObjectByName("helmetLivery");r&&(r.material=r.material.clone(),r.material.color.setHex(t));const a=e.getObjectByName("steer")?.parent,o=new k().fromArray(i.manifest.steer.axis).normalize(),l=Dc.degToRad(i.manifest.steer.maxDeg),c=i.manifest.parts.filter(h=>h.name.startsWith("wheel_")).map(h=>({spinWrap:e.getObjectByName(h.name).parent,front:h.name.startsWith("wheel_F")}));return{root:e,update(h,u){s(h),a&&a.quaternion.setFromAxisAngle(o,h*l);for(const{spinWrap:d,front:f}of c)f&&(d.parent.rotation.y=-h*.45),d.rotation.x=u},dispose(){r?.material.dispose()}}}function lv(i=16765503,t,e,n=null){const s=yo(t),r=new Ce,a=rv(i);r.add(a.group);let o=null,l=null,c=null,h=!1,u=!1;async function d(){try{l=av(e,s,n);const f=await l.ready;if(u)return;o=ov(f,i),o.root.visible=h,a.group.visible=!h,r.add(o.root)}catch(f){u||console.warn("远端车模加载失败，使用轻量车",s.id,f)}}return{group:r,radius:s?.params.wheelRadius||.145,get ready(){return c},get realModel(){return o?.root??null},update(f,g,_,m,p,x,y,M){if(u)return;r.position.set(f,g,_),h=r.position.distanceToSquared(y)<=(h?36*36:28*28),h&&!c&&s&&e&&(c=d());const D=h&&M?.groundAt(f,_,g+.8);let T=0,E=0;if(D){const w=Math.sin(m),H=Math.cos(m);T=Math.atan2(D.nx*w+D.nz*H,D.ny),E=-Math.atan2(D.nx*H-D.nz*w,D.ny)}r.rotation.set(T,m,E,"YXZ"),o&&(o.root.visible=h),a.group.visible=!o||!h,(a.group.visible?a:o).update(p,x)},dispose(){u||(u=!0,r.clear(),a.dispose(),o?.dispose(),o=null,l?.release(),l=null)}}}const Q=i=>document.getElementById(i),on=i=>{if(i==null||!Number.isFinite(i))return"--:--.---";const t=Math.max(0,Math.round(i)),e=Math.floor(t/6e4),n=Math.floor(t%6e4/1e3),s=t%1e3;return`${e}:${String(n).padStart(2,"0")}.${String(s).padStart(3,"0")}`},Aa=i=>{const t={out:"出界",reverse:"逆行",cut:"切角/漏门",time:"时长超限"};return i.map(e=>t[e]||e).join(" · ")},N={state:"loading",view:"cockpit",simTime:0,gateSuppressUntil:0,offTimer:0,revTime:0,revDist:0,toastUntil:0,lastLap:null,frameMs:16.7,frames:0,fps:60,fpsAcc:0,fpsFrames:0,portraitBlocked:!1,hasTouch:!1,saveOk:!0,storeDirtyAt:0,clearArmed:0,audioOn:!0,vehicleId:null,mode:"single",lan:{connected:!1,id:null,color:null,colorIdx:0,phase:"lobby",laps:3,max:7,players:[],timeLimit:0,hostId:null,goAt:0,myReady:!1,inGrid:!1,slot:-1,active:!1,finished:!1,lapsDone:0,bestMs:null,lastLap:null,rank:0,fieldSize:0,startSim:0,finishMs:null,lastSend:0,error:"",remotes:new Map,preparing:!1,tickSeen:null,hostOverride:""}},Lt=window.__diag={state:"loading",view:"cockpit",fps:0,ms:0,calls:0,tris:0,kmh:0,lapMs:0,lapState:"runout",surface:"ROAD",simTime:0,pos:[0,0,0],yaw:0,laps:0,offTrack:!1,gateEvents:0};async function cv(){const i=new URLSearchParams(location.search),t=typeof window<"u"&&window.KartApp?window.KartApp:null;t&&document.body.classList.add("app");{document.querySelector('#mode-tabs .tab[data-mode="lan"]')?.remove();const R=document.querySelector(".brand-sub");R&&(R.textContent=R.textContent.replace(" / 局域网对战","")),"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}const e=R=>!!(window.matchMedia&&window.matchMedia(R).matches),n=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""),s=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window;(i.has("touch")||e("(pointer: coarse)")||e("(hover: none)")&&s||n&&s)&&(document.body.classList.add("touch"),N.hasTouch=!0);const a=new tv;a.attach(),a.on("touchdetected",()=>{N.hasTouch=!0});function o(){const R=a.controlMode,I=a.tiltStatus();document.querySelectorAll("[data-ctl]").forEach(ct=>{ct.classList.toggle("active",ct.dataset.ctl===R),ct.dataset.ctl==="tilt"&&(ct.disabled=!I.active,ct.classList.toggle("hidden",I.needsPermission),ct.textContent=I.active?"按钮 + 体感":"体感不可用")}),document.querySelectorAll("[data-tilt-permission]").forEach(ct=>{ct.classList.toggle("hidden",!I.needsPermission),ct.disabled=I.pending,ct.textContent=I.pending?"等待授权…":I.error?"重新授权体感":"允许体感"});const V=Q("ctl-hint");V.textContent=R==="tilt"?"左刹车 · 右油门 · 倾斜手机转向（可点校准）":I.needsPermission?I.error:"",V.classList.toggle("warn",!!I.error&&I.needsPermission)}document.querySelectorAll("[data-ctl], [data-tilt-permission]").forEach(R=>{R.addEventListener("click",()=>{N.state!=="start"&&N.state!=="paused"||(R.hasAttribute("data-tilt-permission")?a.requestTiltPermission():a.setControlMode(R.dataset.ctl))})}),Q("btn-tilt-cal").addEventListener("click",()=>a.recalibrate()),a.on("tiltlost",()=>{N.state==="drive"&&he({kind:"warn",title:"体感信号中断",sub:"已切换到方向盘和推杆"})}),a.on("controlmode",o),a.on("tilt",o),o();let l=null;try{l=localStorage.getItem("nkv1:vehicle")}catch{}let c=yo(l)||ts[0],h=uc(c.id),u=dc(h),d=u.store;N.saveOk=u.ok,N.vehicleId=c.id,Object.assign(ce.kart,fc(c));const f=Q("gl"),g=new N0({canvas:f,antialias:!0,powerPreference:"high-performance"}),_=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);g.setPixelRatio(Math.min(window.devicePixelRatio||1,_?1.25:2)),g.setSize(window.innerWidth,window.innerHeight,!1),g.outputColorSpace=gn,g.toneMapping=xc,g.toneMappingExposure=1.08;const m=new Zc;m.background=new ie(14279660),m.fog=new Uo(14147811,.00195);const p=new ln(62,window.innerWidth/window.innerHeight,.05,4e3);m.add(p);const x=36*Math.PI/180,y=108*Math.PI/180,M=new k(Math.sin(y)*Math.cos(x),Math.sin(x),Math.cos(y)*Math.cos(x)).normalize(),D=new rh(13953023,10980469,1.48);m.add(D);const T=new go(16770237,3.05);T.position.copy(M).multiplyScalar(400),m.add(T);const E=new go(12375295,.32);E.position.set(-M.x*300,180,-M.z*300),m.add(E);const w=new le(new ui(2600,24,12),new zn({side:sn,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new ie(4488629)},horizonColor:{value:new ie(15331316)},sunDir:{value:M.clone()},sunColor:{value:new ie(16774098)}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["uniform vec3 topColor; uniform vec3 horizonColor; uniform vec3 sunDir; uniform vec3 sunColor; varying vec3 vDir;","float hash2(vec2 p){ vec3 a=fract(vec3(p.xyx)*.1031); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }","float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),f.x),f.y); }","void main(){","  vec3 d = normalize(vDir);","  float h = clamp(d.y, 0.0, 1.0);","  vec3 col = mix(horizonColor, topColor, pow(h, 0.55));","  float s = max(dot(d, normalize(sunDir)), 0.0);","  col += sunColor * (pow(s, 500.0) * 0.9 + pow(s, 10.0) * 0.12);","  vec2 uv=d.xz*vec2(2.4,4.3)/(h+.09);","  float clouds=.56*n2(uv)+.26*n2(uv*2.18)+.13*n2(uv*4.7)+.05*n2(uv*10.);","  col=mix(col,vec3(.93,.94,.96),smoothstep(.47,.76,clouds)*smoothstep(.02,.26,h)*.72);","  col+=sunColor*(pow(s,1400.)*.6+smoothstep(.99986,.99994,s)*3.);","  col=mix(vec3(.095,.089,.082),col,smoothstep(-.14,.015,d.y));","  gl_FragColor = vec4(col, 1.0);","  #include <colorspace_fragment>","}"].join(`
`)}));if(w.frustumCulled=!1,m.add(w),!_&&g.extensions.has("EXT_color_buffer_float")){const R=new fo(g);m.environment=R.fromScene(m,0,.1,4e3).texture,m.environmentIntensity=.36,R.dispose()}const H=(R,I)=>{Q("loadbar-fill").style.width=`${Math.round(Kt(R,0,1)*100)}%`,I&&(Q("loadtext").textContent=`正在装载 ${I} … ${Math.round(R*100)}%`)};let v;try{v=await vg(g,H)}catch(R){console.error(R),N.state="error",Q("loadtext").textContent="赛道加载中断，请确认主机仍在前台、两台设备连着同一 Wi-Fi";const I=Q("loaderr");I.classList.remove("hidden"),I.textContent=String(R.message||R)+" ";const V=document.createElement("button");V.className="tab",V.textContent="重新加载",V.onclick=()=>location.reload(),I.appendChild(V);return}H(1,"赛道"),m.add(v.group);const S=Pg(v.collisionBuffer,v.track),U=Ig(v.track),O=ng(g,m,v.group,T,M,S,_),G=ig(U,we);let q=new Ng(v.track,U);const B=v.track.matrices[ce.spawnMatrix],$={x:B[12],y:B[13],z:B[14],yaw:Math.atan2(B[8],B[10])},L=new Bg(S);L.placeAt($.x,$.z,$.yaw,$.y),q.resync(L.pos);let dt=U.nearestIndex(L.pos.x,L.pos.z),J=null,lt=null,Ht=null,ee=!1,tt=new oc;const Y=_g(g);async function ut(R){ee=!0,N.state="loadingVehicle",Q("start").classList.add("hidden"),Q("hud").classList.add("hidden"),Q("loading").classList.remove("hidden"),Q("loadbar-fill").style.width="0%",Q("loadtext").textContent=`正在装载 ${R.name} …`;try{const I=await Y.take(R,(V,ct)=>{Q("loadbar-fill").style.width=`${Math.round(Kt(V,0,1)*100)}%`,ct&&(Q("loadtext").textContent=`正在装载 ${R.name} · ${ct}`)});lt&&(m.remove(lt.kart),p.remove(lt.overlay),lt=null),J&&(m.remove(J.root),as(J),J=null),J=I,J.camera={...J.camera,...R.camera||{}},J.root.traverse(V=>{V.isMesh&&(V.castShadow=!V.material.transparent,V.receiveShadow=!0)}),m.add(J.root),J.setPose(L.pos.x,L.pos.y+J.groundOffsetY,L.pos.z,$.yaw,0,0),J.setView(N.view)}catch(I){console.warn("[kart] 模型加载失败，回退程序化占位车",I),J&&(m.remove(J.root),as(J),J=null),lt||(lt=Vg(),m.add(lt.kart),p.add(lt.overlay),z())}Q("loading").classList.add("hidden"),N.state="start",Ht=J?R.id:null,ee=!1,C=performance.now()}N.view=d.view==="chase"?"chase":"cockpit",z();const at=Q("minimap"),pt=at.getContext("2d"),gt=at.width,wt=at.height,Xt=document.createElement("canvas");Xt.width=gt,Xt.height=wt;const Ft=18,F=U.bounds,ne=Math.min((gt-Ft*2)/(F.maxX-F.minX),(wt-Ft*2)/(F.maxZ-F.minZ)),qt=(gt-(F.maxX-F.minX)*ne)/2-F.minX*ne,Qt=(wt-(F.maxZ-F.minZ)*ne)/2-F.minZ*ne;{const R=Xt.getContext("2d");R.lineJoin="round",R.lineCap="round",R.strokeStyle="rgba(255,255,255,0.22)",R.lineWidth=10,R.beginPath(),U.lane.forEach((bt,ot)=>{const Rt=qt+bt.x*ne,Wt=Qt+bt.z*ne;ot===0?R.moveTo(Rt,Wt):R.lineTo(Rt,Wt)}),R.closePath(),R.stroke(),R.strokeStyle="rgba(255,255,255,0.88)",R.lineWidth=4.5,R.stroke();const I=q.gates[0],V=qt+(I.L.x+I.R.x)/2*ne,ct=Qt+(I.L.z+I.R.z)/2*ne;R.fillStyle="#ffd23f",R.beginPath(),R.arc(V,ct,5,0,Math.PI*2),R.fill()}const Bt=()=>{pt.clearRect(0,0,gt,wt),pt.drawImage(Xt,0,0);for(const V of P.remotes.values())pt.fillStyle=V.label.style.borderColor,pt.strokeStyle="#17242b",pt.lineWidth=2,pt.beginPath(),pt.arc(qt+V.group.position.x*ne,Qt+V.group.position.z*ne,5,0,Math.PI*2),pt.fill(),pt.stroke();const R=qt+L.pos.x*ne,I=Qt+L.pos.z*ne;pt.fillStyle=N.offTimer>.05?"#ff6b6b":"#ff7a3d",pt.strokeStyle="#fff",pt.lineWidth=2.5,pt.beginPath(),pt.arc(R,I,6.5,0,Math.PI*2),pt.fill(),pt.stroke()},ae=1/ce.physicsHz;let Tt=0,C=performance.now(),b=new k,K=!0,it=!1;const rt=new k;let nt=0,Ct=0,vt=0;function yt(){G.clear(),L.placeAt($.x,$.z,$.yaw,$.y),q.resync(L.pos),dt=U.nearestIndex(L.pos.x,L.pos.z),N.offTimer=0,N.revTime=0,N.revDist=0,N.gateSuppressUntil=0,N.lastLap=null,Tt=0,K=!0,te()}function $t(){const R=Q("vehicle-grid");N.mode==="single"&&Y.select(c),Q("car-title").textContent=c.name,Q("car-index").textContent="0"+(ts.indexOf(c)+1)+" / 05",Q("car-stats").innerHTML="<span>极速估计<b>"+c.topKmh+" km/h</b></span><span>传动<b>"+c.gearsLabel+"</b></span><span>个人最佳<b>"+(d.best?on(d.best.ms):"--:--.---")+"</b></span>",R.innerHTML="";for(const I of ts){const V=document.createElement("button");V.type="button",V.className="vcard"+(I.id===c.id?" selected":""),V.dataset.vehicle=I.id,V.setAttribute("aria-pressed",String(I.id===c.id)),V.innerHTML="<em>0"+(ts.indexOf(I)+1)+"</em><span><b>"+I.name+"</b><small>"+I.tag+"</small></span><strong>"+I.topKmh+" <small>km/h</small></strong>",V.addEventListener("click",()=>{N.state==="start"&&!ee&&ht(I)}),R.appendChild(V)}}function ht(R){c=R;try{localStorage.setItem("nkv1:vehicle",R.id)}catch{}h=uc(R.id);const I=dc(h);d=I.store,N.saveOk=I.ok,N.vehicleId=R.id,N.lastLap=null,Object.assign(ce.kart,fc(R)),yt(),q.resetAll(),q.resync(L.pos),$t(),Q("vehicle-name").textContent=R.name,N.mode==="lan"&&mt()}function St(){if(Ds(d,h),N.state==="paused"){Rr(),a.clear(),Jt(),tt.ctx?.close().catch(()=>{}),tt=new oc,J&&(m.remove(J.root),as(J),J=null),Ht=null,N.state="start",Q("pause").classList.add("hidden"),Q("hud").classList.add("hidden"),Q("toast").classList.add("hidden"),Q("start").classList.remove("hidden"),ht(c);return}!t&&N.mode,location.reload()}async function Ut(){N.state!=="start"||ee||N.mode!=="single"||(Rr(),_t(),!(Ht!==c.id&&(await ut(c),N.state!=="start"))&&(J?.setDriverColor(16759332),Q("vehicle-name").textContent=c.name,N.state="drive",Q("start").classList.add("hidden"),Q("hud").classList.remove("hidden"),C=performance.now(),Tt=0,N.saveOk||he({kind:"warn",title:"本地存档不可用",sub:"本次成绩不会保留"})))}function Pt(){if(!(N.mode==="lan"&&N.state==="drive"))if(N.state==="drive"){N.state="paused",a.clear(),tt.suspend(),Q("pause").classList.remove("hidden"),G.refresh();const R=d.stats;Q("pause-info").textContent=`已完成 ${R.laps} 圈 · 有效 ${R.valid} · 无效 ${R.invalid} · 复位 ${R.resets} 次`,Jt()}else N.state==="paused"&&(Rr(),N.state="drive",Q("pause").classList.add("hidden"),tt.resume(),a.clear(),C=performance.now(),Tt=0)}const xt=["gas","brake"].map(R=>Q("meter-"+R));function Zt(R,I){Lt.gasInput=Math.round(R*1e3)/1e3,Lt.brakeInput=Math.round(I*1e3)/1e3;for(const V of xt){const ct=V===xt[0]?R:I,bt=Math.round(ct*100)+"%";V.lastElementChild.textContent!==bt&&(V.lastElementChild.textContent=bt,V.querySelector("i").style.transform="scaleY("+ct+")")}}function kt(){yt(),q.resetAll(),q.resync(L.pos),N.state==="paused"?Pt():a.clear(),Tt=0,Zt(0,0),Q("toast").classList.add("hidden")}function Vt(){N.view=N.view==="cockpit"?"chase":"cockpit",d.view=N.view,Ds(d,h),z(),K=!0;for(let R=0;R<6;R++)te()}function z(){const R=N.view==="cockpit";J&&J.setView(N.view),lt&&(lt.kart.visible=!R,lt.overlay.visible=R),Q("camera-label").textContent=R?"驾驶舱":"追尾"}function _t(){if(!window.AudioContext&&!window.webkitAudioContext){Q("audio-label").textContent="无音频",Q("btn-audio").disabled=!0,N.audioOn=!1;return}const R=tt;R.start(c.audio).then(()=>R.setMuted(!N.audioOn))}function Z(){Q("btn-audio").disabled||(N.audioOn=!N.audioOn,tt.setMuted(!N.audioOn),Q("audio-label").textContent=N.audioOn?"音效开":"音效关")}function st(){const R=Q("flash");R.classList.add("on"),requestAnimationFrame(()=>R.classList.remove("on"))}function ft(){if(N.state!=="drive"||N.mode==="lan"&&!N.lan.active)return;const R=U.lane.length;let I=null;for(let V=0;V<=9;V++){const ct=((dt-V)%R+R)%R,bt=U.lane[ct],ot=bt.s;if(ot>U.total-6||ot<6)continue;const Wt=S.groundAt(bt.x,bt.z,bt.y+3)||S.groundAt(bt.x,bt.z,500);if(Wt&&ce.surfaces[Wt.surface]&&ce.surfaces[Wt.surface].valid){I={i:ct,x:bt.x,z:bt.z,yaw:Math.atan2(U.tangents[ct].x,U.tangents[ct].z),hintY:Wt.y};break}}I||(I={i:U.nearestIndex($.x,$.z),x:$.x,z:$.z,yaw:$.yaw,hintY:$.y}),L.placeAt(I.x,I.z,I.yaw,I.hintY),dt=I.i,G.split(),q.resync(L.pos),N.gateSuppressUntil=N.simTime+1,N.offTimer=0,N.revTime=0,N.revDist=0,a.clear(),Tt=0,K=!0,st(),d.stats.resets+=1,Ds(d,h)}function Mt(){const R=Q("btn-clear"),I=performance.now();if(!N.clearArmed||I-N.clearArmed>3e3){N.clearArmed=I,R.textContent="再点一次确认清空";return}if(iv(d),N.lastLap=null,Ds(d,h),Jt(),N.state==="paused"){const V=d.stats;Q("pause-info").textContent=`已完成 ${V.laps} 圈 · 有效 ${V.valid} · 无效 ${V.invalid} · 复位 ${V.resets} 次`}}function Jt(){N.clearArmed=0,Q("btn-clear").textContent="清空本地记录"}function pe(R){for(const I of R)if(I.type==="lapStart")Lt.gateEvents++,Q("toast").classList.add("hidden");else if(I.type==="lap"){if(Lt.gateEvents++,N.mode==="lan"){if(!P.inGrid||!P.active||P.finished)continue;N.lastLap=I,P.lastLap=I,P.lapsDone+=1,I.valid&&(P.bestMs==null||I.lapTimeMs<P.bestMs)&&(P.bestMs=I.lapTimeMs),he({kind:I.valid?"ok":"bad",title:`第 ${P.lapsDone}/${P.laps} 圈${I.valid?"":" · 无效"}`,time:on(I.lapTimeMs),sub:I.valid?P.bestMs===I.lapTimeMs?"本场最快圈":`本场最快 ${on(P.bestMs)}`:`无效原因：${Aa(I.reasons)}`}),P.lapsDone>=P.laps&&(P.finished=!0,P.finishMs=Math.round((I.time-P.startSim)*1e3),ue.sendFinish({totalMs:P.finishMs,bestMs:P.bestMs,lapsDone:P.lapsDone}),a.clear(),he({kind:"best",title:"完赛！等待其他车手…",time:on(P.finishMs),sub:P.bestMs!=null?`本场最快圈 ${on(P.bestMs)}`:""}));continue}const V=nv(d,I);Ds(d,h),N.lastLap=I,he({kind:I.valid?V.isBest?"best":"ok":"bad",title:I.valid?V.isBest?"新纪录！":"有效圈":`无效圈 · ${Aa(I.reasons)}`,time:on(I.lapTimeMs),sub:V.isBest&&V.prevBest?`旧最佳 ${on(V.prevBest)} → ${on(I.lapTimeMs)}`:I.sectorsMs&&I.sectorsMs.length===3?`分段 ${I.sectorsMs.map(ct=>(ct/1e3).toFixed(2)).join(" / ")} s`:""})}}function he({kind:R,title:I,time:V,sub:ct}){const bt=Q("toast");bt.className=R,bt.innerHTML=`<div class="tt">${I}</div>${V?`<div class="tm mono">${V}</div>`:""}${ct?`<div class="td">${ct}</div>`:""}`,N.toastUntil=performance.now()+3200}function te(R){if(Math.sin(L.yaw),Math.cos(L.yaw),!!lt)for(const I of lt.wheels){const V=I.front;I.pivot.rotation.y=V?-L.steer*.42:0,I.mesh.rotation.x=V?nt:Ct}}function Ae(R){Math.sin(L.yaw),Math.cos(L.yaw),L.wheelHits.length===4&&!L.wheelHits.some(ot=>ce.surfaces[ot?.surface]?.valid)?N.offTimer=Math.min(2,N.offTimer+R):N.offTimer=Math.max(0,N.offTimer-R*3),N.offTimer>.3&&q.addInvalid("out"),dt=U.nearestIndex(L.pos.x,L.pos.z,dt,15);const V=U.tangents[dt],ct=L.vx*V.x+L.vz*V.z;Math.abs(L.speed)>2&&ct<-1?(N.revTime+=R,N.revDist+=Math.max(0,-ct)*R,(N.revTime>=2.5||N.revDist>=20)&&q.addInvalid("reverse")):(N.revTime=Math.max(0,N.revTime-R*1.5),ct>=-.2&&(N.revDist=Math.max(0,N.revDist-R*2)))}function Be(R){const I=Math.sin(L.yaw),V=Math.cos(L.yaw),ct=L.normal,bt=Math.atan2(ct.x*I+ct.z*V,ct.y),ot=-Math.atan2(ct.x*V-ct.z*I,ct.y);J?(J.setPose(L.pos.x,L.pos.y+L.bump*.6+(J.groundOffsetY||0),L.pos.z,L.yaw,bt,ot),J.update(L.steer,nt,it?"chase":N.view)):lt&&(lt.kart.position.set(L.pos.x,L.pos.y,L.pos.z),lt.kart.rotation.order="YXZ",lt.kart.rotation.set(bt,L.yaw,ot),N.view==="chase"&&te())}function En(R){const I=Math.sin(L.yaw),V=Math.cos(L.yaw),ct=ce.surfaces[L.surface]||ce.surfaces.ROAD,bt=L.speedKmh,ot=N.mode==="lan"&&P.inGrid&&!P.active&&P.phase==="countdown";if(ot!==it){it=ot;const Rt=ot?"chase":N.view;J&&J.setView(Rt),lt&&(lt.kart.visible=Rt==="chase",lt.overlay.visible=Rt==="cockpit"),K=!0}if(Be(),!ot&&N.view==="cockpit"){const Rt=Math.atan2(L.normal.x*I+L.normal.z*V,L.normal.y),Wt=L.bump+Math.sin(N.simTime*31)*Math.min(.004,bt*5e-5)+(ct.rumble?Math.sin(N.simTime*64)*.006*Math.min(1,bt/40):0);if(J){const jt=J.camera.eye,oe=L.pos.x+V*jt[0]+I*jt[2],ge=L.pos.z-I*jt[0]+V*jt[2],be=L.pos.y+jt[1]+Wt;p.position.set(oe,be,ge),p.up.set(0,1,0);const Ne=-Rt+J.camera.pitchDeg*Math.PI/180+Kt(-L.yawRate*.012,-.03,.03),xn=Math.cos(Ne),Re=Math.sin(Ne),rn=20;p.lookAt(oe+I*xn*rn,be+Re*rn,ge+V*xn*rn),p.rotateZ(.55*(L.normal.x*V-L.normal.z*I)-L.steer*.011*Math.min(1,bt/25)-Kt(L.yawRate*.011,-.035,.035)),p.fov!==J.camera.fov&&(p.fov=J.camera.fov,p.updateProjectionMatrix())}else{const jt=.98+Wt,oe=L.pos.x+I*.06,ge=L.pos.z+V*.06,be=L.pos.y+jt;p.position.set(oe,be,ge),p.up.set(0,1,0),p.lookAt(oe+I*14,be-.34+Math.abs(L.yawRate)*.12,ge+V*14),p.rotateZ(-L.steer*.024*Math.min(1,bt/25)-Kt(L.yawRate*.018,-.05,.05)),p.fov!==62&&(p.fov=62,p.updateProjectionMatrix());const Ne=lt.cockpitLeds,xn=Math.round(Kt(bt/130,0,1)*5);for(let Re=0;Re<Ne.length;Re++){if(!Ne[Re])continue;const rn=Re<3?6219432:Re===3?16765503:16739179;Ne[Re].material.color.setHex(Re<xn?rn:3093562)}lt.steerWheelSpin.rotation.z=-L.steer*2;for(const Re of lt.overlay.children)Re.name&&Re.name.startsWith("frontWheel")&&(Re.rotation.y=-L.steer*.42)}}else{const Rt=ot?rt:L.pos,Wt=ot?Math.max(6,10.4/p.aspect):3,jt=ot?3:1.3,oe=Rt.x-I*Wt,ge=Rt.y+jt,be=Rt.z-V*Wt;if(K)b.set(oe,ge,be),K=!1;else{const Ne=1-Math.exp(-R*9);b.x+=(oe-b.x)*Ne,b.y+=(ge-b.y)*Ne,b.z+=(be-b.z)*Ne}p.position.copy(b),p.up.set(0,1,0),p.lookAt(Rt.x+I*.5,Rt.y+.5,Rt.z+V*.5),p.fov!==64&&(p.fov=64,p.updateProjectionMatrix())}w.position.copy(p.position)}function pi(R){for(const I of R)I.type==="wall"?(Lt.lastWallMs=Math.round(performance.now()),tt.onWall(I.impact||5)):I.type==="kart"?(Lt.kartContacts=(Lt.kartContacts||0)+1,I.applied&&(Lt.kartHits=(Lt.kartHits||0)+1,Lt.lastKartHitMs=Math.round(performance.now()),Lt.lastKartImpact=Math.round((I.impact||0)*100)/100),I.applied&&I.impact>.5&&tt.onWall(Math.min(I.impact,12))):I.type==="shift"&&(tt.onShift(I),Lt.gearShifts=(Lt.gearShifts||0)+1)}const ue=new sv,P=N.lan,vs=v.track.matrices,wn=new k;function $n(R){const I=vs[`AC_START_${R}`]||vs.AC_START_0,V=I[12],ct=I[14],bt=Math.atan2(I[8],I[10]),ot=S.groundAt(V,ct,(I[13]||0)+5)||S.groundAt(V,ct,500);return{x:V,y:ot?ot.y:I[13],z:ct,yaw:bt}}const Ii=R=>"#"+((Number(R)||0)>>>0).toString(16).padStart(6,"0").slice(-6);function Qe(R,I){const V=Q("lan-status");V&&(V.textContent=R,V.className="lan-status "+(I||"off"))}function _s(){const R=Q("lan-name");return(R&&R.value?R.value:"").replace(/[<>]/g,"").trim().slice(0,10)||"车手"}function xs(R){const I=yo(R);return I?I.name:String(R||"")}const mi=[0,180,300,480,600,900],Ui=R=>R>0?`${Math.round(R/60)} 分钟`:"不限时",gi=()=>P.connected&&P.id!=null&&P.hostId===P.id;function A(){const R=Q("lan-settings");if(!R)return;R.classList.toggle("readonly",!gi());const I=Q("ls-laps");I&&(I.textContent=String(P.laps));const V=Q("ls-time");V&&(V.textContent=Ui(P.timeLimit));const ct=Q("ls-owner");if(ct)if(!P.connected)ct.textContent="";else if(gi())ct.textContent="你是房主，可修改";else{const ot=(P.players||[]).find(Rt=>Rt.id===P.hostId);ct.textContent=ot?`房主：${ot.name} 设置中`:"等待房主"}const bt=Q("lan-hint");bt&&(bt.textContent=`同一 Wi-Fi 最多 7 人 · 至少 2 人，全员准备后发车 · ${P.laps} 圈${P.timeLimit?" · 限时 "+Ui(P.timeLimit):""}`)}function W(R){N.mode!=="lan"||!gi()||P.phase!=="lobby"||ue.sendSettings(R)}function j(R){let I=mi.indexOf(P.timeLimit);I<0&&(I=mi.findIndex(ct=>ct>=P.timeLimit)),I<0&&(I=mi.length-1);const V=mi[Kt(I+R,0,mi.length-1)];V!==P.timeLimit&&W({timeLimitSec:V})}function et(){const R=Q("lan-roster");if(!R)return;const I=P.players||[];if(!I.length){R.innerHTML='<div class="lan-empty">暂无车手：同一 Wi-Fi 下其他手机/电脑打开本页即可加入</div>';return}R.innerHTML="";for(const V of I){const ct=document.createElement("div");ct.className="lan-player"+(V.id===P.id?" me":"")+(V.ready?" ready":"");let bt;P.phase==="lobby"||P.phase==="finished"?bt=V.ready?"已准备":"未准备":V.spectator?bt="下局":V.finished?bt="完赛":bt=`圈 ${V.lapsDone||0}`,ct.innerHTML=`<span class="dot" style="background:${Ii(V.color)}"></span><span class="pname"></span><span class="pveh"></span><span class="pstate"></span>`,ct.querySelector(".pname").textContent=V.name+(V.id===P.id?"（我）":""),ct.querySelector(".pname").classList.toggle("host",V.id===P.hostId),ct.querySelector(".pveh").textContent=xs(V.vehicle),ct.querySelector(".pstate").textContent=bt,R.appendChild(ct)}}function X(){et(),A();const R=Q("btn-ready");if(!R)return;const I=N.mode==="lan"&&P.connected&&P.phase==="lobby"&&!P.inGrid;if(R.disabled=!I,R.textContent=P.myReady?"取消准备":"准备",R.classList.toggle("accent-ready",!!P.myReady),P.error){Qe(P.error,"off");return}P.connected&&(P.phase==="countdown"||P.phase==="racing"?Qe(P.inGrid?"比赛中":"比赛进行中 · 等待下一局","wait"):P.phase==="finished"?Qe("结算中","wait"):P.connected&&Qe(`已连接${Ot()} · ${P.players.length}/${P.max} 人`,"ok"))}function mt(){if(!(N.mode!=="lan"||!P.connected)){ue.updateProfile({name:_s(),vehicle:c.id});try{localStorage.setItem("nkv1:playerName",_s())}catch{}}}function At(){if(!t)return null;let R="",I=4173;try{R=String(t.getLanIp&&t.getLanIp()||"")}catch{}try{I=Number(t.getPort?t.getPort():0)||4173}catch{}return{ip:R,port:I}}let Dt;const Nt=()=>t&&!P.hostOverride?"朋友用同一 Wi-Fi 在浏览器打开 · 请保持主机在前台":"将网址发给同一 Wi-Fi 下的朋友，用浏览器打开";function Gt(){Q("lan-host-row").classList.toggle("hidden",!t);const R=t&&!P.hostOverride?At():null,I=R?R.ip&&pc(R.ip+":"+R.port):pc(P.hostOverride),V=Q("lan-self-addr"),ct=Q("lan-link");V.classList.toggle("hidden",!I&&!R),V.classList.toggle("off",!I),Q("btn-lan-copy").classList.toggle("hidden",!I),(ct.textContent!==I||!I)&&(clearTimeout(Dt),ct.textContent=I,Q("lan-copy-status").textContent=I?Nt():"未检测到局域网地址，请连接 Wi-Fi 或开启手机热点")}async function Yt(){Gt();const R=Q("lan-link"),I=R.textContent;if(!I)return;let V=!1;try{t?.copyLanUrl&&(V=t.copyLanUrl(I)===!0),!V&&navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(I),V=!0)}catch{}if(!V){const ct=window.getSelection(),bt=document.createRange();bt.selectNodeContents(R),ct.removeAllRanges(),ct.addRange(bt);try{V=document.execCommand("copy")}catch{}V&&ct.removeAllRanges()}R.textContent===I&&(Q("lan-copy-status").textContent=V?"已复制网址，发给朋友用浏览器打开":"请长按上方网址，选择复制",clearTimeout(Dt),Dt=setTimeout(()=>{Q("lan-copy-status").textContent=Nt()},3200))}const Ot=()=>P.hostOverride?" "+new URL(mh(P.hostOverride)).host:"";function me(R){}function _e(R){const I=P.remotes.get(R);I&&(m.remove(I.group),I.vis.dispose(),I.label&&I.label.parentNode&&I.label.parentNode.removeChild(I.label),P.remotes.delete(R))}function xe(){for(const I of[...P.remotes.keys()])_e(I);const R=Q("lan-labels");R&&(R.innerHTML="")}function qe(R,I,V){const ct=lv(I?.color??16777215,I?.vehicle,g,c.id===I?.vehicle?J:null);ct.group.position.set(V.x,V.y,V.z),ct.group.rotation.order="YXZ",ct.group.rotation.set(0,V.yaw,0),m.add(ct.group);const bt=document.createElement("div");bt.className="lan-tag",bt.style.borderColor=Ii(I?I.color:16777215),bt.textContent=I?I.name:"车手",bt.style.display="none",Q("lan-labels").appendChild(bt);const ot={id:R,vis:ct,group:ct.group,label:bt,samples:[{t:performance.now(),x:V.x,y:V.y,z:V.z,yaw:V.yaw,steer:0,kmh:0}],spin:0,lastSeen:performance.now(),name:I?I.name:R};return P.remotes.set(R,ot),ot}function de(R){if(!P.remotes.size)return;const I=performance.now(),V=I-110,ct=window.innerWidth,bt=window.innerHeight;let ot=null,Rt=15;p.updateMatrixWorld();for(const Wt of P.remotes.values()){const jt=Wt.samples;if(!jt.length)continue;let oe=jt[0],ge=jt[0];if(I-jt[jt.length-1].t>450||jt.length===1)ge=jt[jt.length-1],oe=ge;else{for(let Ke=0;Ke<jt.length-1;Ke++)if(jt[Ke].t<=V&&jt[Ke+1].t>=V){oe=jt[Ke],ge=jt[Ke+1];break}oe===ge&&(ge=jt[jt.length-1],oe=jt[Math.max(0,jt.length-2)])}const be=ge.t>oe.t?Kt((V-oe.t)/(ge.t-oe.t),0,1):1,Ne=oe.x+(ge.x-oe.x)*be,xn=oe.y+(ge.y-oe.y)*be,Re=oe.z+(ge.z-oe.z)*be;let rn=ge.yaw-oe.yaw;for(;rn>Math.PI;)rn-=Math.PI*2;for(;rn<-Math.PI;)rn+=Math.PI*2;const Ks=oe.yaw+rn*be;if(Wt.spin+=(ge.kmh||0)/3.6/Wt.vis.radius*R,Wt.vis.update(Ne,xn,Re,Ks,(oe.steer||0)*(1-be)+(ge.steer||0)*be,Wt.spin,p.position,S),wn.set(Ne,xn+1.22,Re).project(p),wn.z>-1&&wn.z<1&&Math.abs(wn.x)<1&&Math.abs(wn.y)<1)Wt.label.hasAttribute("data-arrow")&&(delete Wt.label.dataset.arrow,delete Wt.label.dataset.distance),Wt.label.style.display="block",Wt.label.style.left=`${((wn.x*.5+.5)*ct).toFixed(1)}px`,Wt.label.style.top=`${((-wn.y*.5+.5)*bt).toFixed(1)}px`;else{Wt.label.style.display="none";const Ke=Math.hypot(Ne-L.pos.x,Re-L.pos.z);P.active&&Ke<Rt&&(ot=Wt,Rt=Ke)}}if(ot){const Wt=wn.copy(ot.group.position).applyMatrix4(p.matrixWorldInverse),jt=Wt.x<0,oe=Wt.z>Math.abs(Wt.x)*2?"↓":jt?Wt.z>0?"↙":"←":Wt.z>0?"↘":"→",ge=Math.round(Rt)+" m";ot.label.dataset.arrow!==oe&&(ot.label.dataset.arrow=oe),ot.label.dataset.distance!==ge&&(ot.label.dataset.distance=ge),ot.label.style.display="block",ot.label.style.left="50%",ot.label.style.top="12%"}}const zt=[];function Ue(){zt.length=0;const R=performance.now();for(const I of P.remotes.values()){if(R-I.lastSeen>600)continue;const V=I.samples[I.samples.length-1];if(!V)continue;const ct=Math.min(.2,Math.max(0,(R-V.t)/1e3)),bt=Math.max(0,(V.kmh||0)/3.6),ot=Math.sin(V.yaw),Rt=Math.cos(V.yaw);zt.push({id:I.id,x:V.x+ot*bt*ct,y:V.y,z:V.z+Rt*bt*ct,yaw:V.yaw,vx:ot*bt,vz:Rt*bt})}return zt}function fe(){P.inGrid=!1,P.active=!1,P.preparing=!1,P.tickSeen=null,P.finished=!1,P.lapsDone=0,P.bestMs=null,P.lastLap=null,P.rank=0,P.fieldSize=0,xe(),a.clear(),Q("lan-results").classList.add("hidden"),Q("lan-countdown").classList.add("hidden"),Q("pause").classList.add("hidden"),Q("hud").classList.add("hidden"),Q("start").classList.remove("hidden"),Q("toast").classList.add("hidden"),N.state="start",X()}function hn(R){N.mode==="lan"&&(P.inGrid=!1,P.active=!1,P.preparing=!1,P.tickSeen=null,P.finished=!1,xe(),a.clear(),Q("lan-countdown").classList.add("hidden"),Q("lan-results").classList.add("hidden"),Q("hud").classList.add("hidden"),Q("start").classList.remove("hidden"),N.state="start",Qe(R,"off"),X())}async function Zn(R){N.mode="lan";const I=(R.grid||[]).find(Rt=>Rt.id===P.id);if(P.slot=I?I.slot:-1,P.inGrid=!!I,P.laps=R.laps||P.laps,P.timeLimit=R.timeLimit||0,P.round=R.round,P.fiveLights=R.lights===5,P.phase="countdown",P.tickSeen=null,P.preparing=!1,!I){X();return}if(Ht!==c.id){P.preparing=!0;try{await ut(c)}finally{P.preparing=!1}}if(P.phase!=="countdown"&&P.phase!=="racing"||!P.inGrid||R.round!==P.round)return;xe(),J?.setDriverColor(P.color??16759332);const V=$n(I.slot),ct=R.grid.find(Rt=>Rt.slot===(I.slot^1)),bt=ct?$n(ct.slot):V;rt.set((V.x+bt.x)/2,V.y,(V.z+bt.z)/2),L.placeAt(V.x,V.z,V.yaw,V.y),q.resetAll(),q.resync(L.pos),dt=U.nearestIndex(L.pos.x,L.pos.z),N.lastLap=null,N.offTimer=0,N.revTime=0,N.revDist=0,N.gateSuppressUntil=0,N.offTimer=0,Tt=0,K=!0,nt=0,Ct=0,a.clear(),P.active=!1,P.finished=!1,P.lapsDone=0,P.bestMs=null,P.lastLap=null,P.rank=0,P.fieldSize=(R.grid||[]).length,P.finishMs=null,P.startSim=N.simTime,P.lastSend=0,Q("start").classList.add("hidden"),Q("lan-results").classList.add("hidden"),Q("hud").classList.remove("hidden"),Q("hint-center").classList.add("hidden"),N.state="drive";for(const Rt of R.grid||[]){if(Rt.id===P.id)continue;const Wt=(P.players||[]).find(oe=>oe.id===Rt.id)||null,jt=$n(Rt.slot);qe(Rt.id,Wt,{x:jt.x,y:jt.y,z:jt.z,yaw:jt.yaw})}P.tickSeen===0||P.phase==="racing"?_n():(Se(P.fiveLights?0:6-(P.tickSeen||R.secs||3)),P.fiveLights&&ue.send({t:"gridReady",round:R.round})),C=performance.now();const ot=V.yaw;p.position.set(V.x,V.y+.9,V.z),p.lookAt(V.x+Math.sin(ot)*14,V.y+.64,V.z+Math.cos(ot)*14)}const Ye=Array.from(document.querySelectorAll("#lan-lights i"));let Ni;function Se(R,I=!1){clearTimeout(Ni);const V=Q("lan-countdown");V.classList.remove("hidden"),V.classList.toggle("go",I),Ye.forEach((bt,ot)=>bt.classList.toggle("lit",ot<R));const ct=I?"熄灯发车":R?"红灯 "+R+" / 5":"等待车手就位";Q("lan-lights").setAttribute("aria-label",ct),Q("lan-count-sub").textContent=I?"":R?"熄灯发车 · "+P.laps+" 圈"+(P.timeLimit?" · "+Ui(P.timeLimit):""):"等待车手就位",I&&(Ni=setTimeout(()=>V.classList.add("hidden"),460))}function _n(){P.active||(Se(0,!0),P.active=!0,P.phase="racing",P.startSim=N.simTime,P.goAt=performance.now(),C=performance.now(),Tt=0,_t())}ue.on("status",R=>{N.mode==="lan"&&(P.connected=R.state==="open",R.state==="connecting"?P.error||Qe(P.hostOverride?"连接"+Ot()+" …":t?"连接本机房间…":"连接中…","wait"):R.state==="closed"?(P.players=[],P.id=null,P.myReady=!1,P.error||(P.error="重连中，请检查同一 Wi-Fi、主机前台和设备隔离设置"),(P.inGrid||N.state==="drive"||N.state==="results")&&hn("与房间断开，已退出本局")):R.state==="error"?(P.error=R.error||"连接失败",Qe(P.error,"off")):R.state==="open"&&(P.error="",Qe("已连接","ok")),X())}),ue.on("welcome",R=>{P.id=R.id,P.color=R.color,P.colorIdx=R.colorIdx,P.laps=R.laps||3,P.max=R.max||7,P.phase=R.phase||"lobby",P.timeLimit=R.timeLimit||0,P.hostId=R.hostId||null,P.error="",X()}),ue.on("lobby",R=>{P.phase=R.phase||P.phase,P.laps=R.laps||P.laps,P.timeLimit=R.timeLimit||0,P.hostId=R.hostId||null,P.players=R.players||[];const I=P.players.find(V=>V.id===P.id);P.myReady=!!(I&&I.ready),R.phase==="lobby"&&fe(),X()}),ue.on("countdown",R=>{N.mode==="lan"&&(P.phase="countdown",P.laps=R.laps||P.laps,P.timeLimit=R.timeLimit||0,Q("lan-countdown").classList.add("hidden"),Zn(R).catch(I=>{console.error(I),Qe("进入比赛失败","off")}))}),ue.on("tick",R=>{!P.inGrid||P.phase!=="countdown"||R.round!==P.round||(R.n>0?(P.tickSeen=R.n,P.preparing||Se(R.lit??6-R.n)):P.fiveLights||(P.tickSeen=0,P.preparing||_n()))}),ue.on("go",R=>{!P.inGrid||P.phase!=="countdown"||R.round!==P.round||(P.tickSeen=0,P.preparing||_n())}),ue.on("state",R=>{if(N.mode!=="lan"||!P.inGrid||P.preparing)return;const I=R.p||[],V=R.order||[],ct=V.indexOf(P.id);ct>=0&&(P.rank=ct+1),P.fieldSize=V.length||P.fieldSize;const bt=performance.now();for(const ot of I){if(ot.id===P.id||ot.hasState===!1||![ot.x,ot.y,ot.z,ot.yaw].every(Number.isFinite)||ot.x===0&&ot.y===0&&ot.z===0)continue;let Rt=P.remotes.get(ot.id);if(!Rt){const Wt=P.players.find(jt=>jt.id===ot.id)||ot;Rt=qe(ot.id,Wt,ot)}Rt.samples.push({t:bt,x:ot.x,y:ot.y,z:ot.z,yaw:ot.yaw,steer:ot.steer,kmh:ot.kmh,finished:ot.finished}),Rt.samples.length>12&&Rt.samples.shift(),Rt.lastSeen=bt}for(const ot of[...P.remotes.keys()])!I.some(Rt=>Rt.id===ot)&&bt-P.remotes.get(ot).lastSeen>3e3&&_e(ot)}),ue.on("playerLeft",R=>_e(R.id)),ue.on("error",R=>{P.error=R.error||"房间错误",Qe(P.error,"off"),X()}),ue.on("raceEnd",R=>{if(N.mode!=="lan")return;P.phase="finished",P.active=!1,P.preparing=!1,P.inGrid=!1,a.clear(),Q("lan-countdown").classList.add("hidden"),Q("hud").classList.add("hidden"),xe();const I=Q("lan-results-list");I.innerHTML="";const V=document.createElement("div");V.className="res-sub";const ct={all:"全员完赛",grace:"完赛宽限到时",timeout:"比赛时间到"}[R.reason]||"";R.timeLimit&&(P.timeLimit=R.timeLimit),V.textContent=`${R.laps||P.laps} 圈${P.timeLimit?" · 限时 "+Ui(P.timeLimit):""} · ${(R.results||[]).length} 人${ct?" · "+ct:""}`,I.appendChild(V);let bt=null;for(const ot of R.results||[]){const Rt=document.createElement("div");Rt.className="res-row"+(ot.id===P.id?" me":"")+(ot.finished?"":" dnf"),Rt.innerHTML=`<span class="res-rank">${ot.rank}</span><span class="res-dot" style="background:${Ii(ot.color)}"></span><span class="res-name"></span><span class="res-veh"></span><span class="res-time"></span><span class="res-best"></span>`,Rt.querySelector(".res-name").textContent=ot.name+(ot.id===P.id?"（我）":""),Rt.querySelector(".res-veh").textContent=xs(ot.vehicle),Rt.querySelector(".res-time").textContent=ot.finished&&ot.totalMs!=null?on(ot.totalMs):`未完成 ${ot.lapsDone||0}/${R.laps||P.laps}`,Rt.querySelector(".res-best").textContent=ot.bestMs!=null?`最快 ${on(ot.bestMs)}`:"最快 --",I.appendChild(Rt),ot.id===P.id&&(bt=ot.rank)}if(bt){const ot=document.createElement("div");ot.className="res-sub",ot.style.marginTop="8px",ot.textContent=`你的名次：第 ${bt} 名`,I.appendChild(ot)}Q("lan-results").classList.remove("hidden"),N.state="results",X()});function Fi(R){if(Y.invalidate(),R==="lan"||R!=="single"&&R!=="lan"||N.mode===R||N.state!=="start")return;N.mode=R,document.querySelectorAll("#mode-tabs .tab").forEach(V=>V.classList.toggle("active",V.dataset.mode===R));const I=document.querySelector(".start-card");if(I&&I.classList.toggle("lan-mode",R==="lan"),Q("single-actions").classList.toggle("hidden",R==="lan"),Q("lan-panel").classList.toggle("hidden",R!=="lan"),R==="lan"){if(t){const V=Q("lan-host");V&&(V.value=P.hostOverride||"")}t&&P.hostOverride}else ue.disconnect(),P.connected=!1,P.inGrid=!1,P.active=!1,P.finished=!1,P.myReady=!1,P.players=[],xe(),Q("lan-countdown").classList.add("hidden"),Q("lan-results").classList.add("hidden"),yt(),q.resetAll(),q.resync(L.pos),N.lastLap=null,X()}function tn(R){requestAnimationFrame(tn);const I=Math.min(Math.max((R-C)/1e3,.001),ce.maxFrameDt);C=R,Tg(a,N,Jt,L.speedKmh),a.update(I,N.state==="start"),N.frames++,N.frameMs+=(I*1e3-N.frameMs)*.08,N.fpsAcc+=I,N.fpsFrames++,N.fpsAcc>=.5&&(N.fps=N.fpsFrames/N.fpsAcc,N.fpsAcc=0,N.fpsFrames=0);const V=N.mode==="lan"&&N.state==="drive"&&!P.active,ct=N.state==="drive"&&!N.portraitBlocked&&!V;if(ct){Tt+=I;let Rt=0;const Wt=N.mode==="lan"&&P.finished?{steer:0,throttle:0,brake:.4}:Ag(a,I),jt=N.mode==="lan"&&P.inGrid&&P.remotes.size?Ue():null;for(;Tt>=ae&&Rt<16;){const oe=L.pos.x,ge=L.pos.z,be=L.step(ae,Wt);if(jt&&jt.length)for(const Re of Gg(L,jt,void 0,N.simTime))be.push(Re);N.simTime+=ae;const Ne=N.simTime<N.gateSuppressUntil,xn=q.update({x:oe,z:ge},{x:L.pos.x,z:L.pos.z},N.simTime-ae,N.simTime,Ne);G.record(N.simTime,L,Wt,xn),pe(xn),pi(be),Cg(L,be),Tt-=ae,Rt++}Tt>ae*8&&(Tt=0,vt++),Ae(I),nt+=L.speed/ce.kart.wheelRadius*I,Ct=nt,Zt(Wt.throttle,Wt.brake),tt.update(L,Wt)}if((N.state==="drive"||N.state==="paused"||N.state==="start")&&(J||lt)?En(ct?I:0):(N.state==="loading"||N.state==="loadingVehicle"||!J&&!lt)&&(p.position.set($.x,$.y+.9,$.z),p.lookAt($.x+Math.sin($.yaw)*14,$.y+.64,$.z+Math.cos($.yaw)*14)),N.mode==="lan"&&P.inGrid&&P.active){const Rt=performance.now();if(Rt-P.lastSend>=50){P.lastSend=Rt;const Wt=U.lane[dt]?U.lane[dt].s:0;ue.sendState({x:L.pos.x,y:L.pos.y,z:L.pos.z,yaw:Math.atan2(Math.sin(L.yaw),Math.cos(L.yaw)),steer:L.steer,kmh:L.speedKmh,s:Wt,lapsDone:P.lapsDone,finished:P.finished})}}if(N.mode==="lan"&&de(N.state==="drive"?I:0),a.controlMode==="tilt"){const Rt=Q("tilt-dot");Rt&&(Rt.style.left=`${(50+a.tilt.value*46).toFixed(1)}%`);const Wt=Q("tilt-text");if(Wt){const jt=`体感转向 ${a.tilt.value>.02?"右":a.tilt.value<-.02?"左":""} ${Math.round(Math.abs(a.tilt.value)*100)}%`;Wt.textContent!==jt&&(Wt.textContent=jt)}}Ms(),O(p,N.state==="drive"||N.state==="paused",we.shadows,we.aggregate),N.state==="welcome"?Y.drawWelcome(m,U,S):N.mode==="single"&&N.state==="start"?Y.draw():N.state!=="error"&&g.render(m,p),Lt.state=N.state,Lt.view=N.view,Lt.fps=Math.round(N.fps*10)/10,Lt.ms=Math.round(N.frameMs*100)/100,Lt.calls=g.info.render.calls,Lt.tris=g.info.render.triangles,Lt.kmh=Math.round(L.speedKmh*10)/10,Lt.lapState=q.state,Lt.lapMs=q.state==="timing"?Math.round((N.simTime-q.lapStart)*1e3):0,Lt.lapNo=q.lapNo,Lt.surface=L.surface,Lt.simTime=Math.round(N.simTime*1e3)/1e3,Lt.pos=[Math.round(L.pos.x*100)/100,Math.round(L.pos.y*100)/100,Math.round(L.pos.z*100)/100],Lt.yaw=Math.round(L.yaw*1e3)/1e3,Lt.yawRate=Math.round(L.yawRate*1e3)/1e3,Lt.yawRate=Math.round(L.yawRate*1e3)/1e3,Lt.offTrack=N.offTimer>.05,Lt.gear=L.gear,Lt.rpm=Math.round(L.rpm),Lt.shifts=L.shiftCount;const bt=Q("steer-wheel"),ot=a.wheel.dragging?a.wheel.angleDeg:L.steer*a.wheel.maxDeg;bt&&(bt.style.transform=`rotate(${ot.toFixed(1)}deg)`),Lt.wheelSteer=Math.round(a.wheel.steer*1e3)/1e3,Lt.wheelDeg=Math.round(ot*10)/10,Lt.controlMode=a.controlMode,Lt.tiltActive=a.tilt.active,Lt.tiltSource=a.tilt.source,Lt.tiltValue=Math.round(a.tilt.value*1e3)/1e3,Lt.tiltDeg=Math.round(a.tilt.rawDeg*10)/10,Lt.tiltOffset=Math.round(a.tilt.offset*10)/10,Lt.holdGas=Math.round(a.hold.gas.value*1e3)/1e3,Lt.holdBrake=Math.round(a.hold.brake.value*1e3)/1e3,Lt.kartHits=Lt.kartHits||0,Lt.audio=tt.ready&&tt.ctx&&tt.ctx.state==="running"?"running":tt.ready?tt.ctx&&tt.ctx.state:"off",Lt.mode=N.mode,Lt.lanHost=P.hostOverride,Lt.lanUrl=ue.url||"",Lt.app=!!t,Lt.lanPhase=P.phase,Lt.lanActive=P.active,Lt.lanRemotes=P.remotes.size,Lt.lanRealModels=0;for(const Rt of P.remotes.values())Rt.vis.realModel?.visible&&Lt.lanRealModels++;Lt.lanRank=P.rank,Lt.lanTimeLimit=P.timeLimit,Lt.lanHostId=P.hostId,Lt.lanIsHost=gi(),Lt.lanLapsDone=P.lapsDone,Lt.lanFinished=P.finished,Lt.lanCountdown=Q("lan-countdown").classList.contains("hidden")?"":Q("lan-lights").getAttribute("aria-label"),Lt.lanLights=Lt.lanCountdown?Ye.filter(Rt=>Rt.classList.contains("lit")).length:0,Lt.vehicle=N.vehicleId,Lt.modelId=J?J.modelId:null,Lt.laps=d.stats.laps,Lt.stepOverflow=vt}function Ms(){if(N.state==="welcome"||N.state==="loading"||N.state==="start"||N.state==="loadingVehicle"||N.state==="error")return;const R=q.snapshot(N.simTime),I=Q("t-cur"),V=Q("timing");R.timing?I.textContent=on(R.currentMs):I.textContent="--:--.---";const ct=R.timing&&R.invalidReasons.length>0;V.classList.toggle("invalid",ct);const bt=N.mode==="lan"&&P.inGrid;Q("t-best").textContent=bt?P.bestMs!=null?on(P.bestMs):"--:--.---":d.best?on(d.best.ms):"--:--.---";const ot=bt?P.lastLap:N.lastLap;Q("t-last").textContent=ot?`${on(ot.lapTimeMs)}${ot.valid?"":" ✕"}`:"--:--.---",Q("t-last").style.color=ot&&!ot.valid?"#ff9c9c":"";const Rt=Q("chip-state"),Wt=Q("chip-off"),jt=Q("chip-invalid"),oe=N.mode==="lan"&&N.state==="drive"&&!P.active;N.mode==="lan"&&P.finished?Rt.textContent="已完赛 · 等待其他车手":R.timing?Rt.textContent=`第 ${R.lapNo} 圈 · 计时中`:oe?Rt.textContent="等待发车":L.speedKmh<1.5?Rt.textContent="踩油门起步":Rt.textContent="助跑中 · 过线开表";const ge=Q("chip-rank");if(N.mode==="lan"&&N.state==="drive"&&P.inGrid&&P.rank>0){const bs=P.fieldSize||(P.players?P.players.length:0),_h=P.finished?"已完赛":oe?"发车准备":`圈 ${Math.min(P.lapsDone,P.laps)}/${P.laps}`;ge.textContent=`第 ${P.rank}/${bs} 名 · ${_h}`,ge.classList.remove("hidden")}else ge.classList.add("hidden");Wt.classList.toggle("hidden",!(N.offTimer>.06));const be=Q("chip-time");if(be)if(N.mode==="lan"&&P.inGrid&&P.active&&P.timeLimit>0){const bs=Math.max(0,P.timeLimit-(performance.now()-P.goAt)/1e3);be.textContent=`剩余 ${Math.floor(bs/60)}:${String(Math.floor(bs%60)).padStart(2,"0")}`,be.classList.toggle("warn",bs<30),be.classList.remove("hidden")}else be.classList.add("hidden");R.timing&&R.invalidReasons.length?(jt.classList.remove("hidden"),jt.textContent=`无效: ${Aa(R.invalidReasons)}`):jt.classList.add("hidden"),Q("speed").textContent=String(Math.round(L.speedKmh)),Q("gear").textContent=L.gearLabel,Q("rpm").textContent=String(Math.round(L.rpm));const Ne=ce.kart.idleRpm||0,xn=Math.max(1,ce.kart.limiterRpm||1),Re=Kt((L.rpm-Ne)/Math.max(1,xn-Ne),0,1),rn=Q("rpmfill");rn.style.width=`${Math.round(Re*100)}%`,rn.classList.toggle("hot",Re>.92);const Ks=Q("surface-chip"),Ss=ce.surfaces[L.surface]||ce.surfaces.ROAD;Ks.textContent=Ss.valid?Ss.key:`${Ss.key} · 无效路面`,Ks.classList.toggle("off",!Ss.valid);const Ke=Q("hint-center");N.mode==="lan"?Ke.classList.add("hidden"):N.state==="drive"&&R.state==="runout"&&L.speedKmh<1.5?(Ke.classList.remove("hidden"),Ke.textContent="踩油门起步"):N.state==="drive"&&R.state==="runout"?(Ke.classList.remove("hidden"),Ke.textContent="冲向起终点线开始计时"):Ke.classList.add("hidden");const vh=Q("toast");N.toastUntil&&performance.now()>N.toastUntil&&(vh.classList.add("hidden"),N.toastUntil=0),N.state==="drive"&&Bt()}a.on("startKey",()=>{N.state==="start"?Ut():N.state==="paused"&&Pt()}),a.on("reset",ft),a.on("camera",()=>{N.state==="drive"&&Vt()}),a.on("pause",()=>{(N.state==="drive"||N.state==="paused")&&Pt()}),a.on("confirm",()=>{N.state==="start"?Ut():N.state==="paused"&&Pt()}),a.on("blur",()=>{N.state==="drive"&&Pt()}),a.on("hidden",()=>{N.state==="drive"&&Pt()}),a.on("audio",()=>{N.state==="drive"&&Z()}),Q("btn-start").addEventListener("click",Ut),Q("btn-camera").addEventListener("click",()=>{N.state==="drive"&&Vt()}),Q("btn-reset").addEventListener("click",ft),Q("btn-pause").addEventListener("click",Pt),Q("btn-audio").addEventListener("click",()=>{N.state==="drive"&&Z()}),Q("btn-resume").addEventListener("click",Pt),Q("btn-togrid").addEventListener("click",kt),Q("btn-clear").addEventListener("click",Mt),Q("btn-change-car").addEventListener("click",St),document.querySelectorAll("#mode-tabs .tab").forEach(R=>{R.addEventListener("click",()=>{N.state==="start"&&!ee&&Fi(R.dataset.mode)})}),Q("btn-ready").addEventListener("click",()=>{N.mode==="lan"&&P.connected&&P.phase==="lobby"&&!P.inGrid&&(_t(),ue.setReady(!P.myReady))}),Q("lan-name").addEventListener("input",()=>mt()),Q("ls-laps-dec").addEventListener("click",()=>W({laps:Kt(P.laps-1,1,9)})),Q("ls-laps-inc").addEventListener("click",()=>W({laps:Kt(P.laps+1,1,9)})),Q("ls-time-dec").addEventListener("click",()=>j(-1)),Q("ls-time-inc").addEventListener("click",()=>j(1)),Q("btn-lan-lobby").addEventListener("click",()=>{N.mode==="lan"&&ue.requestLobby()}),Q("btn-lan-join").addEventListener("click",()=>{N.mode!=="lan"||N.state!=="start"||(Q("lan-host")&&Q("lan-host").value,void 0)}),Q("btn-lan-self").addEventListener("click",()=>{N.mode!=="lan"||N.state!=="start"||Q("lan-host")&&(Q("lan-host").value="")}),Q("lan-host").addEventListener("keydown",R=>{R.key==="Enter"&&(R.preventDefault(),Q("btn-lan-join").click())}),Q("btn-lan-copy").addEventListener("click",Yt),t&&(document.addEventListener("visibilitychange",()=>{!document.hidden&&N.mode==="lan"&&Gt()}),Gt(),setInterval(()=>{N.mode==="lan"&&N.state==="start"&&Gt()},4e3));{let R="";try{R=localStorage.getItem("nkv1:playerName")||""}catch{}R&&(Q("lan-name").value=R.replace(/[<>]/g,"").slice(0,10))}const ys=()=>{Y.invalidate();const R=window.innerWidth,I=window.innerHeight;g.setSize(R,I,!1),p.aspect=R/I,p.updateProjectionMatrix();const V=I>R*1.05&&Math.min(R,I)<700;N.portraitBlocked=V,Q("portrait").classList.toggle("hidden",!V)};window.addEventListener("resize",ys),ys(),xg(N,ys);const Ys=rg();function kr(){N.state!=="welcome"||N.portraitBlocked||(a.clear(),N.state="start",Q("welcome").classList.add("hidden"),Q("start").classList.remove("hidden"),Y.invalidate(),Ys?.())}Q("welcome").addEventListener("click",kr),a.on("welcome",kr),window.addEventListener("keydown",R=>{N.state!=="welcome"||R.repeat||R.metaKey||R.ctrlKey||R.altKey||["Enter","NumpadEnter","Space","KeyW","ArrowUp"].includes(R.code)&&(R.preventDefault(),R.stopImmediatePropagation(),kr())},!0),window.__game={get state(){return N.state},get view(){return N.view},get ready(){return N.state==="welcome"||N.state==="start"||N.state==="drive"||N.state==="paused"},diag:Lt,input:a,kart:L,world:S,course:U,lap:()=>q,store:()=>d,app:N,start:Ut,reset:ft,toggleCamera:Vt,togglePause:Pt,returnToGrid:kt,worldStats:S.stats,get kartModelLoaded(){return!!J},get vehicleId(){return N.vehicleId},get mode(){return N.mode},setMode:Fi,connectLanRoom:me,get lanHost(){return P.hostOverride},get lanIsHost(){return gi()},sendLanSettings:W,setControlMode(R){a.setControlMode(R),o()},lanClient:ue,get lan(){return P},vehicles:ts,kartModel:()=>J,changeVehicle:St,audioReady:()=>tt.ready,setView(R){(R==="cockpit"||R==="chase")&&(N.view=R,z(),K=!0)},debugPlace(R,I=0){let V=0;for(let ot=0;ot<U.lane.length;ot++)U.lane[ot].s<=R&&(V=ot);const ct=U.lane[V],bt=U.tangents[V];return L.placeAt(ct.x,ct.z,Math.atan2(bt.x,bt.z),ct.y+3),dt=V,q.resync(L.pos),K=!0,I>0&&(L.vx=bt.x*(I/3.6),L.vz=bt.z*(I/3.6)),{idx:V,s:ct.s,pos:[L.pos.x,L.pos.y,L.pos.z]}},forceLap(R,I=!0){const V=Math.round(R/3),ct={type:"lap",lapNo:1,lapTimeMs:R,valid:I,reasons:I?[]:["out"],sectorsMs:[V,V,R-2*V],time:N.simTime};return pe([ct]),ct}},$t(),Q("vehicle-name").textContent=c.name,N.state="start",Q("loading").classList.add("hidden"),Q("start").classList.remove("hidden");const gh=!1;N.state="welcome",Q("start").classList.add("hidden"),Q("welcome").classList.remove("hidden"),C=performance.now(),requestAnimationFrame(tn)}cv().catch(i=>{console.error(i),N.state="error",document.body.innerHTML=`<div style="padding:40px;color:#ff9c9c;font-family:monospace;white-space:pre-wrap">初始化失败：${String(i&&i.stack||i)}</div>`});
