var g0=Object.defineProperty;var v0=(r,e,t)=>e in r?g0(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var S=(r,e,t)=>v0(r,typeof e!="symbol"?e+"":e,t);(function(){let r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(let i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(let s of i)if(s.type==="childList")for(let n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&t(n)}).observe(document,{childList:!0,subtree:!0});function e(i){let s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(i){if(i.ep)return;i.ep=!0;let s=e(i);fetch(i.href,s)}})();var Gu="170",E0=0,Vd=1,y0=2,pm=1,x0=2,ws=3,Is=0,xi=1,os=2,Cs=0,ur=1,Oc=2,Bd=3,Gd=4,_0=5,Cn=100,T0=101,M0=102,w0=103,b0=104,S0=200,R0=201,A0=202,C0=203,zc=204,Vc=205,P0=206,I0=207,L0=208,H0=209,D0=210,U0=211,N0=212,F0=213,k0=214,Bc=0,Gc=1,Wc=2,gr=3,Xc=4,jc=5,qc=6,Yc=7,mm=0,O0=1,z0=2,en=0,fm=1,gm=2,vm=3,Em=4,V0=5,ym=6,xm=7,Wd="attached",B0="detached",_m=300,vr=301,Er=302,Kc=303,Jc=304,al=306,yr=1e3,as=1001,Da=1002,ui=1003,Tm=1004,$r=1005,qt=1006,Aa=1007,ls=1008,Ls=1009,Mm=1010,wm=1011,ao=1012,Wu=1013,Ln=1014,yi=1015,Pi=1016,Xu=1017,ju=1018,xr=1020,bm=35902,Sm=1021,Rm=1022,ki=1023,Am=1024,Cm=1025,dr=1026,_r=1027,qu=1028,Yu=1029,Pm=1030,Ku=1031,Ju=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,Qc=35840,Zc=35841,$c=35842,eh=35843,th=36196,ih=37492,sh=37496,nh=37808,rh=37809,oh=37810,ah=37811,lh=37812,ch=37813,hh=37814,uh=37815,dh=37816,ph=37817,mh=37818,fh=37819,gh=37820,vh=37821,Ha=36492,Eh=36494,yh=36495,Im=36283,xh=36284,_h=36285,Th=36286,G0=2200,W0=2201,X0=2202,lo=2300,co=2301,$l=2302,ar=2400,lr=2401,Ua=2402,Qu=2500,j0=2501,q0=0,Lm=1,Mh=2,Y0=3200,K0=3201,Hm=0,J0=1,Qs="",Jt="srgb",ni="srgb-linear",ll="linear",dt="srgb",Bn=7680,Xd=519,Q0=512,Z0=513,$0=514,Dm=515,eg=516,tg=517,ig=518,sg=519,wh=35044;var jd="300 es",As=2e3,Na=2001,Hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let s=0,n=i.length;s<n;s++)i[s].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,io=Math.PI/180,Tr=180/Math.PI;function es(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[r&255]+ii[r>>8&255]+ii[r>>16&255]+ii[r>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function Dt(r,e,t){return Math.max(e,Math.min(t,r))}function Zu(r,e){return(r%e+e)%e}function ng(r,e,t,i,s){return i+(r-e)*(s-i)/(t-e)}function rg(r,e,t){return r!==e?(t-r)/(e-r):0}function so(r,e,t){return(1-t)*r+t*e}function og(r,e,t,i){return so(r,e,1-Math.exp(-t*i))}function ag(r,e=1){return e-Math.abs(Zu(r,e*2)-e)}function lg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function cg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function hg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function ug(r,e){return r+Math.random()*(e-r)}function dg(r){return r*(.5-Math.random())}function pg(r){r!==void 0&&(qd=r);let e=qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mg(r){return r*io}function fg(r){return r*Tr}function gg(r){return(r&r-1)===0&&r!==0}function vg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Eg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function yg(r,e,t,i,s){let n=Math.cos,o=Math.sin,a=n(t/2),l=o(t/2),c=n((e+i)/2),h=o((e+i)/2),u=n((e-i)/2),d=o((e-i)/2),p=n((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*p,a*c);break;case"YXY":r.set(l*p,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function pt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var xg={DEG2RAD:io,RAD2DEG:Tr,generateUUID:es,clamp:Dt,euclideanModulo:Zu,mapLinear:ng,inverseLerp:rg,lerp:so,damp:og,pingpong:ag,smoothstep:lg,smootherstep:cg,randInt:hg,randFloat:ug,randFloatSpread:dg,seededRandom:pg,degToRad:mg,radToDeg:fg,isPowerOfTwo:gg,ceilPowerOfTwo:vg,floorPowerOfTwo:Eg,setQuaternionFromProperEuler:yg,normalize:pt,denormalize:$i},ie=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),n=this.x-e.x,o=this.y-e.y;return this.x=n*i-o*s+e.x,this.y=n*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class r{constructor(e,t,i,s,n,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,o,a,l,c)}set(e,t,i,s,n,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=n,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=s[0],f=s[3],m=s[6],E=s[1],_=s[4],y=s[7],R=s[2],T=s[5],C=s[8];return n[0]=o*v+a*E+l*R,n[3]=o*f+a*_+l*T,n[6]=o*m+a*y+l*C,n[1]=c*v+h*E+u*R,n[4]=c*f+h*_+u*T,n[7]=c*m+h*y+u*C,n[2]=d*v+p*E+g*R,n[5]=d*f+p*_+g*T,n[8]=d*m+p*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*n*h+i*a*l+s*n*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*n,p=c*n-o*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*n-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*n)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,n,o,a){let l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ec.makeScale(e,t)),this}rotate(e){return this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ec=new Ke;function Um(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ho(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _g(){let r=ho("canvas");return r.style.display="block",r}var Yd={};function eo(r){r in Yd||(Yd[r]=!0,console.warn(r))}function Tg(r,e,t){return new Promise(function(i,s){function n(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}function Mg(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wg(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(r.r=Ps(r.r),r.g=Ps(r.g),r.b=Ps(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qs?ll:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ps(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function pr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Kd=[.64,.33,.3,.6,.15,.06],Jd=[.2126,.7152,.0722],Qd=[.3127,.329],Zd=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[ni]:{primaries:Kd,whitePoint:Qd,transfer:ll,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:Jd,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:Kd,whitePoint:Qd,transfer:dt,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:Jd,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});var Gn,bh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gn===void 0&&(Gn=ho("canvas")),Gn.width=e.width,Gn.height=e.height;let i=Gn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Gn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),n=s.data;for(let o=0;o<n.length;o++)n[o]=Ps(n[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ps(t[i]/255)*255):t[i]=Ps(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bg=0,Fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?n.push(tc(s[o].image)):n.push(tc(s[o]))}else n=tc(s);i.url=n}return t||(e.images[this.uuid]=i),i}};function tc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?bh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sg=0,Qt=class r extends Hs{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=as,s=as,n=qt,o=ls,a=ki,l=Ls,c=r.DEFAULT_ANISOTROPY,h=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=es(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_m)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yr:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yr:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=_m;Qt.DEFAULT_ANISOTROPY=1;var rt=class r{constructor(e=0,t=0,i=0,s=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*n,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*n,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*n,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,n,o=e.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],p=o[2],g=o[6],v=o[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(d+g)<.1&&Math.abs(a+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(a+1)/2,E=(u+1)/2,_=(v+1)/2,y=(l+h)/4,R=(c+p)/4,T=(d+g)/4;return m>E&&m>_?m<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(m),s=y/i,n=R/i):E>_?E<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(E),i=y/s,n=T/s):_<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(_),i=R/n,s=T/n),this.set(i,s,n,t),this}let f=Math.sqrt((g-d)*(g-d)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(c-p)/f,this.z=(h-l)/f,this.w=Math.acos((a+u+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sh=class extends Hs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let n=new Qt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);n.flipY=!1,n.generateMipmaps=i.generateMipmaps,n.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=n.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,n=this.textures.length;s<n;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Sh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ka=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},uo=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xe=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,n,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=n[o+0],p=n[o+1],g=n[o+2],v=n[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let f=1-a,m=l*d+c*p+h*g+u*v,E=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let R=Math.sqrt(_),T=Math.atan2(R,m*E);f=Math.sin(f*T)/R,a=Math.sin(a*T)/R}let y=a*E;if(l=l*f+d*y,c=c*f+p*y,h=h*f+g*y,u=u*f+v*y,f===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,n,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=n[o],d=n[o+1],p=n[o+2],g=n[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,n=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(n/2),d=l(i/2),p=l(s/2),g=l(n/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],n=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(n-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(n+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(n-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(n+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,n=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-n*l,this._y=s*h+o*l+n*a-i*c,this._z=n*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-n*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,n=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+n*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=n,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*n+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},x=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*s,this.y=n[1]*t+n[4]*i+n[7]*s,this.z=n[2]*t+n[5]*i+n[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=e.elements,o=1/(n[3]*t+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*s+n[12])*o,this.y=(n[1]*t+n[5]*i+n[9]*s+n[13])*o,this.z=(n[2]*t+n[6]*i+n[10]*s+n[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,n=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-n*s),u=2*(n*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-n*u,this.z=s+l*u+n*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*s,this.y=n[1]*t+n[5]*i+n[9]*s,this.z=n[2]*t+n[6]*i+n[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,n=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-n*a,this.y=n*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new x,ep=new xe,Hi=class{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=n.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ji):Ji.fromBufferAttribute(n,o),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let n=0,o=s.length;n<o;n++)this.expandByObject(s[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Qo.subVectors(this.max,Vr),Wn.subVectors(e.a,Vr),Xn.subVectors(e.b,Vr),jn.subVectors(e.c,Vr),Ws.subVectors(Xn,Wn),Xs.subVectors(jn,Xn),_n.subVectors(Wn,jn);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-_n.z,_n.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,_n.z,0,-_n.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-_n.y,_n.x,0];return!sc(t,Wn,Xn,jn,Qo)||(t=[1,0,0,0,1,0,0,0,1],!sc(t,Wn,Xn,jn,Qo))?!1:(Zo.crossVectors(Ws,Xs),t=[Zo.x,Zo.y,Zo.z],sc(t,Wn,Xn,jn,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Es=[new x,new x,new x,new x,new x,new x,new x,new x],Ji=new x,Jo=new Hi,Wn=new x,Xn=new x,jn=new x,Ws=new x,Xs=new x,_n=new x,Vr=new x,Qo=new x,Zo=new x,Tn=new x;function sc(r,e,t,i,s){for(let n=0,o=r.length-3;n<=o;n+=3){Tn.fromArray(r,n);let a=s.x*Math.abs(Tn.x)+s.y*Math.abs(Tn.y)+s.z*Math.abs(Tn.z),l=e.dot(Tn),c=t.dot(Tn),h=i.dot(Tn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rg=new Hi,Br=new x,nc=new x,Oi=class{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Rg.setFromPoints(e).getCenter(i);let s=0;for(let n=0,o=e.length;n<o;n++)s=Math.max(s,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(nc)),this.expandByPoint(Br.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ys=new x,rc=new x,$o=new x,js=new x,oc=new x,ea=new x,ac=new x,Mr=class{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rc.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),js.copy(this.origin).sub(rc);let n=e.distanceTo(t)*.5,o=-this.direction.dot($o),a=js.dot(this.direction),l=-js.dot($o),c=js.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=n*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=n,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-n,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*n+a)),d=u>0?-n:Math.min(Math.max(-n,-l),n),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-n,-l),n),p=d*(d+2*l)+c):(u=Math.max(0,-(o*n+a)),d=u>0?n:Math.min(Math.max(-n,-l),n),p=-u*u+d*(d+2*l)+c);else d=o>0?-n:n,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rc).addScaledVector($o,d),p}intersectSphere(e,t){ys.subVectors(e.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,n=e.radius*e.radius;if(s>n)return null;let o=Math.sqrt(n-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,n,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(n=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(n=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||n>s||((n>i||isNaN(i))&&(i=n),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,i,s,n){oc.subVectors(t,e),ea.subVectors(i,e),ac.crossVectors(oc,ea);let o=this.direction.dot(ac),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;js.subVectors(this.origin,e);let l=a*this.direction.dot(ea.crossVectors(js,ea));if(l<0)return null;let c=a*this.direction.dot(oc.cross(js));if(c<0||l+c>o)return null;let h=-a*js.dot(ac);return h<0?null:this.at(h/o,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class r{constructor(e,t,i,s,n,o,a,l,c,h,u,d,p,g,v,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,o,a,l,c,h,u,d,p,g,v,f)}set(e,t,i,s,n,o,a,l,c,h,u,d,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=n,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/qn.setFromMatrixColumn(e,0).length(),n=1/qn.setFromMatrixColumn(e,1).length(),o=1/qn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,n=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(n),u=Math.sin(n);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Cg)}lookAt(e,t,i){let s=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),qs.crossVectors(i,Ai),qs.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),qs.crossVectors(i,Ai)),qs.normalize(),ta.crossVectors(Ai,qs),s[0]=qs.x,s[4]=ta.x,s[8]=Ai.x,s[1]=qs.y,s[5]=ta.y,s[9]=Ai.y,s[2]=qs.z,s[6]=ta.z,s[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],f=i[10],m=i[14],E=i[3],_=i[7],y=i[11],R=i[15],T=s[0],C=s[4],P=s[8],b=s[12],w=s[1],D=s[5],O=s[9],z=s[13],B=s[2],K=s[6],J=s[10],$=s[14],Y=s[3],se=s[7],de=s[11],Se=s[15];return n[0]=o*T+a*w+l*B+c*Y,n[4]=o*C+a*D+l*K+c*se,n[8]=o*P+a*O+l*J+c*de,n[12]=o*b+a*z+l*$+c*Se,n[1]=h*T+u*w+d*B+p*Y,n[5]=h*C+u*D+d*K+p*se,n[9]=h*P+u*O+d*J+p*de,n[13]=h*b+u*z+d*$+p*Se,n[2]=g*T+v*w+f*B+m*Y,n[6]=g*C+v*D+f*K+m*se,n[10]=g*P+v*O+f*J+m*de,n[14]=g*b+v*z+f*$+m*Se,n[3]=E*T+_*w+y*B+R*Y,n[7]=E*C+_*D+y*K+R*se,n[11]=E*P+_*O+y*J+R*de,n[15]=E*b+_*z+y*$+R*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15];return g*(+n*l*u-s*c*u-n*a*d+i*c*d+s*a*p-i*l*p)+v*(+t*l*p-t*c*d+n*o*d-s*o*p+s*c*h-n*l*h)+f*(+t*c*u-t*a*p-n*o*u+i*o*p+n*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],E=u*f*c-v*d*c+v*l*p-a*f*p-u*l*m+a*d*m,_=g*d*c-h*f*c-g*l*p+o*f*p+h*l*m-o*d*m,y=h*v*c-g*u*c+g*a*p-o*v*p-h*a*m+o*u*m,R=g*u*l-h*v*l-g*a*d+o*v*d+h*a*f-o*u*f,T=t*E+i*_+s*y+n*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=E*C,e[1]=(v*d*n-u*f*n-v*s*p+i*f*p+u*s*m-i*d*m)*C,e[2]=(a*f*n-v*l*n+v*s*c-i*f*c-a*s*m+i*l*m)*C,e[3]=(u*l*n-a*d*n-u*s*c+i*d*c+a*s*p-i*l*p)*C,e[4]=_*C,e[5]=(h*f*n-g*d*n+g*s*p-t*f*p-h*s*m+t*d*m)*C,e[6]=(g*l*n-o*f*n-g*s*c+t*f*c+o*s*m-t*l*m)*C,e[7]=(o*d*n-h*l*n+h*s*c-t*d*c-o*s*p+t*l*p)*C,e[8]=y*C,e[9]=(g*u*n-h*v*n-g*i*p+t*v*p+h*i*m-t*u*m)*C,e[10]=(o*v*n-g*a*n+g*i*c-t*v*c-o*i*m+t*a*m)*C,e[11]=(h*a*n-o*u*n-h*i*c+t*u*c+o*i*p-t*a*p)*C,e[12]=R*C,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*f+t*u*f)*C,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*f-t*a*f)*C,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,n=e.z;return t[0]*=i,t[4]*=s,t[8]*=n,t[1]*=i,t[5]*=s,t[9]*=n,t[2]*=i,t[6]*=s,t[10]*=n,t[3]*=i,t[7]*=s,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),n=1-i,o=e.x,a=e.y,l=e.z,c=n*o,h=n*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,n*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,n,o){return this.set(1,i,n,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,n=t._x,o=t._y,a=t._z,l=t._w,c=n+n,h=o+o,u=a+a,d=n*c,p=n*h,g=n*u,v=o*h,f=o*u,m=a*u,E=l*c,_=l*h,y=l*u,R=i.x,T=i.y,C=i.z;return s[0]=(1-(v+m))*R,s[1]=(p+y)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(d+m))*T,s[6]=(f+E)*T,s[7]=0,s[8]=(g+_)*C,s[9]=(f-E)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,n=qn.set(s[0],s[1],s[2]).length(),o=qn.set(s[4],s[5],s[6]).length(),a=qn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(n=-n),e.x=s[12],e.y=s[13],e.z=s[14],Qi.copy(this);let l=1/n,c=1/o,h=1/a;return Qi.elements[0]*=l,Qi.elements[1]*=l,Qi.elements[2]*=l,Qi.elements[4]*=c,Qi.elements[5]*=c,Qi.elements[6]*=c,Qi.elements[8]*=h,Qi.elements[9]*=h,Qi.elements[10]*=h,t.setFromRotationMatrix(Qi),i.x=n,i.y=o,i.z=a,this}makePerspective(e,t,i,s,n,o,a=As){let l=this.elements,c=2*n/(t-e),h=2*n/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(a===As)p=-(o+n)/(o-n),g=-2*o*n/(o-n);else if(a===Na)p=-o/(o-n),g=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,n,o,a=As){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-n),d=(t+e)*c,p=(i+s)*h,g,v;if(a===As)g=(o+n)*u,v=-2*u;else if(a===Na)g=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qn=new x,Qi=new he,Ag=new x(0,0,0),Cg=new x(1,1,1),qs=new x,ta=new x,Ai=new x,tp=new he,ip=new xe,ri=class r{constructor(e=0,t=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,n=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ip.setFromEuler(this),this.setFromQuaternion(ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,sp=new x,Yn=new xe,xs=new he,ia=new x,Gr=new x,Ig=new x,Lg=new xe,np=new x(1,0,0),rp=new x(0,1,0),op=new x(0,0,1),ap={type:"added"},Hg={type:"removed"},Kn={type:"childadded",child:null},lc={type:"childremoved",child:null},At=class r extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new x,t=new ri,i=new xe,s=new x(1,1,1);function n(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Ke}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yn.setFromAxisAngle(e,t),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(e,t){return Yn.setFromAxisAngle(e,t),this.quaternion.premultiply(Yn),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(op,e)}translateOnAxis(e,t){return sp.copy(e).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Gr,ia,this.up):xs.lookAt(ia,Gr,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Yn.setFromRotationMatrix(xs),this.quaternion.premultiply(Yn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ap),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hg),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ap),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let n=this.children[i].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function n(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];n(e.shapes,u)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(n(e.materials,this.material[l]));s.material=a}else s.material=n(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(n(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new x(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zi=new x,_s=new x,cc=new x,Ts=new x,Jn=new x,Qn=new x,lp=new x,hc=new x,uc=new x,dc=new x,pc=new rt,mc=new rt,fc=new rt,Zs=class r{constructor(e=new x,t=new x,i=new x){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zi.subVectors(e,t),s.cross(Zi);let n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(e,t,i,s,n){Zi.subVectors(s,t),_s.subVectors(i,t),cc.subVectors(e,t);let o=Zi.dot(Zi),a=Zi.dot(_s),l=Zi.dot(cc),c=_s.dot(_s),h=_s.dot(cc),u=o*c-a*a;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return n.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,i,s,n,o,a,l){return this.getBarycoord(e,t,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(e,t,i,s,n,o){return pc.setScalar(0),mc.setScalar(0),fc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,i),fc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pc,n.x),o.addScaledVector(mc,n.y),o.addScaledVector(fc,n.z),o}static isFrontFacing(e,t,i,s){return Zi.subVectors(i,t),_s.subVectors(e,t),Zi.cross(_s).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Zi.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,n){return r.getInterpolation(e,this.a,this.b,this.c,t,i,s,n)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,n=this.c,o,a;Jn.subVectors(s,i),Qn.subVectors(n,i),hc.subVectors(e,i);let l=Jn.dot(hc),c=Qn.dot(hc);if(l<=0&&c<=0)return t.copy(i);uc.subVectors(e,s);let h=Jn.dot(uc),u=Qn.dot(uc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Jn,o);dc.subVectors(e,n);let p=Jn.dot(dc),g=Qn.dot(dc);if(g>=0&&p<=g)return t.copy(n);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Qn,a);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return lp.subVectors(n,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(lp,a);let m=1/(f+v+d);return o=v*m,a=d*m,t.copy(i).addScaledVector(Jn,o).addScaledVector(Qn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},sa={h:0,s:0,l:0};function gc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var I=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Zu(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,o=2*i-n;this.r=gc(o,n,e+1/3),this.g=gc(o,n,e),this.b=gc(o,n,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=Jt){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=s[1],o=n.length;if(o===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Nm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return st.fromWorkingColorSpace(si.copy(this),e),Math.round(Dt(si.r*255,0,255))*65536+Math.round(Dt(si.g*255,0,255))*256+Math.round(Dt(si.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(si.copy(this),t);let i=si.r,s=si.g,n=si.b,o=Math.max(i,s,n),a=Math.min(i,s,n),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-n)/u+(s<n?6:0);break;case s:l=(n-i)/u+2;break;case n:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Jt){st.fromWorkingColorSpace(si.copy(this),e);let t=si.r,i=si.g,s=si.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ys),this.setHSL(Ys.h+e,Ys.s+t,Ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ys),e.getHSL(sa);let i=so(Ys.h,sa.h,t),s=so(Ys.s,sa.s,t),n=so(Ys.l,sa.l,t);return this.setHSL(i,s,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*s,this.g=n[1]*t+n[4]*i+n[7]*s,this.b=n[2]*t+n[5]*i+n[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new I;I.NAMES=Nm;var Dg=0,Li=class extends Hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=es(),this.name="",this.blending=ur,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Vc,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new I(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bn,this.stencilZFail=Bn,this.stencilZPass=Bn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==Is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Vc&&(i.blendDst=this.blendDst),this.blendEquation!==Cn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){let o=[];for(let a in n){let l=n[a];delete l.metadata,o.push(l)}return o}if(t){let n=s(e.textures),o=s(e.images);n.length>0&&(i.textures=n),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nt=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new I(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=mm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rs=Ug();function Ug(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let n=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:n,exponentTable:o,offsetTable:a}}function Ng(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Dt(r,-65504,65504),Rs.floatView[0]=r;let e=Rs.uint32View[0],t=e>>23&511;return Rs.baseTable[t]+((e&8388607)>>Rs.shiftTable[t])}function Fg(r){let e=r>>10;return Rs.uint32View[0]=Rs.mantissaTable[Rs.offsetTable[e]+(r&1023)]+Rs.exponentTable[e],Rs.floatView[0]}var na={toHalfFloat:Ng,fromHalfFloat:Fg},Ht=new x,ra=new ie,Pe=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wh,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wh&&(e.usage=this.usage),e}},za=class extends Pe{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Va=class extends Pe{constructor(e,t,i){super(new Uint32Array(e),t,i)}},lt=class extends Pe{constructor(e,t,i){super(new Float32Array(e),t,i)}},kg=0,Ni=new he,vc=new At,Zn=new x,Ci=new Hi,Wr=new Hi,Wt=new x,Xe=class r extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Um(e)?Va:za)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new Ke().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zn).negate(),this.translate(Zn.x,Zn.y,Zn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,n=e.length;s<n;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let n=e[i];t.setXYZ(i,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let n=t[i];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){let a=t[n];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Ci.min,Wr.min),Ci.expandByPoint(Wt),Wt.addVectors(Ci.max,Wr.max),Ci.expandByPoint(Wt)):(Ci.expandByPoint(Wr.min),Ci.expandByPoint(Wr.max))}Ci.getCenter(i);let s=0;for(let n=0,o=e.count;n<o;n++)Wt.fromBufferAttribute(e,n),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let n=0,o=t.length;n<o;n++){let a=t[n],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(Zn.fromBufferAttribute(e,c),Wt.add(Zn)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new x,l[P]=new x;let c=new x,h=new x,u=new x,d=new ie,p=new ie,g=new ie,v=new x,f=new x;function m(P,b,w){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,w),d.fromBufferAttribute(n,P),p.fromBufferAttribute(n,b),g.fromBufferAttribute(n,w),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[P].add(v),a[b].add(v),a[w].add(v),l[P].add(f),l[b].add(f),l[w].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,b=E.length;P<b;++P){let w=E[P],D=w.start,O=w.count;for(let z=D,B=D+O;z<B;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new x,y=new x,R=new x,T=new x;function C(P){R.fromBufferAttribute(s,P),T.copy(R);let b=a[P];_.copy(b),_.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(T,b);let w=y.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,w)}for(let P=0,b=E.length;P<b;++P){let w=E[P],D=w.start,O=w.count;for(let z=D,B=D+O;z<B;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new x,n=new x,o=new x,a=new x,l=new x,c=new x,h=new x,u=new x;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),n.fromBufferAttribute(t,v),o.fromBufferAttribute(t,f),h.subVectors(o,n),u.subVectors(s,n),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),n.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,n),u.subVectors(s,n),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,f=l.length;v<f;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let n=this.morphAttributes;for(let a in n){let l=[],c=n[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,n=!0)}n&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let n=e.morphAttributes;for(let c in n){let h=[],u=n[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cp=new he,Mn=new Mr,oa=new Oi,hp=new x,aa=new x,la=new x,ca=new x,Ec=new x,ha=new x,up=new x,ua=new x,ce=class extends At{constructor(e=new Xe,t=new nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(n&&a){ha.set(0,0,0);for(let l=0,c=n.length;l<c;l++){let h=a[l],u=n[l];h!==0&&(Ec.fromBufferAttribute(u,e),o?ha.addScaledVector(Ec,h):ha.addScaledVector(Ec.sub(t),h))}t.add(ha)}return t}raycast(e,t){let i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(n),Mn.copy(e.ray).recast(e.near),!(oa.containsPoint(Mn.origin)===!1&&(Mn.intersectSphere(oa,hp)===null||Mn.origin.distanceToSquared(hp)>(e.far-e.near)**2))&&(cp.copy(n).invert(),Mn.copy(e.ray).applyMatrix4(cp),!(i.boundingBox!==null&&Mn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mn)))}_computeIntersections(e,t,i){let s,n=this.geometry,o=this.material,a=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,u=n.attributes.normal,d=n.groups,p=n.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=o[f.materialIndex],E=Math.max(f.start,p.start),_=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let y=E,R=_;y<R;y+=3){let T=a.getX(y),C=a.getX(y+1),P=a.getX(y+2);s=da(this,m,e,i,c,h,u,T,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let E=a.getX(f),_=a.getX(f+1),y=a.getX(f+2);s=da(this,o,e,i,c,h,u,E,_,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=o[f.materialIndex],E=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let y=E,R=_;y<R;y+=3){let T=y,C=y+1,P=y+2;s=da(this,m,e,i,c,h,u,T,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let E=f,_=f+1,y=f+2;s=da(this,o,e,i,c,h,u,E,_,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Og(r,e,t,i,s,n,o,a){let l;if(e.side===xi?l=i.intersectTriangle(o,n,s,!0,a):l=i.intersectTriangle(s,n,o,e.side===Is,a),l===null)return null;ua.copy(a),ua.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:r}}function da(r,e,t,i,s,n,o,a,l,c){r.getVertexPosition(a,aa),r.getVertexPosition(l,la),r.getVertexPosition(c,ca);let h=Og(r,e,t,i,aa,la,ca,up);if(h){let u=new x;Zs.getBarycoord(up,aa,la,ca,u),s&&(h.uv=Zs.getInterpolatedAttribute(s,a,l,c,u,new ie)),n&&(h.uv1=Zs.getInterpolatedAttribute(n,a,l,c,u,new ie)),o&&(h.normal=Zs.getInterpolatedAttribute(o,a,l,c,u,new x),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new x,materialIndex:0};Zs.getNormal(aa,la,ca,d.normal),h.face=d,h.barycoord=u}return h}var _i=class r extends Xe{constructor(e=1,t=1,i=1,s=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:n,depthSegments:o};let a=this;s=Math.floor(s),n=Math.floor(n),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,n,0),g("z","y","x",1,-1,i,t,-e,o,n,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,n,4),g("x","y","z",-1,-1,e,t,-i,s,n,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(v,f,m,E,_,y,R,T,C,P,b){let w=y/C,D=R/P,O=y/2,z=R/2,B=T/2,K=C+1,J=P+1,$=0,Y=0,se=new x;for(let de=0;de<J;de++){let Se=de*D-z;for(let ue=0;ue<K;ue++){let ze=ue*w-O;se[v]=ze*E,se[f]=Se*_,se[m]=B,c.push(se.x,se.y,se.z),se[v]=0,se[f]=0,se[m]=T>0?1:-1,h.push(se.x,se.y,se.z),u.push(ue/C),u.push(1-de/P),$+=1}}for(let de=0;de<P;de++)for(let Se=0;Se<C;Se++){let ue=d+Se+K*de,ze=d+Se+K*(de+1),Q=d+(Se+1)+K*(de+1),ee=d+(Se+1)+K*de;l.push(ue,ze,ee),l.push(ze,Q,ee),Y+=6}a.addGroup(p,Y,b),p+=Y,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let s=r[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ci(r){let e={};for(let t=0;t<r.length;t++){let i=wr(r[t]);for(let s in i)e[s]=i[s]}return e}function zg(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Fm(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var po={clone:wr,merge:ci},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,at=class extends Li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let n=this.uniforms[s].value;n&&n.isTexture?t.uniforms[s]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[s]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[s]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[s]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[s]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[s]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[s]={type:"m4",value:n.toArray()}:t.uniforms[s]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ba=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=As}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ks=new x,dp=new ie,pp=new ie,jt=class extends Ba{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,dp,pp),t.subVectors(pp,dp)}setViewOffset(e,t,i,s,n,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,n=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;n+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(n+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$n=-90,er=1,Rh=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt($n,er,e,t);s.layers=this.layers,this.add(s);let n=new jt($n,er,e,t);n.layers=this.layers,this.add(n);let o=new jt($n,er,e,t);o.layers=this.layers,this.add(o);let a=new jt($n,er,e,t);a.layers=this.layers,this.add(a);let l=new jt($n,er,e,t);l.layers=this.layers,this.add(l);let c=new jt($n,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,n,o,a,l]=t;for(let c of t)this.remove(c);if(e===As)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,n),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ga=class extends Qt{constructor(e,t,i,s,n,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:vr,super(e,t,i,s,n,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ah=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ga(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),n=new at({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:Cs});n.uniforms.tEquirect.value=t;let o=new ce(s,n),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=qt),new Rh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let n=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(n)}},yc=new x,Gg=new x,Wg=new Ke,Ss=class{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=yc.subVectors(i,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(yc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/s;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wg.getNormalMatrix(e),s=this.coplanarPoint(yc).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wn=new Oi,pa=new x,mo=class{constructor(e=new Ss,t=new Ss,i=new Ss,s=new Ss,n=new Ss,o=new Ss){this.planes=[e,t,i,s,n,o]}set(e,t,i,s,n,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(n),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=As){let i=this.planes,s=e.elements,n=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],f=s[11],m=s[12],E=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-n,d-c,f-p,y-m).normalize(),i[1].setComponents(l+n,d+c,f+p,y+m).normalize(),i[2].setComponents(l+o,d+h,f+g,y+E).normalize(),i[3].setComponents(l-o,d-h,f-g,y-E).normalize(),i[4].setComponents(l-a,d-u,f-v,y-_).normalize(),t===As)i[5].setComponents(l+a,d+u,f+v,y+_).normalize();else if(t===Na)i[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(e){return wn.center.set(0,0,0),wn.radius=.7071067811865476,wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function km(){let r=null,e=!1,t=null,i=null;function s(n,o){t(n,o),i=r.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(s),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){r=n}}}function Xg(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function n(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:n,update:o}}var cs=class r extends Xe{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let n=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],v=[],f=[];for(let m=0;m<h;m++){let E=m*d-o;for(let _=0;_<c;_++){let y=_*u-n;g.push(y,-E,0),v.push(0,0,1),f.push(_/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let _=E+c*m,y=E+c*(m+1),R=E+1+c*(m+1),T=E+1+c*m;p.push(_,y,T),p.push(y,R,T)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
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
#endif`,tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#ifdef USE_BUMPMAP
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fv=`#define PI 3.141592653589793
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
} // validated`,gv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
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
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gv=`PhysicalMaterial material;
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
#endif`,Wv=`struct PhysicalMaterial {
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
}`,Xv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tE=`#if defined( USE_POINTS_UV )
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
#endif`,iE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aE=`#ifdef USE_MORPHTARGETS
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
#endif`,lE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mE=`#ifdef USE_NORMALMAP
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
#endif`,fE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_E=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ME=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PE=`float getShadowMask() {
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
}`,IE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LE=`#ifdef USE_SKINNING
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
#endif`,HE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DE=`#ifdef USE_SKINNING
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
#endif`,UE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OE=`#ifdef USE_TRANSMISSION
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
#endif`,zE=`#ifdef USE_TRANSMISSION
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
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jE=`uniform sampler2D t2D;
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
}`,qE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,KE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`#include <common>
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
}`,ZE=`#if DEPTH_PACKING == 3200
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
}`,$E=`#define DISTANCE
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
}`,e1=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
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
}`,n1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define MATCAP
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
}`,h1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,d1=`#define NORMAL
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
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,E1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,x1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,w1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:jg,alphahash_pars_fragment:qg,alphamap_fragment:Yg,alphamap_pars_fragment:Kg,alphatest_fragment:Jg,alphatest_pars_fragment:Qg,aomap_fragment:Zg,aomap_pars_fragment:$g,batching_pars_vertex:ev,batching_vertex:tv,begin_vertex:iv,beginnormal_vertex:sv,bsdfs:nv,iridescence_fragment:rv,bumpmap_pars_fragment:ov,clipping_planes_fragment:av,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:hv,color_fragment:uv,color_pars_fragment:dv,color_pars_vertex:pv,color_vertex:mv,common:fv,cube_uv_reflection_fragment:gv,defaultnormal_vertex:vv,displacementmap_pars_vertex:Ev,displacementmap_vertex:yv,emissivemap_fragment:xv,emissivemap_pars_fragment:_v,colorspace_fragment:Tv,colorspace_pars_fragment:Mv,envmap_fragment:wv,envmap_common_pars_fragment:bv,envmap_pars_fragment:Sv,envmap_pars_vertex:Rv,envmap_physical_pars_fragment:kv,envmap_vertex:Av,fog_vertex:Cv,fog_pars_vertex:Pv,fog_fragment:Iv,fog_pars_fragment:Lv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Dv,lights_lambert_fragment:Uv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Fv,lights_toon_fragment:Ov,lights_toon_pars_fragment:zv,lights_phong_fragment:Vv,lights_phong_pars_fragment:Bv,lights_physical_fragment:Gv,lights_physical_pars_fragment:Wv,lights_fragment_begin:Xv,lights_fragment_maps:jv,lights_fragment_end:qv,logdepthbuf_fragment:Yv,logdepthbuf_pars_fragment:Kv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:Qv,map_fragment:Zv,map_pars_fragment:$v,map_particle_fragment:eE,map_particle_pars_fragment:tE,metalnessmap_fragment:iE,metalnessmap_pars_fragment:sE,morphinstance_vertex:nE,morphcolor_vertex:rE,morphnormal_vertex:oE,morphtarget_pars_vertex:aE,morphtarget_vertex:lE,normal_fragment_begin:cE,normal_fragment_maps:hE,normal_pars_fragment:uE,normal_pars_vertex:dE,normal_vertex:pE,normalmap_pars_fragment:mE,clearcoat_normal_fragment_begin:fE,clearcoat_normal_fragment_maps:gE,clearcoat_pars_fragment:vE,iridescence_pars_fragment:EE,opaque_fragment:yE,packing:xE,premultiplied_alpha_fragment:_E,project_vertex:TE,dithering_fragment:ME,dithering_pars_fragment:wE,roughnessmap_fragment:bE,roughnessmap_pars_fragment:SE,shadowmap_pars_fragment:RE,shadowmap_pars_vertex:AE,shadowmap_vertex:CE,shadowmask_pars_fragment:PE,skinbase_vertex:IE,skinning_pars_vertex:LE,skinning_vertex:HE,skinnormal_vertex:DE,specularmap_fragment:UE,specularmap_pars_fragment:NE,tonemapping_fragment:FE,tonemapping_pars_fragment:kE,transmission_fragment:OE,transmission_pars_fragment:zE,uv_pars_fragment:VE,uv_pars_vertex:BE,uv_vertex:GE,worldpos_vertex:WE,background_vert:XE,background_frag:jE,backgroundCube_vert:qE,backgroundCube_frag:YE,cube_vert:KE,cube_frag:JE,depth_vert:QE,depth_frag:ZE,distanceRGBA_vert:$E,distanceRGBA_frag:e1,equirect_vert:t1,equirect_frag:i1,linedashed_vert:s1,linedashed_frag:n1,meshbasic_vert:r1,meshbasic_frag:o1,meshlambert_vert:a1,meshlambert_frag:l1,meshmatcap_vert:c1,meshmatcap_frag:h1,meshnormal_vert:u1,meshnormal_frag:d1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:f1,meshphysical_frag:g1,meshtoon_vert:v1,meshtoon_frag:E1,points_vert:y1,points_frag:x1,shadow_vert:_1,shadow_frag:T1,sprite_vert:M1,sprite_frag:w1},ve={common:{diffuse:{value:new I(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new I(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new I(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},rs={basic:{uniforms:ci([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ci([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new I(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ci([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ci([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ci([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new I(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ci([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ci([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ci([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ci([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ci([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ci([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:ci([ve.common,ve.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:ci([ve.lights,ve.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};rs.physical={uniforms:ci([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var ma={r:0,b:0,g:0},bn=new ri,b1=new he;function S1(r,e,t,i,s,n,o){let a=new I(0),l=n===!0?0:1,c,h,u=null,d=0,p=null;function g(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?t:e).get(_)),_}function v(E){let _=!1,y=g(E);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function f(E,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===al)?(h===void 0&&(h=new ce(new _i(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:wr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bn.copy(_.backgroundRotation),bn.x*=-1,bn.y*=-1,bn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bn.y*=-1,bn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(bn)),h.material.toneMapped=st.getTransfer(y.colorSpace)!==dt,(u!==y||d!==y.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=r.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new cs(2,2),new at({name:"BackgroundMaterial",uniforms:wr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=st.getTransfer(y.colorSpace)!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=r.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function m(E,_){E.getRGB(ma,Fm(r)),i.buffers.color.setClear(ma.r,ma.g,ma.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(a,l)},render:v,addToRenderList:f}}function R1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=d(null),n=s,o=!1;function a(w,D,O,z,B){let K=!1,J=u(z,O,D);n!==J&&(n=J,c(n.object)),K=p(w,z,O,B),K&&g(w,z,O,B),B!==null&&e.update(B,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(w,D,O,z),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function u(w,D,O){let z=O.wireframe===!0,B=i[w.id];B===void 0&&(B={},i[w.id]=B);let K=B[D.id];K===void 0&&(K={},B[D.id]=K);let J=K[z];return J===void 0&&(J=d(l()),K[z]=J),J}function d(w){let D=[],O=[],z=[];for(let B=0;B<t;B++)D[B]=0,O[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:z,object:w,attributes:{},index:null}}function p(w,D,O,z){let B=n.attributes,K=D.attributes,J=0,$=O.getAttributes();for(let Y in $)if($[Y].location>=0){let se=B[Y],de=K[Y];if(de===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(de=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(de=w.instanceColor)),se===void 0||se.attribute!==de||de&&se.data!==de.data)return!0;J++}return n.attributesNum!==J||n.index!==z}function g(w,D,O,z){let B={},K=D.attributes,J=0,$=O.getAttributes();for(let Y in $)if($[Y].location>=0){let se=K[Y];se===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(se=w.instanceColor));let de={};de.attribute=se,se&&se.data&&(de.data=se.data),B[Y]=de,J++}n.attributes=B,n.attributesNum=J,n.index=z}function v(){let w=n.newAttributes;for(let D=0,O=w.length;D<O;D++)w[D]=0}function f(w){m(w,0)}function m(w,D){let O=n.newAttributes,z=n.enabledAttributes,B=n.attributeDivisors;O[w]=1,z[w]===0&&(r.enableVertexAttribArray(w),z[w]=1),B[w]!==D&&(r.vertexAttribDivisor(w,D),B[w]=D)}function E(){let w=n.newAttributes,D=n.enabledAttributes;for(let O=0,z=D.length;O<z;O++)D[O]!==w[O]&&(r.disableVertexAttribArray(O),D[O]=0)}function _(w,D,O,z,B,K,J){J===!0?r.vertexAttribIPointer(w,D,O,B,K):r.vertexAttribPointer(w,D,O,z,B,K)}function y(w,D,O,z){v();let B=z.attributes,K=O.getAttributes(),J=D.defaultAttributeValues;for(let $ in K){let Y=K[$];if(Y.location>=0){let se=B[$];if(se===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(se=w.instanceColor)),se!==void 0){let de=se.normalized,Se=se.itemSize,ue=e.get(se);if(ue===void 0)continue;let ze=ue.buffer,Q=ue.type,ee=ue.bytesPerElement,ge=Q===r.INT||Q===r.UNSIGNED_INT||se.gpuType===Wu;if(se.isInterleavedBufferAttribute){let le=se.data,Le=le.stride,we=se.offset;if(le.isInstancedInterleavedBuffer){for(let Ve=0;Ve<Y.locationSize;Ve++)m(Y.location+Ve,le.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ve=0;Ve<Y.locationSize;Ve++)f(Y.location+Ve);r.bindBuffer(r.ARRAY_BUFFER,ze);for(let Ve=0;Ve<Y.locationSize;Ve++)_(Y.location+Ve,Se/Y.locationSize,Q,de,Le*ee,(we+Se/Y.locationSize*Ve)*ee,ge)}else{if(se.isInstancedBufferAttribute){for(let le=0;le<Y.locationSize;le++)m(Y.location+le,se.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let le=0;le<Y.locationSize;le++)f(Y.location+le);r.bindBuffer(r.ARRAY_BUFFER,ze);for(let le=0;le<Y.locationSize;le++)_(Y.location+le,Se/Y.locationSize,Q,de,Se*ee,Se/Y.locationSize*le*ee,ge)}}else if(J!==void 0){let de=J[$];if(de!==void 0)switch(de.length){case 2:r.vertexAttrib2fv(Y.location,de);break;case 3:r.vertexAttrib3fv(Y.location,de);break;case 4:r.vertexAttrib4fv(Y.location,de);break;default:r.vertexAttrib1fv(Y.location,de)}}}}E()}function R(){P();for(let w in i){let D=i[w];for(let O in D){let z=D[O];for(let B in z)h(z[B].object),delete z[B];delete D[O]}delete i[w]}}function T(w){if(i[w.id]===void 0)return;let D=i[w.id];for(let O in D){let z=D[O];for(let B in z)h(z[B].object),delete z[B];delete D[O]}delete i[w.id]}function C(w){for(let D in i){let O=i[D];if(O[w.id]===void 0)continue;let z=O[w.id];for(let B in z)h(z[B].object),delete z[B];delete O[w.id]}}function P(){b(),o=!0,n!==s&&(n=s,c(n.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:f,disableUnusedAttributes:E}}function A1(r,e,t){let i;function s(c){i=c}function n(c,h){r.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=n,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function C1(r,e,t,i){let s;function n(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ki&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ls&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yi&&!P)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),E=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function P1(r){let e=this,t=null,i=0,s=!1,n=!1,o=new Ss,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,m=r.get(u);if(!s||g===null||g.length===0||n&&!f)n?h(null):c();else{let E=n?0:i,_=E*4,y=m.clippingState||null;l.value=y,y=h(g,d,_,p);for(let R=0;R!==_;++R)y[R]=t[R];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,y=p;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(E,a),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function I1(r){let e=new WeakMap;function t(o,a){return a===Kc?o.mapping=vr:a===Jc&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kc||a===Jc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ah(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}var br=class extends Ba{constructor(e=-1,t=1,i=1,s=-1,n=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=n,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,n,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,n=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,o=n+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(n,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cr=4,mp=[.125,.215,.35,.446,.526,.582],Pn=20,xc=new br,fp=new I,_c=null,Tc=0,Mc=0,wc=!1,An=(1+Math.sqrt(5))/2,tr=1/An,gp=[new x(-An,tr,0),new x(An,tr,0),new x(-tr,0,An),new x(tr,0,An),new x(0,An,-tr),new x(0,An,tr),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)],Sr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){_c=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let n=this._allocateTargets();return n.depthBuffer=!0,this._sceneToCubeUV(e,i,s,n),t>0&&this._blur(n,0,0,t),this._applyPMREM(n),this._cleanup(n),n}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,Tc,Mc),this._renderer.xr.enabled=wc,e.scissorTest=!1,fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Pi,format:ki,colorSpace:ni,depthBuffer:!1},s=vp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vp(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L1(n)),this._blurMaterial=H1(n,e,t)}return s}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,xc)}_sceneToCubeUV(e,t,i,s){let n=new jt(90,1,t,i),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(fp),l.toneMapping=en,l.autoClear=!1;let u=new nt({name:"PMREM.Background",side:xi,depthWrite:!1,depthTest:!1}),d=new ce(new _i,u),p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(fp),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(n.up.set(0,o[v],0),n.lookAt(a[v],0,0)):f===1?(n.up.set(0,0,o[v]),n.lookAt(0,a[v],0)):(n.up.set(0,o[v],0),n.lookAt(0,0,a[v]));let m=this._cubeSize;fa(s,f*m,v>2?m:0,m,m),l.setRenderTarget(s),p&&l.render(d,n),l.render(e,n)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===vr||e.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ep());let n=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],n),a=n.uniforms;a.envMap.value=e;let l=this._cubeSize;fa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,xc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let n=1;n<s;n++){let o=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=gp[(s-n-1)%gp.length];this._blur(e,n-1,n,o,a)}t.autoClear=i}_blur(e,t,i,s,n){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",n),this._halfBlur(o,e,i,i,s,"longitudinal",n)}_halfBlur(e,t,i,s,n,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(n)?Math.PI/(2*p):2*Math.PI/(2*Pn-1),v=n/g,f=isFinite(n)?1+Math.floor(h*v):Pn;f>Pn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Pn}`);let m=[],E=0;for(let C=0;C<Pn;++C){let P=C/v,b=Math.exp(-P*P/2);m.push(b),C===0?E+=b:C<f&&(E+=2*b)}for(let C=0;C<m.length;C++)m[C]=m[C]/E;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let y=this._sizeLods[s],R=3*y*(s>_-cr?s-_+cr:0),T=4*(this._cubeSize-y);fa(t,R,T,3*y,2*y),l.setRenderTarget(t),l.render(u,xc)}};function L1(r){let e=[],t=[],i=[],s=r,n=r-cr+1+mp.length;for(let o=0;o<n;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>r-cr?l=mp[o-r+cr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,f=2,m=1,E=new Float32Array(v*g*p),_=new Float32Array(f*g*p),y=new Float32Array(m*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,P=T>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];E.set(b,v*g*T),_.set(d,f*g*T);let w=[T,T,T,T,T,T];y.set(w,m*g*T)}let R=new Xe;R.setAttribute("position",new Pe(E,v)),R.setAttribute("uv",new Pe(_,f)),R.setAttribute("faceIndex",new Pe(y,m)),e.push(R),s>cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vp(r,e,t){let i=new Ii(r,e,t);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fa(r,e,t,i,s){r.viewport.set(e,t,i,s),r.scissor.set(e,t,i,s)}function H1(r,e,t){let i=new Float32Array(Pn),s=new x(0,1,0);return new at({name:"SphericalGaussianBlur",defines:{n:Pn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$u(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Ep(){return new at({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$u(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function yp(){return new at({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function $u(){return`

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
	`}function D1(r){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Kc||l===Jc,h=l===vr||l===Er;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sr(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Sr(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",n),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function n(a){let l=a.target;l.removeEventListener("dispose",n);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function U1(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=r.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&eo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function N1(r,e,t,i){let s={},n=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let f=0,m=v.length;f<m;f++)e.remove(v[f])}d.removeEventListener("dispose",o),delete s[d.id];let p=n.get(d);p&&(e.remove(p),n.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],r.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let f=0,m=v.length;f<m;f++)e.update(v[f],r.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let _=0,y=E.length;_<y;_+=3){let R=E[_+0],T=E[_+1],C=E[_+2];d.push(R,T,T,C,C,R)}}else if(g!==void 0){let E=g.array;v=g.version;for(let _=0,y=E.length/3-1;_<y;_+=3){let R=_+0,T=_+1,C=_+2;d.push(R,T,T,C,C,R)}}else return;let f=new(Um(d)?Va:za)(d,1);f.version=v;let m=n.get(u);m&&e.remove(m),n.set(u,f)}function h(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return n.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function F1(r,e,t){let i;function s(d){i=d}let n,o;function a(d){n=d.type,o=d.bytesPerElement}function l(d,p){r.drawElements(i,p,n,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(r.drawElementsInstanced(i,p,n,d*o,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,n,d,0,g);let v=0;for(let f=0;f<g;f++)v+=p[f];t.update(v,i,1)}function u(d,p,g,v){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(i,p,0,n,d,0,v,0,g);let m=0;for(let E=0;E<g;E++)m+=p[E]*v[E];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function k1(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(n/3);break;case r.LINES:t.lines+=a*(n/2);break;case r.LINE_STRIP:t.lines+=a*(n-1);break;case r.LINE_LOOP:t.lines+=a*n;break;case r.POINTS:t.points+=a*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function O1(r,e,t){let i=new WeakMap,s=new rt;function n(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let g=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",g)};var p=g;d!==void 0&&d.texture.dispose();let v=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,E=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;v===!0&&(R=1),f===!0&&(R=2),m===!0&&(R=3);let T=a.attributes.position.count*R,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let P=new Float32Array(T*C*4*u),b=new ka(P,T,C,u);b.type=yi,b.needsUpdate=!0;let w=R*4;for(let D=0;D<u;D++){let O=E[D],z=_[D],B=y[D],K=T*C*4*D;for(let J=0;J<O.count;J++){let $=J*w;v===!0&&(s.fromBufferAttribute(O,J),P[K+$+0]=s.x,P[K+$+1]=s.y,P[K+$+2]=s.z,P[K+$+3]=0),f===!0&&(s.fromBufferAttribute(z,J),P[K+$+4]=s.x,P[K+$+5]=s.y,P[K+$+6]=s.z,P[K+$+7]=0),m===!0&&(s.fromBufferAttribute(B,J),P[K+$+8]=s.x,P[K+$+9]=s.y,P[K+$+10]=s.z,P[K+$+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new ie(T,C)},i.set(a,d),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];let v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:n}}function z1(r,e,t,i){let s=new WeakMap;function n(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:n,dispose:o}}var Wa=class extends Qt{constructor(e,t,i,s,n,o,a,l,c,h=dr){if(h!==dr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===dr&&(i=Ln),i===void 0&&h===_r&&(i=xr),super(null,s,n,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ui,this.minFilter=l!==void 0?l:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Om=new Qt,xp=new Wa(1,1),zm=new ka,Vm=new uo,Bm=new Ga,_p=[],Tp=[],Mp=new Float32Array(16),wp=new Float32Array(9),bp=new Float32Array(4);function Cr(r,e,t){let i=r[0];if(i<=0||i>0)return r;let s=e*t,n=_p[s];if(n===void 0&&(n=new Float32Array(s),_p[s]=n),e!==0){i.toArray(n,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(n,a)}return n}function kt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Ot(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function cl(r,e){let t=Tp[e];t===void 0&&(t=new Int32Array(e),Tp[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function V1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function B1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2fv(this.addr,e),Ot(t,e)}}function G1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;r.uniform3fv(this.addr,e),Ot(t,e)}}function W1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4fv(this.addr,e),Ot(t,e)}}function X1(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;bp.set(i),r.uniformMatrix2fv(this.addr,!1,bp),Ot(t,i)}}function j1(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;wp.set(i),r.uniformMatrix3fv(this.addr,!1,wp),Ot(t,i)}}function q1(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;Mp.set(i),r.uniformMatrix4fv(this.addr,!1,Mp),Ot(t,i)}}function Y1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function K1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2iv(this.addr,e),Ot(t,e)}}function J1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;r.uniform3iv(this.addr,e),Ot(t,e)}}function Q1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4iv(this.addr,e),Ot(t,e)}}function Z1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function $1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2uiv(this.addr,e),Ot(t,e)}}function ey(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;r.uniform3uiv(this.addr,e),Ot(t,e)}}function ty(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4uiv(this.addr,e),Ot(t,e)}}function iy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_2D_SHADOW?(xp.compareFunction=Dm,n=xp):n=Om,t.setTexture2D(e||n,s)}function sy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vm,s)}function ny(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Bm,s)}function ry(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zm,s)}function oy(r){switch(r){case 5126:return V1;case 35664:return B1;case 35665:return G1;case 35666:return W1;case 35674:return X1;case 35675:return j1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return K1;case 35668:case 35672:return J1;case 35669:case 35673:return Q1;case 5125:return Z1;case 36294:return $1;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return ry}}function ay(r,e){r.uniform1fv(this.addr,e)}function ly(r,e){let t=Cr(e,this.size,2);r.uniform2fv(this.addr,t)}function cy(r,e){let t=Cr(e,this.size,3);r.uniform3fv(this.addr,t)}function hy(r,e){let t=Cr(e,this.size,4);r.uniform4fv(this.addr,t)}function uy(r,e){let t=Cr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function dy(r,e){let t=Cr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function py(r,e){let t=Cr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function my(r,e){r.uniform1iv(this.addr,e)}function fy(r,e){r.uniform2iv(this.addr,e)}function gy(r,e){r.uniform3iv(this.addr,e)}function vy(r,e){r.uniform4iv(this.addr,e)}function Ey(r,e){r.uniform1uiv(this.addr,e)}function yy(r,e){r.uniform2uiv(this.addr,e)}function xy(r,e){r.uniform3uiv(this.addr,e)}function _y(r,e){r.uniform4uiv(this.addr,e)}function Ty(r,e,t){let i=this.cache,s=e.length,n=cl(t,s);kt(i,n)||(r.uniform1iv(this.addr,n),Ot(i,n));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Om,n[o])}function My(r,e,t){let i=this.cache,s=e.length,n=cl(t,s);kt(i,n)||(r.uniform1iv(this.addr,n),Ot(i,n));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vm,n[o])}function wy(r,e,t){let i=this.cache,s=e.length,n=cl(t,s);kt(i,n)||(r.uniform1iv(this.addr,n),Ot(i,n));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bm,n[o])}function by(r,e,t){let i=this.cache,s=e.length,n=cl(t,s);kt(i,n)||(r.uniform1iv(this.addr,n),Ot(i,n));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zm,n[o])}function Sy(r){switch(r){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return fy;case 35668:case 35672:return gy;case 35669:case 35673:return vy;case 5125:return Ey;case 36294:return yy;case 36295:return xy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return by}}var Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},Ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sy(t.type)}},Ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let n=0,o=s.length;n!==o;++n){let a=s[n];a.setValue(e,t[a.id],i)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Sp(r,e){r.seq.push(e),r.map[e.id]=e}function Ry(r,e,t){let i=r.name,s=i.length;for(bc.lastIndex=0;;){let n=bc.exec(i),o=bc.lastIndex,a=n[1],l=n[2]==="]",c=n[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sp(t,c===void 0?new Ch(a,r,e):new Ph(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new Ih(a),Sp(t,h)),t=h}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let n=e.getActiveUniform(t,s),o=e.getUniformLocation(t,n.name);Ry(n,o,this)}}setValue(e,t,i,s){let n=this.map[t];n!==void 0&&n.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let n=0,o=t.length;n!==o;++n){let a=t[n],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,n=e.length;s!==n;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Rp(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Ay=37297,Cy=0;function Py(r,e){let t=r.split(`
`),i=[],s=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let o=s;o<n;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ap=new Ke;function Iy(r){st._getMatrix(Ap,st.workingColorSpace,r);let e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case ll:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Cp(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=r.getShaderInfoLog(e).trim();if(i&&s==="")return"";let n=/ERROR: 0:(\d+)/.exec(s);if(n){let o=parseInt(n[1]);return t.toUpperCase()+`

`+s+`

`+Py(r.getShaderSource(e),o)}else return s}function Ly(r,e){let t=Iy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hy(r,e){let t;switch(e){case fm:t="Linear";break;case gm:t="Reinhard";break;case vm:t="Cineon";break;case Em:t="ACESFilmic";break;case ym:t="AgX";break;case xm:t="Neutral";break;case V0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ga=new x;function Dy(){st.getLuminanceCoefficients(ga);let r=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function Ny(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fy(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let n=r.getActiveAttrib(e,s),o=n.name,a=1;n.type===r.FLOAT_MAT2&&(a=2),n.type===r.FLOAT_MAT3&&(a=3),n.type===r.FLOAT_MAT4&&(a=4),t[o]={type:n.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function to(r){return r!==""}function Pp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ip(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(r){return r.replace(ky,zy)}var Oy=new Map;function zy(r,e){let t=Ze[e];if(t===void 0){let i=Oy.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lp(r){return r.replace(Vy,By)}function By(r,e,t,i){let s="";for(let n=parseInt(e);n<parseInt(t);n++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return s}function Hp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===pm?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===x0?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ws&&(e="SHADOWMAP_TYPE_VSM"),e}function Wy(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case vr:case Er:e="ENVMAP_TYPE_CUBE";break;case al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xy(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function jy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case mm:e="ENVMAP_BLENDING_MULTIPLY";break;case O0:e="ENVMAP_BLENDING_MIX";break;case z0:e="ENVMAP_BLENDING_ADD";break}return e}function qy(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Yy(r,e,t,i){let s=r.getContext(),n=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gy(t),c=Wy(t),h=Xy(t),u=jy(t),d=qy(t),p=Uy(t),g=Ny(n),v=s.createProgram(),f,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(to).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(to).join(`
`),m.length>0&&(m+=`
`)):(f=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==en?"#define TONE_MAPPING":"",t.toneMapping!==en?Ze.tonemapping_pars_fragment:"",t.toneMapping!==en?Hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=Lh(o),o=Pp(o,t),o=Ip(o,t),a=Lh(a),a=Pp(a,t),a=Ip(a,t),o=Lp(o),a=Lp(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=E+f+o,y=E+m+a,R=Rp(s,s.VERTEX_SHADER,_),T=Rp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(D){if(r.debug.checkShaderErrors){let O=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(T).trim(),K=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,v,R,T);else{let $=Cp(s,R,"vertex"),Y=Cp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+$+`
`+Y)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||B==="")&&(J=!1);J&&(D.diagnostics={runnable:K,programLog:O,vertexShader:{log:z,prefix:f},fragmentShader:{log:B,prefix:m}})}s.deleteShader(R),s.deleteShader(T),P=new mr(s,v),b=Fy(s,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,Ay)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}var Ky=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),n=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(n)===!1&&(o.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dh(e),t.set(e,i)),i}},Dh=class{constructor(e){this.id=Ky++,this.code=e,this.usedTimes=0}};function Jy(r,e,t,i,s,n,o){let a=new Oa,l=new Hh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function f(b,w,D,O,z){let B=O.fog,K=z.geometry,J=b.isMeshStandardMaterial?O.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||J),Y=$&&$.mapping===al?$.image.height:null,se=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Se=de!==void 0?de.length:0,ue=0;K.morphAttributes.position!==void 0&&(ue=1),K.morphAttributes.normal!==void 0&&(ue=2),K.morphAttributes.color!==void 0&&(ue=3);let ze,Q,ee,ge;if(se){let ut=rs[se];ze=ut.vertexShader,Q=ut.fragmentShader}else ze=b.vertexShader,Q=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),ge=l.getFragmentShaderID(b);let le=r.getRenderTarget(),Le=r.state.buffers.depth.getReversed(),we=z.isInstancedMesh===!0,Ve=z.isBatchedMesh===!0,mt=!!b.map,Ge=!!b.matcap,it=!!$,F=!!b.aoMap,Pt=!!b.lightMap,je=!!b.bumpMap,Je=!!b.normalMap,Ce=!!b.displacementMap,$e=!!b.emissiveMap,j=!!b.metalnessMap,L=!!b.roughnessMap,M=b.anisotropy>0,H=b.clearcoat>0,G=b.dispersion>0,q=b.iridescence>0,V=b.sheen>0,ae=b.transmission>0,re=M&&!!b.anisotropyMap,me=H&&!!b.clearcoatMap,Fe=H&&!!b.clearcoatNormalMap,ne=H&&!!b.clearcoatRoughnessMap,Ee=q&&!!b.iridescenceMap,Be=q&&!!b.iridescenceThicknessMap,ke=V&&!!b.sheenColorMap,be=V&&!!b.sheenRoughnessMap,et=!!b.specularMap,Qe=!!b.specularColorMap,vt=!!b.specularIntensityMap,N=ae&&!!b.transmissionMap,ye=ae&&!!b.thicknessMap,Z=!!b.gradientMap,te=!!b.alphaMap,_e=b.alphaTest>0,fe=!!b.alphaHash,ot=!!b.extensions,Ct=en;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ct=r.toneMapping);let ti={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:ze,fragmentShader:Q,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ve,batchingColor:Ve&&z._colorsTexture!==null,instancing:we,instancingColor:we&&z.instanceColor!==null,instancingMorph:we&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?r.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ni,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:Ge,envMap:it,envMapMode:it&&$.mapping,envMapCubeUVHeight:Y,aoMap:F,lightMap:Pt,bumpMap:je,normalMap:Je,displacementMap:d&&Ce,emissiveMap:$e,normalMapObjectSpace:Je&&b.normalMapType===J0,normalMapTangentSpace:Je&&b.normalMapType===Hm,metalnessMap:j,roughnessMap:L,anisotropy:M,anisotropyMap:re,clearcoat:H,clearcoatMap:me,clearcoatNormalMap:Fe,clearcoatRoughnessMap:ne,dispersion:G,iridescence:q,iridescenceMap:Ee,iridescenceThicknessMap:Be,sheen:V,sheenColorMap:ke,sheenRoughnessMap:be,specularMap:et,specularColorMap:Qe,specularIntensityMap:vt,transmission:ae,transmissionMap:N,thicknessMap:ye,gradientMap:Z,opaque:b.transparent===!1&&b.blending===ur&&b.alphaToCoverage===!1,alphaMap:te,alphaTest:_e,alphaHash:fe,combine:b.combine,mapUv:mt&&v(b.map.channel),aoMapUv:F&&v(b.aoMap.channel),lightMapUv:Pt&&v(b.lightMap.channel),bumpMapUv:je&&v(b.bumpMap.channel),normalMapUv:Je&&v(b.normalMap.channel),displacementMapUv:Ce&&v(b.displacementMap.channel),emissiveMapUv:$e&&v(b.emissiveMap.channel),metalnessMapUv:j&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:re&&v(b.anisotropyMap.channel),clearcoatMapUv:me&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(b.sheenRoughnessMap.channel),specularMapUv:et&&v(b.specularMap.channel),specularColorMapUv:Qe&&v(b.specularColorMap.channel),specularIntensityMapUv:vt&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:ye&&v(b.thicknessMap.channel),alphaMapUv:te&&v(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Je||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(mt||te),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Le,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ct,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:$e&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===os,flipSided:b.side===xi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ot&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&b.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ti.vertexUv1s=c.has(1),ti.vertexUv2s=c.has(2),ti.vertexUv3s=c.has(3),c.clear(),ti}function m(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)w.push(D),w.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(E(w,b),_(w,b),w.push(r.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function E(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let w=g[b.type],D;if(w){let O=rs[w];D=po.clone(O.uniforms)}else D=b.uniforms;return D}function R(b,w){let D;for(let O=0,z=h.length;O<z;O++){let B=h[O];if(B.cacheKey===w){D=B,++D.usedTimes;break}}return D===void 0&&(D=new Yy(r,w,b,n),h.push(D)),D}function T(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function Qy(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function s(o,a,l){r.get(o)[a]=l}function n(){r=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:n}}function Zy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Dp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Up(){let r=[],e=0,t=[],i=[],s=[];function n(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,g,v,f){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:f},r[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=f),e++,m}function a(u,d,p,g,v,f){let m=o(u,d,p,g,v,f);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,v,f){let m=o(u,d,p,g,v,f);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Zy),i.length>1&&i.sort(d||Dp),s.length>1&&s.sort(d||Dp)}function h(){for(let u=e,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:n,push:a,unshift:l,finish:h,sort:c}}function $y(){let r=new WeakMap;function e(i,s){let n=r.get(i),o;return n===void 0?(o=new Up,r.set(i,[o])):s>=n.length?(o=new Up,n.push(o)):o=n[s],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function ex(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new I};break;case"SpotLight":t={position:new x,direction:new x,color:new I,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new I,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new I,groundColor:new I};break;case"RectAreaLight":t={color:new I,position:new x,halfWidth:new x,halfHeight:new x};break}return r[e.id]=t,t}}}function tx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var ix=0;function sx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function nx(r){let e=new ex,t=tx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new x);let s=new x,n=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,E=0,_=0,y=0,R=0,T=0,C=0;c.sort(sx);for(let b=0,w=c.length;b<w;b++){let D=c[b],O=D.color,z=D.intensity,B=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*z,u+=O.g*z,d+=O.b*z;else if(D.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(D.sh.coefficients[J],z);C++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,Y=t.get(D);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=D.shadow.matrix,E++}i.directional[p]=J,p++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(O).multiplyScalar(z),J.distance=B,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,i.spot[v]=J;let $=D.shadow;if(D.map&&(i.spotLightMap[R]=D.map,R++,$.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[v]=$.matrix,D.castShadow){let Y=t.get(D);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=K,y++}v++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(O).multiplyScalar(z),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),i.rectArea[f]=J,f++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let $=D.shadow,Y=t.get(D);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=D.shadow.matrix,_++}i.point[g]=J,g++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(z),J.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[m]=J,m++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==f||P.hemiLength!==m||P.numDirectionalShadows!==E||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==R||P.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=f,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=f,P.hemiLength=m,P.numDirectionalShadows=E,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=R,P.numLightProbes=C,i.version=ix++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,f=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){let _=c[m];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),p++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),o.identity(),n.copy(_.matrixWorld),n.premultiply(f),o.extractRotation(n),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),d++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function Np(r){let e=new nx(r),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function n(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:n,pushShadow:o}}function rx(r){let e=new WeakMap;function t(s,n=0){let o=e.get(s),a;return o===void 0?(a=new Np(r),e.set(s,[a])):n>=o.length?(a=new Np(r),o.push(a)):a=o[n],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Uh=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nh=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`;function lx(r,e,t){let i=new mo,s=new ie,n=new ie,o=new rt,a=new Uh({depthPacking:K0}),l=new Nh,c={},h=t.maxTextureSize,u={[Is]:xi,[xi]:Is,[os]:os},d=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:ox,fragmentShader:ax}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Xe;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pm;let m=this.type;this.render=function(T,C,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let b=r.getRenderTarget(),w=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Cs),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=m!==ws&&this.type===ws,B=m===ws&&this.type!==ws;for(let K=0,J=T.length;K<J;K++){let $=T[K],Y=$.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let se=Y.getFrameExtents();if(s.multiply(se),n.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(n.x=Math.floor(h/se.x),s.x=n.x*se.x,Y.mapSize.x=n.x),s.y>h&&(n.y=Math.floor(h/se.y),s.y=n.y*se.y,Y.mapSize.y=n.y)),Y.map===null||z===!0||B===!0){let Se=this.type!==ws?{minFilter:ui,magFilter:ui}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ii(s.x,s.y,Se),Y.map.texture.name=$.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let de=Y.getViewportCount();for(let Se=0;Se<de;Se++){let ue=Y.getViewport(Se);o.set(n.x*ue.x,n.y*ue.y,n.x*ue.z,n.y*ue.w),O.viewport(o),Y.updateMatrices($,Se),i=Y.getFrustum(),y(C,P,Y.camera,$,this.type)}Y.isPointLightShadow!==!0&&this.type===ws&&E(Y,P),Y.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(b,w,D)};function E(T,C){let P=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ii(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,P,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,P,p,v,null)}function _(T,C,P,b){let w=null,D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)w=D;else if(w=P.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let O=w.uuid,z=C.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let K=B[z];K===void 0&&(K=w.clone(),B[z]=K,C.addEventListener("dispose",R)),w=K}if(w.visible=C.visible,w.wireframe=C.wireframe,b===ws?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=r.properties.get(w);O.light=P}return w}function y(T,C,P,b,w){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===ws)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let O=e.update(T),z=T.material;if(Array.isArray(z)){let B=O.groups;for(let K=0,J=B.length;K<J;K++){let $=B[K],Y=z[$.materialIndex];if(Y&&Y.visible){let se=_(T,Y,b,w);T.onBeforeShadow(r,T,C,P,O,se,$),r.renderBufferDirect(P,null,O,se,T,$),T.onAfterShadow(r,T,C,P,O,se,$)}}}else if(z.visible){let B=_(T,z,b,w);T.onBeforeShadow(r,T,C,P,O,B,null),r.renderBufferDirect(P,null,O,B,T,null),T.onAfterShadow(r,T,C,P,O,B,null)}}let D=T.children;for(let O=0,z=D.length;O<z;O++)y(D[O],C,P,b,w)}function R(T){T.target.removeEventListener("dispose",R);for(let C in c){let P=c[C],b=T.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}var cx={[Bc]:Gc,[Wc]:qc,[Xc]:Yc,[gr]:jc,[Gc]:Bc,[qc]:Wc,[Yc]:Xc,[jc]:gr};function hx(r,e){function t(){let N=!1,ye=new rt,Z=null,te=new rt(0,0,0,0);return{setMask:function(_e){Z!==_e&&!N&&(r.colorMask(_e,_e,_e,_e),Z=_e)},setLocked:function(_e){N=_e},setClear:function(_e,fe,ot,Ct,ti){ti===!0&&(_e*=Ct,fe*=Ct,ot*=Ct),ye.set(_e,fe,ot,Ct),te.equals(ye)===!1&&(r.clearColor(_e,fe,ot,Ct),te.copy(ye))},reset:function(){N=!1,Z=null,te.set(-1,0,0,0)}}}function i(){let N=!1,ye=!1,Z=null,te=null,_e=null;return{setReversed:function(fe){if(ye!==fe){let ot=e.get("EXT_clip_control");ye?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);let Ct=_e;_e=null,this.setClear(Ct)}ye=fe},getReversed:function(){return ye},setTest:function(fe){fe?le(r.DEPTH_TEST):Le(r.DEPTH_TEST)},setMask:function(fe){Z!==fe&&!N&&(r.depthMask(fe),Z=fe)},setFunc:function(fe){if(ye&&(fe=cx[fe]),te!==fe){switch(fe){case Bc:r.depthFunc(r.NEVER);break;case Gc:r.depthFunc(r.ALWAYS);break;case Wc:r.depthFunc(r.LESS);break;case gr:r.depthFunc(r.LEQUAL);break;case Xc:r.depthFunc(r.EQUAL);break;case jc:r.depthFunc(r.GEQUAL);break;case qc:r.depthFunc(r.GREATER);break;case Yc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}te=fe}},setLocked:function(fe){N=fe},setClear:function(fe){_e!==fe&&(ye&&(fe=1-fe),r.clearDepth(fe),_e=fe)},reset:function(){N=!1,Z=null,te=null,_e=null,ye=!1}}}function s(){let N=!1,ye=null,Z=null,te=null,_e=null,fe=null,ot=null,Ct=null,ti=null;return{setTest:function(ut){N||(ut?le(r.STENCIL_TEST):Le(r.STENCIL_TEST))},setMask:function(ut){ye!==ut&&!N&&(r.stencilMask(ut),ye=ut)},setFunc:function(ut,Yi,vs){(Z!==ut||te!==Yi||_e!==vs)&&(r.stencilFunc(ut,Yi,vs),Z=ut,te=Yi,_e=vs)},setOp:function(ut,Yi,vs){(fe!==ut||ot!==Yi||Ct!==vs)&&(r.stencilOp(ut,Yi,vs),fe=ut,ot=Yi,Ct=vs)},setLocked:function(ut){N=ut},setClear:function(ut){ti!==ut&&(r.clearStencil(ut),ti=ut)},reset:function(){N=!1,ye=null,Z=null,te=null,_e=null,fe=null,ot=null,Ct=null,ti=null}}}let n=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,f=null,m=null,E=null,_=null,y=null,R=null,T=null,C=new I(0,0,0),P=0,b=!1,w=null,D=null,O=null,z=null,B=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,$=0,Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=$>=2);let se=null,de={},Se=r.getParameter(r.SCISSOR_BOX),ue=r.getParameter(r.VIEWPORT),ze=new rt().fromArray(Se),Q=new rt().fromArray(ue);function ee(N,ye,Z,te){let _e=new Uint8Array(4),fe=r.createTexture();r.bindTexture(N,fe),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ot=0;ot<Z;ot++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(ye,0,r.RGBA,1,1,te,0,r.RGBA,r.UNSIGNED_BYTE,_e):r.texImage2D(ye+ot,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_e);return fe}let ge={};ge[r.TEXTURE_2D]=ee(r.TEXTURE_2D,r.TEXTURE_2D,1),ge[r.TEXTURE_CUBE_MAP]=ee(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[r.TEXTURE_2D_ARRAY]=ee(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ge[r.TEXTURE_3D]=ee(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(r.DEPTH_TEST),o.setFunc(gr),je(!1),Je(Vd),le(r.CULL_FACE),F(Cs);function le(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Le(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function we(N,ye){return u[N]!==ye?(r.bindFramebuffer(N,ye),u[N]=ye,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ye),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ve(N,ye){let Z=p,te=!1;if(N){Z=d.get(ye),Z===void 0&&(Z=[],d.set(ye,Z));let _e=N.textures;if(Z.length!==_e.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let fe=0,ot=_e.length;fe<ot;fe++)Z[fe]=r.COLOR_ATTACHMENT0+fe;Z.length=_e.length,te=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,te=!0);te&&r.drawBuffers(Z)}function mt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let Ge={[Cn]:r.FUNC_ADD,[T0]:r.FUNC_SUBTRACT,[M0]:r.FUNC_REVERSE_SUBTRACT};Ge[w0]=r.MIN,Ge[b0]=r.MAX;let it={[S0]:r.ZERO,[R0]:r.ONE,[A0]:r.SRC_COLOR,[zc]:r.SRC_ALPHA,[D0]:r.SRC_ALPHA_SATURATE,[L0]:r.DST_COLOR,[P0]:r.DST_ALPHA,[C0]:r.ONE_MINUS_SRC_COLOR,[Vc]:r.ONE_MINUS_SRC_ALPHA,[H0]:r.ONE_MINUS_DST_COLOR,[I0]:r.ONE_MINUS_DST_ALPHA,[U0]:r.CONSTANT_COLOR,[N0]:r.ONE_MINUS_CONSTANT_COLOR,[F0]:r.CONSTANT_ALPHA,[k0]:r.ONE_MINUS_CONSTANT_ALPHA};function F(N,ye,Z,te,_e,fe,ot,Ct,ti,ut){if(N===Cs){v===!0&&(Le(r.BLEND),v=!1);return}if(v===!1&&(le(r.BLEND),v=!0),N!==_0){if(N!==f||ut!==b){if((m!==Cn||y!==Cn)&&(r.blendEquation(r.FUNC_ADD),m=Cn,y=Cn),ut)switch(N){case ur:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Oc:r.blendFunc(r.ONE,r.ONE);break;case Bd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gd:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ur:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Oc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gd:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,_=null,R=null,T=null,C.set(0,0,0),P=0,f=N,b=ut}return}_e=_e||ye,fe=fe||Z,ot=ot||te,(ye!==m||_e!==y)&&(r.blendEquationSeparate(Ge[ye],Ge[_e]),m=ye,y=_e),(Z!==E||te!==_||fe!==R||ot!==T)&&(r.blendFuncSeparate(it[Z],it[te],it[fe],it[ot]),E=Z,_=te,R=fe,T=ot),(Ct.equals(C)===!1||ti!==P)&&(r.blendColor(Ct.r,Ct.g,Ct.b,ti),C.copy(Ct),P=ti),f=N,b=!1}function Pt(N,ye){N.side===os?Le(r.CULL_FACE):le(r.CULL_FACE);let Z=N.side===xi;ye&&(Z=!Z),je(Z),N.blending===ur&&N.transparent===!1?F(Cs):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),n.setMask(N.colorWrite);let te=N.stencilWrite;a.setTest(te),te&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),$e(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):Le(r.SAMPLE_ALPHA_TO_COVERAGE)}function je(N){w!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),w=N)}function Je(N){N!==E0?(le(r.CULL_FACE),N!==D&&(N===Vd?r.cullFace(r.BACK):N===y0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Le(r.CULL_FACE),D=N}function Ce(N){N!==O&&(J&&r.lineWidth(N),O=N)}function $e(N,ye,Z){N?(le(r.POLYGON_OFFSET_FILL),(z!==ye||B!==Z)&&(r.polygonOffset(ye,Z),z=ye,B=Z)):Le(r.POLYGON_OFFSET_FILL)}function j(N){N?le(r.SCISSOR_TEST):Le(r.SCISSOR_TEST)}function L(N){N===void 0&&(N=r.TEXTURE0+K-1),se!==N&&(r.activeTexture(N),se=N)}function M(N,ye,Z){Z===void 0&&(se===null?Z=r.TEXTURE0+K-1:Z=se);let te=de[Z];te===void 0&&(te={type:void 0,texture:void 0},de[Z]=te),(te.type!==N||te.texture!==ye)&&(se!==Z&&(r.activeTexture(Z),se=Z),r.bindTexture(N,ye||ge[N]),te.type=N,te.texture=ye)}function H(){let N=de[se];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function G(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(N){ze.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),ze.copy(N))}function be(N){Q.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function et(N,ye){let Z=c.get(ye);Z===void 0&&(Z=new WeakMap,c.set(ye,Z));let te=Z.get(N);te===void 0&&(te=r.getUniformBlockIndex(ye,N.name),Z.set(N,te))}function Qe(N,ye){let Z=c.get(ye).get(N);l.get(ye)!==Z&&(r.uniformBlockBinding(ye,Z,N.__bindingPointIndex),l.set(ye,Z))}function vt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},se=null,de={},u={},d=new WeakMap,p=[],g=null,v=!1,f=null,m=null,E=null,_=null,y=null,R=null,T=null,C=new I(0,0,0),P=0,b=!1,w=null,D=null,O=null,z=null,B=null,ze.set(0,0,r.canvas.width,r.canvas.height),Q.set(0,0,r.canvas.width,r.canvas.height),n.reset(),o.reset(),a.reset()}return{buffers:{color:n,depth:o,stencil:a},enable:le,disable:Le,bindFramebuffer:we,drawBuffers:Ve,useProgram:mt,setBlending:F,setMaterial:Pt,setFlipSided:je,setCullFace:Je,setLineWidth:Ce,setPolygonOffset:$e,setScissorTest:j,activeTexture:L,bindTexture:M,unbindTexture:H,compressedTexImage2D:G,compressedTexImage3D:q,texImage2D:Ee,texImage3D:Be,updateUBOMapping:et,uniformBlockBinding:Qe,texStorage2D:Fe,texStorage3D:ne,texSubImage2D:V,texSubImage3D:ae,compressedTexSubImage2D:re,compressedTexSubImage3D:me,scissor:ke,viewport:be,reset:vt}}function Fp(r,e,t,i){let s=ux(i);switch(t){case Sm:return r*e;case Am:return r*e;case Cm:return r*e*2;case qu:return r*e/s.components*s.byteLength;case Yu:return r*e/s.components*s.byteLength;case Pm:return r*e*2/s.components*s.byteLength;case Ku:return r*e*2/s.components*s.byteLength;case Rm:return r*e*3/s.components*s.byteLength;case ki:return r*e*4/s.components*s.byteLength;case Ju:return r*e*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zc:case eh:return Math.max(r,16)*Math.max(e,8)/4;case Qc:case $c:return Math.max(r,8)*Math.max(e,8)/2;case th:case ih:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case sh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case oh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case lh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ch:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case hh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case uh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case dh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ph:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case mh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case gh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case vh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ha:case Eh:case yh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Im:case xh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case _h:case Th:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ux(r){switch(r){case Ls:case Mm:return{byteLength:1,components:1};case ao:case wm:case Pi:return{byteLength:2,components:1};case Xu:case ju:return{byteLength:2,components:4};case Ln:case Wu:case yi:return{byteLength:4,components:1};case bm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function dx(r,e,t,i,s,n,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return p?new OffscreenCanvas(L,M):ho("canvas")}function v(L,M,H){let G=1,q=j(L);if((q.width>H||q.height>H)&&(G=H/Math.max(q.width,q.height)),G<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let V=Math.floor(G*q.width),ae=Math.floor(G*q.height);u===void 0&&(u=g(V,ae));let re=M?g(V,ae):u;return re.width=V,re.height=ae,re.getContext("2d").drawImage(L,0,0,V,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+V+"x"+ae+")."),re}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),L;return L}function f(L){return L.generateMipmaps}function m(L){r.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(L,M,H,G,q=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let V=M;if(M===r.RED&&(H===r.FLOAT&&(V=r.R32F),H===r.HALF_FLOAT&&(V=r.R16F),H===r.UNSIGNED_BYTE&&(V=r.R8)),M===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(V=r.R8UI),H===r.UNSIGNED_SHORT&&(V=r.R16UI),H===r.UNSIGNED_INT&&(V=r.R32UI),H===r.BYTE&&(V=r.R8I),H===r.SHORT&&(V=r.R16I),H===r.INT&&(V=r.R32I)),M===r.RG&&(H===r.FLOAT&&(V=r.RG32F),H===r.HALF_FLOAT&&(V=r.RG16F),H===r.UNSIGNED_BYTE&&(V=r.RG8)),M===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(V=r.RG8UI),H===r.UNSIGNED_SHORT&&(V=r.RG16UI),H===r.UNSIGNED_INT&&(V=r.RG32UI),H===r.BYTE&&(V=r.RG8I),H===r.SHORT&&(V=r.RG16I),H===r.INT&&(V=r.RG32I)),M===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(V=r.RGB8UI),H===r.UNSIGNED_SHORT&&(V=r.RGB16UI),H===r.UNSIGNED_INT&&(V=r.RGB32UI),H===r.BYTE&&(V=r.RGB8I),H===r.SHORT&&(V=r.RGB16I),H===r.INT&&(V=r.RGB32I)),M===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(V=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(V=r.RGBA16UI),H===r.UNSIGNED_INT&&(V=r.RGBA32UI),H===r.BYTE&&(V=r.RGBA8I),H===r.SHORT&&(V=r.RGBA16I),H===r.INT&&(V=r.RGBA32I)),M===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&(V=r.RGB9_E5),M===r.RGBA){let ae=q?ll:st.getTransfer(G);H===r.FLOAT&&(V=r.RGBA32F),H===r.HALF_FLOAT&&(V=r.RGBA16F),H===r.UNSIGNED_BYTE&&(V=ae===dt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(V=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(V=r.RGB5_A1)}return(V===r.R16F||V===r.R32F||V===r.RG16F||V===r.RG32F||V===r.RGBA16F||V===r.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function y(L,M){let H;return L?M===null||M===Ln||M===xr?H=r.DEPTH24_STENCIL8:M===yi?H=r.DEPTH32F_STENCIL8:M===ao&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ln||M===xr?H=r.DEPTH_COMPONENT24:M===yi?H=r.DEPTH_COMPONENT32F:M===ao&&(H=r.DEPTH_COMPONENT16),H}function R(L,M){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==ui&&L.minFilter!==qt?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function T(L){let M=L.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&h.delete(M)}function C(L){let M=L.target;M.removeEventListener("dispose",C),w(M)}function P(L){let M=i.get(L);if(M.__webglInit===void 0)return;let H=L.source,G=d.get(H);if(G){let q=G[M.__cacheKey];q.usedTimes--,q.usedTimes===0&&b(L),Object.keys(G).length===0&&d.delete(H)}i.remove(L)}function b(L){let M=i.get(L);r.deleteTexture(M.__webglTexture);let H=L.source,G=d.get(H);delete G[M.__cacheKey],o.memory.textures--}function w(L){let M=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let q=0;q<M.__webglFramebuffer[G].length;q++)r.deleteFramebuffer(M.__webglFramebuffer[G][q]);else r.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)r.deleteFramebuffer(M.__webglFramebuffer[G]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=L.textures;for(let G=0,q=H.length;G<q;G++){let V=i.get(H[G]);V.__webglTexture&&(r.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(H[G])}i.remove(L)}let D=0;function O(){D=0}function z(){let L=D;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function B(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function K(L,M){let H=i.get(L);if(L.isVideoTexture&&Ce(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){let G=L.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,L,M);return}}t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+M)}function J(L,M){let H=i.get(L);if(L.version>0&&H.__version!==L.version){Q(H,L,M);return}t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+M)}function $(L,M){let H=i.get(L);if(L.version>0&&H.__version!==L.version){Q(H,L,M);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+M)}function Y(L,M){let H=i.get(L);if(L.version>0&&H.__version!==L.version){ee(H,L,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+M)}let se={[yr]:r.REPEAT,[as]:r.CLAMP_TO_EDGE,[Da]:r.MIRRORED_REPEAT},de={[ui]:r.NEAREST,[Tm]:r.NEAREST_MIPMAP_NEAREST,[$r]:r.NEAREST_MIPMAP_LINEAR,[qt]:r.LINEAR,[Aa]:r.LINEAR_MIPMAP_NEAREST,[ls]:r.LINEAR_MIPMAP_LINEAR},Se={[Q0]:r.NEVER,[sg]:r.ALWAYS,[Z0]:r.LESS,[Dm]:r.LEQUAL,[$0]:r.EQUAL,[ig]:r.GEQUAL,[eg]:r.GREATER,[tg]:r.NOTEQUAL};function ue(L,M){if(M.type===yi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===qt||M.magFilter===Aa||M.magFilter===$r||M.magFilter===ls||M.minFilter===qt||M.minFilter===Aa||M.minFilter===$r||M.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,se[M.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,se[M.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,se[M.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,de[M.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,de[M.minFilter]),M.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ui||M.minFilter!==$r&&M.minFilter!==ls||M.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ze(L,M){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",T));let G=M.source,q=d.get(G);q===void 0&&(q={},d.set(G,q));let V=B(M);if(V!==L.__cacheKey){q[V]===void 0&&(q[V]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),q[V].usedTimes++;let ae=q[L.__cacheKey];ae!==void 0&&(q[L.__cacheKey].usedTimes--,ae.usedTimes===0&&b(M)),L.__cacheKey=V,L.__webglTexture=q[V].texture}return H}function Q(L,M,H){let G=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=r.TEXTURE_3D);let q=ze(L,M),V=M.source;t.bindTexture(G,L.__webglTexture,r.TEXTURE0+H);let ae=i.get(V);if(V.version!==ae.__version||q===!0){t.activeTexture(r.TEXTURE0+H);let re=st.getPrimaries(st.workingColorSpace),me=M.colorSpace===Qs?null:st.getPrimaries(M.colorSpace),Fe=M.colorSpace===Qs||re===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ne=v(M.image,!1,s.maxTextureSize);ne=$e(M,ne);let Ee=n.convert(M.format,M.colorSpace),Be=n.convert(M.type),ke=_(M.internalFormat,Ee,Be,M.colorSpace,M.isVideoTexture);ue(G,M);let be,et=M.mipmaps,Qe=M.isVideoTexture!==!0,vt=ae.__version===void 0||q===!0,N=V.dataReady,ye=R(M,ne);if(M.isDepthTexture)ke=y(M.format===_r,M.type),vt&&(Qe?t.texStorage2D(r.TEXTURE_2D,1,ke,ne.width,ne.height):t.texImage2D(r.TEXTURE_2D,0,ke,ne.width,ne.height,0,Ee,Be,null));else if(M.isDataTexture)if(et.length>0){Qe&&vt&&t.texStorage2D(r.TEXTURE_2D,ye,ke,et[0].width,et[0].height);for(let Z=0,te=et.length;Z<te;Z++)be=et[Z],Qe?N&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,be.width,be.height,Ee,Be,be.data):t.texImage2D(r.TEXTURE_2D,Z,ke,be.width,be.height,0,Ee,Be,be.data);M.generateMipmaps=!1}else Qe?(vt&&t.texStorage2D(r.TEXTURE_2D,ye,ke,ne.width,ne.height),N&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne.width,ne.height,Ee,Be,ne.data)):t.texImage2D(r.TEXTURE_2D,0,ke,ne.width,ne.height,0,Ee,Be,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Qe&&vt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,ke,et[0].width,et[0].height,ne.depth);for(let Z=0,te=et.length;Z<te;Z++)if(be=et[Z],M.format!==ki)if(Ee!==null)if(Qe){if(N)if(M.layerUpdates.size>0){let _e=Fp(be.width,be.height,M.format,M.type);for(let fe of M.layerUpdates){let ot=be.data.subarray(fe*_e/be.data.BYTES_PER_ELEMENT,(fe+1)*_e/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,fe,be.width,be.height,1,Ee,ot)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,be.width,be.height,ne.depth,Ee,be.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,ke,be.width,be.height,ne.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?N&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,be.width,be.height,ne.depth,Ee,Be,be.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Z,ke,be.width,be.height,ne.depth,0,Ee,Be,be.data)}else{Qe&&vt&&t.texStorage2D(r.TEXTURE_2D,ye,ke,et[0].width,et[0].height);for(let Z=0,te=et.length;Z<te;Z++)be=et[Z],M.format!==ki?Ee!==null?Qe?N&&t.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,be.width,be.height,Ee,be.data):t.compressedTexImage2D(r.TEXTURE_2D,Z,ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?N&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,be.width,be.height,Ee,Be,be.data):t.texImage2D(r.TEXTURE_2D,Z,ke,be.width,be.height,0,Ee,Be,be.data)}else if(M.isDataArrayTexture)if(Qe){if(vt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,ke,ne.width,ne.height,ne.depth),N)if(M.layerUpdates.size>0){let Z=Fp(ne.width,ne.height,M.format,M.type);for(let te of M.layerUpdates){let _e=ne.data.subarray(te*Z/ne.data.BYTES_PER_ELEMENT,(te+1)*Z/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,te,ne.width,ne.height,1,Ee,Be,_e)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Ee,Be,ne.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ke,ne.width,ne.height,ne.depth,0,Ee,Be,ne.data);else if(M.isData3DTexture)Qe?(vt&&t.texStorage3D(r.TEXTURE_3D,ye,ke,ne.width,ne.height,ne.depth),N&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Ee,Be,ne.data)):t.texImage3D(r.TEXTURE_3D,0,ke,ne.width,ne.height,ne.depth,0,Ee,Be,ne.data);else if(M.isFramebufferTexture){if(vt)if(Qe)t.texStorage2D(r.TEXTURE_2D,ye,ke,ne.width,ne.height);else{let Z=ne.width,te=ne.height;for(let _e=0;_e<ye;_e++)t.texImage2D(r.TEXTURE_2D,_e,ke,Z,te,0,Ee,Be,null),Z>>=1,te>>=1}}else if(et.length>0){if(Qe&&vt){let Z=j(et[0]);t.texStorage2D(r.TEXTURE_2D,ye,ke,Z.width,Z.height)}for(let Z=0,te=et.length;Z<te;Z++)be=et[Z],Qe?N&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ee,Be,be):t.texImage2D(r.TEXTURE_2D,Z,ke,Ee,Be,be);M.generateMipmaps=!1}else if(Qe){if(vt){let Z=j(ne);t.texStorage2D(r.TEXTURE_2D,ye,ke,Z.width,Z.height)}N&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ee,Be,ne)}else t.texImage2D(r.TEXTURE_2D,0,ke,Ee,Be,ne);f(M)&&m(G),ae.__version=V.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ee(L,M,H){if(M.image.length!==6)return;let G=ze(L,M),q=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+H);let V=i.get(q);if(q.version!==V.__version||G===!0){t.activeTexture(r.TEXTURE0+H);let ae=st.getPrimaries(st.workingColorSpace),re=M.colorSpace===Qs?null:st.getPrimaries(M.colorSpace),me=M.colorSpace===Qs||ae===re?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Fe=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let te=0;te<6;te++)!Fe&&!ne?Ee[te]=v(M.image[te],!0,s.maxCubemapSize):Ee[te]=ne?M.image[te].image:M.image[te],Ee[te]=$e(M,Ee[te]);let Be=Ee[0],ke=n.convert(M.format,M.colorSpace),be=n.convert(M.type),et=_(M.internalFormat,ke,be,M.colorSpace),Qe=M.isVideoTexture!==!0,vt=V.__version===void 0||G===!0,N=q.dataReady,ye=R(M,Be);ue(r.TEXTURE_CUBE_MAP,M);let Z;if(Fe){Qe&&vt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ye,et,Be.width,Be.height);for(let te=0;te<6;te++){Z=Ee[te].mipmaps;for(let _e=0;_e<Z.length;_e++){let fe=Z[_e];M.format!==ki?ke!==null?Qe?N&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,fe.width,fe.height,ke,fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,et,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,fe.width,fe.height,ke,be,fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,et,fe.width,fe.height,0,ke,be,fe.data)}}}else{if(Z=M.mipmaps,Qe&&vt){Z.length>0&&ye++;let te=j(Ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ye,et,te.width,te.height)}for(let te=0;te<6;te++)if(ne){Qe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ee[te].width,Ee[te].height,ke,be,Ee[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,et,Ee[te].width,Ee[te].height,0,ke,be,Ee[te].data);for(let _e=0;_e<Z.length;_e++){let fe=Z[_e].image[te].image;Qe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,fe.width,fe.height,ke,be,fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,et,fe.width,fe.height,0,ke,be,fe.data)}}else{Qe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ke,be,Ee[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,et,ke,be,Ee[te]);for(let _e=0;_e<Z.length;_e++){let fe=Z[_e];Qe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,ke,be,fe.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,et,ke,be,fe.image[te])}}}f(M)&&m(r.TEXTURE_CUBE_MAP),V.__version=q.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ge(L,M,H,G,q,V){let ae=n.convert(H.format,H.colorSpace),re=n.convert(H.type),me=_(H.internalFormat,ae,re,H.colorSpace),Fe=i.get(M),ne=i.get(H);if(ne.__renderTarget=M,!Fe.__hasExternalTextures){let Ee=Math.max(1,M.width>>V),Be=Math.max(1,M.height>>V);q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?t.texImage3D(q,V,me,Ee,Be,M.depth,0,ae,re,null):t.texImage2D(q,V,me,Ee,Be,0,ae,re,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Je(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,G,q,ne.__webglTexture,0,je(M)):(q===r.TEXTURE_2D||q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,G,q,ne.__webglTexture,V),t.bindFramebuffer(r.FRAMEBUFFER,null)}function le(L,M,H){if(r.bindRenderbuffer(r.RENDERBUFFER,L),M.depthBuffer){let G=M.depthTexture,q=G&&G.isDepthTexture?G.type:null,V=y(M.stencilBuffer,q),ae=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,re=je(M);Je(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,V,M.width,M.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,V,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,V,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ae,r.RENDERBUFFER,L)}else{let G=M.textures;for(let q=0;q<G.length;q++){let V=G[q],ae=n.convert(V.format,V.colorSpace),re=n.convert(V.type),me=_(V.internalFormat,ae,re,V.colorSpace),Fe=je(M);H&&Je(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Fe,me,M.width,M.height):Je(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Fe,me,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,me,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Le(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(M.depthTexture);H.__renderTarget=M,(!H.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);let G=H.__webglTexture,q=je(M);if(M.depthTexture.format===dr)Je(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,G,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,G,0);else if(M.depthTexture.format===_r)Je(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,G,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function we(L){let M=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let G=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){let q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",q)};G.addEventListener("dispose",q),M.__depthDisposeCallback=q}M.__boundDepthTexture=G}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Le(M.__webglFramebuffer,L)}else if(H){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=r.createRenderbuffer(),le(M.__webglDepthbuffer[G],L,!1);else{let q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer[G];r.bindRenderbuffer(r.RENDERBUFFER,V),r.framebufferRenderbuffer(r.FRAMEBUFFER,q,r.RENDERBUFFER,V)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),le(M.__webglDepthbuffer,L,!1);else{let G=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,G,r.RENDERBUFFER,q)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ve(L,M,H){let G=i.get(L);M!==void 0&&ge(G.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&we(L)}function mt(L){let M=L.texture,H=i.get(L),G=i.get(M);L.addEventListener("dispose",C);let q=L.textures,V=L.isWebGLCubeRenderTarget===!0,ae=q.length>1;if(ae||(G.__webglTexture===void 0&&(G.__webglTexture=r.createTexture()),G.__version=M.version,o.memory.textures++),V){H.__webglFramebuffer=[];for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[re]=[];for(let me=0;me<M.mipmaps.length;me++)H.__webglFramebuffer[re][me]=r.createFramebuffer()}else H.__webglFramebuffer[re]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let re=0;re<M.mipmaps.length;re++)H.__webglFramebuffer[re]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(ae)for(let re=0,me=q.length;re<me;re++){let Fe=i.get(q[re]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Je(L)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let re=0;re<q.length;re++){let me=q[re];H.__webglColorRenderbuffer[re]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[re]);let Fe=n.convert(me.format,me.colorSpace),ne=n.convert(me.type),Ee=_(me.internalFormat,Fe,ne,me.colorSpace,L.isXRRenderTarget===!0),Be=je(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Be,Ee,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,H.__webglColorRenderbuffer[re])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),le(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(V){t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture),ue(r.TEXTURE_CUBE_MAP,M);for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)ge(H.__webglFramebuffer[re][me],L,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+re,me);else ge(H.__webglFramebuffer[re],L,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);f(M)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let re=0,me=q.length;re<me;re++){let Fe=q[re],ne=i.get(Fe);t.bindTexture(r.TEXTURE_2D,ne.__webglTexture),ue(r.TEXTURE_2D,Fe),ge(H.__webglFramebuffer,L,Fe,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,0),f(Fe)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let re=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(re,G.__webglTexture),ue(re,M),M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)ge(H.__webglFramebuffer[me],L,M,r.COLOR_ATTACHMENT0,re,me);else ge(H.__webglFramebuffer,L,M,r.COLOR_ATTACHMENT0,re,0);f(M)&&m(re),t.unbindTexture()}L.depthBuffer&&we(L)}function Ge(L){let M=L.textures;for(let H=0,G=M.length;H<G;H++){let q=M[H];if(f(q)){let V=E(L),ae=i.get(q).__webglTexture;t.bindTexture(V,ae),m(V),t.unbindTexture()}}}let it=[],F=[];function Pt(L){if(L.samples>0){if(Je(L)===!1){let M=L.textures,H=L.width,G=L.height,q=r.COLOR_BUFFER_BIT,V=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=i.get(L),re=M.length>1;if(re)for(let me=0;me<M.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let me=0;me<M.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(q|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(q|=r.STENCIL_BUFFER_BIT)),re){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Fe=i.get(M[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Fe,0)}r.blitFramebuffer(0,0,H,G,0,0,H,G,q,r.NEAREST),l===!0&&(it.length=0,F.length=0,it.push(r.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(it.push(V),F.push(V),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),re)for(let me=0;me<M.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Fe=i.get(M[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,Fe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let M=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function je(L){return Math.min(s.maxSamples,L.samples)}function Je(L){let M=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ce(L){let M=o.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function $e(L,M){let H=L.colorSpace,G=L.format,q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==ni&&H!==Qs&&(st.getTransfer(H)===dt?(G!==ki||q!==Ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function j(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=J,this.setTexture3D=$,this.setTextureCube=Y,this.rebindTextures=Ve,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Je}function px(r,e){function t(i,s=Qs){let n,o=st.getTransfer(s);if(i===Ls)return r.UNSIGNED_BYTE;if(i===Xu)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return r.UNSIGNED_SHORT_5_5_5_1;if(i===bm)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Mm)return r.BYTE;if(i===wm)return r.SHORT;if(i===ao)return r.UNSIGNED_SHORT;if(i===Wu)return r.INT;if(i===Ln)return r.UNSIGNED_INT;if(i===yi)return r.FLOAT;if(i===Pi)return r.HALF_FLOAT;if(i===Sm)return r.ALPHA;if(i===Rm)return r.RGB;if(i===ki)return r.RGBA;if(i===Am)return r.LUMINANCE;if(i===Cm)return r.LUMINANCE_ALPHA;if(i===dr)return r.DEPTH_COMPONENT;if(i===_r)return r.DEPTH_STENCIL;if(i===qu)return r.RED;if(i===Yu)return r.RED_INTEGER;if(i===Pm)return r.RG;if(i===Ku)return r.RG_INTEGER;if(i===Ju)return r.RGBA_INTEGER;if(i===Ca||i===Pa||i===Ia||i===La)if(o===dt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Ca)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Ca)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===Zc||i===$c||i===eh)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Qc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$c)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eh)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===th||i===ih||i===sh)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===th||i===ih)return o===dt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===sh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===dh||i===ph||i===mh||i===fh||i===gh||i===vh)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===nh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ah)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ch)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ph)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vh)return o===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===Eh||i===yh)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===Ha)return o===dt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Im||i===xh||i===_h||i===Th)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===Ha)return n.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_h)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Th)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Fh=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Re=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,n=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&n!==null&&(s=n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Qt,n=e.properties.get(s);n.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new at({vertexShader:fx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Hs{constructor(e,t){super();let i=this,s=null,n=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=new kh,f=t.getContextAttributes(),m=null,E=null,_=[],y=[],R=new ie,T=null,C=new jt;C.viewport=new rt;let P=new jt;P.viewport=new rt;let b=[C,P],w=new Fh,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ee=_[Q];return ee===void 0&&(ee=new no,_[Q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Q){let ee=_[Q];return ee===void 0&&(ee=new no,_[Q]=ee),ee.getGripSpace()},this.getHand=function(Q){let ee=_[Q];return ee===void 0&&(ee=new no,_[Q]=ee),ee.getHandSpace()};function z(Q){let ee=y.indexOf(Q.inputSource);if(ee===-1)return;let ge=_[ee];ge!==void 0&&(ge.update(Q.inputSource,Q.frame,c||o),ge.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let Q=0;Q<_.length;Q++){let ee=y[Q];ee!==null&&(y[Q]=null,_[Q].disconnect(ee))}D=null,O=null,v.reset(),e.setRenderTarget(m),p=null,d=null,u=null,s=null,E=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){n=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),f.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let ee={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:n};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Ii(p.framebufferWidth,p.framebufferHeight,{format:ki,type:Ls,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ee=null,ge=null,le=null;f.depth&&(le=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=f.stencil?_r:dr,ge=f.stencil?xr:Ln);let Le={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:n};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Ii(d.textureWidth,d.textureHeight,{format:ki,type:Ls,depthTexture:new Wa(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(Q){for(let ee=0;ee<Q.removed.length;ee++){let ge=Q.removed[ee],le=y.indexOf(ge);le>=0&&(y[le]=null,_[le].disconnect(ge))}for(let ee=0;ee<Q.added.length;ee++){let ge=Q.added[ee],le=y.indexOf(ge);if(le===-1){for(let we=0;we<_.length;we++)if(we>=y.length){y.push(ge),le=we;break}else if(y[we]===null){y[we]=ge,le=we;break}if(le===-1)break}let Le=_[le];Le&&Le.connect(ge)}}let J=new x,$=new x;function Y(Q,ee,ge){J.setFromMatrixPosition(ee.matrixWorld),$.setFromMatrixPosition(ge.matrixWorld);let le=J.distanceTo($),Le=ee.projectionMatrix.elements,we=ge.projectionMatrix.elements,Ve=Le[14]/(Le[10]-1),mt=Le[14]/(Le[10]+1),Ge=(Le[9]+1)/Le[5],it=(Le[9]-1)/Le[5],F=(Le[8]-1)/Le[0],Pt=(we[8]+1)/we[0],je=Ve*F,Je=Ve*Pt,Ce=le/(-F+Pt),$e=Ce*-F;if(ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX($e),Q.translateZ(Ce),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Le[10]===-1)Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let j=Ve+Ce,L=mt+Ce,M=je-$e,H=Je+(le-$e),G=Ge*mt/L*j,q=it*mt/L*j;Q.projectionMatrix.makePerspective(M,H,G,q,j,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function se(Q,ee){ee===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ee.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ee=Q.near,ge=Q.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),w.near=P.near=C.near=ee,w.far=P.far=C.far=ge,(D!==w.near||O!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,O=w.far),C.layers.mask=Q.layers.mask|2,P.layers.mask=Q.layers.mask|4,w.layers.mask=C.layers.mask|P.layers.mask;let le=Q.parent,Le=w.cameras;se(w,le);for(let we=0;we<Le.length;we++)se(Le[we],le);Le.length===2?Y(w,C,P):w.projectionMatrix.copy(C.projectionMatrix),de(Q,w,le)};function de(Q,ee,ge){ge===null?Q.matrix.copy(ee.matrixWorld):(Q.matrix.copy(ge.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Tr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Se=null;function ue(Q,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let le=!1;ge.length!==w.cameras.length&&(w.cameras.length=0,le=!0);for(let we=0;we<ge.length;we++){let Ve=ge[we],mt=null;if(p!==null)mt=p.getViewport(Ve);else{let it=u.getViewSubImage(d,Ve);mt=it.viewport,we===0&&(e.setRenderTargetTextures(E,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),e.setRenderTarget(E))}let Ge=b[we];Ge===void 0&&(Ge=new jt,Ge.layers.enable(we),Ge.viewport=new rt,b[we]=Ge),Ge.matrix.fromArray(Ve.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ve.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(mt.x,mt.y,mt.width,mt.height),we===0&&(w.matrix.copy(Ge.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),le===!0&&w.cameras.push(Ge)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let we=u.getDepthInformation(ge[0]);we&&we.isValid&&we.texture&&v.init(e,we,s.renderState)}}for(let ge=0;ge<_.length;ge++){let le=y[ge],Le=_[ge];le!==null&&Le!==void 0&&Le.update(le,ee,c||o)}Se&&Se(Q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ze=new km;ze.setAnimationLoop(ue),this.setAnimationLoop=function(Q){Se=Q},this.dispose=function(){}}},Sn=new ri,vx=new he;function Ex(r,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Fm(r)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,E,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?n(f,m):m.isMeshToonMaterial?(n(f,m),u(f,m)):m.isMeshPhongMaterial?(n(f,m),h(f,m)):m.isMeshStandardMaterial?(n(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,y)):m.isMeshMatcapMaterial?(n(f,m),g(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),v(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,E,_):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===xi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===xi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let E=e.get(m),_=E.envMap,y=E.envMapRotation;_&&(f.envMap.value=_,Sn.copy(y),Sn.x*=-1,Sn.y*=-1,Sn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Sn.y*=-1,Sn.z*=-1),f.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(Sn)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,E,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*E,f.scale.value=_*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,E){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let E=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yx(r,e,t,i){let s={},n={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,_){let y=_.program;i.uniformBlockBinding(E,y)}function c(E,_){let y=s[E.id];y===void 0&&(g(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",f));let R=_.program;i.updateUBOMapping(E,R);let T=e.render.frame;n[E.id]!==T&&(d(E),n[E.id]=T)}function h(E){let _=u();E.__bindingPointIndex=_;let y=r.createBuffer(),R=E.__size,T=E.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,R,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let _=s[E.id],y=E.uniforms,R=E.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let T=0,C=y.length;T<C;T++){let P=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,w=P.length;b<w;b++){let D=P[b];if(p(D,T,b,R)===!0){let O=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],B=0;for(let K=0;K<z.length;K++){let J=z[K],$=v(J);typeof J=="number"||typeof J=="boolean"?(D.__data[0]=J,r.bufferSubData(r.UNIFORM_BUFFER,O+B,D.__data)):J.isMatrix3?(D.__data[0]=J.elements[0],D.__data[1]=J.elements[1],D.__data[2]=J.elements[2],D.__data[3]=0,D.__data[4]=J.elements[3],D.__data[5]=J.elements[4],D.__data[6]=J.elements[5],D.__data[7]=0,D.__data[8]=J.elements[6],D.__data[9]=J.elements[7],D.__data[10]=J.elements[8],D.__data[11]=0):(J.toArray(D.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(E,_,y,R){let T=E.value,C=_+"_"+y;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{let P=R[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(E){let _=E.uniforms,y=0,R=16;for(let C=0,P=_.length;C<P;C++){let b=Array.isArray(_[C])?_[C]:[_[C]];for(let w=0,D=b.length;w<D;w++){let O=b[w],z=Array.isArray(O.value)?O.value:[O.value];for(let B=0,K=z.length;B<K;B++){let J=z[B],$=v(J),Y=y%R,se=Y%$.boundary,de=Y+se;y+=se,de!==0&&R-de<$.storage&&(y+=R-de),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=$.storage}}}let T=y%R;return T>0&&(y+=R-T),E.__size=y,E.__cache={},this}function v(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function f(E){let _=E.target;_.removeEventListener("dispose",f);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(s[_.id]),delete s[_.id],delete n[_.id]}function m(){for(let E in s)r.deleteBuffer(s[E]);o=[],s={},n={}}return{bind:l,update:c,dispose:m}}var Xa=class{constructor(e={}){let{canvas:t=_g(),context:i=null,depth:s=!0,stencil:n=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),f=null,m=null,E=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=en,this.toneMappingExposure=1;let y=this,R=!1,T=0,C=0,P=null,b=-1,w=null,D=new rt,O=new rt,z=null,B=new I(0),K=0,J=t.width,$=t.height,Y=1,se=null,de=null,Se=new rt(0,0,J,$),ue=new rt(0,0,J,$),ze=!1,Q=new mo,ee=!1,ge=!1,le=new he,Le=new he,we=new x,Ve=new rt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function it(){return P===null?Y:1}let F=i;function Pt(A,k){return t.getContext(A,k)}try{let A={alpha:!0,depth:s,stencil:n,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gu}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",fe,!1),F===null){let k="webgl2";if(F=Pt(k,A),F===null)throw Pt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let je,Je,Ce,$e,j,L,M,H,G,q,V,ae,re,me,Fe,ne,Ee,Be,ke,be,et,Qe,vt,N;function ye(){je=new U1(F),je.init(),Qe=new px(F,je),Je=new C1(F,je,e,Qe),Ce=new hx(F,je),Je.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),$e=new k1(F),j=new Qy,L=new dx(F,je,Ce,j,Je,Qe,$e),M=new I1(y),H=new D1(y),G=new Xg(F),vt=new R1(F,G),q=new N1(F,G,$e,vt),V=new z1(F,q,G,$e),ke=new O1(F,Je,L),ne=new P1(j),ae=new Jy(y,M,H,je,Je,vt,ne),re=new Ex(y,j),me=new $y,Fe=new rx(je),Be=new S1(y,M,H,Ce,V,p,l),Ee=new lx(y,V,Je),N=new yx(F,$e,Je,Ce),be=new A1(F,je,$e),et=new F1(F,je,$e),$e.programs=ae.programs,y.capabilities=Je,y.extensions=je,y.properties=j,y.renderLists=me,y.shadowMap=Ee,y.state=Ce,y.info=$e}ye();let Z=new Oh(y,F);this.xr=Z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(J,$,!1))},this.getSize=function(A){return A.set(J,$)},this.setSize=function(A,k,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,$=k,t.width=Math.floor(A*Y),t.height=Math.floor(k*Y),W===!0&&(t.style.width=A+"px",t.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(J*Y,$*Y).floor()},this.setDrawingBufferSize=function(A,k,W){J=A,$=k,Y=W,t.width=Math.floor(A*W),t.height=Math.floor(k*W),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(Se)},this.setViewport=function(A,k,W,X){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,k,W,X),Ce.viewport(D.copy(Se).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,k,W,X){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,k,W,X),Ce.scissor(O.copy(ue).multiplyScalar(Y).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){Ce.setScissorTest(ze=A)},this.setOpaqueSort=function(A){se=A},this.setTransparentSort=function(A){de=A},this.getClearColor=function(A){return A.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(A=!0,k=!0,W=!0){let X=0;if(A){let U=!1;if(P!==null){let oe=P.texture.format;U=oe===Ju||oe===Ku||oe===Yu}if(U){let oe=P.texture.type,Me=oe===Ls||oe===Ln||oe===ao||oe===xr||oe===Xu||oe===ju,He=Be.getClearColor(),De=Be.getClearAlpha(),We=He.r,qe=He.g,Oe=He.b;Me?(g[0]=We,g[1]=qe,g[2]=Oe,g[3]=De,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=We,v[1]=qe,v[2]=Oe,v[3]=De,F.clearBufferiv(F.COLOR,0,v))}else X|=F.COLOR_BUFFER_BIT}k&&(X|=F.DEPTH_BUFFER_BIT),W&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),me.dispose(),Fe.dispose(),j.dispose(),M.dispose(),H.dispose(),V.dispose(),vt.dispose(),N.dispose(),ae.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Hd),Z.removeEventListener("sessionend",Dd),En.stop()};function te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let A=$e.autoReset,k=Ee.enabled,W=Ee.autoUpdate,X=Ee.needsUpdate,U=Ee.type;ye(),$e.autoReset=A,Ee.enabled=k,Ee.autoUpdate=W,Ee.needsUpdate=X,Ee.type=U}function fe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){let k=A.target;k.removeEventListener("dispose",ot),Ct(k)}function Ct(A){ti(A),j.remove(A)}function ti(A){let k=j.get(A).programs;k!==void 0&&(k.forEach(function(W){ae.releaseProgram(W)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,W,X,U,oe){k===null&&(k=mt);let Me=U.isMesh&&U.matrixWorld.determinant()<0,He=p0(A,k,W,X,U);Ce.setMaterial(X,Me);let De=W.index,We=1;if(X.wireframe===!0){if(De=q.getWireframeAttribute(W),De===void 0)return;We=2}let qe=W.drawRange,Oe=W.attributes.position,ht=qe.start*We,wt=(qe.start+qe.count)*We;oe!==null&&(ht=Math.max(ht,oe.start*We),wt=Math.min(wt,(oe.start+oe.count)*We)),De!==null?(ht=Math.max(ht,0),wt=Math.min(wt,De.count)):Oe!=null&&(ht=Math.max(ht,0),wt=Math.min(wt,Oe.count));let bt=wt-ht;if(bt<0||bt===1/0)return;vt.setup(U,X,He,W,De);let Lt,St=be;if(De!==null&&(Lt=G.get(De),St=et,St.setIndex(Lt)),U.isMesh)X.wireframe===!0?(Ce.setLineWidth(X.wireframeLinewidth*it()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if(U.isLine){let Ue=X.linewidth;Ue===void 0&&(Ue=1),Ce.setLineWidth(Ue*it()),U.isLineSegments?St.setMode(F.LINES):U.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else U.isPoints?St.setMode(F.POINTS):U.isSprite&&St.setMode(F.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)St.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))St.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ue=U._multiDrawStarts,yn=U._multiDrawCounts,xn=U._multiDrawCount,Ki=De?G.get(De).bytesPerElement:1,Vn=j.get(X).currentProgram.getUniforms();for(let Ri=0;Ri<xn;Ri++)Vn.setValue(F,"_gl_DrawID",Ri),St.render(Ue[Ri]/Ki,yn[Ri])}else if(U.isInstancedMesh)St.renderInstances(ht,bt,U.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,yn=Math.min(W.instanceCount,Ue);St.renderInstances(ht,bt,yn)}else St.render(ht,bt)};function ut(A,k,W){A.transparent===!0&&A.side===os&&A.forceSinglePass===!1?(A.side=xi,A.needsUpdate=!0,Ko(A,k,W),A.side=Is,A.needsUpdate=!0,Ko(A,k,W),A.side=os):Ko(A,k,W)}this.compile=function(A,k,W=null){W===null&&(W=A),m=Fe.get(W),m.init(k),_.push(m),W.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),A!==W&&A.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let X=new Set;return A.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let oe=U.material;if(oe)if(Array.isArray(oe))for(let Me=0;Me<oe.length;Me++){let He=oe[Me];ut(He,W,U),X.add(He)}else ut(oe,W,U),X.add(oe)}),_.pop(),m=null,X},this.compileAsync=function(A,k,W=null){let X=this.compile(A,k,W);return new Promise(U=>{function oe(){if(X.forEach(function(Me){j.get(Me).currentProgram.isReady()&&X.delete(Me)}),X.size===0){U(A);return}setTimeout(oe,10)}je.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Yi=null;function vs(A){Yi&&Yi(A)}function Hd(){En.stop()}function Dd(){En.start()}let En=new km;En.setAnimationLoop(vs),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(A){Yi=A,Z.setAnimationLoop(A),A===null?En.stop():En.start()},Z.addEventListener("sessionstart",Hd),Z.addEventListener("sessionend",Dd),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,k,P),m=Fe.get(A,_.length),m.init(k),_.push(m),Le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Q.setFromProjectionMatrix(Le),ge=this.localClippingEnabled,ee=ne.init(this.clippingPlanes,ge),f=me.get(A,E.length),f.init(),E.push(f),Z.enabled===!0&&Z.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&Zl(oe,k,-1/0,y.sortObjects)}Zl(A,k,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(se,de),Ge=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ge&&Be.addToRenderList(f,A),this.info.render.frame++,ee===!0&&ne.beginShadows();let W=m.state.shadowsArray;Ee.render(W,A,k),ee===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=f.opaque,U=f.transmissive;if(m.setupLights(),k.isArrayCamera){let oe=k.cameras;if(U.length>0)for(let Me=0,He=oe.length;Me<He;Me++){let De=oe[Me];Nd(X,U,A,De)}Ge&&Be.render(A);for(let Me=0,He=oe.length;Me<He;Me++){let De=oe[Me];Ud(f,A,De,De.viewport)}}else U.length>0&&Nd(X,U,A,k),Ge&&Be.render(A),Ud(f,A,k);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(y,A,k),vt.resetDefaultState(),b=-1,w=null,_.pop(),_.length>0?(m=_[_.length-1],ee===!0&&ne.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function Zl(A,k,W,X){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Q.intersectsSprite(A)){X&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Le);let oe=V.update(A),Me=A.material;Me.visible&&f.push(A,oe,Me,W,Ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Q.intersectsObject(A))){let oe=V.update(A),Me=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Ve.copy(oe.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(Le)),Array.isArray(Me)){let He=oe.groups;for(let De=0,We=He.length;De<We;De++){let qe=He[De],Oe=Me[qe.materialIndex];Oe&&Oe.visible&&f.push(A,oe,Oe,W,Ve.z,qe)}}else Me.visible&&f.push(A,oe,Me,W,Ve.z,null)}}let U=A.children;for(let oe=0,Me=U.length;oe<Me;oe++)Zl(U[oe],k,W,X)}function Ud(A,k,W,X){let U=A.opaque,oe=A.transmissive,Me=A.transparent;m.setupLightsView(W),ee===!0&&ne.setGlobalState(y.clippingPlanes,W),X&&Ce.viewport(D.copy(X)),U.length>0&&Yo(U,k,W),oe.length>0&&Yo(oe,k,W),Me.length>0&&Yo(Me,k,W),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Nd(A,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Ii(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Pi:Ls,minFilter:ls,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let U=m.state.transmissionRenderTarget[X.id],oe=X.viewport||D;U.setSize(oe.z,oe.w);let Me=y.getRenderTarget();y.setRenderTarget(U),y.getClearColor(B),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Ge&&Be.render(W);let He=y.toneMapping;y.toneMapping=en;let De=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),ee===!0&&ne.setGlobalState(y.clippingPlanes,X),Yo(A,W,X),L.updateMultisampleRenderTarget(U),L.updateRenderTargetMipmap(U),je.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let qe=0,Oe=k.length;qe<Oe;qe++){let ht=k[qe],wt=ht.object,bt=ht.geometry,Lt=ht.material,St=ht.group;if(Lt.side===os&&wt.layers.test(X.layers)){let Ue=Lt.side;Lt.side=xi,Lt.needsUpdate=!0,Fd(wt,W,X,bt,Lt,St),Lt.side=Ue,Lt.needsUpdate=!0,We=!0}}We===!0&&(L.updateMultisampleRenderTarget(U),L.updateRenderTargetMipmap(U))}y.setRenderTarget(Me),y.setClearColor(B,K),De!==void 0&&(X.viewport=De),y.toneMapping=He}function Yo(A,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let U=0,oe=A.length;U<oe;U++){let Me=A[U],He=Me.object,De=Me.geometry,We=X===null?Me.material:X,qe=Me.group;He.layers.test(W.layers)&&Fd(He,k,W,De,We,qe)}}function Fd(A,k,W,X,U,oe){A.onBeforeRender(y,k,W,X,U,oe),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),U.onBeforeRender(y,k,W,X,A,oe),U.transparent===!0&&U.side===os&&U.forceSinglePass===!1?(U.side=xi,U.needsUpdate=!0,y.renderBufferDirect(W,k,X,U,A,oe),U.side=Is,U.needsUpdate=!0,y.renderBufferDirect(W,k,X,U,A,oe),U.side=os):y.renderBufferDirect(W,k,X,U,A,oe),A.onAfterRender(y,k,W,X,U,oe)}function Ko(A,k,W){k.isScene!==!0&&(k=mt);let X=j.get(A),U=m.state.lights,oe=m.state.shadowsArray,Me=U.state.version,He=ae.getParameters(A,U.state,oe,k,W),De=ae.getProgramCacheKey(He),We=X.programs;X.environment=A.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(A.isMeshStandardMaterial?H:M).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",ot),We=new Map,X.programs=We);let qe=We.get(De);if(qe!==void 0){if(X.currentProgram===qe&&X.lightsStateVersion===Me)return Od(A,He),qe}else He.uniforms=ae.getUniforms(A),A.onBeforeCompile(He,y),qe=ae.acquireProgram(He,De),We.set(De,qe),X.uniforms=He.uniforms;let Oe=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=ne.uniform),Od(A,He),X.needsLights=f0(A),X.lightsStateVersion=Me,X.needsLights&&(Oe.ambientLightColor.value=U.state.ambient,Oe.lightProbe.value=U.state.probe,Oe.directionalLights.value=U.state.directional,Oe.directionalLightShadows.value=U.state.directionalShadow,Oe.spotLights.value=U.state.spot,Oe.spotLightShadows.value=U.state.spotShadow,Oe.rectAreaLights.value=U.state.rectArea,Oe.ltc_1.value=U.state.rectAreaLTC1,Oe.ltc_2.value=U.state.rectAreaLTC2,Oe.pointLights.value=U.state.point,Oe.pointLightShadows.value=U.state.pointShadow,Oe.hemisphereLights.value=U.state.hemi,Oe.directionalShadowMap.value=U.state.directionalShadowMap,Oe.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Oe.spotShadowMap.value=U.state.spotShadowMap,Oe.spotLightMatrix.value=U.state.spotLightMatrix,Oe.spotLightMap.value=U.state.spotLightMap,Oe.pointShadowMap.value=U.state.pointShadowMap,Oe.pointShadowMatrix.value=U.state.pointShadowMatrix),X.currentProgram=qe,X.uniformsList=null,qe}function kd(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=mr.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Od(A,k){let W=j.get(A);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function p0(A,k,W,X,U){k.isScene!==!0&&(k=mt),L.resetTextureUnits();let oe=k.fog,Me=X.isMeshStandardMaterial?k.environment:null,He=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ni,De=(X.isMeshStandardMaterial?H:M).get(X.envMap||Me),We=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!W.morphAttributes.position,ht=!!W.morphAttributes.normal,wt=!!W.morphAttributes.color,bt=en;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(bt=y.toneMapping);let Lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,St=Lt!==void 0?Lt.length:0,Ue=j.get(X),yn=m.state.lights;if(ee===!0&&(ge===!0||A!==w)){let Ei=A===w&&X.id===b;ne.setState(X,A,Ei)}let xn=!1;X.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==yn.state.version||Ue.outputColorSpace!==He||U.isBatchedMesh&&Ue.batching===!1||!U.isBatchedMesh&&Ue.batching===!0||U.isBatchedMesh&&Ue.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ue.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ue.instancing===!1||!U.isInstancedMesh&&Ue.instancing===!0||U.isSkinnedMesh&&Ue.skinning===!1||!U.isSkinnedMesh&&Ue.skinning===!0||U.isInstancedMesh&&Ue.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ue.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ue.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ue.instancingMorph===!1&&U.morphTexture!==null||Ue.envMap!==De||X.fog===!0&&Ue.fog!==oe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ne.numPlanes||Ue.numIntersection!==ne.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==qe||Ue.morphTargets!==Oe||Ue.morphNormals!==ht||Ue.morphColors!==wt||Ue.toneMapping!==bt||Ue.morphTargetsCount!==St)&&(xn=!0):(xn=!0,Ue.__version=X.version);let Ki=Ue.currentProgram;xn===!0&&(Ki=Ko(X,k,U));let Vn=!1,Ri=!1,kr=!1,yt=Ki.getUniforms(),ns=Ue.uniforms;if(Ce.useProgram(Ki.program)&&(Vn=!0,Ri=!0,kr=!0),X.id!==b&&(b=X.id,Ri=!0),Vn||w!==A){Ce.buffers.depth.getReversed()?(le.copy(A.projectionMatrix),Mg(le),wg(le),yt.setValue(F,"projectionMatrix",le)):yt.setValue(F,"projectionMatrix",A.projectionMatrix),yt.setValue(F,"viewMatrix",A.matrixWorldInverse);let Ei=yt.map.cameraPosition;Ei!==void 0&&Ei.setValue(F,we.setFromMatrixPosition(A.matrixWorld)),Je.logarithmicDepthBuffer&&yt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&yt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,Ri=!0,kr=!0)}if(U.isSkinnedMesh){yt.setOptional(F,U,"bindMatrix"),yt.setOptional(F,U,"bindMatrixInverse");let Ei=U.skeleton;Ei&&(Ei.boneTexture===null&&Ei.computeBoneTexture(),yt.setValue(F,"boneTexture",Ei.boneTexture,L))}U.isBatchedMesh&&(yt.setOptional(F,U,"batchingTexture"),yt.setValue(F,"batchingTexture",U._matricesTexture,L),yt.setOptional(F,U,"batchingIdTexture"),yt.setValue(F,"batchingIdTexture",U._indirectTexture,L),yt.setOptional(F,U,"batchingColorTexture"),U._colorsTexture!==null&&yt.setValue(F,"batchingColorTexture",U._colorsTexture,L));let Or=W.morphAttributes;if((Or.position!==void 0||Or.normal!==void 0||Or.color!==void 0)&&ke.update(U,W,Ki),(Ri||Ue.receiveShadow!==U.receiveShadow)&&(Ue.receiveShadow=U.receiveShadow,yt.setValue(F,"receiveShadow",U.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ns.envMap.value=De,ns.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(ns.envMapIntensity.value=k.environmentIntensity),Ri&&(yt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Ue.needsLights&&m0(ns,kr),oe&&X.fog===!0&&re.refreshFogUniforms(ns,oe),re.refreshMaterialUniforms(ns,X,Y,$,m.state.transmissionRenderTarget[A.id]),mr.upload(F,kd(Ue),ns,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(mr.upload(F,kd(Ue),ns,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&yt.setValue(F,"center",U.center),yt.setValue(F,"modelViewMatrix",U.modelViewMatrix),yt.setValue(F,"normalMatrix",U.normalMatrix),yt.setValue(F,"modelMatrix",U.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ei=X.uniformsGroups;for(let zr=0,Gs=Ei.length;zr<Gs;zr++){let zd=Ei[zr];N.update(zd,Ki),N.bind(zd,Ki)}}return Ki}function m0(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function f0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,k,W){j.get(A.texture).__webglTexture=k,j.get(A.depthTexture).__webglTexture=W;let X=j.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){let W=j.get(A);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,W=0){P=A,T=k,C=W;let X=!0,U=null,oe=!1,Me=!1;if(A){let He=j.get(A);if(He.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(F.FRAMEBUFFER,null),X=!1;else if(He.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(He.__hasExternalTextures)L.rebindTextures(A,j.get(A.texture).__webglTexture,j.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let qe=A.depthTexture;if(He.__boundDepthTexture!==qe){if(qe!==null&&j.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Me=!0);let We=j.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[k])?U=We[k][W]:U=We[k],oe=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?U=j.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?U=We[W]:U=We,D.copy(A.viewport),O.copy(A.scissor),z=A.scissorTest}else D.copy(Se).multiplyScalar(Y).floor(),O.copy(ue).multiplyScalar(Y).floor(),z=ze;if(Ce.bindFramebuffer(F.FRAMEBUFFER,U)&&X&&Ce.drawBuffers(A,U),Ce.viewport(D),Ce.scissor(O),Ce.setScissorTest(z),oe){let He=j.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,He.__webglTexture,W)}else if(Me){let He=j.get(A.texture),De=k||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,W||0,De)}b=-1},this.readRenderTargetPixels=function(A,k,W,X,U,oe,Me){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(He=He[Me]),He){Ce.bindFramebuffer(F.FRAMEBUFFER,He);try{let De=A.texture,We=De.format,qe=De.type;if(!Je.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-X&&W>=0&&W<=A.height-U&&F.readPixels(k,W,X,U,Qe.convert(We),Qe.convert(qe),oe)}finally{let De=P!==null?j.get(P).__webglFramebuffer:null;Ce.bindFramebuffer(F.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,k,W,X,U,oe,Me){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(He=He[Me]),He){let De=A.texture,We=De.format,qe=De.type;if(!Je.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-X&&W>=0&&W<=A.height-U){Ce.bindFramebuffer(F.FRAMEBUFFER,He);let Oe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Oe),F.bufferData(F.PIXEL_PACK_BUFFER,oe.byteLength,F.STREAM_READ),F.readPixels(k,W,X,U,Qe.convert(We),Qe.convert(qe),0);let ht=P!==null?j.get(P).__webglFramebuffer:null;Ce.bindFramebuffer(F.FRAMEBUFFER,ht);let wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Tg(F,wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Oe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,oe),F.deleteBuffer(Oe),F.deleteSync(wt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,W=0){A.isTexture!==!0&&(eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);let X=Math.pow(2,-W),U=Math.floor(A.image.width*X),oe=Math.floor(A.image.height*X),Me=k!==null?k.x:0,He=k!==null?k.y:0;L.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Me,He,U,oe),Ce.unbindTexture()},this.copyTextureToTexture=function(A,k,W=null,X=null,U=0){A.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],k=arguments[2],U=arguments[3]||0,W=null);let oe,Me,He,De,We,qe,Oe,ht,wt,bt=A.isCompressedTexture?A.mipmaps[U]:A.image;W!==null?(oe=W.max.x-W.min.x,Me=W.max.y-W.min.y,He=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,We=W.min.y,qe=W.isBox3?W.min.z:0):(oe=bt.width,Me=bt.height,He=bt.depth||1,De=0,We=0,qe=0),X!==null?(Oe=X.x,ht=X.y,wt=X.z):(Oe=0,ht=0,wt=0);let Lt=Qe.convert(k.format),St=Qe.convert(k.type),Ue;k.isData3DTexture?(L.setTexture3D(k,0),Ue=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),Ue=F.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),Ue=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let yn=F.getParameter(F.UNPACK_ROW_LENGTH),xn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ki=F.getParameter(F.UNPACK_SKIP_PIXELS),Vn=F.getParameter(F.UNPACK_SKIP_ROWS),Ri=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,De),F.pixelStorei(F.UNPACK_SKIP_ROWS,We),F.pixelStorei(F.UNPACK_SKIP_IMAGES,qe);let kr=A.isDataArrayTexture||A.isData3DTexture,yt=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ns=j.get(A),Or=j.get(k),Ei=j.get(ns.__renderTarget),zr=j.get(Or.__renderTarget);Ce.bindFramebuffer(F.READ_FRAMEBUFFER,Ei.__webglFramebuffer),Ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,zr.__webglFramebuffer);for(let Gs=0;Gs<He;Gs++)kr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,j.get(A).__webglTexture,U,qe+Gs),A.isDepthTexture?(yt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,j.get(k).__webglTexture,U,wt+Gs),F.blitFramebuffer(De,We,oe,Me,Oe,ht,oe,Me,F.DEPTH_BUFFER_BIT,F.NEAREST)):yt?F.copyTexSubImage3D(Ue,U,Oe,ht,wt+Gs,De,We,oe,Me):F.copyTexSubImage2D(Ue,U,Oe,ht,wt+Gs,De,We,oe,Me);Ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else yt?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ue,U,Oe,ht,wt,oe,Me,He,Lt,St,bt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ue,U,Oe,ht,wt,oe,Me,He,Lt,bt.data):F.texSubImage3D(Ue,U,Oe,ht,wt,oe,Me,He,Lt,St,bt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,U,Oe,ht,oe,Me,Lt,St,bt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,U,Oe,ht,bt.width,bt.height,Lt,bt.data):F.texSubImage2D(F.TEXTURE_2D,U,Oe,ht,oe,Me,Lt,St,bt);F.pixelStorei(F.UNPACK_ROW_LENGTH,yn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ki),F.pixelStorei(F.UNPACK_SKIP_ROWS,Vn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ri),U===0&&k.generateMipmaps&&F.generateMipmap(Ue),Ce.unbindTexture()},this.copyTextureToTexture3D=function(A,k,W=null,X=null,U=0){return A.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,A=arguments[2],k=arguments[3],U=arguments[4]||0),eo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,W,X,U)},this.initRenderTarget=function(A){j.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Ce.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,Ce.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return As}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}},tn=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new I(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ja=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wh,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,n=this.stride;s<n;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},li=new x,fo=class r{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$i(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[s+n])}return new Pe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[s+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zi=class extends Li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new I(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ir,Xr=new x,sr=new x,nr=new x,rr=new ie,jr=new ie,Gm=new he,va=new x,qr=new x,Ea=new x,kp=new ie,Sc=new ie,Op=new ie,ts=class extends At{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new Xe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qa(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new fo(i,3,0,!1)),ir.setAttribute("uv",new fo(i,2,3,!1))}this.geometry=ir,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Gm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-nr.z);let i=this.material.rotation,s,n;i!==0&&(n=Math.cos(i),s=Math.sin(i));let o=this.center;ya(va.set(-.5,-.5,0),nr,o,sr,s,n),ya(qr.set(.5,-.5,0),nr,o,sr,s,n),ya(Ea.set(.5,.5,0),nr,o,sr,s,n),kp.set(0,0),Sc.set(1,0),Op.set(1,1);let a=e.ray.intersectTriangle(va,qr,Ea,!1,Xr);if(a===null&&(ya(qr.set(-.5,.5,0),nr,o,sr,s,n),Sc.set(0,1),a=e.ray.intersectTriangle(va,Ea,qr,!1,Xr),a===null))return;let l=e.ray.origin.distanceTo(Xr);l<e.near||l>e.far||t.push({distance:l,point:Xr.clone(),uv:Zs.getInterpolation(Xr,va,qr,Ea,kp,Sc,Op,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ya(r,e,t,i,s,n){rr.subVectors(r,t).addScalar(.5).multiply(i),s!==void 0?(jr.x=n*rr.x-s*rr.y,jr.y=s*rr.x+n*rr.y):jr.copy(rr),r.copy(e),r.x+=jr.x,r.y+=jr.y,r.applyMatrix4(Gm)}var zp=new x,Vp=new rt,Bp=new rt,xx=new x,Gp=new he,xa=new x,Rc=new Oi,Wp=new he,Ac=new Mr,zh=class extends ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wd,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xa),this.boundingBox.expandByPoint(xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xa),this.boundingSphere.expandByPoint(xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rc.copy(this.boundingSphere),Rc.applyMatrix4(s),e.ray.intersectsSphere(Rc)!==!1&&(Wp.copy(s).invert(),Ac.copy(e.ray).applyMatrix4(Wp),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ac)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let n=1/e.manhattanLength();n!==1/0?e.multiplyScalar(n):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===B0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Vp.fromBufferAttribute(s.attributes.skinIndex,e),Bp.fromBufferAttribute(s.attributes.skinWeight,e),zp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let n=0;n<4;n++){let o=Bp.getComponent(n);if(o!==0){let a=Vp.getComponent(n);Gp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(xx.copy(zp).applyMatrix4(Gp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ya=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},go=class extends Qt{constructor(e=null,t=1,i=1,s,n,o,a,l,c=ui,h=ui,u,d){super(null,o,a,l,c,h,s,n,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xp=new he,_x=new he,Vh=class r{constructor(e=[],t=[]){this.uuid=es(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new he;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let n=0,o=e.length;n<o;n++){let a=e[n]?e[n].matrixWorld:_x;Xp.multiplyMatrices(a,t[n]),Xp.toArray(i,n*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new go(t,e,e,ki,yi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let n=e.bones[i],o=t[n];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),o=new Ya),this.bones.push(o),this.boneInverses.push(new he().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,n=t.length;s<n;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},vo=class extends Pe{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new he,jp=new he,_a=[],qp=new Hi,Tx=new he,Yr=new ce,Kr=new Oi,Rt=class extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),qp.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),Kr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,o=e*n+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),e.ray.intersectsSphere(Kr)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,or),jp.multiplyMatrices(i,or),Yr.matrixWorld=jp,Yr.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=n,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new go(new Float32Array(s*this.count),s,this.count,qu,yi));let n=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;n[l]=a,n.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Rr=class extends Li{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new I(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ka=new x,Ja=new x,Yp=new he,Jr=new Mr,Ta=new Oi,Cc=new x,Kp=new x,Eo=class extends At{constructor(e=new Xe,t=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,n=t.count;s<n;s++)Ka.fromBufferAttribute(t,s-1),Ja.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ka.distanceTo(Ja);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,n=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=n,e.ray.intersectsSphere(Ta)===!1)return;Yp.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(Yp);let a=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,v=p-1;g<v;g+=c){let f=h.getX(g),m=h.getX(g+1),E=Ma(this,e,Jr,l,f,m);E&&t.push(E)}if(this.isLineLoop){let g=h.getX(p-1),v=h.getX(d),f=Ma(this,e,Jr,l,g,v);f&&t.push(f)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p-1;g<v;g+=c){let f=Ma(this,e,Jr,l,g,g+1);f&&t.push(f)}if(this.isLineLoop){let g=Ma(this,e,Jr,l,p-1,d);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ma(r,e,t,i,s,n){let o=r.geometry.attributes.position;if(Ka.fromBufferAttribute(o,s),Ja.fromBufferAttribute(o,n),t.distanceSqToSegment(Ka,Ja,Cc,Kp)>i)return;Cc.applyMatrix4(r.matrixWorld);let a=e.ray.origin.distanceTo(Cc);if(!(a<e.near||a>e.far))return{distance:a,point:Kp.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}var Jp=new x,Qp=new x,yo=class extends Eo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,n=t.count;s<n;s+=2)Jp.fromBufferAttribute(t,s),Qp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jp.distanceTo(Qp);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bh=class extends Eo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ti=class extends Li{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new I(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zp=new he,Gh=new Mr,wa=new Oi,ba=new x,Yt=class extends At{constructor(e=new Xe,t=new Ti){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,n=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=n,e.ray.intersectsSphere(wa)===!1)return;Zp.copy(s).invert(),Gh.copy(e.ray).applyMatrix4(Zp);let a=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,g=d;p<g;p++){let v=c.getX(p);ba.fromBufferAttribute(h,v),$p(ba,v,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,g=d;p<g;p++)ba.fromBufferAttribute(h,p),$p(ba,p,l,s,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function $p(r,e,t,i,s,n,o){let a=Gh.distanceSqToPoint(r);if(a<t){let l=new x;Gh.closestPointToPoint(r,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;n.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mi=class extends Qt{constructor(e,t,i,s,n,o,a,l,c){super(e,t,i,s,n,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),n=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),n+=i.distanceTo(s),t.push(n),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,n=i.length,o;t?o=t:o=e*i[n-1];let a=0,l=n-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(n-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(n-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let n=this.getPoint(i),o=this.getPoint(s),a=t||(n.isVector2?new ie:new x);return a.copy(o).sub(n).normalize(),a}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new x,s=[],n=[],o=[],a=new x,l=new he;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new x)}n[0]=new x,o[0]=new x;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],a),o[0].crossVectors(s[0],n[0]);for(let p=1;p<=e;p++){if(n[p]=n[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Dt(s[p-1].dot(s[p]),-1,1));n[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],n[p])}if(t===!0){let p=Math.acos(Dt(n[0].dot(n[e]),-1,1));p/=e,s[0].dot(a.crossVectors(n[0],n[e]))>0&&(p=-p);for(let g=1;g<=e;g++)n[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],n[g])}return{tangents:s,normals:n,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xo=class extends Vi{constructor(e=0,t=0,i=1,s=1,n=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=n,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let i=t,s=Math.PI*2,n=this.aEndAngle-this.aStartAngle,o=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=s;for(;n>s;)n-=s;n<Number.EPSILON&&(o?n=0:n=s),this.aClockwise===!0&&!o&&(n===s?n=-s:n=n-s);let a=this.aStartAngle+e*n,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wh=class extends xo{constructor(e,t,i,s,n,o){super(e,t,i,i,s,n,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let r=0,e=0,t=0,i=0;function s(n,o,a,l){r=n,e=a,t=-3*n+3*o-2*a-l,i=2*n-2*o+a+l}return{initCatmullRom:function(n,o,a,l,c){s(o,a,c*(a-n),c*(l-o))},initNonuniformCatmullRom:function(n,o,a,l,c,h,u){let d=(o-n)/c-(a-n)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(n){let o=n*n,a=o*n;return r+e*n+t*o+i*a}}}var Sa=new x,Pc=new ed,Ic=new ed,Lc=new ed,Xh=class extends Vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new x){let i=t,s=this.points,n=s.length,o=(n-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/n)+1)*n:l===0&&a===n-1&&(a=n-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%n]:(Sa.subVectors(s[0],s[1]).add(s[0]),c=Sa);let u=s[a%n],d=s[(a+1)%n];if(this.closed||a+2<n?h=s[(a+2)%n]:(Sa.subVectors(s[n-1],s[n-2]).add(s[n-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Pc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,f),Ic.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,f),Lc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,f)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ic.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Lc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new x().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function em(r,e,t,i,s){let n=(i-e)*.5,o=(s-t)*.5,a=r*r,l=r*a;return(2*t-2*i+n+o)*l+(-3*t+3*i-2*n-o)*a+n*r+t}function Mx(r,e){let t=1-r;return t*t*e}function wx(r,e){return 2*(1-r)*r*e}function bx(r,e){return r*r*e}function ro(r,e,t,i){return Mx(r,e)+wx(r,t)+bx(r,i)}function Sx(r,e){let t=1-r;return t*t*t*e}function Rx(r,e){let t=1-r;return 3*t*t*r*e}function Ax(r,e){return 3*(1-r)*r*r*e}function Cx(r,e){return r*r*r*e}function oo(r,e,t,i,s){return Sx(r,e)+Rx(r,t)+Ax(r,i)+Cx(r,s)}var Qa=class extends Vi{constructor(e=new ie,t=new ie,i=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ie){let i=t,s=this.v0,n=this.v1,o=this.v2,a=this.v3;return i.set(oo(e,s.x,n.x,o.x,a.x),oo(e,s.y,n.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jh=class extends Vi{constructor(e=new x,t=new x,i=new x,s=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new x){let i=t,s=this.v0,n=this.v1,o=this.v2,a=this.v3;return i.set(oo(e,s.x,n.x,o.x,a.x),oo(e,s.y,n.y,o.y,a.y),oo(e,s.z,n.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends Vi{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qh=class extends Vi{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Vi{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){let i=t,s=this.v0,n=this.v1,o=this.v2;return i.set(ro(e,s.x,n.x,o.x),ro(e,s.y,n.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yh=class extends Vi{constructor(e=new x,t=new x,i=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new x){let i=t,s=this.v0,n=this.v1,o=this.v2;return i.set(ro(e,s.x,n.x,o.x),ro(e,s.y,n.y,o.y),ro(e,s.z,n.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let i=t,s=this.points,n=(s.length-1)*e,o=Math.floor(n),a=n-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(em(a,l.x,c.x,h.x,u.x),em(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},tm=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Xh,CubicBezierCurve:Qa,CubicBezierCurve3:jh,EllipseCurve:xo,LineCurve:Za,LineCurve3:qh,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Yh,SplineCurve:el}),Kh=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tm[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),n=0;for(;n<s.length;){if(s[n]>=i){let o=s[n]-i,a=this.curves[n],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,n=this.curves;s<n.length;s++){let o=n[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new tm[s.type]().fromJSON(s))}return this}},Jh=class extends Kh{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Za(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let n=new $a(this.currentPoint.clone(),new ie(e,t),new ie(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,n,o){let a=new Qa(this.currentPoint.clone(),new ie(e,t),new ie(i,s),new ie(n,o));return this.curves.push(a),this.currentPoint.set(n,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new el(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,n,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,n,o),this}absarc(e,t,i,s,n,o){return this.absellipse(e,t,i,i,s,n,o),this}ellipse(e,t,i,s,n,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,n,o,a,l),this}absellipse(e,t,i,s,n,o,a,l){let c=new xo(e,t,i,s,n,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Di=class r extends Xe{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let n=[],o=[],a=[],l=[],c=[],h=1/t,u=new x,d=new ie,p=new x,g=new x,v=new x,f=0,m=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:f=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,p.x=m*1,p.y=-f,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let E=0;E<=t;E++){let _=i+E*h*s,y=Math.sin(_),R=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*R,o.push(u.x,u.y,u.z),d.x=E/t,d.y=T/(e.length-1),a.push(d.x,d.y);let C=l[3*T+0]*y,P=l[3*T+1],b=l[3*T+0]*R;c.push(C,P,b)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let y=_+E*e.length,R=y,T=y+e.length,C=y+e.length+1,P=y+1;n.push(R,T,P),n.push(C,P,T)}this.setIndex(n),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},sn=class r extends Di{constructor(e=1,t=1,i=4,s=8){let n=new Jh;n.absarc(0,-t/2,e,Math.PI*1.5,0),n.absarc(0,t/2,e,0,Math.PI*.5),super(n.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},nn=class r extends Xe{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let n=[],o=[],a=[],l=[],c=new x,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xt=class r extends Xe{constructor(e=1,t=1,i=1,s=32,n=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:n,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),n=Math.floor(n);let h=[],u=[],d=[],p=[],g=0,v=[],f=i/2,m=0;E(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function E(){let y=new x,R=new x,T=0,C=(t-e)/i;for(let P=0;P<=n;P++){let b=[],w=P/n,D=w*(t-e)+e;for(let O=0;O<=s;O++){let z=O/s,B=z*l+a,K=Math.sin(B),J=Math.cos(B);R.x=D*K,R.y=-w*i+f,R.z=D*J,u.push(R.x,R.y,R.z),y.set(K,C,J).normalize(),d.push(y.x,y.y,y.z),p.push(z,1-w),b.push(g++)}v.push(b)}for(let P=0;P<s;P++)for(let b=0;b<n;b++){let w=v[b][P],D=v[b+1][P],O=v[b+1][P+1],z=v[b][P+1];(e>0||b!==0)&&(h.push(w,D,z),T+=3),(t>0||b!==n-1)&&(h.push(D,O,z),T+=3)}c.addGroup(m,T,0),m+=T}function _(y){let R=g,T=new ie,C=new x,P=0,b=y===!0?e:t,w=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,f*w,0),d.push(0,w,0),p.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let z=O/s*l+a,B=Math.cos(z),K=Math.sin(z);C.x=b*K,C.y=f*w,C.z=b*B,u.push(C.x,C.y,C.z),d.push(0,w,0),T.x=B*.5+.5,T.y=K*.5*w+.5,p.push(T.x,T.y),g++}for(let O=0;O<s;O++){let z=R+O,B=D+O;y===!0?h.push(B,B+1,z):h.push(B+1,B,z),P+=3}c.addGroup(m,P,y===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ds=class r extends xt{constructor(e=1,t=1,i=32,s=1,n=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,n,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tl=class r extends Xe{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let n=[],o=[];a(s),c(i),h(),this.setAttribute("position",new lt(n,3)),this.setAttribute("normal",new lt(n.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new x,y=new x,R=new x;for(let T=0;T<t.length;T+=3)p(t[T+0],_),p(t[T+1],y),p(t[T+2],R),l(_,y,R,E)}function l(E,_,y,R){let T=R+1,C=[];for(let P=0;P<=T;P++){C[P]=[];let b=E.clone().lerp(y,P/T),w=_.clone().lerp(y,P/T),D=T-P;for(let O=0;O<=D;O++)O===0&&P===T?C[P][O]=b:C[P][O]=b.clone().lerp(w,O/D)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){let w=Math.floor(b/2);b%2===0?(d(C[P][w+1]),d(C[P+1][w]),d(C[P][w])):(d(C[P][w+1]),d(C[P+1][w+1]),d(C[P+1][w]))}}function c(E){let _=new x;for(let y=0;y<n.length;y+=3)_.x=n[y+0],_.y=n[y+1],_.z=n[y+2],_.normalize().multiplyScalar(E),n[y+0]=_.x,n[y+1]=_.y,n[y+2]=_.z}function h(){let E=new x;for(let _=0;_<n.length;_+=3){E.x=n[_+0],E.y=n[_+1],E.z=n[_+2];let y=f(E)/2/Math.PI+.5,R=m(E)/Math.PI+.5;o.push(y,1-R)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){let _=o[E+0],y=o[E+2],R=o[E+4],T=Math.max(_,y,R),C=Math.min(_,y,R);T>.9&&C<.1&&(_<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),R<.2&&(o[E+4]+=1))}}function d(E){n.push(E.x,E.y,E.z)}function p(E,_){let y=E*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let E=new x,_=new x,y=new x,R=new x,T=new ie,C=new ie,P=new ie;for(let b=0,w=0;b<n.length;b+=9,w+=6){E.set(n[b+0],n[b+1],n[b+2]),_.set(n[b+3],n[b+4],n[b+5]),y.set(n[b+6],n[b+7],n[b+8]),T.set(o[w+0],o[w+1]),C.set(o[w+2],o[w+3]),P.set(o[w+4],o[w+5]),R.copy(E).add(_).add(y).divideScalar(3);let D=f(R);v(T,w+0,E,D),v(C,w+2,_,D),v(P,w+4,y,D)}}function v(E,_,y,R){R<0&&E.x===1&&(o[_]=E.x-1),y.x===0&&y.z===0&&(o[_]=R/2/Math.PI+.5)}function f(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},wi=class r extends tl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},di=class r extends tl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Us=class r extends Xe{constructor(e=.5,t=1,i=32,s=1,n=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:n,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new x,g=new ie;for(let v=0;v<=s;v++){for(let f=0;f<=i;f++){let m=n+f/i*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let f=v*(i+1);for(let m=0;m<i;m++){let E=m+f,_=E,y=E+i+1,R=E+i+2,T=E+1;a.push(_,y,T),a.push(y,R,T)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ut=class r extends Xe{constructor(e=1,t=32,i=16,s=0,n=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:n,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new x,d=new x,p=[],g=[],v=[],f=[];for(let m=0;m<=i;m++){let E=[],_=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*n)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+T*n)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(T+y,1-_),E.push(c++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<t;E++){let _=h[m][E+1],y=h[m][E],R=h[m+1][E],T=h[m+1][E+1];(m!==0||o>0)&&p.push(_,y,T),(m!==i-1||l<Math.PI)&&p.push(y,R,T)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},bi=class r extends Xe{constructor(e=1,t=.4,i=12,s=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:n},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new x,u=new x,d=new x;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let v=g/s*n,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,E=(s+1)*p+g;o.push(v,f,E),o.push(f,m,E)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Qh=class extends at{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ie=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new I(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hm,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ft=class extends Ie{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new I(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new I(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new I(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ra(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Px(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ix(r){function e(s,n){return r[s]-r[n]}let t=r.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function im(r,e,t){let i=r.length,s=new r.constructor(i);for(let n=0,o=0;o!==i;++n){let a=t[n]*e;for(let l=0;l!==e;++l)s[o++]=r[a+l]}return s}function Wm(r,e,t,i){let s=1,n=r[0];for(;n!==void 0&&n[i]===void 0;)n=r[s++];if(n===void 0)return;let o=n[i];if(o!==void 0)if(Array.isArray(o))do o=n[i],o!==void 0&&(e.push(n.time),t.push.apply(t,o)),n=r[s++];while(n!==void 0);else if(o.toArray!==void 0)do o=n[i],o!==void 0&&(e.push(n.time),o.toArray(t,t.length)),n=r[s++];while(n!==void 0);else do o=n[i],o!==void 0&&(e.push(n.time),t.push(o)),n=r[s++];while(n!==void 0)}var Hn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],n=t[i-1];e:{t:{let o;i:{s:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<n)break s;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(n=s,s=t[++i],e<s)break t}o=t.length;break i}if(!(e>=n)){let a=t[1];e<a&&(i=2,n=a);for(let l=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=n,n=t[--i-1],e>=n)break t}o=i,i=0;break i}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=e*s;for(let o=0;o!==s;++o)t[o]=i[n+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zh=class extends Hn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ar,endingEnd:ar}}intervalChanged_(e,t,i){let s=this.parameterPositions,n=e-2,o=e+1,a=s[n],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lr:n=e,a=2*t-i;break;case Ua:n=s.length-2,a=t+s[n]-s[n+1];break;default:n=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lr:o=e,l=2*i-t;break;case Ua:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=n*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,f=v*g,m=-d*f+2*d*v-d*g,E=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-p)*f+(1.5+p)*v+.5*g,y=p*f-p*v;for(let R=0;R!==a;++R)n[R]=m*o[h+R]+E*o[c+R]+_*o[l+R]+y*o[u+R];return n}},il=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)n[d]=o[c+d]*u+o[l+d]*h;return n}},$h=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case $l:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,n=0,o=s-1;for(;n!==s&&i[n]<e;)++n;for(;o!==-1&&i[o]>t;)--o;if(++o,n!==0||o!==s){n>=o&&(o=Math.max(o,1),n=o-1);let a=this.getValueSize();this.times=i.slice(n,o),this.values=this.values.slice(n*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==n;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Px(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$l,n=e.length-1,o=1;for(let a=1;a<n;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(n>0){e[o]=e[n];for(let a=n*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=co;var rn=class extends Bi{constructor(e,t,i){super(e,t,i)}};rn.prototype.ValueTypeName="bool";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=lo;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Bi{};sl.prototype.ValueTypeName="color";var on=class extends Bi{};on.prototype.ValueTypeName="number";var eu=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)xe.slerpFlat(n,0,o,c-a,o,c,l);return n}},an=class extends Bi{InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};an.prototype.ValueTypeName="quaternion";an.prototype.InterpolantFactoryMethodSmooth=void 0;var ln=class extends Bi{constructor(e,t,i){super(e,t,i)}};ln.prototype.ValueTypeName="string";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=lo;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var cn=class extends Bi{};cn.prototype.ValueTypeName="vector";var _o=class{constructor(e="",t=-1,i=[],s=Qu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=es(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Hx(i[o]).scale(s));let n=new this(e.name,e.duration,t,e.blendMode);return n.uuid=e.uuid,n}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let n=0,o=i.length;n!==o;++n)t.push(Bi.toJSON(i[n]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let n=t.length,o=[];for(let a=0;a<n;a++){let l=[],c=[];l.push((a+n-1)%n,a,(a+1)%n),c.push(0,1,0);let h=Ix(l);l=im(l,1,h),c=im(c,1,h),!s&&l[0]===0&&(l.push(n),c.push(c[0])),o.push(new on(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},n=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(n);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,u,d,p,g){if(d.length!==0){let v=[],f=[];Wm(d,v,f,p),v.length!==0&&g.push(new h(u,v,f))}},s=[],n=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let g=0;g<u[p].morphTargets.length;g++)d[u[p].morphTargets[g]]=-1;for(let g in d){let v=[],f=[];for(let m=0;m!==u[p].morphTargets.length;++m){let E=u[p];v.push(E.time),f.push(E.morphTarget===g?1:0)}s.push(new on(".morphTargetInfluence["+g+"]",v,f))}l=d.length*o}else{let d=".bones["+t[h].name+"]";i(cn,d+".position",u,"pos",s),i(an,d+".quaternion",u,"rot",s),i(cn,d+".scale",u,"scl",s)}}return s.length===0?null:new this(n,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let n=this.tracks[i];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Lx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return on;case"vector":case"vector2":case"vector3":case"vector4":return cn;case"color":return sl;case"quaternion":return an;case"bool":case"boolean":return rn;case"string":return ln}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Hx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Lx(r.type);if(r.times===void 0){let t=[],i=[];Wm(r.keys,t,i,"value"),r.times=t,r.values=i}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var $s={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},tu=class{constructor(e,t,i){let s=this,n=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,n===!1&&s.onStart!==void 0&&s.onStart(h,o,a),n=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Dx=new tu,Ns=class{constructor(e){this.manager=e!==void 0?e:Dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,n){i.load(e,s,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms={},iu=class extends Error{constructor(e,t){super(e),this.response=t}},To=class extends Ns{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=$s.get(e);if(n!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(n),this.manager.itemEnd(e)},0),n;if(Ms[e]!==void 0){Ms[e].push({onLoad:t,onProgress:i,onError:s});return}Ms[e]=[],Ms[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ms[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,v=0,f=new ReadableStream({start(m){E();function E(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{v+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let T=0,C=h.length;T<C;T++){let P=h[T];P.onProgress&&P.onProgress(R)}m.enqueue(y),E()}},_=>{m.error(_)})}}});return new Response(f)}else throw new iu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{$s.add(e,c);let h=Ms[e];delete Ms[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ms[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ms[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},su=class extends Ns{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,o=$s.get(e);if(o!==void 0)return n.manager.itemStart(e),setTimeout(function(){t&&t(o),n.manager.itemEnd(e)},0),o;let a=ho("img");function l(){h(),$s.add(e,this),t&&t(this),n.manager.itemEnd(e)}function c(u){h(),s&&s(u),n.manager.itemError(e),n.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),n.manager.itemStart(e),a.src=e,a}},nu=class extends Ns{constructor(e){super(e)}load(e,t,i,s){let n=this,o=new go,a=new To(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(n.withCredentials),a.load(e,function(l){let c;try{c=n.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:as,o.wrapT=c.wrapT!==void 0?c.wrapT:as,o.magFilter=c.magFilter!==void 0?c.magFilter:qt,o.minFilter=c.minFilter!==void 0?c.minFilter:qt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=ls),c.mipmapCount===1&&(o.minFilter=qt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},i,s),o}},ru=class extends Ns{constructor(e){super(e)}load(e,t,i,s){let n=new Qt,o=new su(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){n.image=a,n.needsUpdate=!0,t!==void 0&&t(n)},i,s),n}},Ar=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new I(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nl=class extends Ar{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new I(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hc=new he,sm=new x,nm=new x,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mo,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(sm),nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nm),t.updateMatrixWorld(),Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ou=class extends Mo{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,n=e.distance||t.far;(i!==t.fov||s!==t.aspect||n!==t.far)&&(t.fov=i,t.aspect=s,t.far=n,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},au=class extends Ar{constructor(e,t,i=0,s=Math.PI/3,n=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=n,this.decay=o,this.map=null,this.shadow=new ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},rm=new he,Qr=new x,Dc=new x,lu=class extends Mo{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,n=e.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Qr),Dc.copy(i.position),Dc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Dc),i.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),rm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rm)}},Fs=class extends Ar{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cu=class extends Mo{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new cu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},In=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},hu=class extends Ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,o=$s.get(e);if(o!==void 0){if(n.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),n.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),n.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(n.options,{colorSpaceConversion:"none"}))}).then(function(c){return $s.add(e,c),t&&t(c),n.manager.itemEnd(e),c}).catch(function(c){s&&s(c),$s.remove(e),n.manager.itemError(e),n.manager.itemEnd(e)});$s.add(e,l),n.manager.itemStart(e)}},bo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=om(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=om();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function om(){return performance.now()}var uu=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,n,o;switch(t){case"quaternion":s=this._slerp,n=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,n=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,n=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=n,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,n=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[n+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,n,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,n=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,n<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-n,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let n=i,o=s;n!==o;++n)t[n]=t[s+n%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,n){if(s>=.5)for(let o=0;o!==n;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){xe.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,n){let o=this._workIndex*n;xe.multiplyQuaternionsFlat(e,o,e,t,e,i),xe.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,n){let o=1-s;for(let a=0;a!==n;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,n){for(let o=0;o!==n;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},td="\\[\\]\\.:\\/",Ux=new RegExp("["+td+"]","g"),id="[^"+td+"]",Nx="[^"+td.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",id),kx=/(WCOD+)?/.source.replace("WCOD",Nx),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),Vx=new RegExp("^"+Fx+kx+Ox+zx+"$"),Bx=["material","materials","bones","map"],du=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(e){let t=Vx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let n=i.nodeName.substring(s+1);Bx.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(n){for(let o=0;o<n.length;o++){let a=n[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,n=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=du;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pu=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let n=t.tracks,o=n.length,a=new Array(o),l={endingStart:ar,endingEnd:ar};for(let c=0;c!==o;++c){let h=n[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=W0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,n=e._clip.duration,o=n/s,a=s/n;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,n=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=n,l[1]=n+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let n=this._startTime;if(n!==null){let l=(e-n)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case j0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Qu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,n=this._loopCount,o=i===X0;if(e===0)return n===-1?s:o&&(n&1)===1?t-s:s;if(i===G0){n===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(n===-1&&(e>=0?(n=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,n+=Math.abs(a);let l=this.repetitions-n;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=n,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(n&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=lr,s.endingEnd=lr):(e?s.endingStart=this.zeroSlopeAtStart?lr:ar:s.endingStart=Ua,t?s.endingEnd=this.zeroSlopeAtEnd?lr:ar:s.endingEnd=Ua)}_scheduleFading(e,t,i){let s=this._mixer,n=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=n,l[0]=t,a[1]=n+e,l[1]=i,this}},Gx=new Float32Array(1),hn=class extends Hs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,n=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==n;++u){let d=s[u],p=d.name,g=h[p];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;g=new uu(Et.create(i,p,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,n=this._actionsByClip[s];this._bindAction(e,n&&n.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let n=t[i];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let n=t[i];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,n=this._actionsByClip,o=n[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,n[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let n=e._clip.uuid,o=this._actionsByClip,a=o[n],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[n],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let n=t[i];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,n=t[s];e._cacheIndex=s,t[s]=e,n._cacheIndex=i,t[i]=n}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,n=t[s];e._cacheIndex=s,t[s]=e,n._cacheIndex=i,t[i]=n}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,n=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=n.length,n.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,n=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[n],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,n=t[s];e._cacheIndex=s,t[s]=e,n._cacheIndex=i,t[i]=n}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,n=t[s];e._cacheIndex=s,t[s]=e,n._cacheIndex=i,t[i]=n}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new il(new Float32Array(2),new Float32Array(2),1,Gx),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,n=t[s];e.__cacheIndex=s,t[s]=e,n.__cacheIndex=i,t[i]=n}clipAction(e,t,i){let s=t||this._root,n=s.uuid,o=typeof e=="string"?_o.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Qu),l!==void 0){let u=l.actionByRoot[n];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new pu(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,n),h}existingAction(e,t){let i=t||this._root,s=i.uuid,n=typeof e=="string"?_o.findByName(i,e):e,o=n?n.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,n=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,n,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,n=s[i];if(n!==void 0){let o=n.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,n=s[t];if(n!==void 0)for(let o in n){let a=n[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gu);var Xm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Wx=new br(-1,1,1,-1,0,1),mu=class extends Xe{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},Xx=new mu,So=class{constructor(e){this._mesh=new ce(Xx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Wx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},fu=class extends un{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof at?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=po.clone(e.uniforms),this.material=new at({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new So(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},rl=class extends un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),n.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),n.buffers.stencil.setClear(a),n.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(s.EQUAL,1,4294967295),n.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),n.buffers.stencil.setLocked(!0)}},gu=class extends un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ro=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ie);this._width=i.width,this._height=i.height,t=new Ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fu(Xm),this.copyPass.material.blending=Cs,this.clock=new bo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,n=this.passes.length;s<n;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}rl!==void 0&&(o instanceof rl?i=!0:o instanceof gu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Ao=class extends un{constructor(e,t,i=null,s=null,n=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new I}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let n,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}},jx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Dn=class r extends un{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ii(n,o,{type:Pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ii(n,o,{type:Pi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Ii(n,o,{type:Pi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),n=Math.round(n/2),o=Math.round(o/2)}let a=jx;this.highPassUniforms=po.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new at({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];n=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ie(1/n,1/o),n=Math.round(n/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Xm;this.copyUniforms=po.clone(h.uniforms),this.blendMaterial=new at({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Oc,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new nt,this.fsQuad=new So(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(i,s),this.renderTargetsVertical[n].setSize(i,s),this.separableBlurMaterials[n].uniforms.invSize.value=new ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,n){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new at({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new at({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Dn.BlurDirectionX=new ie(1,0);Dn.BlurDirectionY=new ie(0,1);var qx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Co=class extends un{constructor(){super();let e=qx;this.uniforms=po.clone(e.uniforms),this.material=new Qh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new So(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Em?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ym?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xm&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Yx=5e3,Kx=700,gM=Yx-Kx;function jm(r,e,t=new x){let i=r*Math.PI/180,s=e*Math.PI/180;return t.set(Math.cos(i)*Math.cos(s),Math.sin(i),Math.cos(i)*Math.sin(s)).normalize()}var vM=jm(-18,-38);function hi(r,e,t,i,s){let n=jm(t,i),o=Math.abs(n.y)>.9?new x(1,0,0):new x(0,1,0),a=new x().crossVectors(o,n).normalize(),l=new x().crossVectors(n,a).normalize();return{id:r,name:e,lat:t,lon:i,radius:s*Math.PI/180,dir:n,east:a,north:l}}var EM=[hi("1","Home Moor",0,0,9),hi("2","Storm Basin",18,25,10),hi("3","The Lake",-15,-28,9.5),hi("4","Shard Fields",-12,30,9),hi("5","Ink Pool",14,-30,8.5),hi("6","Weeping Vale",35,-55,10),hi("7","Ember Flats",2,70,10),hi("8","Glass Dunes",-38,15,11),hi("9","Bamboo Dark",-30,-65,10),hi("10","The Margin",5,160,12)],yM=[hi("U1","Mirror Lake",-15,-28,9.5),hi("U2","Drowned Bells",-28,-5,9),hi("U3","The Wash",12,55,10),hi("U4","Deep Ink",14,-30,9),hi("U5","Back of the Page",0,180,11)];var hr=new Uint8Array(256);for(let r=0;r<256;r++)hr[r]=r;var Uc=1337,Jx=()=>(Uc=Uc*16807%2147483647,Uc/2147483647);for(let r=255;r>0;r--){let e=Math.floor(Jx()*(r+1)),t=hr[r];hr[r]=hr[e],hr[e]=t}var am=new Uint8Array(512),Qx=new Uint8Array(512);for(let r=0;r<512;r++)am[r]=hr[r&255],Qx[r]=am[r]%12;var xM=1/3,_M=1/6;var TM=new x;var MM=new x,wM=new x,bM=new x,SM=new x,RM=new x;var AM={moorDark:new I(3753007),moorLight:new I(6781007),moorHollow:new I(2567969),moorPath:new I(9077864),heather:new I(7031400),rock:new I(6448747),rockDark:new I(4145992),sand:new I(8222307),sandLight:new I(10129268),shoreWet:new I(3814186),shingle:new I(10130314),lakebed:new I(2567728),snow:new I(14542318),snowBright:new I(15659768),snowShadow:new I(10334924),snowDirty:new I(9274744),ash:new I(4207659),ashLight:new I(6112307),emberFleck:new I(12999200),emberCrust:new I(2365972),emberGlow:new I(8011032),glass:new I(10469063),duneCrest:new I(13886180),duneTrough:new I(8231331),duneGlint:new I(8377544),bamboo:new I(2901552),bambooShade:new I(1912607),litter:new I(4864038),vale:new I(4938818),valeMoss:new I(6126148),valeStreak:new I(3030312),ink:new I(657936),inkStain:new I(1314844),inkSheen:new I(1971752),margin:new I(15395041),paperBand:new I(14736334),marginEdge:new I(11907494),shard:new I(5593702),shardGlint:new I(10129376),shardVein:new I(1316381),underBase:new I(9408424),mirrorSilver:new I(14080998),bellsDeep:new I(3753018),bellBronze:new I(7035438),deepInk:new I(394764),deepInkEdge:new I(2760258),wash:new I(13288114),page:new I(14209208),pageStroke:new I(4866100)};var Xt=(r,e,t)=>new x(r,e,t),CM=[{axis:Xt(1,0,0),right:Xt(0,0,-1),up:Xt(0,1,0)},{axis:Xt(-1,0,0),right:Xt(0,0,1),up:Xt(0,1,0)},{axis:Xt(0,1,0),right:Xt(1,0,0),up:Xt(0,0,-1)},{axis:Xt(0,-1,0),right:Xt(1,0,0),up:Xt(0,0,1)},{axis:Xt(0,0,1),right:Xt(1,0,0),up:Xt(0,1,0)},{axis:Xt(0,0,-1),right:Xt(-1,0,0),up:Xt(0,1,0)}],Zx=8;var PM=Math.PI/2*5e3/Zx;var IM=new x,LM=new x,HM=new x,DM=new I;var Po=class extends nu{constructor(e){super(e),this.type=Pi}parse(e){let t=function(f,m){switch(f){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(m||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(m||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(m||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(m||""))}},i=function(f,m,E){m=m||1024;let _=f.pos,y=-1,R=0,T="",C=String.fromCharCode.apply(null,new Uint16Array(f.subarray(_,_+128)));for(;0>(y=C.indexOf(`
`))&&R<m&&_<f.byteLength;)T+=C,R+=C.length,_+=128,C+=String.fromCharCode.apply(null,new Uint16Array(f.subarray(_,_+128)));return-1<y?(f.pos+=R+y+1,T+C.slice(0,y)):!1},s=function(f){let m=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,_=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,y=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,T={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},C,P;for((f.pos>=f.byteLength||!(C=i(f)))&&t(1,"no header found"),(P=C.match(m))||t(3,"bad initial token"),T.valid|=1,T.programtype=P[1],T.string+=C+`
`;C=i(f),C!==!1;){if(T.string+=C+`
`,C.charAt(0)==="#"){T.comments+=C+`
`;continue}if((P=C.match(E))&&(T.gamma=parseFloat(P[1])),(P=C.match(_))&&(T.exposure=parseFloat(P[1])),(P=C.match(y))&&(T.valid|=2,T.format=P[1]),(P=C.match(R))&&(T.valid|=4,T.height=parseInt(P[1],10),T.width=parseInt(P[2],10)),T.valid&2&&T.valid&4)break}return T.valid&2||t(3,"missing format specifier"),T.valid&4||t(3,"missing image size specifier"),T},n=function(f,m,E){let _=m;if(_<8||_>32767||f[0]!==2||f[1]!==2||f[2]&128)return new Uint8Array(f);_!==(f[2]<<8|f[3])&&t(3,"wrong scanline width");let y=new Uint8Array(4*m*E);y.length||t(4,"unable to allocate buffer space");let R=0,T=0,C=4*_,P=new Uint8Array(4),b=new Uint8Array(C),w=E;for(;w>0&&T<f.byteLength;){T+4>f.byteLength&&t(1),P[0]=f[T++],P[1]=f[T++],P[2]=f[T++],P[3]=f[T++],(P[0]!=2||P[1]!=2||(P[2]<<8|P[3])!=_)&&t(3,"bad rgbe scanline format");let D=0,O;for(;D<C&&T<f.byteLength;){O=f[T++];let B=O>128;if(B&&(O-=128),(O===0||D+O>C)&&t(3,"bad scanline data"),B){let K=f[T++];for(let J=0;J<O;J++)b[D++]=K}else b.set(f.subarray(T,T+O),D),D+=O,T+=O}let z=_;for(let B=0;B<z;B++){let K=0;y[R]=b[B+K],K+=_,y[R+1]=b[B+K],K+=_,y[R+2]=b[B+K],K+=_,y[R+3]=b[B+K],R+=4}w--}return y},o=function(f,m,E,_){let y=f[m+3],R=Math.pow(2,y-128)/255;E[_+0]=f[m+0]*R,E[_+1]=f[m+1]*R,E[_+2]=f[m+2]*R,E[_+3]=1},a=function(f,m,E,_){let y=f[m+3],R=Math.pow(2,y-128)/255;E[_+0]=na.toHalfFloat(Math.min(f[m+0]*R,65504)),E[_+1]=na.toHalfFloat(Math.min(f[m+1]*R,65504)),E[_+2]=na.toHalfFloat(Math.min(f[m+2]*R,65504)),E[_+3]=na.toHalfFloat(1)},l=new Uint8Array(e);l.pos=0;let c=s(l),h=c.width,u=c.height,d=n(l.subarray(l.pos),h,u),p,g,v;switch(this.type){case yi:v=d.length/4;let f=new Float32Array(v*4);for(let E=0;E<v;E++)o(d,E*4,f,E*4);p=f,g=yi;break;case Pi:v=d.length/4;let m=new Uint16Array(v*4);for(let E=0;E<v;E++)a(d,E*4,m,E*4);p=m,g=Pi;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:h,height:u,data:p,header:c.string,gamma:c.gamma,exposure:c.exposure,type:g}}setDataType(e){return this.type=e,this}load(e,t,i,s){function n(o,a){switch(o.type){case yi:case Pi:o.colorSpace=ni,o.minFilter=qt,o.magFilter=qt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,n,i,s)}};function lm(r,e){if(e===q0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Mh||e===Lm){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,s=[];if(e===Mh)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let n=r.clone();return n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var is=class extends Ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Du(t)})}load(e,t,i,s){let n=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=In.extractUrlBase(e);o=In.resolveURL(c,this.path)}else o=In.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),n.manager.itemError(e),n.manager.itemEnd(e)},l=new To(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{n.parse(c,o,function(h){t(h),n.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let n,o={},a={},l=new TextDecoder;if(typeof e=="string")n=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===qm){try{o[tt.KHR_BINARY_GLTF]=new Uu(e)}catch(h){s&&s(h);return}n=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else n=JSON.parse(l.decode(e));else n=e;if(n.asset===void 0||n.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Bu(n,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(n.extensionsUsed)for(let h=0;h<n.extensionsUsed.length;++h){let u=n.extensionsUsed[h],d=n.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new Eu;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Nu(n,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Fu;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new ku;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,n){i.parse(e,t,s,n)})}};function $x(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vu=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let n=t[i];n.extensions&&n.extensions[this.name]&&n.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,n.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let n=t.json,o=((n.extensions&&n.extensions[this.name]||{}).lights||[])[e],a,l=new I(16777215);o.color!==void 0&&l.setRGB(o.color[0],o.color[1],o.color[2],ni);let c=o.range!==void 0?o.range:0;switch(o.type){case"directional":a=new wo(l),a.target.position.set(0,0,-1),a.add(a.target);break;case"point":a=new Fs(l),a.distance=c;break;case"spot":a=new au(l),a.distance=c,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,a.angle=o.spot.outerConeAngle,a.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,a.target.position.set(0,0,-1),a.add(a.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return a.position.set(0,0,0),a.decay=2,bs(a,o),o.intensity!==void 0&&(a.intensity=o.intensity),a.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(a),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],n=(s.extensions&&s.extensions[this.name]||{}).light;return n===void 0?null:this._loadLight(n).then(function(o){return i._getNodeRef(t.cache,n,o)})}},Eu=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return nt}extendParams(e,t,i){let s=[];e.color=new I(1,1,1),e.opacity=1;let n=t.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){let o=n.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ni),e.opacity=o[3]}n.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",n.baseColorTexture,Jt))}return Promise.all(s)}},yu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let n=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&n.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&n.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(n.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(n)}},_u=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Tu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let n=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&n.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&n.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(n)}},Mu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let n=[];t.sheenColor=new I(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ni)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&n.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Jt)),o.sheenRoughnessTexture!==void 0&&n.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(n)}},wu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let n=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&n.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(n)}},bu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let n=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&n.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new I().setRGB(a[0],a[1],a[2],ni),Promise.all(n)}},Su=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let n=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&n.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new I().setRGB(a[0],a[1],a[2],ni),o.specularColorTexture!==void 0&&n.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Jt)),Promise.all(n)}},Au=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let n=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&n.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(n)}},Cu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ft}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let n=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&n.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(n)}},Pu=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let n=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,n.source,o)}},Iu=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,n=s.textures[e];if(!n.extensions||!n.extensions[t])return null;let o=n.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lu=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,n=s.textures[e];if(!n.extensions||!n.extensions[t])return null;let o=n.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hu=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],n=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return n.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},Du=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Fi.TRIANGLES&&l.mode!==Fi.TRIANGLE_STRIP&&l.mode!==Fi.TRIANGLE_FAN&&l.mode!==void 0)return null;let n=i.extensions[this.name].attributes,o=[],a={};for(let l in n)o.push(this.parser.getDependency("accessor",n[l]).then(c=>(a[l]=c,a[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let c=l.pop(),h=c.isGroup?c.children:[c],u=l[0].count,d=[];for(let p of h){let g=new he,v=new x,f=new xe,m=new x(1,1,1),E=new Rt(p.geometry,p.material,u);for(let _=0;_<u;_++)a.TRANSLATION&&v.fromBufferAttribute(a.TRANSLATION,_),a.ROTATION&&f.fromBufferAttribute(a.ROTATION,_),a.SCALE&&m.fromBufferAttribute(a.SCALE,_),E.setMatrixAt(_,g.compose(v,f,m));for(let _ in a)if(_==="_COLOR_0"){let y=a[_];E.instanceColor=new vo(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,a[_]);At.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}},qm="glTF",Zr=12,cm={JSON:1313821514,BIN:5130562},Uu=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zr,n=new DataView(e,Zr),o=0;for(;o<s;){let a=n.getUint32(o,!0);o+=4;let l=n.getUint32(o,!0);if(o+=4,l===cm.JSON){let c=new Uint8Array(e,Zr+o,a);this.content=i.decode(c)}else if(l===cm.BIN){let c=Zr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,n=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=zu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=zu[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],p=fr[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",n).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let v=p.attributes[g],f=l[g];f!==void 0&&(v.normalized=f)}u(p)},a,c,ni,d)})})}},Fu=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ku=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},ol=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[n+o];return t}interpolate_(e,t,i,s){let n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,d=u*u,p=d*u,g=e*c,v=g-c,f=-2*p+3*d,m=p-d,E=1-f,_=m-d+u;for(let y=0;y!==a;y++){let R=o[v+y+a],T=o[v+y+l]*h,C=o[g+y+a],P=o[g+y]*h;n[y]=E*R+_*T+f*C+m*P}return n}},e_=new xe,Ou=class extends ol{interpolate_(e,t,i,s){let n=super.interpolate_(e,t,i,s);return e_.fromArray(n).normalize().toArray(n),n}},Fi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hm={9728:ui,9729:qt,9984:Tm,9985:Aa,9986:$r,9987:ls},um={33071:as,33648:Da,10497:yr},Nc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},t_={CUBICSPLINE:void 0,LINEAR:co,STEP:lo},Fc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function i_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ie({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Is})),r.DefaultMaterial}function Rn(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function bs(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function s_(r,e,t){let i=!1,s=!1,n=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(n=!0),i&&s&&n)break}if(!i&&!s&&!n)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(n){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(r.morphAttributes.position=h),s&&(r.morphAttributes.normal=u),n&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function n_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function r_(r){let e,t=r.extensions&&r.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kc(t.attributes):e=r.indices+":"+kc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,s=r.targets.length;i<s;i++)e+=":"+kc(r.targets[i]);return e}function kc(r){let e="",t=Object.keys(r).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Vu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function o_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var a_=new he,Bu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $x,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,n=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,n=a.indexOf("Firefox")>-1,o=n?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||n&&o<98?this.textureLoader=new ru(this.options.manager):this.textureLoader=new hu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new To(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,n=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Rn(n,a,s),bs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,n=t.length;s<n;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,n=e.length;s<n;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),n=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())n(h,a.children[c])};return n(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let n=e(t[s]);n&&i.push(n)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(n){return n.loadNode&&n.loadNode(t)});break;case"mesh":s=this._invokeOne(function(n){return n.loadMesh&&n.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(n){return n.loadBufferView&&n.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(n){return n.loadMaterial&&n.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(n){return n.loadTexture&&n.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(n){return n.loadAnimation&&n.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(n,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(n,o){i.load(In.resolveURL(t.uri,s.path),n,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,n=t.byteOffset||0;return i.slice(n,n+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Nc[s.type],a=fr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Pe(c,o,l))}let n=[];return s.bufferView!==void 0?n.push(this.getDependency("bufferView",s.bufferView)):n.push(null),s.sparse!==void 0&&(n.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(n).then(function(o){let a=o[0],l=Nc[s.type],c=fr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,f;if(p&&p!==u){let m=Math.floor(d/p),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(E);_||(v=new c(a,m*p,s.count*p/h),_=new qa(v,p/h),t.cache.add(E,_)),f=new fo(_,l,d%p/h,g)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),f=new Pe(v,l,g);if(s.sparse!==void 0){let m=Nc.SCALAR,E=fr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new E(o[1],_,s.sparse.count*m),T=new c(o[2],y,s.sparse.count*l);a!==null&&(f=new Pe(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let C=0,P=R.length;C<P;C++){let b=R[C];if(f.setX(b,T[C*l]),l>=2&&f.setY(b,T[C*l+1]),l>=3&&f.setZ(b,T[C*l+2]),l>=4&&f.setW(b,T[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,n=t.images[s],o=this.textureLoader;if(n.uri){let a=i.manager.getHandler(n.uri);a!==null&&(o=a)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let s=this,n=this.json,o=n.textures[e],a=n.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(n.samplers||{})[o.sampler]||{};return h.magFilter=hm[u.magFilter]||qt,h.minFilter=hm[u.minFilter]||ls,h.wrapS=um[u.wrapS]||yr,h.wrapT=um[u.wrapT]||yr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ui&&h.minFilter!==qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,n=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let f=new Qt(v);f.needsUpdate=!0,d(f)}),t.load(In.resolveURL(u,n.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),bs(u,o),u.userData.mimeType=o.mimeType||o_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let n=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),n.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=n.associations.get(o);o=n.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),n.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,n=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ti,Li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Rr,Li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||n||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),n&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),n&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ie}loadMaterial(e){let t=this,i=this.json,s=this.extensions,n=i.materials[e],o,a={},l=n.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=s[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,n,t))}else{let u=n.pbrMetallicRoughness||{};if(a.color=new I(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],ni),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Jt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}n.doubleSided===!0&&(a.side=os);let h=n.alphaMode||Fc.OPAQUE;if(h===Fc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fc.MASK&&(a.alphaTest=n.alphaCutoff!==void 0?n.alphaCutoff:.5)),n.normalTexture!==void 0&&o!==nt&&(c.push(t.assignTexture(a,"normalMap",n.normalTexture)),a.normalScale=new ie(1,1),n.normalTexture.scale!==void 0)){let u=n.normalTexture.scale;a.normalScale.set(u,u)}if(n.occlusionTexture!==void 0&&o!==nt&&(c.push(t.assignTexture(a,"aoMap",n.occlusionTexture)),n.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=n.occlusionTexture.strength)),n.emissiveFactor!==void 0&&o!==nt){let u=n.emissiveFactor;a.emissive=new I().setRGB(u[0],u[1],u[2],ni)}return n.emissiveTexture!==void 0&&o!==nt&&c.push(t.assignTexture(a,"emissiveMap",n.emissiveTexture,Jt)),Promise.all(c).then(function(){let u=new o(a);return n.name&&(u.name=n.name),bs(u,n),t.associations.set(u,{materials:e}),n.extensions&&Rn(s,u,n),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function n(a){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return dm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=r_(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=n(c):d=dm(new Xe,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,n=i.meshes[e],o=n.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?i_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let v=h[p],f=o[p],m,E=c[p];if(f.mode===Fi.TRIANGLES||f.mode===Fi.TRIANGLE_STRIP||f.mode===Fi.TRIANGLE_FAN||f.mode===void 0)m=n.isSkinnedMesh===!0?new zh(v,E):new ce(v,E),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===Fi.TRIANGLE_STRIP?m.geometry=lm(m.geometry,Lm):f.mode===Fi.TRIANGLE_FAN&&(m.geometry=lm(m.geometry,Mh));else if(f.mode===Fi.LINES)m=new yo(v,E);else if(f.mode===Fi.LINE_STRIP)m=new Eo(v,E);else if(f.mode===Fi.LINE_LOOP)m=new Bh(v,E);else if(f.mode===Fi.POINTS)m=new Yt(v,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&n_(m,n),m.name=t.createUniqueName(n.name||"mesh_"+e),bs(m,n),f.extensions&&Rn(s,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return n.extensions&&Rn(s,u[0],n),u[0];let d=new Re;n.extensions&&Rn(s,d,n),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new jt(xg.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new br(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,n=t.joints.length;s<n;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let n=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new he;n!==null&&d.fromArray(n.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Vh(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],n=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],v=p.target,f=v.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,E=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",E)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],v=u[3],f=u[4],m=[];for(let E=0,_=d.length;E<_;E++){let y=d[E],R=p[E],T=g[E],C=v[E],P=f[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let b=i._createAnimationTracks(y,R,T,C,P);if(b)for(let w=0;w<b.length;w++)m.push(b[w])}return new _o(n,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(n){let o=i._getNodeRef(i.meshCache,s.mesh,n);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],n=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([n,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,a_)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let n=t.nodes[e],o=n.name?s.createUniqueName(n.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),n.camera!==void 0&&a.push(s.getDependency("camera",n.camera).then(function(c){return s._getNodeRef(s.cameraCache,n.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(n.isBone===!0?h=new Ya:c.length>1?h=new Re:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(n.name&&(h.userData.name=n.name,h.name=o),bs(h,n),n.extensions&&Rn(i,h,n),n.matrix!==void 0){let u=new he;u.fromArray(n.matrix),h.applyMatrix4(u)}else n.translation!==void 0&&h.position.fromArray(n.translation),n.rotation!==void 0&&h.quaternion.fromArray(n.rotation),n.scale!==void 0&&h.scale.fromArray(n.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,n=new Re;i.name&&(n.name=s.createUniqueName(i.name)),bs(n,i),i.extensions&&Rn(t,n,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)n.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Li||d instanceof Qt)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=c(n),n})}_createAnimationTracks(e,t,i,s,n){let o=[],a=e.name?e.name:e.uuid,l=[];Js[n.path]===Js.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Js[n.path]){case Js.weights:c=on;break;case Js.rotation:c=an;break;case Js.position:case Js.scale:c=cn;break;default:i.itemSize===1?c=on:c=cn;break}let h=s.interpolation!==void 0?t_[s.interpolation]:co,u=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Js[n.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Vu(t.constructor),s=new Float32Array(t.length);for(let n=0,o=t.length;n<o;n++)s[n]=t[n]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let i=this instanceof an?Ou:ol;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function l_(r,e,t){let i=e.attributes,s=new Hi;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new x(l[0],l[1],l[2]),new x(c[0],c[1],c[2])),a.normalized){let h=Vu(fr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let n=e.targets;if(n!==void 0){let a=new x,l=new x;for(let c=0,h=n.length;c<h;c++){let u=n[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let v=Vu(fr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}r.boundingBox=s;let o=new Oi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,r.boundingSphere=o}function dm(r,e,t){let i=e.attributes,s=[];function n(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in i){let a=zu[o]||o.toLowerCase();a in r.attributes||s.push(n(i[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});s.push(o)}return st.workingColorSpace!==ni&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),bs(r,e),l_(r,e,t),Promise.all(s).then(function(){return e.targets!==void 0?s_(r,e.targets,t):r})}var UM=new x,NM=new x,FM=new x,kM=new xe,OM=new he,zM=new x(1,0,0),VM=new x(0,1,0),BM=new x(0,0,1);var GM=new x,WM=new x,XM=new xe,jM=new he,qM=new x(0,1,0);var YM=new Ie({color:5791075,roughness:.95,metalness:.02,flatShading:!0,envMapIntensity:.35});var KM=new x(0,1,0);var JM=new x,QM=new x,ZM=new x,$M=new xe;var ew=new x,tw=new x,iw=new x,sw=new xe,nw=new he,rw=new x;var ow=new ft({color:526350,roughness:.07,metalness:0,clearcoat:1,clearcoatRoughness:.04,sheen:.5,sheenColor:new I(3758158),envMapIntensity:1.1}),aw=new Ie({color:1313316,roughness:.2,emissive:6963156,emissiveIntensity:.7});var lw=new x,cw=new x,hw=new xe,uw=new he,dw=new x,pw=new x(0,1,0);var mw=new x,fw=new x,gw=new xe,vw=new he,Ew=new x,yw=new x(0,0,1);var c_=document.getElementById("loading-status"),h_=r=>{c_.textContent=r};Promise.resolve().catch(r=>{console.error(r),h_(`SOMETHING WENT WRONG \u2014 ${r instanceof Error?r.message:String(r)}`)});var Ym=1,_t=2;var Pr=1,zt=2;var Si="srgb";var Io=2200,hl=2201;var Ir=35048,Km=1e3,Jm=1001;var Qm=2;var Zm=4;var $m=1006;var ef=1009;var tf=1028;var Ae=15e3,Aw=2*Math.PI*Ae,u_=700,Vt=Ae-u_,ul=35,oi=r=>r/Ae;function dl(r,e,t=new x){let i=r*Math.PI/180,s=e*Math.PI/180;return t.set(Math.cos(i)*Math.cos(s),Math.sin(i),Math.cos(i)*Math.sin(s)).normalize()}var Gi=dl(-18,-38);function pi(r,e,t,i,s,n){let o=dl(t,i),a=Math.abs(o.y)>.9?new x(1,0,0):new x(0,1,0),l=new x().crossVectors(a,o).normalize(),c=new x().crossVectors(o,l).normalize();return{id:r,name:e,lat:t,lon:i,radius:s*Math.PI/180,dir:o,east:l,north:c,tint:n}}var Te=[pi("1","Home Moor",0,0,9,9071328),pi("2","Storm Basin",18,25,10,11126002),pi("3","The Lake",-15,-28,9.5,10132720),pi("4","Shard Fields",-12,30,9,7657198),pi("5","Ink Pool",14,-30,8.5,9063128),pi("6","Weeping Vale",35,-55,10,6064848),pi("7","Ember Flats",2,70,10,15762496),pi("8","Glass Dunes",-38,15,11,6480072),pi("9","Bamboo Dark",-30,-65,10,7129226),pi("10","The Margin",5,160,12,15918792)],Zt=[pi("U1","Mirror Lake",-15,-28,9.5,14212338),pi("U2","Drowned Bells",-28,-5,9,13148240),pi("U3","The Wash",12,55,10,15261904),pi("U4","Deep Ink",14,-30,9,10116336),pi("U5","Back of the Page",0,180,11,15259824)],sf=8022200,nf=9075392;function ks(r,e){return Math.acos(Math.min(1,Math.max(-1,r.dot(e))))}var pl=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],Lr=new Uint8Array(256);for(let r=0;r<256;r++)Lr[r]=r;var sd=1337,d_=()=>(sd=sd*16807%2147483647,sd/2147483647);for(let r=255;r>0;r--){let e=Math.floor(d_()*(r+1)),t=Lr[r];Lr[r]=Lr[e],Lr[e]=t}var us=new Uint8Array(512),Lo=new Uint8Array(512);for(let r=0;r<512;r++)us[r]=Lr[r&255],Lo[r]=us[r]%12;var p_=1/3,hs=1/6;function ds(r,e,t){let i=0,s=0,n=0,o=0,a=(r+e+t)*p_,l=Math.floor(r+a),c=Math.floor(e+a),h=Math.floor(t+a),u=(l+c+h)*hs,d=r-(l-u),p=e-(c-u),g=t-(h-u),v,f,m,E,_,y;d>=p?p>=g?(v=1,f=0,m=0,E=1,_=1,y=0):d>=g?(v=1,f=0,m=0,E=1,_=0,y=1):(v=0,f=0,m=1,E=1,_=0,y=1):p<g?(v=0,f=0,m=1,E=0,_=1,y=1):d<g?(v=0,f=1,m=0,E=0,_=1,y=1):(v=0,f=1,m=0,E=1,_=1,y=0);let R=d-v+hs,T=p-f+hs,C=g-m+hs,P=d-E+2*hs,b=p-_+2*hs,w=g-y+2*hs,D=d-1+3*hs,O=p-1+3*hs,z=g-1+3*hs,B=l&255,K=c&255,J=h&255,$=.6-d*d-p*p-g*g;if($>=0){let Se=pl[Lo[B+us[K+us[J]]]];$*=$,i=$*$*(Se[0]*d+Se[1]*p+Se[2]*g)}let Y=.6-R*R-T*T-C*C;if(Y>=0){let Se=pl[Lo[B+v+us[K+f+us[J+m]]]];Y*=Y,s=Y*Y*(Se[0]*R+Se[1]*T+Se[2]*C)}let se=.6-P*P-b*b-w*w;if(se>=0){let Se=pl[Lo[B+E+us[K+_+us[J+y]]]];se*=se,n=se*se*(Se[0]*P+Se[1]*b+Se[2]*w)}let de=.6-D*D-O*O-z*z;if(de>=0){let Se=pl[Lo[B+1+us[K+1+us[J+1]]]];de*=de,o=de*de*(Se[0]*D+Se[1]*O+Se[2]*z)}return 32*(i+s+n+o)}function Ye(r,e,t,i){let s=.5,n=1,o=0,a=0;for(let l=0;l<i;l++)o+=s*ds(r*n,e*n,t*n),a+=s,s*=.5,n*=2.03;return o/a}function Ho(r,e,t,i){let s=.5,n=1,o=0,a=0;for(let l=0;l<i;l++){let c=1-Math.abs(ds(r*n,e*n,t*n));o+=s*c*c,a+=s,s*=.5,n*=2.11}return o/a}var Un=(r,e,t)=>Math.min(t,Math.max(e,r)),mi=(r,e,t)=>r+(e-r)*t;function pe(r,e,t){let i=Un((t-r)/(e-r),0,1);return i*i*(3-2*i)}var rf=new x;function Uo(r,e){return pe(r.radius,r.radius*.5,e)}function Hr(r,e){let t=e.dot(r.dir);return t<Math.cos(r.radius)?0:Uo(r,Math.acos(Math.min(1,t)))}var cd=new Map,ld=new Map;for(let r of[...Te,...Zt])cd.set(r,Math.cos(r.radius*1.6)),ld.set(r,Math.cos(r.radius*1.4));function Os(r,e){return[Math.asin(Un(e.dot(r.east),-1,1)),Math.asin(Un(e.dot(r.north),-1,1))]}var fl=[{u:.018,v:.006,h:44,s:.0096},{u:-.03,v:.021,h:52,s:.0114},{u:.024,v:-.0195,h:38,s:.0078}],m_=-30;function ps(r){let e=r.x,t=r.y,i=r.z,s=Ye(e*1.15+31,t*1.15-5,i*1.15+2,2),n=Ye(e*2.3+11,t*2.3,i*2.3,4),o=Ye(e*7.4,t*7.4+7,i*7.4,3),a=Ye(e*25.5+4,t*25.5,i*25.5-3,2),l=Ho(e*1.4+3,t*1.4,i*1.4,3),c=Ho(e*4.2-9,t*4.2+1,i*4.2,2),h=l*l*l,u=c*c*c*c,d=18+s*36+n*26+o*9+a*3+h*70+u*26;for(let p of Te){if(r.dot(p.dir)<cd.get(p))continue;let g=ks(r,p.dir),v=Uo(p,g);switch(p.id){case"1":d=mi(d,9+Ye(e*9,t*9+3,i*9,2)*5+Ye(e*27,t*27+3,i*27,2)*2.5,v*.92);break;case"2":{let f=pe(.2,.09,g),[m,E]=Os(p,r),_=Te[0].dir,y=_.dot(p.east),R=_.dot(p.north),T=Math.hypot(y,R)||1,C=Math.atan2(E,m),P=Math.atan2(R/T,y/T),b=Math.abs(C-P);b>Math.PI&&(b=2*Math.PI-b);let w=Math.exp(-(b/.45*(b/.45))),O=230*(1+.25*Ye(e*21+5,t*21,i*21,2))*Math.exp(-Math.pow((g-.088)/.018,2))*(1-.78*w),z=30+Ye(e*15,t*15,i*15,2)*6;d=mi(d,z+O,f*.95);break}case"3":{let f=m_+Ye(e*42,t*42,i*42,2)*2.5,[m,E]=Os(p,r);for(let _ of fl){let y=Math.hypot(m-_.u,E-_.v);f+=_.h*Math.exp(-(y/_.s*(y/_.s)))}d=mi(d,f,v);break}case"4":{let f=Math.pow(Math.max(0,Ye(e*60,t*60+5,i*60,2)),3)*30;d=mi(d,12+f+Ye(e*18,t*18,i*18,2)*6,v*.8);break}case"5":d=mi(d,4,v*.85);break;case"6":{let f=34*Math.exp(-Math.pow((g-.155)/.03,2))*(.75+.5*Ye(e*12,t*12+2,i*12,2));d=mi(d,6.5+Ye(e*21,t*21,i*21,2)*4+f,v*.75);break}case"7":d=mi(d,5+Ye(e*33,t*33+8,i*33,2)*1.8,v*.93);break;case"8":{let[,f]=Os(p,r),m=Ye(e*7.5,t*7.5+4,i*7.5,2)*5.5,E=Math.pow(.5+.5*Math.sin(f*Ae*.01+m),1.6);d=mi(d,7+E*22,v*.88);break}case"9":d=mi(d,7.5+Ye(e*18,t*18+2,i*18,2)*4,v*.85);break;case"10":d=mi(d,2.2,v*.96);break}}return d}function f_(r){let e=ps(r)*.75+Ye(r.x*9.9+40,r.y*9.9,r.z*9.9,2)*3;for(let t of Zt){if(r.dot(t.dir)<cd.get(t))continue;let i=ks(r,t.dir),s=Uo(t,i);switch(t.id){case"U1":e=mi(e,-9,s*.95);break;case"U3":e=mi(e,5,s*.8);break;case"U4":e=mi(e,2.5,s*.85);break;case"U5":{let n=Ho(r.x*1.1+9,r.y*1.1,r.z*1.1,3)*64;e=mi(e,6+n,s*.9);break}}}return Math.max(e,-14)}function Mt(r,e){return e==="surface"?Ae+ps(r):Vt-f_(r)}function Nt(r,e,t){return t.copy(r).multiplyScalar(Mt(r,e))}var nd=new x,of=new x,rd=new x,od=new x,ad=new x;function gl(r,e,t){let i=Math.abs(r.y)>.9?rf.set(1,0,0):rf.set(0,1,0);nd.crossVectors(r,i).normalize(),of.crossVectors(r,nd).normalize();let s=oi(6);Nt(r,e,rd),Nt(od.copy(r).addScaledVector(nd,s).normalize(),e,od),Nt(ad.copy(r).addScaledVector(of,s).normalize(),e,ad),t.crossVectors(od.sub(rd),ad.sub(rd)).normalize();let n=e==="surface"?1:-1;return t.dot(r)*n<0&&t.negate(),t}function lf(r,e){let t=e==="surface"?Te:Zt,i=null,s=1/0;for(let n of t){let o=ks(r,n.dir);o<n.radius*1.2&&o<s&&(i=n,s=o)}return i}var g_=[[71,-13,5],[-37,19,11],[13,47,-29],[-61,-7,37],[29,-41,-17]];function hd(r,e){let t=ds(r.x*4.1+3,r.y*4.1,r.z*4.1)*.12,i=r.x+t,s=r.y-t,n=r.z+t*.5,o=-1/0;for(let l=0;l<5;l++){let c=g_[l],h=ds(i*1.5+c[0],s*1.5+c[1],n*1.5+c[2])+(l===0?.12:0);e[l]=h,h>o&&(o=h)}let a=0;for(let l=0;l<5;l++){let c=Math.exp((e[l]-o)*9);e[l]=c,a+=c}for(let l=0;l<5;l++)e[l]/=a}var Ne={moorDark:new I(3753007),moorLight:new I(6781007),moorHollow:new I(2567969),moorPath:new I(9077864),heather:new I(7031400),rock:new I(6448747),rockDark:new I(4145992),sand:new I(8222307),sandLight:new I(10129268),shoreWet:new I(3814186),shingle:new I(10130314),islandMoss:new I(5073498),lakebed:new I(2567728),snow:new I(14542318),snowBright:new I(15659768),snowShadow:new I(10334924),snowDirty:new I(9274744),ash:new I(4207659),ashLight:new I(6112307),emberFleck:new I(12999200),emberCrust:new I(2365972),emberGlow:new I(8011032),glass:new I(10469063),duneCrest:new I(13886180),duneTrough:new I(8231331),duneGlint:new I(8377544),bamboo:new I(2901552),bambooShade:new I(1912607),litter:new I(4864038),vale:new I(4938818),valeMoss:new I(6126148),valeStreak:new I(3030312),ink:new I(657936),inkStain:new I(1314844),inkSheen:new I(1971752),margin:new I(15395041),paperBand:new I(14736334),marginEdge:new I(11907494),shard:new I(5593702),shardGlint:new I(10129376),shardVein:new I(1316381),underBase:new I(9408424),mirrorSilver:new I(14080998),bellsDeep:new I(3753018),bellBronze:new I(7035438),deepInk:new I(394764),deepInkEdge:new I(2760258),wash:new I(13288114),page:new I(14209208),pageStroke:new I(4866100)},v_=[[new I(3753007),new I(6781007),new I(7031400)],[new I(3811925),new I(7230880),new I(11570431)],[new I(2312776),new I(5212800),new I(10481884)],[new I(5123136),new I(9327728),new I(16756940)],[new I(3818598),new I(6978216),new I(15660287)]],af=new Float32Array(5),ml=new I,Do=new I,E_=new I;function cf(r,e,t,i,s){let n=Ye(r.x*39+5,r.y*39,r.z*39,3)*.5+.5,o=Ye(r.x*93+17,r.y*93,r.z*93,2)*.5+.5;hd(r,af),s.setRGB(0,0,0),Do.setRGB(0,0,0);for(let f=0;f<5;f++){let m=af[f];if(m<.002)continue;let[E,_,y]=v_[f];ml.copy(E).lerp(_,n),s.r+=ml.r*m,s.g+=ml.g*m,s.b+=ml.b*m,Do.r+=y.r*m,Do.g+=y.g*m,Do.b+=y.b*m}let a=Ye(r.x*60+23,r.y*60,r.z*60,2)*.5+.5,l=1-Un(t*2.2,0,1);s.lerp(Do,pe(.62,.8,a)*.45*l);let c=pe(.42,.18,o)*pe(16,7,e)*l;s.lerp(Ne.moorHollow,c*.35),s.lerp(Ne.sand,pe(3,.5,e)),s.lerp(Ne.lakebed,pe(-4,-14,e));let h=pe(.22,.48,t);s.lerp(Ne.rock,h),s.lerp(Ne.rockDark,pe(.55,.8,t)*.5);let u=pe(125,170,e)*(1-h*.55),d=0,p=0,g=0;for(let f of Te){if(r.dot(f.dir)<ld.get(f))continue;let m=ks(r,f.dir),E=Uo(f,m);if(!(E<=0))switch(f.id){case"1":{s.lerp(E_.copy(Ne.moorDark).lerp(Ne.moorLight,n),E*.85);let _=Ye(r.x*171+23,r.y*171,r.z*171,2)*.5+.5;s.lerp(Ne.heather,pe(.64,.8,_)*.55*E);let y=Ye(r.x*123+8,r.y*123,r.z*123,2)*.5+.5,R=pe(oi(85),oi(30),m),T=Math.exp(-Math.pow((m-oi(55))/oi(17.5),2)),C=Math.max(R,T)*(.45+.55*y);s.lerp(Ne.moorPath,C*.55*E),s.lerp(Ne.moorHollow,pe(.38,.16,o)*pe(12,7,e)*.3*E);break}case"2":{let[_,y]=Os(f,r);d=E,p=m;let R=Te[0].dir,T=R.dot(f.east),C=R.dot(f.north),P=Math.hypot(T,C)||1,b=Math.atan2(y,_),w=Math.atan2(C/P,T/P),D=Math.abs(b-w);D>Math.PI&&(D=2*Math.PI-D);let O=Math.exp(-(D/.45*(D/.45)));g=Math.exp(-Math.pow((m-.088)/.018,2))*O,u=Math.max(u,pe(18,36,e)*E*.85,pe(60,110,e)*E);break}case"3":{let[_,y]=Os(f,r),R=pe(3.5,1,e)*pe(-2.5,-1,e);s.lerp(Ne.shoreWet,R*.75*E);let T=Ye(r.x*141+3,r.y*141,r.z*141,2)*.5+.5,C=pe(2.5,.5,e)*pe(-4,-2,e);s.lerp(Ne.sandLight,pe(.6,.85,T)*C*.5*E);for(let P of fl){let b=Math.hypot(_-P.u,y-P.v),w=Math.exp(-Math.pow(b/(P.s*1.5),2));s.lerp(Ne.shingle,w*pe(-6,-2,e)*pe(5,2,e)*.7*E),s.lerp(Ne.islandMoss,w*pe(3,7,e)*(1-h)*.75*E)}break}case"4":{s.lerp(Ne.shard,E*.6);let _=Ye(r.x*249+51,r.y*249,r.z*249,2)*.5+.5;s.lerp(Ne.shardGlint,pe(.74,.87,_)*.7*E);let y=Math.abs(Ye(r.x*69+13,r.y*69,r.z*69,2));s.lerp(Ne.shardVein,pe(.09,.02,y)*.6*E);break}case"5":{s.lerp(Ne.ink,pe(.035,.012,m)*.9);let _=pe(.1,.06,m)*pe(.015,.035,m);s.lerp(Ne.inkStain,_*.8*E);let y=Ye(r.x*141+61,r.y*141,r.z*141,2)*.5+.5;s.lerp(Ne.inkSheen,pe(.58,.78,y)*.4*E);break}case"6":{s.lerp(Ne.vale,E*.75);let[,_]=Os(f,r),y=Ye(r.x*18+19,r.y*18,r.z*18,2)*3,R=.5+.5*Math.sin(_*Ae*.045+y);s.lerp(Ne.valeStreak,pe(.55,.85,R)*.4*E);let T=Ye(r.x*57+27,r.y*57,r.z*57,2)*.5+.5;s.lerp(Ne.valeMoss,pe(.55,.75,T)*pe(10,7,e)*l*.55*E);break}case"7":{s.lerp(Ne.ash,E*.85);let _=Ye(r.x*72,r.y*72+9,r.z*72,2)*.5+.5;s.lerp(Ne.ashLight,E*_*.5);let y=Ye(r.x*255+71,r.y*255,r.z*255,2)*.5+.5;s.lerp(Ne.emberFleck,pe(.76,.88,y)*.85*E);let R=Ye(r.x*51+43,r.y*51,r.z*51,2)*.5+.5;s.lerp(Ne.emberCrust,pe(.36,.16,R)*.55*E);let T=Math.abs(Ye(r.x*78+5,r.y*78,r.z*78,2));s.lerp(Ne.emberGlow,pe(.07,.02,T)*pe(8,4.5,e)*.4*E);break}case"8":{let[,_]=Os(f,r),y=Ye(r.x*7.5,r.y*7.5+4,r.z*7.5,2)*5.5,R=Math.pow(.5+.5*Math.sin(_*Ae*.01+y),1.6);s.lerp(Ne.glass,E*.55),s.lerp(Ne.duneCrest,pe(.55,.85,R)*.8*E),s.lerp(Ne.duneTrough,pe(.45,.15,R)*.7*E);let T=Ye(r.x*237+91,r.y*237,r.z*237,2)*.5+.5;s.lerp(Ne.duneGlint,pe(.78,.9,T)*.5*E);break}case"9":{s.lerp(Ne.bamboo,E*.75);let _=Ye(r.x*69+37,r.y*69,r.z*69,2)*.5+.5;s.lerp(Ne.litter,pe(.55,.75,_)*.45*E);let y=Ye(r.x*39+59,r.y*39,r.z*39,2)*.5+.5;s.lerp(Ne.bambooShade,pe(.5,.72,y)*.4*E),s.lerp(Ne.bambooShade,pe(.05,.02,m)*.25*E);break}case"10":{let[,_]=Os(f,r),y=Ye(r.x*9+11,r.y*9,r.z*9,2)*2.5,R=.5+.5*Math.sin(_*Ae*.02+y);s.lerp(Ne.margin,E*.95),s.lerp(Ne.paperBand,R*.22*E);let T=4*E*(1-E);s.lerp(Ne.marginEdge,Un(T,0,1)*.5);break}}}if(s.lerp(Ne.snow,Un(u,0,1)),d>0&&u>0){let f=Ye(r.x*63+31,r.y*63,r.z*63,2)*.5+.5;s.lerp(Ne.snowShadow,pe(.5,.24,f)*u*.5*d),s.lerp(Ne.snowBright,pe(.62,.82,f)*u*.3*d),s.lerp(Ne.snowBright,pe(.07,.03,p)*u*.45*d),s.lerp(Ne.snowDirty,g*u*.55)}let v=Ye(r.x*213+31,r.y*213,r.z*213,2)*.5+.5;if(s.multiplyScalar(.92+.08*v),i==="under"){s.lerp(Ne.underBase,.35);for(let f of Zt){if(r.dot(f.dir)<ld.get(f))continue;let m=ks(r,f.dir),E=Uo(f,m);if(!(E<=0))switch(f.id){case"U1":{s.lerp(Ne.mirrorSilver,E*.8);let _=Ye(r.x*117+7,r.y*117,r.z*117,2)*.5+.5;s.lerp(Ne.snowShadow,pe(.62,.8,_)*.25*E);break}case"U2":{s.lerp(Ne.bellsDeep,E*.7);let _=Ye(r.x*201+21,r.y*201,r.z*201,2)*.5+.5;s.lerp(Ne.bellBronze,pe(.74,.88,_)*.5*E);break}case"U3":s.lerp(Ne.wash,E*.8);break;case"U4":{s.lerp(Ne.deepInk,E*.92);let _=pe(f.radius*.55,f.radius*.85,m);s.lerp(Ne.deepInkEdge,_*E*.55);break}case"U5":{s.lerp(Ne.page,E*.7);let _=Ho(r.x*1.1+9,r.y*1.1,r.z*1.1,3);s.lerp(Ne.pageStroke,pe(.55,.75,_)*.55*E);let[,y]=Os(f,r),R=.5+.5*Math.sin(y*Ae*.03);s.lerp(Ne.pageStroke,R*.12*E);break}}}}return s}var Kt=(r,e,t)=>new x(r,e,t),y_=[{axis:Kt(1,0,0),right:Kt(0,0,-1),up:Kt(0,1,0)},{axis:Kt(-1,0,0),right:Kt(0,0,1),up:Kt(0,1,0)},{axis:Kt(0,1,0),right:Kt(1,0,0),up:Kt(0,0,-1)},{axis:Kt(0,-1,0),right:Kt(1,0,0),up:Kt(0,0,1)},{axis:Kt(0,0,1),right:Kt(1,0,0),up:Kt(0,1,0)},{axis:Kt(0,0,-1),right:Kt(-1,0,0),up:Kt(0,1,0)}],Ft=32,It=Ft+1,ss=It*It,vl=4*It,ff=Ft*Ft*6,x_=22,__=Math.PI/2*Ae,hf=Math.PI/4*Ae/x_,ud={high:{splitK:1.05,maxLevel:7,budgetMs:6},medium:{splitK:.9,maxLevel:6,budgetMs:4.5},low:{splitK:.8,maxLevel:6,budgetMs:3.5}},uf=r=>Math.tan(r*Math.PI/4);function xl(r,e,t,i){let s=y_[r];return i.copy(s.axis).addScaledVector(s.right,uf(e)).addScaledVector(s.up,uf(t)).normalize()}function T_(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=[],s=42,n=()=>(s=s*16807%2147483647,s/2147483647);for(let E=0;E<26;E++)i.push([Math.floor(n()*24)+2,Math.floor(n()*24)+2,n()*Math.PI*2,.4+n()*.6]);let o=new Float32Array(512*512);for(let E=0;E<512;E++)for(let _=0;_<512;_++){let y=0;for(let[R,T,C,P]of i)y+=P*Math.sin(_/512*R*Math.PI*2+C)*Math.sin(E/512*T*Math.PI*2+C*1.7);o[E*512+_]=y}for(let E=0;E<512*512;E++)o[E]+=(n()-.5)*.55;let a=document.createElement("canvas");a.width=a.height=512;let l=a.getContext("2d"),c=l.createImageData(512,512),h=document.createElement("canvas");h.width=h.height=512;let u=h.getContext("2d"),d=u.createImageData(512,512),p=document.createElement("canvas");p.width=p.height=512;let g=p.getContext("2d"),v=g.createImageData(512,512),f=(E,_)=>o[(_+512)%512*512+(E+512)%512];for(let E=0;E<512;E++)for(let _=0;_<512;_++){let y=(E*512+_)*4,R=(f(_-1,E)-f(_+1,E))*1.4,T=(f(_,E-1)-f(_,E+1))*1.4,C=1/Math.hypot(R,T,1);c.data[y]=(-R*C*.5+.5)*255,c.data[y+1]=(-T*C*.5+.5)*255,c.data[y+2]=(C*.5+.5)*255,c.data[y+3]=255;let P=o[E*512+_],b=232+Math.max(-26,Math.min(23,P*9));d.data[y]=d.data[y+1]=d.data[y+2]=b,d.data[y+3]=255;let w=205+Math.max(-45,Math.min(50,-P*16));v.data[y]=v.data[y+1]=v.data[y+2]=w,v.data[y+3]=255}l.putImageData(c,0,0),u.putImageData(d,0,0),g.putImageData(v,0,0);let m=(E,_=!1)=>{let y=new Mi(E);return y.wrapS=y.wrapT=Km,_&&(y.colorSpace=Si),y.anisotropy=4,y};return{map:m(h,!0),normalMap:m(a),roughnessMap:m(p)}}function gf(){let r=T_();return new Ie({vertexColors:!0,map:r.map,normalMap:r.normalMap,normalScale:new ie(.55,.55),roughnessMap:r.roughnessMap,roughness:1,metalness:.02,envMapIntensity:.45})}function df(r){let e=new Uint16Array(ff+4*Ft*12),t=0,i=(n,o,a)=>{r?(e[t++]=n,e[t++]=a,e[t++]=o):(e[t++]=n,e[t++]=o,e[t++]=a)};for(let n=0;n<Ft;n++)for(let o=0;o<Ft;o++){let a=n*It+o,l=a+1,c=a+It,h=c+1;i(a,l,h),i(a,h,c)}let s=(n,o)=>{switch(n){case 0:return o;case 1:return o*It+Ft;case 2:return Ft*It+(Ft-o);default:return(Ft-o)*It}};for(let n=0;n<4;n++)for(let o=0;o<Ft;o++){let a=s(n,o),l=s(n,o+1),c=ss+n*It+o,h=c+1;i(a,c,l),i(l,c,h),i(a,l,c),i(l,h,c)}return new Pe(e,1)}var El=null,pf=null,ai=new x,Nw=new x,zs=new x,yl=new I,mf=new x;function No(r,e,t,i,s,n){let o=xl(r,(t+i)/2,(s+n)/2,new x),a=0;for(let[l,c]of[[t,s],[i,s],[t,n],[i,n],[(t+i)/2,s],[t,(s+n)/2]])xl(r,l,c,ai),a=Math.max(a,Math.acos(Math.min(1,ai.dot(o))));return{face:r,level:e,a0:t,a1:i,b0:s,b1:n,centreDir:o,angRadius:a,widthM:(i-t)/2*__,minH:-60,maxH:320,mesh:null,water:null,children:null,queued:!1,priority:0,job:null}}var Fo=class{constructor(e,t,i=null){S(this,"layer",e);S(this,"material",t);S(this,"waterMaterial",i);S(this,"group",new Re);S(this,"waterGroup",new Re);S(this,"roots",[]);S(this,"queue",[]);S(this,"quality",ud.high);S(this,"seaR");S(this,"lastCam",new x);S(this,"camSpeed",0);S(this,"frameStats",{tiles:0,built:0,live:0});S(this,"queuedThisVisit",0);S(this,"liveMeshes",new Set);S(this,"camPos",new x);S(this,"camDir",new x);S(this,"camDist",0);S(this,"horizonCam",Math.PI);S(this,"splitK",1.05);El||(El=df(!1),pf=df(!0)),this.seaR=e==="surface"?Ae+.15:Vt-.15;for(let s=0;s<6;s++){let n=No(s,0,-1,1,-1,1);this.roots.push(n),this.runJob(this.buildTile(n))}this.group.add(this.waterGroup)}setQuality(e){this.quality=ud[e]??ud.high}get stats(){return this.frameStats}runJob(e){for(let t=e.next();!t.done;t=e.next());}*buildTile(e){let t=this.layer==="surface",i=new Float32Array((ss+vl)*3),s=new Float32Array((ss+vl)*3),n=new Float32Array((ss+vl)*3),o=new Float32Array((ss+vl)*2),a=new Float32Array(ss*3),l=new Float32Array(ss),c=xl(e.face,(e.a0+e.a1)/2,(e.b0+e.b1)/2,new x),h=Mt(c,this.layer),u=c.clone().multiplyScalar(h),d=1/0,p=-1/0;for(let _=0;_<It;_++){let y=e.b0+(e.b1-e.b0)*_/Ft;for(let R=0;R<It;R++){let T=e.a0+(e.a1-e.a0)*R/Ft;xl(e.face,T,y,ai);let C=Mt(ai,this.layer),P=_*It+R;a[P*3]=ai.x,a[P*3+1]=ai.y,a[P*3+2]=ai.z,l[P]=C,i[P*3]=ai.x*C-u.x,i[P*3+1]=ai.y*C-u.y,i[P*3+2]=ai.z*C-u.z,o[P*2]=T*hf,o[P*2+1]=y*hf;let b=t?C-Ae:Vt-C;b<d&&(d=b),b>p&&(p=b)}(_&3)===3&&(yield)}let g=(_,y)=>(y*It+_)*3;for(let _=0;_<It;_++){for(let y=0;y<It;y++){let R=_*It+y;if(ai.set(a[R*3],a[R*3+1],a[R*3+2]),y===0||_===0||y===Ft||_===Ft)gl(ai,this.layer,zs);else{let w=g(y-1,_),D=g(y+1,_),O=g(y,_-1),z=g(y,_+1),B=i[D]-i[w],K=i[D+1]-i[w+1],J=i[D+2]-i[w+2],$=i[z]-i[O],Y=i[z+1]-i[O+1],se=i[z+2]-i[O+2];zs.set(K*se-J*Y,J*$-B*se,B*Y-K*$).normalize();let de=t?1:-1;zs.dot(ai)*de<0&&zs.negate()}s[R*3]=zs.x,s[R*3+1]=zs.y,s[R*3+2]=zs.z;let C=t?zs.dot(ai):-zs.dot(ai),P=1-Math.min(1,Math.max(0,C)),b=t?l[R]-Ae:Vt-l[R];cf(ai,b,P,this.layer,yl),n[R*3]=yl.r,n[R*3+1]=yl.g,n[R*3+2]=yl.b}(_&3)===3&&(yield)}let v=e.widthM/Ft*1.6+3,f=(_,y)=>{switch(_){case 0:return y;case 1:return y*It+Ft;case 2:return Ft*It+(Ft-y);default:return(Ft-y)*It}};for(let _=0;_<4;_++)for(let y=0;y<It;y++){let R=f(_,y),T=ss+_*It+y,C=l[R]+(t?-v:v);i[T*3]=a[R*3]*C-u.x,i[T*3+1]=a[R*3+1]*C-u.y,i[T*3+2]=a[R*3+2]*C-u.z;for(let P=0;P<3;P++)s[T*3+P]=s[R*3+P],n[T*3+P]=n[R*3+P]*.85;o[T*2]=o[R*2],o[T*2+1]=o[R*2+1]}let m=new Xe;m.setAttribute("position",new Pe(i,3)),m.setAttribute("normal",new Pe(s,3)),m.setAttribute("color",new Pe(n,3)),m.setAttribute("uv",new Pe(o,2)),m.setIndex(t?El:pf),m.computeBoundingSphere();let E=new ce(m,this.material);if(E.position.copy(u),E.receiveShadow=!0,E.visible=!1,E.matrixAutoUpdate=!1,E.updateMatrix(),e.mesh=E,e.minH=d,e.maxH=p,this.group.add(E),this.waterMaterial&&d<.6){let _=new Float32Array(ss*3),y=new Float32Array(ss*3);for(let C=0;C<ss;C++){let P=a[C*3],b=a[C*3+1],w=a[C*3+2];_[C*3]=P*this.seaR-u.x,_[C*3+1]=b*this.seaR-u.y,_[C*3+2]=w*this.seaR-u.z,y[C*3]=P,y[C*3+1]=b,y[C*3+2]=w}let R=new Xe;R.setAttribute("position",new Pe(_,3)),R.setAttribute("normal",new Pe(y,3)),R.setIndex(El),R.setDrawRange(0,ff),R.computeBoundingSphere();let T=new ce(R,this.waterMaterial);T.position.copy(u),T.renderOrder=2,T.visible=!1,T.matrixAutoUpdate=!1,T.updateMatrix(),e.water=T,this.waterGroup.add(T)}}disposeNode(e){if(e.children)for(let t of e.children)this.disposeNode(t);e.children=null,e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose(),this.liveMeshes.delete(e.mesh),e.mesh=null),e.water&&(this.waterGroup.remove(e.water),e.water.geometry.dispose(),this.liveMeshes.delete(e.water),e.water=null),e.job=null,e.queued=!1}ensureChildren(e){if(!e.children){let t=(e.a0+e.a1)/2,i=(e.b0+e.b1)/2,s=e.level+1;e.children=[No(e.face,s,e.a0,t,e.b0,i),No(e.face,s,t,e.a1,e.b0,i),No(e.face,s,e.a0,t,i,e.b1),No(e.face,s,t,e.a1,i,e.b1)];for(let n of e.children)n.minH=e.minH-30,n.maxH=e.maxH+30}return e.children}show(e){e.mesh&&(e.mesh.visible=!0,this.liveMeshes.add(e.mesh)),e.water&&(e.water.visible=!0,this.liveMeshes.add(e.water)),this.frameStats.tiles++}horizonVisible(e){if(this.layer!=="surface")return(Math.acos(Math.min(1,e.centreDir.dot(this.camDir)))-e.angRadius)*Vt<6500;let t=Math.acos(Math.min(1,e.centreDir.dot(this.camDir)));if((t-e.angRadius)*Ae>14e3+(this.camDist-Ae))return!1;let i=Ae-40,s=Math.acos(Math.min(1,i/(Ae+Math.max(0,e.maxH)+40)));return t-e.angRadius<=this.horizonCam+s}distanceTo(e){let t=this.layer==="surface"?Ae+(e.minH+e.maxH)/2:Vt-(e.minH+e.maxH)/2;mf.copy(e.centreDir).multiplyScalar(t);let i=e.angRadius*t+(e.maxH-e.minH)/2;return Math.max(0,this.camPos.distanceTo(mf)-i)}visit(e){if(!this.horizonVisible(e))return;let t=this.distanceTo(e),i=e.level<this.quality.maxLevel&&t<this.splitK*e.widthM;if(e.children&&!i&&t>this.splitK*1.25*e.widthM){for(let s of e.children)this.disposeNode(s);e.children=null}if(i||e.children&&e.children.every(s=>s.mesh)){let s=this.ensureChildren(e),n=!0;for(let o of s)o.mesh||(n=!1,o.queued||(o.queued=!0,this.queue.push(o),this.queuedThisVisit++),o.priority=this.distanceTo(o)/(1+.15*o.level));if(n){for(let o of s)this.visit(o);return}}this.show(e)}update(e,t,i=!1){if(e>0){let a=t.distanceTo(this.lastCam)/e;this.camSpeed+=(Math.min(a,400)-this.camSpeed)*Math.min(1,e*2)}this.lastCam.copy(t),this.camPos.copy(t),this.camDist=t.length(),this.camDir.copy(t).normalize();let s=Ae-40;this.horizonCam=this.camDist>s?Math.acos(s/this.camDist):.05,this.splitK=this.quality.splitK*(this.camSpeed>90?.8:1);for(let a of this.liveMeshes)a.visible=!1;this.liveMeshes.clear(),this.frameStats.tiles=0,this.queuedThisVisit=0;for(let a of this.roots)this.visit(a);if(this.frameStats.built=0,this.frameStats.live=this.group.children.length+this.waterGroup.children.length,!this.queue.length)return;this.queue=this.queue.filter(a=>a.queued),this.queue.sort((a,l)=>a.priority-l.priority);let n=performance.now(),o=i?1/0:this.quality.budgetMs;for(;this.queue.length&&performance.now()-n<o;){let a=this.queue[0];a.job||(a.job=this.buildTile(a));let l=!1;for(;performance.now()-n<o;)if(a.job.next().done){l=!0;break}l&&(a.job=null,a.queued=!1,this.queue.shift(),this.frameStats.built++)}}prewarm(e,t=40){let i=this.layer==="surface"?Mt(e,this.layer)+t:Mt(e,this.layer)-t,s=e.clone().multiplyScalar(i);for(let n=0;n<24&&(this.update(0,s,!0),!(this.queuedThisVisit===0&&!this.queue.length));n++);}get queuedCount(){return this.queue.length}};function dd(r,e){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d"),s=i.createRadialGradient(128,128,8,128,128,128);s.addColorStop(0,r),s.addColorStop(.35,e),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,256,256);let n=new Mi(t);return n.colorSpace=Si,n}var M_=5e4,w_=48e3,b_=45e3,dn={zenith:new I(657440),mid:new I(1906240),horizon:new I(4075374),ground:new I(723220),hemiSky:new I(5921430),hemiGround:new I(1511950),fog:new I(2761040),moon:new I(12890352)},S_={zenith:new I(1182758),mid:new I(1840180),horizon:new I(2760776),ground:new I(460300),hemiSky:new I(4867184),hemiGround:new I(854544),fog:new I(788760),moon:new I(10127560)},_l=class{constructor(e){S(this,"group",new Re);S(this,"world",new Re);S(this,"domeMat");S(this,"stars");S(this,"moonGroup",new Re);S(this,"coreGlow");S(this,"moonLight");S(this,"hemi");S(this,"layer","surface");S(this,"tint",new I(8022200));S(this,"tintTarget",new I(8022200));S(this,"time",0);S(this,"_up",new x);S(this,"_c",new I);S(this,"_t",new I);this.domeMat=new at({side:Pr,depthWrite:!1,fog:!1,uniforms:{uUp:{value:new x(0,1,0)},uMoonDir:{value:Gi.clone()},uZenith:{value:dn.zenith.clone()},uMid:{value:dn.mid.clone()},uHorizon:{value:dn.horizon.clone()},uGround:{value:dn.ground.clone()},uMoonTint:{value:new I(9401568)},uHorizonY:{value:0},uGlow:{value:1},uAurora:{value:1},uTime:{value:0},uDim:{value:1}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 uUp, uMoonDir, uZenith, uMid, uHorizon, uGround, uMoonTint;
        uniform float uHorizonY, uGlow, uAurora, uTime, uDim;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = dot(d, uUp);
          float above = h - uHorizonY;
          vec3 col;
          if (above >= 0.0) {
            col = mix(uHorizon, uMid, smoothstep(0.0, 0.16, above));
            col = mix(col, uZenith, smoothstep(0.10, 0.85, above));
          } else {
            col = mix(uHorizon * 0.6, uGround, smoothstep(0.0, 0.10, -above));
          }
          // The horizon band: a soft glow hugging the planet's edge.
          float band = exp(-abs(above) * 16.0);
          col += uHorizon * band * 0.6 * uGlow;
          // Moon scatter: a wide soft bloom of violet around the moon.
          float m = max(0.0, dot(d, uMoonDir));
          col += uMoonTint * (pow(m, 18.0) * 0.30 + pow(m, 3.0) * 0.05) * smoothstep(-0.02, 0.06, above);
          // Dream aurora: slow curtains of violet, teal and rose, high up
          // over the world, fixed to the planet (not to the camera).
          if (uAurora > 0.0 && above > 0.0) {
            float lon = atan(d.z, d.x);
            float lat = asin(clamp(d.y, -1.0, 1.0));
            float wave = sin(lon * 3.0 + sin(lon * 7.0 + uTime * 0.05) * 0.6 + uTime * 0.02);
            float cz = (lat - 0.35 - 0.12 * wave) * 7.0;
            float curtain = exp(-cz * cz);
            float rays = 0.78 + 0.22 * sin(lon * 40.0 + sin(lon * 11.0) * 3.0 + uTime * 0.25);
            vec3 ac = mix(vec3(0.42, 0.25, 0.85), vec3(0.20, 0.75, 0.70), 0.5 + 0.5 * sin(lon * 2.0 + uTime * 0.03));
            ac = mix(ac, vec3(0.85, 0.35, 0.55), 0.3 + 0.3 * sin(lon * 5.0 - uTime * 0.04));
            float lift = smoothstep(0.02, 0.25, above);
            col += ac * curtain * rays * lift * 0.09 * uAurora;
          }
          gl_FragColor = vec4(col * uDim, 1.0);
        }`});let t=new ce(new Ut(M_,48,24),this.domeMat);t.renderOrder=-10,t.frustumCulled=!1,this.group.add(t);let i=4200,s=new Float32Array(i*3),n=new Float32Array(i*3),o=[new I(16777215),new I(13483253),new I(10467071),new I(16771529),new I(16762082)],a=777,l=()=>(a=a*16807%2147483647,a/2147483647),c=new x;for(let g=0;g<i;g++){do c.set(l()*2-1,l()*2-1,l()*2-1);while(c.lengthSq()>1||c.lengthSq()<.01);c.normalize().multiplyScalar(w_),s.set([c.x,c.y,c.z],g*3);let v=o[Math.floor(l()*o.length)],f=.35+l()*.65;n.set([v.r*f,v.g*f,v.b*f],g*3)}let h=new Xe;h.setAttribute("position",new Pe(s,3)),h.setAttribute("color",new Pe(n,3)),this.stars=new Yt(h,new Ti({size:1.7,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,this.group.add(this.stars);let u=Gi.clone().multiplyScalar(b_),d=new ce(new nn(2200,48),new nt({map:dd("rgba(243,238,255,1)","rgba(168,140,230,0.55)"),transparent:!0,fog:!1,depthWrite:!1}));d.position.copy(u),d.lookAt(0,0,0);let p=new ts(new zi({map:dd("rgba(150,110,255,0.85)","rgba(90,50,200,0.25)"),transparent:!0,opacity:.6,fog:!1,depthWrite:!1,blending:_t}));p.scale.setScalar(16800),p.position.copy(u),d.frustumCulled=!1,p.frustumCulled=!1,this.moonGroup.add(d,p),this.group.add(this.moonGroup),this.coreGlow=new ts(new zi({map:dd("rgba(190,150,255,0.9)","rgba(110,60,220,0.3)"),transparent:!0,opacity:0,fog:!1,depthWrite:!1,blending:_t})),this.coreGlow.scale.setScalar(7800),this.world.add(this.coreGlow),this.moonLight=new wo(dn.moon.getHex(),3),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(2048,2048),this.moonLight.shadow.camera.left=-110,this.moonLight.shadow.camera.right=110,this.moonLight.shadow.camera.top=110,this.moonLight.shadow.camera.bottom=-110,this.moonLight.shadow.camera.near=50,this.moonLight.shadow.camera.far=1500,this.moonLight.shadow.bias=-4e-4,this.moonLight.shadow.normalBias=1.5,this.world.add(this.moonLight,this.moonLight.target),this.hemi=new nl(dn.hemiSky.getHex(),dn.hemiGround.getHex(),.8),this.world.add(this.hemi),e.add(this.group,this.world)}async loadEnvironment(e,t){let i=await new Po().loadAsync("hdri/dikhololo_night_1k.hdr"),s=new Sr(e),n=s.fromEquirectangular(i).texture;t.environment=n,t.environmentIntensity=.6,i.dispose(),s.dispose()}setLayer(e,t){this.layer=e;let i=e==="under";this.stars.visible=!i,this.moonGroup.visible=!i,this.domeMat.uniforms.uDim.value=1,this.domeMat.uniforms.uAurora.value=i?0:1,this.domeMat.uniforms.uGlow.value=i?0:1,this.coreGlow.material.opacity=i?.85:0,this.moonLight.intensity=i?.9:3,this.hemi.intensity=i?.5:.8,t.fog instanceof tn&&(t.fog.density=i?85e-5:18e-5)}setTint(e){this.tintTarget.copy(e)}reflectColors(e){let t=this.domeMat.uniforms;e.top.copy(t.uMid.value),e.hor.copy(t.uHorizon.value),e.light.copy(this.moonLight.color)}update(e,t,i,s){this.time+=e,this.group.position.copy(t.position);let n=t.position.length(),o=this._up.copy(t.position).normalize();this.layer==="under"&&o.negate();let a=this.domeMat.uniforms;a.uUp.value.copy(o),a.uTime.value=this.time,a.uHorizonY.value=this.layer==="surface"&&n>Ae?-Math.sqrt(Math.max(0,1-Ae/n*(Ae/n))):0,this.tint.lerp(this.tintTarget,1-Math.exp(-e*1.2));let l=this.layer==="surface"?dn:S_;if(a.uHorizon.value.copy(l.horizon).lerp(this._c.copy(this.tint).multiplyScalar(.62),.55),a.uMid.value.copy(l.mid).lerp(this._c.copy(this.tint).multiplyScalar(.18),.25),a.uZenith.value.copy(l.zenith),a.uGround.value.copy(l.ground),this.layer==="under"&&s.fog instanceof tn){let c=this._c.copy(l.fog).lerp(this._t.copy(this.tint).multiplyScalar(.42),.45);for(let h of["uHorizon","uMid","uZenith","uGround"])a[h].value.copy(c)}this.hemi.color.copy(l.hemiSky).lerp(this.tint,.5),this.hemi.groundColor.copy(l.hemiGround).lerp(this._c.copy(this.tint).multiplyScalar(.25),.3),this.hemi.position.copy(o),this.moonLight.color.copy(l.moon).lerp(this.tint,.12),s.fog instanceof tn&&s.fog.color.copy(l.fog).lerp(this._c.copy(this.tint).multiplyScalar(.42),.45),this.updateShadows(i)}updateShadows(e){this.moonLight.position.copy(e).addScaledVector(Gi,700),this.moonLight.target.position.copy(e)}};function vf(){let r=new ft({color:1320508,roughness:.07,metalness:0,transparent:!0,opacity:.86,envMapIntensity:1.35,clearcoat:.5,clearcoatRoughness:.25}),e=new ft({color:6255752,roughness:.16,metalness:0,transparent:!0,opacity:.55,envMapIntensity:.8,side:Pr});return{surface:r,under:e}}var R_=1.95,Tl=class r{constructor(e,t){S(this,"group",new Re);S(this,"mixer");S(this,"actions",new Map);S(this,"mode","perch");S(this,"flapWeight",0);S(this,"glideWeight",0);this.group.add(e),this.group.scale.setScalar(R_),this.mixer=new hn(e);for(let i of t){let s=this.mixer.clipAction(i);s.enabled=!0,s.setLoop(hl,1/0),(i.name==="Takeoff"||i.name==="Land")&&(s.setLoop(Io,1),s.clampWhenFinished=!0),s.weight=0,s.play(),this.actions.set(i.name,s)}this.setModeImmediate("perch")}static async load(e){let t=await new is().loadAsync(e),i=t.scene;i.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.frustumCulled=!1);let a=o.material;if(a&&a.isMeshPhysicalMaterial){let l=a;l.envMapIntensity=.75,"sheen"in l&&(l.sheen=.3,l.sheenColor=new I(6968760)),"iridescence"in l&&(l.iridescence=.32,l.iridescenceIOR=1.3)}else a&&a.isMeshStandardMaterial&&(a.envMapIntensity=.7)});let s=new Fs(9071871,26,0,2);s.position.set(0,1.5,-2.5);let n=new r(i,t.animations);return n.group.add(s),n}setModeImmediate(e){this.mode=e;let t={perch:"Perch_Idle",takeoff:"Takeoff",flap:"Flap_Loop",glide:"Glide",land:"Land"};for(let[i,s]of this.actions)s.weight=i===t[e]?1:0,i===t[e]&&(e==="takeoff"||e==="land")&&s.reset().setLoop(Io,1).play()}setMode(e){if(e!==this.mode){if(e==="takeoff"||e==="land"||e==="perch"){this.setModeImmediate(e);return}this.mode=e}}setFlapBlend(e){this.flapWeight=e,this.glideWeight=1-e}setFlapRate(e){let t=this.actions.get("Flap_Loop");t&&(t.timeScale=e)}update(e){if(this.mode==="flap"||this.mode==="glide"){let t=this.actions.get("Flap_Loop"),i=this.actions.get("Glide");t&&(t.weight=this.flapWeight),i&&(i.weight=this.glideWeight)}this.mixer.update(e)}};var A_=6e3,C_=.6,P_=95,I_=1.2,L_=1.3,H_=2.5,Ml=1.7,Bt=new x,fi=new x,Gt=new x,$t=new xe,Ef=new xe,wl=new he,yf=new x(1,0,0),D_=new x(0,1,0),U_=new x(0,0,1),bl=class{constructor(e){S(this,"object",new Re);S(this,"pos",new x);S(this,"quat",new xe);S(this,"speed",0);S(this,"layer","surface");S(this,"perched",!0);S(this,"altitude",0);S(this,"zoneName","Home Moor");S(this,"invertY",!0);S(this,"onLayerChange",null);S(this,"onSummon",null);S(this,"onHopFail",null);S(this,"wind",null);S(this,"windProbe",{strength:0,tangent:new x,axisPoint:new x});S(this,"windStrength",0);S(this,"tailwind",0);S(this,"hopTarget",null);S(this,"hopState",null);S(this,"touch",{pitch:0,yaw:0,roll:0,flap:!1,boost:!1,dive:!1});S(this,"time",0);S(this,"knockbackVel",new x);S(this,"shake",0);S(this,"lastHitAt",-10);S(this,"raven");S(this,"perches",[]);S(this,"currentPerch",null);S(this,"keys",new Set);S(this,"mouseDx",0);S(this,"mouseDy",0);S(this,"takeoffTimer",0);S(this,"landTimer",0);S(this,"flapBlend",0);S(this,"prevPos",new x);S(this,"radialVel",0);S(this,"camPos",new x);S(this,"camUp",new x(0,1,0));S(this,"camInit",!1);this.raven=e,this.object.add(e.group)}setPerches(e){this.perches=e,e.length&&this.sitOn(e[0])}sitOn(e){this.currentPerch=e,this.perched=!0,this.speed=0,this.pos.copy(e.top),this.quat.copy(e.quat),this.syncObject(),this.raven.setMode("perch")}syncObject(){this.object.position.copy(this.pos),this.object.quaternion.copy(this.quat)}attachInput(e){window.addEventListener("keydown",t=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),t.code==="KeyC"&&this.tryLand(),t.code==="KeyF"&&!t.repeat&&this.hop(),t.code==="KeyQ"&&!t.repeat&&this.onSummon?.()}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("mousemove",t=>{document.pointerLockElement===e&&(this.mouseDx+=t.movementX,this.mouseDy+=t.movementY)}),e.addEventListener("click",()=>{this.perched&&this.takeoff()})}get boostHeld(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}tryHit(){return this.perched||this.hopState||this.time-this.lastHitAt<.9?!1:(this.lastHitAt=this.time,!0)}applyKnockback(e,t){this.knockbackVel.addScaledVector(e,t),this.shake=Math.min(1.2,this.shake+t/26)}takeoff(){this.perched&&(this.perched=!1,this.currentPerch=null,this.takeoffTimer=1.15,this.speed=19,$t.setFromAxisAngle(yf,-.22),this.quat.multiply($t),this.raven.setMode("takeoff"))}tryLand(){if(this.perched||this.speed>27)return;let e=null,t=70;for(let i of this.perches){if((i.layer??"surface")!==this.layer)continue;let s=this.pos.distanceTo(i.top);s<t&&(t=s,e=i)}e&&(this.landTimer=.9,this.sitOn(e))}get hopping(){return this.hopState!==null}pickHopTarget(){this.upAt(this.pos,Gt),this.forward(fi);let e=fi.addScaledVector(Gt,-fi.dot(Gt));if(e.lengthSq()<1e-8)return null;e.normalize();let t=null,i=1/0;for(let s of this.perches){if(s===this.currentPerch||(s.layer??"surface")!==this.layer)continue;let n=this.pos.distanceTo(s.top);if(n<40||n>A_||(Bt.copy(s.top).sub(this.pos),Bt.addScaledVector(Gt,-Bt.dot(Gt)),Bt.lengthSq()<1e-6))continue;let o=Math.acos(Math.min(1,Math.max(-1,Bt.normalize().dot(e))));if(o>C_)continue;let a=n*(1+o*2.5);a<i&&(i=a,t=s)}return t}hop(){if(!this.perched)return!1;let e=this.pickHopTarget();if(!e)return this.onHopFail?.(),!1;let t=this.pos.clone().normalize(),i=e.top.clone().normalize(),s=this.pos.distanceTo(e.top);return this.hopState={fromDir:t,toDir:i,to:e,r0:this.pos.length(),r1:e.top.length(),t:0,dur:2.4+s/340,arc:Math.min(650,Math.max(40,s*.14)),omega:Math.max(1e-6,Math.acos(Math.min(1,t.dot(i)))),grace:.35},this.perched=!1,this.currentPerch=null,this.hopTarget=null,this.takeoffTimer=.7,this.raven.setMode("takeoff"),!0}addTailwind(e){this.tailwind=Math.max(this.tailwind,e)}updateHop(e){let t=this.hopState;t.grace-=e;let i=this.keys.has("Space")||this.keys.has("KeyW")||this.keys.has("KeyS")||this.keys.has("KeyA")||this.keys.has("KeyD")||this.keys.has("ArrowUp")||this.keys.has("ArrowDown")||this.keys.has("ArrowLeft")||this.keys.has("ArrowRight")||this.touch.flap||Math.abs(this.touch.pitch)>.2||Math.abs(this.touch.yaw)>.2||Math.abs(this.mouseDx)+Math.abs(this.mouseDy)>30;if(t.grace<=0&&i){this.hopState=null,this.speed=Math.min(this.speed,110);return}t.t=Math.min(1,t.t+e/t.dur);let s=t.t*t.t*(3-2*t.t),n=Math.sin(t.omega);Bt.copy(t.fromDir).multiplyScalar(Math.sin((1-s)*t.omega)/n).addScaledVector(t.toDir,Math.sin(s*t.omega)/n).normalize();let o=this.layer==="surface"?1:-1,a=t.r0+(t.r1-t.r0)*s+o*t.arc*4*s*(1-s),l=Mt(Bt,this.layer);a=o>0?Math.max(a,l+8*Math.min(1,6*s*(1-s)+.01)):Math.min(a,l-8*Math.min(1,6*s*(1-s)+.01));let c=fi.copy(Bt).multiplyScalar(a);this.altitude=o>0?a-l:l-a;let h=c.clone().sub(this.pos),u=h.length();if(e>0&&(this.speed=u/e),this.pos.copy(c),this.upAt(this.pos,Gt),u>1e-4){h.normalize();let d=new x().crossVectors(Gt,h).normalize(),p=new x().crossVectors(h,d).normalize();wl.makeBasis(d,p,h),$t.setFromRotationMatrix(wl),this.quat.slerp($t,1-Math.exp(-e*8))}t.t>=1&&(this.hopState=null,this.landTimer=.9,this.sitOn(t.to))}upAt(e,t){return t.copy(e).normalize(),this.layer==="under"&&t.negate(),t}forward(e){return e.set(0,0,1).applyQuaternion(this.quat)}rollRelative(){this.upAt(this.pos,Gt);let e=$t.copy(this.quat).invert(),t=Gt.applyQuaternion(e);return Math.atan2(t.x,t.y)}pitchRelative(){return this.upAt(this.pos,Gt),this.forward(fi),Math.asin(Math.min(1,Math.max(-1,fi.dot(Gt))))}update(e){if(e=Math.min(e,.05),this.time+=e,this.prevPos.copy(this.pos),this.shake*=Math.exp(-e*2.4),this.hopState&&(this.updateHop(e),this.hopState||this.perched)){this.takeoffTimer>0&&(this.takeoffTimer-=e,this.takeoffTimer<=0&&this.raven.setMode("glide")),this.mouseDx=0,this.mouseDy=0,this.raven.update(e),this.syncObject();return}if(this.perched)if(this.keys.has("Space")||this.keys.has("KeyW")||this.touch.flap)this.takeoff();else{let E=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(E+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(E-=1),E+=this.touch.yaw,Math.abs(E)>.05&&(this.upAt(this.pos,Gt),$t.setFromAxisAngle(Gt,Math.max(-1.3,Math.min(1.3,E))*1.2*e),this.quat.premultiply($t).normalize()),this.hopTarget=this.pickHopTarget(),this.raven.update(e),this.syncObject();return}this.hopTarget=null;let t=0,i=0,s=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(i+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(i-=1),(this.keys.has("KeyE")||this.keys.has("KeyX"))&&(s+=1),this.keys.has("KeyZ")&&(s-=1),t+=this.touch.pitch,i+=this.touch.yaw,s+=this.touch.roll,this.touch.dive&&(t-=1.15);let n=this.mouseDx,o=this.mouseDy;if(this.mouseDx=0,this.mouseDy=0,i+=-n*.0035,s+=-n*.0016,t+=(this.invertY?o:-o)*.0038,t=Math.max(-1.5,Math.min(1.5,t)),i=Math.max(-1.5,Math.min(1.5,i)),s=Math.max(-1.6,Math.min(1.6,s)),Math.abs(i)>.05&&!this.keys.has("KeyZ")&&!this.keys.has("KeyX")&&!this.keys.has("KeyE")&&Math.abs(this.touch.roll)<.05&&Math.abs(n)<2){let _=-i*.55-this.rollRelative();s+=Math.max(-1.1,Math.min(1.1,_*2))}$t.setFromAxisAngle(yf,-t*I_*e),this.quat.multiply($t),$t.setFromAxisAngle(D_,i*L_*e),this.quat.multiply($t),$t.setFromAxisAngle(U_,s*H_*e),this.quat.multiply($t),this.quat.normalize(),this.upAt(this.pos,Gt),this.forward(fi);let a=fi.dot(Gt),l=ul-a*(a<0?74:34),c=this.keys.has("Space")||this.touch.flap;c&&(l+=15),(this.boostHeld||this.touch.boost)&&(l+=18),this.tailwind>0&&(this.tailwind-=e,l+=42);let h=this.wind?this.wind(this.pos,fi,this.windProbe):0;this.windStrength=h,h>0&&(l+=P_*h);let u=this.keys.has("KeyB");u&&(l=13);let d=78+(a<-.2?55:0)+h*72+(this.tailwind>0?40:0);l=Math.max(9,Math.min(d,l));let p;l>this.speed?p=a<-.25?1.1:h>.05?.9:.55:u||a>.25?p=1.35:p=this.speed>60?.32:1.35,this.speed+=(l-this.speed)*(1-Math.exp(-e*p)),h>.02&&($t.setFromUnitVectors(fi,this.windProbe.tangent),Ef.identity().slerp($t,Math.min(1,e*1.6*h)),this.quat.premultiply(Ef).normalize(),this.pos.lerp(this.windProbe.axisPoint,Math.min(1,e*.6*h))),this.pos.addScaledVector(fi,this.speed*e),this.knockbackVel.lengthSq()>.001&&(this.pos.addScaledVector(this.knockbackVel,e),this.knockbackVel.multiplyScalar(Math.exp(-e*2))),c&&this.pos.addScaledVector(Gt,2.3*e),this.speed<17&&this.pos.addScaledVector(Gt,-(17-this.speed)*.3*e);{let E=Gt.copy(this.prevPos).normalize().clone(),_=this.pos.clone().normalize();E.angleTo(_)>1e-7&&($t.setFromUnitVectors(E,_),this.quat.premultiply($t).normalize())}Bt.copy(this.pos).normalize();let g=this.pos.length(),v=this.prevPos.length();if(this.radialVel=e>0?(g-v)/e:0,this.layer==="surface"){let E=Te[2];g<Ae+.4&&(ks(Bt,E.dir)<.075&&this.radialVel<-3?(this.layer="under",this.pos.copy(Bt).multiplyScalar(Vt-10),this.speed*=.8,this.onLayerChange?.("under")):this.pos.copy(Bt).multiplyScalar(Ae+.4))}else{let E=Zt[0];g>Vt-.4&&ks(Bt,E.dir)<.075&&this.radialVel>3&&(this.layer="surface",this.pos.copy(Bt).multiplyScalar(Ae+10),this.speed*=.9,this.onLayerChange?.("surface")),this.layer==="under"&&this.pos.length()>Vt-.4&&this.pos.copy(Bt).multiplyScalar(Vt-.4),g<Vt-2600&&this.pos.copy(Bt).multiplyScalar(Vt-2600)}Bt.copy(this.pos).normalize();let f=Mt(Bt,this.layer),m=this.pos.length();if(this.altitude=this.layer==="surface"?m-f:f-m,this.altitude<Ml){let E=this.layer==="surface"?f+Ml:f-Ml;this.pos.copy(Bt).multiplyScalar(E),this.altitude=Ml,this.speed=Math.max(this.speed*.8,11)}if(this.takeoffTimer>0)this.takeoffTimer-=e,this.takeoffTimer<=0&&this.raven.setMode("flap");else if(this.landTimer>0)this.landTimer-=e;else{let E=c||a>.22||this.speed<24?1:0;this.flapBlend+=(E-this.flapBlend)*(1-Math.exp(-e*3.2)),this.raven.setMode(this.flapBlend>.45?"flap":"glide"),this.raven.setFlapBlend(this.flapBlend),this.raven.setFlapRate(1.05+this.speed/ul*.25)}this.raven.update(e),this.syncObject()}updateCamera(e,t){this.forward(fi);let i=Gt.set(0,1,0).applyQuaternion(this.quat).clone();this.camInit||(this.camPos.copy(this.pos).addScaledVector(fi,-9).addScaledVector(i,3),this.camUp.copy(i),this.camInit=!0);let s=this.pos.clone().addScaledVector(fi,this.perched?-7.5:-9.5).addScaledVector(i,this.perched?2.2:3),n=1-Math.exp(-t*5.5);this.camPos.lerp(s,n);let o=1-Math.exp(-t*3.4);if(this.camUp.lerp(i,o).normalize(),e.position.copy(this.camPos),this.shake>.004){let l=this.shake*.4;e.position.x+=(Math.random()*2-1)*l,e.position.y+=(Math.random()*2-1)*l,e.position.z+=(Math.random()*2-1)*l}wl.lookAt(this.camPos,fi.clone().multiplyScalar(14).add(this.pos),this.camUp),e.quaternion.setFromRotationMatrix(wl);let a=62+Math.max(0,Math.min(7,(this.speed-ul)*.14));Math.abs(e.fov-a)>.05&&(e.fov+=(a-e.fov)*(1-Math.exp(-t*3)),e.updateProjectionMatrix())}};function _f(r,e){let t={value:e};return r.onBeforeCompile=i=>{i.uniforms.uGrowFar=t,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uGrowFar;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  vec3 growOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float growD = distance(growOrigin, cameraPosition);
  transformed *= 1.0 - smoothstep(uGrowFar * 0.78, uGrowFar, growD);
#endif`)},r.customProgramCacheKey=()=>"grow-with-distance",r.userData.growUniform=t,r}function ko(r){let e=r.map(c=>c.index?c.toNonIndexed():c),t=e.every(c=>c.getAttribute("color")),i=0;for(let c of e)i+=c.getAttribute("position").count;let s=new Float32Array(i*3),n=new Float32Array(i*3),o=t?new Float32Array(i*3):null,a=0;for(let c of e){let h=c.getAttribute("position");c.getAttribute("normal")||c.computeVertexNormals();let u=c.getAttribute("normal"),d=c.getAttribute("color");for(let p=0;p<h.count;p++,a++)s[a*3]=h.getX(p),s[a*3+1]=h.getY(p),s[a*3+2]=h.getZ(p),n[a*3]=u.getX(p),n[a*3+1]=u.getY(p),n[a*3+2]=u.getZ(p),o&&d&&(o[a*3]=d.getX(p),o[a*3+1]=d.getY(p),o[a*3+2]=d.getZ(p))}let l=new Xe;return l.setAttribute("position",new Pe(s,3)),l.setAttribute("normal",new Pe(n,3)),o&&l.setAttribute("color",new Pe(o,3)),l.computeBoundingSphere(),l}function Tf(r,e,t,i,s,n=1){let o=r.getAttribute("position"),a=new Float32Array(o.count*3),l=new I;for(let c=0;c<o.count;c++){let h=Math.pow(Math.min(1,Math.max(0,(o.getY(c)-e)/(t-e))),n);l.copy(i).lerp(s,h),a[c*3]=l.r,a[c*3+1]=l.g,a[c*3+2]=l.b}return r.setAttribute("color",new Pe(a,3)),r}var xf=new Map;function Dr(r="rgba(255,255,255,1)",e="rgba(255,255,255,0.35)"){let t=r+e,i=xf.get(t);if(i)return i;let s=document.createElement("canvas");s.width=s.height=128;let n=s.getContext("2d"),o=n.createRadialGradient(64,64,2,64,64,64);o.addColorStop(0,r),o.addColorStop(.3,e),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,128,128);let a=new Mi(s);return a.colorSpace=Si,xf.set(t,a),a}var tb=new x(0,1,0);var md=new x,ms=new x,fd=new x(0,1,0);function Mf(r,e){let t=r.clone(),i=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new x().crossVectors(t,i).normalize(),n=new he().makeBasis(s,t,i);return new xe().setFromRotationMatrix(n)}function N_(r,e=0){let t=new xe().setFromUnitVectors(fd,r);return e&&t.multiply(new xe().setFromAxisAngle(fd,e)),t}var F_=new Ie({color:5791075,roughness:.95,metalness:.02,flatShading:!0,envMapIntensity:.35});function k_(r,e,t){let i=new xt(t,e,r,7,3),s=i.getAttribute("position"),n=Math.floor(r*977)+13,o=()=>(n=n*16807%2147483647,n/2147483647);for(let l=0;l<s.count;l++){let c=s.getY(l);Math.abs(c)<r/2-.01&&(s.setX(l,s.getX(l)+(o()-.5)*.35),s.setZ(l,s.getZ(l)+(o()-.5)*.35))}i.computeVertexNormals();let a=new ce(i,F_);return a.castShadow=!0,a.receiveShadow=!0,a}function pd(r,e,t,i,s){let n=k_(t,i,s);return Nt(e,"surface",ms),n.position.copy(ms).addScaledVector(e,t/2-1.2),n.quaternion.copy(N_(e,e.x*40)),r.add(n),n}function O_(r,e,t,i,s){return md.copy(r).addScaledVector(e,Math.tan(i)).addScaledVector(t,Math.tan(s)).normalize().clone()}var Sl=class{constructor(e,t,i,s,n,o,a,l=170){S(this,"zone",t);S(this,"opacity",o);S(this,"fall",a);S(this,"points");S(this,"speeds");S(this,"radius");S(this,"height",180);S(this,"level",0);S(this,"anchor",new x);S(this,"placed",!1);this.radius=l;let c=new Float32Array(i*3);this.speeds=new Float32Array(i);let h=i*31+7,u=()=>(h=h*16807%2147483647,h/2147483647);for(let p=0;p<i;p++)this.speeds[p]=.75+u()*.5;let d=new Xe;d.setAttribute("position",new Pe(c,3)),this.points=new Yt(d,new Ti({color:s,size:n*1.6,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,map:Dr("rgba(255,255,255,1)","rgba(255,255,255,0.5)")})),this.points.frustumCulled=!1,this.points.visible=!1,e.add(this.points)}scatterAround(e,t){let i=this.points.geometry.getAttribute("position").array,s=new xe().setFromUnitVectors(fd,t),n=new x;for(let o=0;o<this.speeds.length;o++){let a=Math.random()*Math.PI*2,l=Math.sqrt(Math.random())*this.radius;n.set(Math.cos(a)*l,(Math.random()-.45)*this.height,Math.sin(a)*l).applyQuaternion(s).add(e),i.set([n.x,n.y,n.z],o*3)}this.anchor.copy(e),this.placed=!0}update(e,t,i){let s=Hr(this.zone,md.copy(t).normalize())>.02?1:0;this.level+=(s-this.level)*(1-Math.exp(-e*1.5));let n=this.points.material;if(n.opacity=this.opacity*this.level,this.placed&&!s&&t.distanceTo(this.anchor)>this.radius*3&&(this.level=0),this.points.visible=this.level>.01,!this.points.visible){this.placed=!1;return}(!this.placed||t.distanceTo(this.anchor)>this.radius*3)&&this.scatterAround(t,i),this.anchor.copy(t);let o=this.points.geometry.getAttribute("position"),a=o.array,l=this.radius*this.radius;for(let c=0;c<this.speeds.length;c++){let h=this.fall*this.speeds[c]*e;ms.set(a[c*3]-i.x*h,a[c*3+1]-i.y*h,a[c*3+2]-i.z*h);let u=md.copy(ms).sub(t),d=u.dot(i);u.addScaledVector(i,-d),u.lengthSq()>l&&ms.addScaledVector(u,-1.9),d<-this.height*.45?ms.addScaledVector(i,this.height):d>this.height*.55&&ms.addScaledVector(i,-this.height),a[c*3]=ms.x,a[c*3+1]=ms.y,a[c*3+2]=ms.z}o.needsUpdate=!0}};function wf(r){let e=[],t=Te[0],i=Te[1],s=Te[5],n=13;pd(r,t.dir,n,2.4,1.5);{let l=Mt(t.dir,"surface")+n-1.2,c=t.dir.clone().multiplyScalar(l+.35);e.push({name:"Home Stone",dir:t.dir.clone(),top:c,quat:Mf(t.dir,Gi),layer:"surface"})}for(let l=0;l<5;l++){let c=l/5*Math.PI*2+.5,h=O_(t.dir,t.east,t.north,Math.cos(c)*oi(55),Math.sin(c)*oi(55));pd(r,h,5+l%3*1.6,1.5,.9)}{let l=t.dir.clone().addScaledVector(i.dir,-t.dir.dot(i.dir)).normalize(),c=i.dir.clone().multiplyScalar(Math.cos(.088)).addScaledVector(l,Math.sin(.088)).normalize(),h=new x().crossVectors(i.dir,l).normalize();for(let u of[-1,1]){let d=c.clone().addScaledVector(h,u*.014).normalize(),p=30;pd(r,d,p,3.6,2.2);let g=Mt(d,"surface")+p-1.2;e.push({name:u<0?"West Gate Stone":"East Gate Stone",dir:d.clone(),top:d.clone().multiplyScalar(g+.35),quat:Mf(d,t.dir),layer:"surface"})}}let o=new Sl(r,s,1700,10467020,1.1,.5,60),a=new Sl(r,i,1500,15265012,1.6,.8,7);return{perches:e,update:(l,c,h)=>{o.update(l,c,h),a.update(l,c,h)}}}function bf(r){let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d");i.clearRect(0,0,512,512),i.font=`900 ${r.id.length>1?200:300}px system-ui, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.shadowColor="rgba(150, 100, 255, 0.95)",i.shadowBlur=42,i.lineWidth=16,i.strokeStyle="rgba(20, 8, 48, 0.9)",i.strokeText(r.id,512/2,512/2-30),i.fillStyle="rgba(240, 234, 255, 0.97)",i.fillText(r.id,512/2,512/2-30),i.shadowBlur=0,i.font="600 44px system-ui, sans-serif",i.fillStyle="rgba(220, 205, 255, 0.9)",i.fillText(r.name.toUpperCase(),512/2,512/2+150);let s=new Mi(t);s.colorSpace=Si;let n=new zi({map:s,transparent:!0,depthTest:!1,sizeAttenuation:!1,fog:!1}),o=new ts(n);return o.scale.set(.34,.34,1),o.renderOrder=999,o}var Rl=class{constructor(){S(this,"surfaceGroup",new Re);S(this,"underGroup",new Re);S(this,"visibleLabels",!0);let e=new x;for(let t of Te){let i=bf(t);Nt(t.dir,"surface",e),i.position.copy(e).addScaledVector(t.dir,300),this.surfaceGroup.add(i)}for(let t of Zt){let i=bf(t);Nt(t.dir,"under",e),i.position.copy(e).addScaledVector(t.dir,-300),this.underGroup.add(i)}}setLayer(e){this.surfaceGroup.visible=this.visibleLabels&&e==="surface",this.underGroup.visible=this.visibleLabels&&e==="under"}toggle(){return this.visibleLabels=!this.visibleLabels,this.visibleLabels}get visible(){return this.visibleLabels}};var Al=class{constructor(){S(this,"el",{speed:document.getElementById("hud-speed"),alt:document.getElementById("hud-alt"),zone:document.getElementById("hud-zone"),layer:document.getElementById("hud-layer"),vipers:document.getElementById("hud-vipers"),dreams:document.getElementById("hud-dreams"),hint:document.getElementById("hint"),toast:document.getElementById("toast"),horizon:document.getElementById("horizon")});S(this,"toastTimer",0);S(this,"lastZone","");S(this,"lastHint","")}setDreams(e){this.el.dreams&&(this.el.dreams.textContent=String(e))}hint(e){!this.el.hint||e===this.lastHint||(this.lastHint=e,this.el.hint.textContent=e,this.el.hint.classList.toggle("show",e.length>0))}showToast(e){this.el.toast.textContent=e,this.el.toast.classList.add("show"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.el.toast.classList.remove("show"),3400)}update(e){this.el.speed.textContent=`${e.speed.toFixed(0)} m/s`,this.el.alt.textContent=`${e.altitude.toFixed(0)} m`,this.el.zone.textContent=e.zone,this.el.layer.textContent=e.perched?"PERCHED":e.layer,this.el.vipers.textContent=e.vipers,e.zone!==this.lastZone&&(this.lastZone=e.zone),this.drawHorizon(e.roll,e.pitch)}drawHorizon(e,t){let i=this.el.horizon.getContext("2d");if(!i)return;let s=this.el.horizon.width,n=this.el.horizon.height,o=s/2,a=n/2,l=s/2-4;i.clearRect(0,0,s,n),i.save(),i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.clip(),i.translate(o,a),i.rotate(-e),i.translate(0,t*60),i.fillStyle="#3d2c6b",i.fillRect(-s,-n*2,s*2,n*2),i.fillStyle="#14100c",i.fillRect(-s,0,s*2,n*2),i.fillStyle="rgba(240,234,255,0.85)",i.fillRect(-s,-1,s*2,2),i.restore(),i.save(),i.translate(o,a);let c=-Math.sin(e)*(l-13),h=-Math.cos(e)*(l-13);i.translate(c,h),i.rotate(-e),i.fillStyle="#ffd977",i.beginPath(),i.moveTo(0,-6),i.lineTo(5,4),i.lineTo(-5,4),i.closePath(),i.fill(),i.restore(),i.strokeStyle="#ffd977",i.lineWidth=2.5,i.beginPath(),i.moveTo(o-26,a),i.lineTo(o-8,a),i.lineTo(o,a+6),i.lineTo(o+8,a),i.lineTo(o+26,a),i.stroke(),i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.strokeStyle="rgba(200,180,255,0.5)",i.lineWidth=2,i.stroke()}};var z_=`
  attribute vec4 aSeed;
  uniform float uTime, uLife, uLength, uRadius0, uRadius1, uIntensity, uSize, uSwirl, uMode;
  varying float vT, vCore, vSeed, vFade;
  void main() {
    float life = uLife * (0.75 + 0.5 * aSeed.w);
    float t = fract(uTime / life + aSeed.z);
    vT = t;
    float ang = aSeed.x * 6.28318 + uTime * uSwirl * (0.5 + aSeed.w);
    float rad = mix(uRadius0, uRadius1, pow(t, 0.75)) * aSeed.y;
    vec3 p = vec3(cos(ang) * rad, t * uLength, sin(ang) * rad);
    // Billow: a sideways wobble that grows with height \u2014 softened edges.
    float wob = 0.22 * t * max(uRadius1, 0.35);
    p.x += sin(uTime * 2.6 + aSeed.z * 40.0 + p.y * 0.55) * wob;
    p.z += cos(uTime * 2.15 + aSeed.z * 31.0 + p.y * 0.5) * wob;
    if (uMode > 0.5 && uMode < 1.5) {
      // Smoke drifts outward and keeps swelling as it rises.
      p.x += sin(aSeed.z * 20.0 + uTime * 0.7) * t * 1.4;
      p.z += cos(aSeed.z * 17.0 + uTime * 0.6) * t * 1.4;
    }
    vCore = 1.0 - aSeed.y;
    vSeed = aSeed.z;
    float env = smoothstep(0.0, 0.07, t) * (1.0 - smoothstep(0.45, 1.0, t));
    vFade = env * uIntensity;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float sz;
    if (uMode > 1.5) sz = uSize * (0.5 + 0.6 * aSeed.w) * (1.0 - t * 0.6);            // embers shrink
    else if (uMode > 0.5) sz = uSize * (0.5 + aSeed.w) * (0.35 + t * 1.5);             // smoke swells
    else sz = uSize * (0.6 + 0.8 * aSeed.w) * (0.45 + 0.75 * sin(3.14159 * min(t * 1.15, 1.0)));
    gl_PointSize = sz * (170.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`,V_=`
  uniform vec3 uColHot, uColMid, uColTip;
  uniform float uTime, uMode, uOpacity;
  varying float vT, vCore, vSeed, vFade;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv) * 2.0;
    // Erode the disc with cheap moving noise so a tongue's edge is ragged
    // and soft instead of a clean cut-out.
    float n = sin((uv.x * 11.0 + vSeed * 43.0) + sin(uv.y * 9.0 - vSeed * 29.0) * 1.9
                  + uTime * (1.1 + vSeed)) * 0.5 + 0.5;
    float body = 1.0 - d + (n - 0.5) * 0.62;
    float density = smoothstep(-0.18, 0.55, body);
    float a = density * vFade * uOpacity;
    if (uMode > 0.5 && uMode < 1.5) {
      // Smoke: one soft grey-violet, very low alpha, normal blending.
      if (a < 0.004) discard;
      gl_FragColor = vec4(uColMid, a * 0.16);
      return;
    }
    if (uMode > 1.5) {
      // Embers: tiny, hot, flickering.
      a *= 0.55 + 0.45 * sin(uTime * 34.0 + vSeed * 91.0);
      if (a < 0.01) discard;
      gl_FragColor = vec4(uColMid * 1.6 * a, a);
      return;
    }
    // Flame: temperature ramp \u2014 young + central is hotter and paler.
    float coreMix = clamp((1.0 - vT) * 0.62 + vCore * 0.45, 0.0, 1.0);
    vec3 col = mix(uColTip, uColMid, smoothstep(0.05, 0.5, coreMix));
    col = mix(col, uColHot, smoothstep(0.5, 0.92, coreMix));
    col *= 1.18; // brightness held up against the softer edges
    if (a < 0.004) discard;
    gl_FragColor = vec4(col * a, a);
  }
`,pn=class{constructor(e){S(this,"object");S(this,"mat");S(this,"targetIntensity",0);S(this,"intensity",0);S(this,"fullCount");let t=e.count;this.fullCount=t;let i=e.kind??"flame",s=new Float32Array(t*4),n=t*131+17,o=()=>(n=n*16807%2147483647,n/2147483647),a=new Float32Array(t*3);for(let h=0;h<t;h++)s[h*4]=o(),s[h*4+1]=Math.sqrt(o()),s[h*4+2]=o(),s[h*4+3]=o();let l=new Xe;l.setAttribute("position",new Pe(a,3)),l.setAttribute("aSeed",new Pe(s,4));let c=i==="smoke"?1:i==="ember"?2:0;this.mat=new at({vertexShader:z_,fragmentShader:V_,transparent:!0,depthWrite:!1,blending:i==="smoke"?Ym:_t,uniforms:{uTime:{value:0},uLife:{value:e.life??1},uLength:{value:e.length??3},uRadius0:{value:e.radius0??.25},uRadius1:{value:e.radius1??.8},uIntensity:{value:0},uSize:{value:e.size??2.6},uSwirl:{value:i==="flame"?1.4:.4},uMode:{value:c},uOpacity:{value:e.opacity??1},uColHot:{value:new I(16777215)},uColMid:{value:new I(16747306)},uColTip:{value:new I(12729351)}}}),this.object=new Yt(l,this.mat),this.object.frustumCulled=!1,this.object.renderOrder=6}setColours(e,t,i){this.mat.uniforms.uColHot.value.copy(e),this.mat.uniforms.uColMid.value.copy(t),this.mat.uniforms.uColTip.value.copy(i)}setIntensity(e){this.targetIntensity=Math.max(0,Math.min(1,e))}get currentIntensity(){return this.intensity}setQualityFrac(e){let t=Math.max(8,Math.floor(this.fullCount*Math.min(1,Math.max(.1,e))));this.object.geometry.setDrawRange(0,t)}update(e,t){if(this.intensity+=(this.targetIntensity-this.intensity)*(1-Math.exp(-e*5)),this.intensity<.004&&this.targetIntensity===0){this.object.visible=!1;return}this.object.visible=!0,this.mat.uniforms.uTime.value=t,this.mat.uniforms.uIntensity.value=this.intensity}dispose(){this.object.geometry.dispose(),this.mat.dispose()}};var Sf=new x(0,1,0);function fs(r,e=0){let t=new xe().setFromUnitVectors(Sf,r);return e&&t.multiply(new xe().setFromAxisAngle(Sf,e)),t}function Rf(r,e){let t=e.clone().addScaledVector(r,-e.dot(r)).normalize(),i=new x().crossVectors(r,t).normalize(),s=new he().makeBasis(i,r.clone(),t);return new xe().setFromRotationMatrix(s)}function Af(r,e,t,i,s){return r.clone().addScaledVector(e,Math.tan(i)).addScaledVector(t,Math.tan(s)).normalize()}function Wi(r){let e=r%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,e/2147483647)}var Nn=[{name:"red",hot:16771529,mid:16734758,tip:10358534},{name:"orange",hot:16774096,mid:16747306,tip:12729351},{name:"yellow",hot:16776168,mid:16765502,tip:14258957},{name:"white",hot:16777215,mid:15919830,tip:10521690},{name:"blue",hot:15398655,mid:5089023,tip:1851350},{name:"purple",hot:15983359,mid:10170623,tip:3997808}],B_=[2,2,3,3,3],G_=4,W_=7,X_=40,vd=2.6,j_=2.4,q_=30,Cf=240;function Y_(r){let e=["petals","lanterns","stream"];return r>=1&&e.push("ring"),r>=2&&e.push("vortex"),r>=3&&e.push("pillars"),e}var Ed=class{constructor(){S(this,"state","peace");S(this,"stage",0);S(this,"strikesInStage",0);S(this,"stateTime",0);S(this,"moveTimer",3);S(this,"lastMove",null);S(this,"moveFlip",!1)}get hostile(){return this.state==="fight"||this.state==="prism"}onStrike(){return this.state==="peace"?(this.state="turning",this.stateTime=0,!0):this.state!=="fight"?!1:(this.strikesInStage++,!0)}update(e,t){let i=[];switch(this.stateTime+=e,this.state){case"peace":t<q_&&(this.state="turning",this.stateTime=0);break;case"turning":this.stateTime>=vd&&(this.state="fight",this.stage=0,this.strikesInStage=0,this.stateTime=0,this.moveTimer=2.2,i.push({type:"turned"}));break;case"fight":{if(t>Cf){this.state="calm",this.stateTime=0,i.push({type:"calm"});break}let s=this.stage>=5?G_:B_[this.stage];if(this.strikesInStage>=s){this.strikesInStage=0,this.stateTime=0,this.stage>=5?(this.state="falling",i.push({type:"fall"})):this.stage===4?(this.state="prism",i.push({type:"prism"})):(this.stage++,i.push({type:"stage",stage:this.stage}));break}if(this.moveTimer-=e,this.moveTimer<=0){let n=Y_(this.stage),o=n[Math.floor(Math.random()*n.length)];n.length>1&&o===this.lastMove&&(o=n[(n.indexOf(o)+1)%n.length]),this.lastMove=o,this.moveFlip=!this.moveFlip;let a=this.stage>=4&&this.moveFlip&&Math.random()<.55;i.push({type:"move",move:o,double:a});let l=[5.6,5,4.5,4.1,3.6,3.1][this.stage];this.moveTimer=l*(.85+Math.random()*.4)}break}case"prism":t>Cf?(this.state="calm",this.stateTime=0,i.push({type:"calm"})):this.stateTime>=W_&&(this.state="fight",this.stage=5,this.strikesInStage=0,this.stateTime=0,this.moveTimer=1.6,i.push({type:"stage",stage:5}));break;case"falling":this.stateTime>=j_&&(this.state="calm",this.stateTime=0,i.push({type:"calm"}));break;case"calm":this.stateTime>=X_&&(this.state="peace",this.stateTime=0,i.push({type:"peace"}));break}return i}},Ur=new x,mn=new x,K_=new x,gd=new xe;function J_(){let r=document.createElement("canvas");r.width=256,r.height=512;let e=r.getContext("2d");e.clearRect(0,0,256,512),e.strokeStyle="rgba(8,6,16,0.9)",e.lineCap="round";let t=1234,i=()=>(t=t*16807%2147483647,t/2147483647);for(let n=0;n<26;n++){let o=i()*256,a=512;e.lineWidth=1+i()*2.4,e.beginPath(),e.moveTo(o,a);let l=5+Math.floor(i()*5);for(let c=0;c<l;c++)a-=30+i()*60,o+=(i()*2-1)*34,e.lineTo(o,a);e.stroke()}let s=new Mi(r);return s.colorSpace=Si,s}var Cl=class{constructor(){S(this,"kind","princess");S(this,"strikeRadius",6);S(this,"group",new Re);S(this,"brain",new Ed);S(this,"onToast",null);S(this,"dir");S(this,"up");S(this,"groundPos",new x);S(this,"hover",0);S(this,"inkAmount",0);S(this,"yaw",0);S(this,"kimonoVeil");S(this,"veinMat");S(this,"tearL");S(this,"tearR");S(this,"hair");S(this,"armL");S(this,"armR");S(this,"dust");S(this,"light");S(this,"palmL");S(this,"palmR");S(this,"smoke");S(this,"petalJets",[]);S(this,"petalRing");S(this,"streamJet");S(this,"vortexJet");S(this,"pillarJets",[]);S(this,"flareRing");S(this,"flareT",99);S(this,"prismJets",[]);S(this,"prismOrbs",[]);S(this,"moveState",null);S(this,"moveState2",null);S(this,"lanterns",[]);S(this,"streamAim",new x);S(this,"vortexPos",new x);S(this,"pillarSpot",new x);S(this,"pillarTelegraph");S(this,"ringMesh");S(this,"time",0);S(this,"worldJets",[]);let e=Te[1];this.dir=e.dir.clone(),this.up=e.dir.clone(),Nt(this.dir,"surface",this.groundPos),this.buildFigure(),this.buildFire(),this.group.position.copy(this.groundPos),this.group.quaternion.copy(fs(this.up,Math.PI)),this.yaw=Math.PI}get active(){return this.brain.state==="peace"||this.brain.state==="fight"}getStrikePoint(e){e.copy(this.groundPos).addScaledVector(this.up,2.2+this.hover)}onStrike(e){let t=this.brain.state==="peace"||this.brain.state==="calm",i=this.brain.onStrike();return i&&t&&this.beginTurnFx(),i}buildFigure(){let e=new ft({color:16052714,roughness:.62,sheen:.7,sheenColor:new I(14674175),envMapIntensity:.5}),t=[],i=[[.02,0],[.62,.02],[.55,.12],[.34,.55],[.27,.95],[.24,1.25],[.3,1.5],[.2,1.68],[.1,1.78],[.05,1.84]];for(let[y,R]of i)t.push(new ie(y,R));let s=new ce(new Di(t,24),e);s.castShadow=!0,this.group.add(s),this.veinMat=new Ie({map:J_(),transparent:!0,opacity:0,roughness:.4,depthWrite:!1,envMapIntensity:.4}),this.kimonoVeil=new ce(new Di(t,24),this.veinMat),this.kimonoVeil.scale.setScalar(1.025),this.group.add(this.kimonoVeil);let n=new Ie({color:13616296,roughness:.7}),o=new ce(new bi(.26,.055,8,20),n);o.rotation.x=Math.PI/2,o.position.y=1.18,this.group.add(o);let a=new Re;for(let y of[-1,1]){let R=new ce(new _i(.3,.16,.05),n);R.position.set(y*.16,0,0),R.rotation.z=y*.5,a.add(R)}a.position.set(0,1.22,-.3),this.group.add(a);let l=y=>{let R=new Re;R.position.set(y*.24,1.58,0);let T=new ce(new sn(.085,.62,4,10),e);T.position.set(y*.1,-.42,.05),T.rotation.z=y*.22,T.castShadow=!0;let C=new ce(new Ut(.055,10,8),new Ie({color:15919586,roughness:.55}));return C.position.set(y*.05,-.62,.16),R.add(T,C),R.rotation.x=.5,R.rotation.z=y*-.25,this.group.add(R),R};this.armL=l(-1),this.armR=l(1);let c=new Re;c.position.y=1.97;let h=new ce(new Ut(.155,20,16),new Ie({color:16116964,roughness:.5}));h.scale.set(.92,1.08,.96),h.castShadow=!0,c.add(h);let u=new Ie({color:657938,roughness:.25});for(let y of[-1,1]){let R=new ce(new Ut(.016,8,8),u);R.position.set(y*.055,.015,.135),c.add(R);let T=new ce(new cs(.028,.3),new Ie({color:328972,transparent:!0,opacity:0,roughness:.3,depthWrite:!1}));T.position.set(y*.055,-.13,.148),c.add(T),y<0?this.tearL=T:this.tearR=T}this.hair=new Re;let d=new ft({color:16250874,roughness:.42,sheen:.9,sheenColor:new I(13621503),envMapIntensity:.6}),p=new ce(new sn(.17,.95,6,12),d);p.position.set(0,-.42,-.1),p.scale.set(1.05,1,.55),this.hair.add(p);for(let y of[-1,1]){let R=new ce(new sn(.05,.7,4,8),d);R.position.set(y*.15,-.3,.06),this.hair.add(R)}let g=new ce(new Ut(.165,18,12,0,Math.PI*2,0,1.9),d);g.scale.set(.98,1.1,1),this.hair.add(g),this.hair.position.y=.03,c.add(this.hair),this.group.add(c);let v=130,f=new Float32Array(v*3),m=99,E=()=>(m=m*16807%2147483647,m/2147483647);for(let y=0;y<v;y++){let R=E()*Math.PI*2,T=1+E()*5.5;f.set([Math.cos(R)*T,E()*3.4,Math.sin(R)*T],y*3)}let _=new Xe;_.setAttribute("position",new Pe(f,3)),this.dust=new Yt(_,new Ti({color:15397631,size:.14,transparent:!0,opacity:.85,blending:_t,depthWrite:!1,sizeAttenuation:!0})),this.group.add(this.dust),this.light=new Fs(13621503,6,40,1.8),this.light.position.y=2.2,this.group.add(this.light)}buildFire(){let e=i=>new pn(i);this.palmL=e({count:420,life:.95,length:1.5,radius0:.1,radius1:.34,size:1.5}),this.palmR=e({count:420,life:.95,length:1.5,radius0:.1,radius1:.34,size:1.5}),this.palmL.object.position.set(-.3,1.05,.22),this.palmR.object.position.set(.3,1.05,.22),this.group.add(this.palmL.object,this.palmR.object),this.smoke=e({count:520,kind:"smoke",life:2.6,length:7,radius0:.5,radius1:2.6,size:7,opacity:.8}),this.smoke.object.position.y=1.6,this.group.add(this.smoke.object),this.petalRing=new Re;for(let i=0;i<8;i++){let s=e({count:210,life:.9,length:2.6,radius0:.22,radius1:.6,size:1.9}),n=i/8*Math.PI*2;s.object.position.set(Math.cos(n)*6.4,.2,Math.sin(n)*6.4),s.object.rotation.z=Math.cos(n)*.5,s.object.rotation.x=-Math.sin(n)*.5,this.petalRing.add(s.object),this.petalJets.push(s)}this.group.add(this.petalRing),this.streamJet=e({count:750,life:.8,length:30,radius0:.3,radius1:1.5,size:2.3}),this.scene0add(this.streamJet),this.vortexJet=e({count:950,life:1.1,length:15,radius0:2,radius1:1.1,size:3.2}),this.scene0add(this.vortexJet);for(let i=0;i<3;i++){let s=e({count:520,life:.85,length:21,radius0:2.3,radius1:.9,size:3.4});this.pillarJets.push(s),this.scene0add(s)}let t=new Us(.4,2.6,40);this.pillarTelegraph=new ce(t,new nt({color:16747306,transparent:!0,opacity:0,blending:_t,depthWrite:!1,side:zt})),this.pillarTelegraph.visible=!1,this.flareRing=new ce(new Us(.92,1,48),new nt({color:16777215,transparent:!0,opacity:0,blending:_t,depthWrite:!1,side:zt})),this.flareRing.rotation.x=-Math.PI/2,this.flareRing.position.y=.25,this.flareRing.visible=!1,this.group.add(this.flareRing);for(let i=0;i<5;i++){let s=e({count:420,life:.95,length:13,radius0:.3,radius1:1.2,size:2.2}),n=i/5*Math.PI*2;s.object.position.set(Math.cos(n)*1.1,1.2,Math.sin(n)*1.1),s.object.rotation.z=Math.cos(n)*1.05,s.object.rotation.x=-Math.sin(n)*1.05,this.group.add(s.object),this.prismJets.push(s);let o=new Re,a=new ce(new Ut(.3,12,10),new nt({color:16777215}));o.add(a),o.visible=!1,this.group.add(o),this.prismOrbs.push(o)}this.setStageColours(0)}scene0add(e){this.worldJets.push(e)}attachWorld(e){for(let t of this.worldJets)e.add(t.object);e.add(this.pillarTelegraph)}setStageColours(e){let t=Nn[e],i=new I(t.hot),s=new I(t.mid),n=new I(t.tip);for(let o of[this.palmL,this.palmR,this.streamJet,this.vortexJet,...this.petalJets,...this.pillarJets])o.setColours(i,s,n);this.light.color.copy(s),this.flareRing.material.color.copy(s),this.pillarTelegraph.material.color.copy(s)}beginTurnFx(){}startMove(e,t){let i={move:e,t:0,dur:5};return e==="petals"&&(i.dur=6),e==="lanterns"&&(i.dur=7,this.spawnLanterns()),e==="stream"&&(i.dur=3.6,this.streamAim.copy(t.pos)),e==="ring"&&(i.dur=1.9),e==="vortex"&&(i.dur=6.5,this.getStrikePoint(this.vortexPos)),e==="pillars"&&(i.dur=3.4,this.pillarSpot.copy(t.pos),this.pillarTelegraph.visible=!0),i}spawnLanterns(){this.lanterns.length=0;for(let e=0;e<5;e++){let t=new Re,i=new ce(new Ut(.34,12,10),new nt({color:new I(Nn[this.brain.stage].mid)})),s=new ts(new zi({color:new I(Nn[this.brain.stage].mid),transparent:!0,opacity:.5,blending:_t,depthWrite:!1}));s.scale.setScalar(2.6),t.add(i,s),this.group.add(t),this.lanterns.push({mesh:t,state:"gather",t:0,delay:e*.75})}}hitPlayer(e,t,i=17){e.tryHit()&&(mn.copy(e.pos).sub(t),mn.addScaledVector(this.up,-mn.dot(this.up)*.6),mn.lengthSq()<.01&&mn.copy(this.up),mn.normalize().addScaledVector(this.up,.35),e.applyKnockback(mn,i))}update(e,t){this.time+=e;let i=this.time,s=t.pos.distanceTo(this.groundPos),n=this.brain.update(e,s);for(let v of n)v.type==="turned"?(this.onToast?.("THE SNOW PRINCESS TURNS"),this.flareT=0):v.type==="stage"?(this.setStageColours(v.stage),this.flareT=0,this.onToast?.(`HER FIRE CLIMBS \u2014 ${Nn[v.stage].name.toUpperCase()}`)):v.type==="prism"?(this.onToast?.("THE PRISM \u2014 EVERY COLOUR AT ONCE"),this.prismJets.forEach((f,m)=>{let E=Nn[m];f.setColours(new I(E.hot),new I(E.mid),new I(E.tip))}),this.prismOrbs.forEach((f,m)=>{f.children[0].material=new nt({color:new I(Nn[m].mid)}),f.visible=!0}),this.flareT=0):v.type==="fall"?(this.onToast?.("HER FIRE DIES IN STEAM"),this.moveState=null,this.moveState2=null,this.lanterns.forEach(f=>{f.state="done",f.mesh.visible=!1})):v.type==="calm"?(this.moveState=null,this.moveState2=null,this.prismOrbs.forEach(f=>{f.visible=!1})):v.type==="move"&&(this.moveState?v.double&&!this.moveState2?this.moveState2=this.startMove(v.move,t):v.double||(this.moveState=this.startMove(v.move,t)):this.moveState=this.startMove(v.move,t));let o=this.brain.state,a=o==="fight"||o==="prism",l=o==="turning"?Math.min(1,this.brain.stateTime/vd):a?1:0,c=o==="falling"||o==="calm"?.5:1.6;this.inkAmount+=(l-this.inkAmount)*(1-Math.exp(-e*c));let h=a?1.9:o==="turning"?Math.min(1.9,this.brain.stateTime):0;this.hover+=(h-this.hover)*(1-Math.exp(-e*1.8)),this.veinMat.opacity=this.inkAmount*.85,this.tearL.material.opacity=this.inkAmount,this.tearR.material.opacity=this.inkAmount,this.hair.position.y=.03+this.inkAmount*.1,this.hair.rotation.x=-this.inkAmount*.22;let u=a?-.9:.5;if(this.armL.rotation.x+=(u-this.armL.rotation.x)*(1-Math.exp(-e*3)),this.armR.rotation.x+=(u-this.armR.rotation.x)*(1-Math.exp(-e*3)),(s<70||a)&&(Ur.copy(t.pos).sub(this.groundPos),Ur.addScaledVector(this.up,-Ur.dot(this.up)),Ur.lengthSq()>.01)){let f=Math.atan2(Ur.dot(Te[1].east),Ur.dot(Te[1].north))-this.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.yaw+=f*(1-Math.exp(-e*(a?2.2:.8)))}gd.copy(fs(this.up)),gd.multiply(new xe().setFromAxisAngle(new x(0,1,0),this.yaw)),this.group.quaternion.copy(gd),this.group.position.copy(this.groundPos).addScaledVector(this.up,this.hover),o==="prism"&&this.group.quaternion.multiply(new xe().setFromAxisAngle(new x(0,1,0),i*2.4)),this.dust.visible=o==="peace"||o==="calm",this.dust.rotation.y=i*.05;let d=Nn[this.brain.stage];this.light.intensity=a?42+Math.sin(i*23)*7:o==="turning"?18:6,this.light.color.setHex(a||o==="turning"?d.mid:13621503);let p=o==="turning"?Math.min(1,this.brain.stateTime/vd):a?1:0;this.palmL.setIntensity(p),this.palmR.setIntensity(p),this.smoke.setIntensity(o==="falling"?1:a?.35:0);for(let v of[this.palmL,this.palmR,this.smoke,...this.petalJets,this.streamJet,this.vortexJet,...this.pillarJets,...this.prismJets])v.update(e,i);let g=o==="prism";if(this.prismJets.forEach((v,f)=>{v.setIntensity(g?1:0);let m=this.prismOrbs[f];if(g){let E=i*1.7+f/5*Math.PI*2;m.position.set(Math.cos(E)*1.7,2.3+Math.sin(i*2.1+f)*.5,Math.sin(E)*1.7),m.visible=!0}else m.visible=!1}),this.flareT<1.4){this.flareT+=e;let v=this.flareT/1.4;this.flareRing.visible=!0,this.flareRing.scale.setScalar(1+v*30),this.flareRing.material.opacity=(1-v)*.8}else this.flareRing.visible=!1;this.updateMove(this.moveState,e,t,v=>{this.moveState=v}),this.updateMove(this.moveState2,e,t,v=>{this.moveState2=v}),this.updateLanterns(e,t)}updateMove(e,t,i,s){if(!e)return;e.t+=t;let n=e.t,o=K_.copy(this.groundPos).addScaledVector(this.up,this.hover);if(n>=e.dur){e.move==="petals"&&this.petalJets.forEach(a=>a.setIntensity(0)),e.move==="stream"&&this.streamJet.setIntensity(0),e.move==="vortex"&&this.vortexJet.setIntensity(0),e.move==="pillars"&&(this.pillarJets.forEach(a=>a.setIntensity(0)),this.pillarTelegraph.visible=!1),s(null);return}switch(e.move){case"petals":{this.petalJets.forEach(c=>c.setIntensity(1)),this.petalRing.rotation.y=this.time*.45;let a=i.pos.distanceTo(o),l=i.altitude;a>4.2&&a<10.5&&l<5&&this.hitPlayer(i,o);break}case"lanterns":break;case"stream":{this.streamJet.setIntensity(1),this.streamAim.lerp(i.pos,1-Math.exp(-t*1.9));let a=mn.copy(this.groundPos).addScaledVector(this.up,this.hover+2);this.streamJet.object.position.copy(a);let l=this.streamAim.clone().sub(a).normalize();this.streamJet.object.quaternion.copy(new xe().setFromUnitVectors(new x(0,1,0),l));let c=i.pos.clone().sub(a),h=c.dot(l);h>2&&h<31&&c.addScaledVector(l,-h).length()<2.4+h*.03&&this.hitPlayer(i,a);break}case"ring":{let a=n/e.dur,l=2+a*36;this.flareRing.visible=!0,this.flareRing.scale.setScalar(l),this.flareRing.material.opacity=(1-a)*.9;let c=i.pos.distanceTo(o);Math.abs(c-l)<2.6&&i.altitude<5.5&&this.hitPlayer(i,o);break}case"vortex":{this.vortexJet.setIntensity(1);let a=i.pos.clone().sub(this.vortexPos);a.addScaledVector(this.up,-a.dot(this.up));let l=a.length();l>.5&&this.vortexPos.addScaledVector(a.normalize(),Math.min(l,7.5*t));let c=this.vortexPos.clone().normalize(),h=Mt(c,"surface");this.vortexJet.object.position.copy(c).multiplyScalar(h),this.vortexJet.object.quaternion.copy(fs(c)),l<3.2&&i.altitude<16&&this.hitPlayer(i,this.vortexPos);break}case"pillars":{let a=this.pillarSpot.clone().normalize(),l=Mt(a,"surface"),c=a.clone().multiplyScalar(l);this.pillarTelegraph.position.copy(c).addScaledVector(a,.3),this.pillarTelegraph.quaternion.copy(fs(a));let h=this.pillarTelegraph.material;if(n<.9)h.opacity=.25+.45*(n/.9),this.pillarTelegraph.scale.setScalar(.5+n/.9*.7);else{h.opacity=Math.max(0,.7-(n-.9)*.5);let u=this.pillarJets[0];u.setIntensity(1),u.object.position.copy(c),u.object.quaternion.copy(fs(a));let d=i.pos.clone().sub(c),p=d.dot(a);d.addScaledVector(a,-p).length()<3.6&&p>0&&p<22&&this.hitPlayer(i,c)}break}}}updateLanterns(e,t){for(let i of this.lanterns)if(i.state!=="done")if(i.t+=e,i.state==="gather"){let s=this.lanterns.indexOf(i),n=s/5*Math.PI*2+this.time*.7;i.mesh.position.set(Math.cos(n)*2.3,2.5+Math.sin(this.time*1.4+s)*.3,Math.sin(n)*2.3),i.t>1.3+i.delay&&(i.state="chase",i.t=0)}else{let s=new x;i.mesh.getWorldPosition(s);let n=t.pos.clone().sub(s),o=n.length();if(o<3.4){this.hitPlayer(t,s,15),i.state="done",i.mesh.visible=!1;continue}if(i.t>6){i.state="done",i.mesh.visible=!1;continue}s.addScaledVector(n.normalize(),Math.min(o,27*e)),this.group.worldToLocal(s),i.mesh.position.copy(s)}}setQualityFrac(e){for(let t of[this.palmL,this.palmR,this.smoke,...this.petalJets,this.streamJet,this.vortexJet,...this.pillarJets,...this.prismJets])t.setQualityFrac(e)}};var Pf=["lances","wheels","dragonflies","cage","bird","sword"],yd=["bird","sword"],Q_=6,Z_=25,xd=6,If=2.5,$_=26,_d=class{constructor(e=Math.random){S(this,"strikes",[]);S(this,"downAt",-1/0);S(this,"lastMove",null);S(this,"lastWholeAt",-1/0);S(this,"rng");this.rng=e}phase(e){if(this.downAt===-1/0)return"whole";let t=e-this.downAt;return t<xd?"down":t<xd+If?"reforming":"whole"}downAtValue(){return this.downAt}recordStrike(e){return this.phase(e)!=="whole"?"ignored":(this.strikes=this.strikes.filter(t=>e-t<Z_),this.strikes.push(e),this.strikes.length>=Q_?(this.downAt=e,this.strikes=[],"shattered"):"counted")}finishReform(e){return this.downAt!==-1/0&&this.phase(e)==="whole"?(this.downAt=-1/0,!0):!1}pickMove(e){let t=e-this.lastWholeAt>=$_,i=Pf.filter(n=>n!==this.lastMove&&(t||!yd.includes(n)));i.length===0&&(i=Pf.filter(n=>!yd.includes(n)));let s=i[Math.floor(this.rng()*i.length)];return this.lastMove=s,yd.includes(s)&&(this.lastWholeAt=e),s}},Xi=528,eT=112,ct=new x,fn=new x,Pl=new x,Il=new xe,Ll=new he,Hl=new x;function tT(){let r=[0,0,4],e=[-3.3,.1,-1.1],t=[3.3,.1,-1.1],i=[0,0,-4],s=[0,.85,.5],n=[r,e,s,e,i,s,i,t,s,t,r,s],o=new Float32Array(n.flat()),a=new Xe;return a.setAttribute("position",new Pe(o,3)),a.computeVertexNormals(),a}var Dl=class{constructor(){S(this,"kind","wyrm");S(this,"strikeRadius",11);S(this,"group",new Re);S(this,"brain",new _d(Wi(4242)));S(this,"onToast",null);S(this,"mesh");S(this,"eyeL");S(this,"eyeR");S(this,"headPos",new x);S(this,"headVel",new x);S(this,"trail",[]);S(this,"paneT",new Float32Array(Xi));S(this,"paneAngle",new Float32Array(Xi));S(this,"paneSize",new Float32Array(Xi));S(this,"claimed",new Set);S(this,"move",null);S(this,"nextMoveAt",6);S(this,"time",0);S(this,"rng",Wi(777));S(this,"hunting",!1);S(this,"roamTarget",new x);S(this,"roamPickAt",0);S(this,"fallFrom",[]);S(this,"fallQuat",[]);S(this,"fallQuatTo",[]);S(this,"fallTo",[]);S(this,"wasPhase","whole");S(this,"homePos",[]);S(this,"homeQuat",[]);let e=Te[0],t=e.dir.clone().addScaledVector(e.east,oi(250)).normalize();Nt(t,"surface",this.headPos),this.headPos.addScaledVector(t,55),this.headVel.copy(e.north).multiplyScalar(24);for(let a=0;a<180;a++){let l=this.headPos.clone().addScaledVector(e.north,-a*1.2).addScaledVector(e.east,Math.sin(a*.05)*6),c=l.clone().normalize(),h=Mt(c,"surface");l.copy(c).multiplyScalar(h+55-Math.min(20,a*.1)),this.trail.push({pos:l,up:c.clone()})}let i=Wi(90210);for(let a=0;a<Xi;a++)this.paneT[a]=a/(Xi-1),this.paneAngle[a]=a*2.399963,this.paneSize[a]=(.8+i()*.45)*(this.paneT[a]<.03?1.4:1),this.homePos.push(new x),this.homeQuat.push(new xe),this.fallFrom.push(new x),this.fallQuat.push(new xe),this.fallQuatTo.push(new xe),this.fallTo.push(new x);let s=new Ie({metalness:1,roughness:.08,envMapIntensity:1.7,flatShading:!0});this.mesh=new Rt(tT(),s,Xi),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ir);let n=[new I(14673650),new I(10325968),new I(12574946),new I(13225694)];for(let a=0;a<Xi;a++)this.mesh.setColorAt(a,n[Math.floor(i()*n.length)]);this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.group.add(this.mesh);let o=new nt({color:11693055});this.eyeL=new ce(new Ut(.55,10,8),o),this.eyeR=new ce(new Ut(.55,10,8),o),this.group.add(this.eyeL,this.eyeR),this.pickRoamTarget()}get active(){return this.brain.phase(this.time)==="whole"}getStrikePoint(e){e.copy(this.headPos)}onStrike(e){let t=this.brain.recordStrike(this.time);return t==="shattered"&&(this.beginShatter(),this.onToast?.("THE MIRROR WYRM SHATTERS")),t!=="ignored"}pickRoamTarget(){let e=Te[0],t=this.rng()*Math.PI*2,i=e.dir.clone().addScaledVector(e.east,Math.cos(t)*oi(375)).addScaledVector(e.north,Math.sin(t)*oi(375)).normalize();Nt(i,"surface",this.roamTarget),this.roamTarget.addScaledVector(i,45+this.rng()*30),this.roamPickAt=this.time+20+this.rng()*15}beginShatter(){let e=new x(0,1,0);for(let t=0;t<Xi;t++){this.fallFrom[t].copy(this.homePos[t]),this.fallQuat[t].copy(this.homeQuat[t]);let i=this.homePos[t].clone().normalize();Nt(i,"surface",this.fallTo[t]),this.fallTo[t].addScaledVector(i,.5),this.fallQuatTo[t].setFromUnitVectors(e,i).multiply(new xe().setFromAxisAngle(e,t*2.399963%(Math.PI*2)))}this.move=null,this.claimed.clear()}radiusAt(e){let t=Math.min(1,.1+e*1.05);return .5+7*Math.pow(Math.sin(Math.PI*t),.75)}computeHomes(){let e=[0];for(let c=1;c<this.trail.length;c++)e.push(e[c-1]+this.trail[c].pos.distanceTo(this.trail[c-1].pos));let t=e[e.length-1],i=0,s=new x,n=new x,o=new x,a=new x,l=new he;for(let c=0;c<Xi;c++){let h=Math.min(this.paneT[c]*eT,t-.01);for(;i<e.length-2&&e[i+1]<h;)i++;let u=Math.max(.001,e[i+1]-e[i]),d=(h-e[i])/u,p=this.trail[i],g=this.trail[Math.min(i+1,this.trail.length-1)];s.lerpVectors(p.pos,g.pos,d),n.subVectors(p.pos,g.pos).normalize();let v=ct.lerpVectors(p.up,g.up,d).normalize().clone();o.crossVectors(v,n).normalize();let f=Math.sin(this.time*1.35-h*.105)*(1.1+this.paneT[c]*3.6);s.addScaledVector(o,f);let m=this.radiusAt(this.paneT[c]),E=this.paneAngle[c]+this.time*.05;a.copy(o).multiplyScalar(Math.cos(E)).addScaledVector(v,Math.sin(E)),this.homePos[c].copy(s).addScaledVector(a,m);let _=n.clone(),y=a.clone(),R=new x().crossVectors(y,_).normalize();y.crossVectors(_,R).normalize(),l.makeBasis(R,y,_),this.homeQuat[c].setFromRotationMatrix(l)}}writeHome(e){Hl.setScalar(this.paneSize[e]),Ll.compose(this.homePos[e],this.homeQuat[e],Hl),this.mesh.setMatrixAt(e,Ll)}writePane(e,t,i,s=1){Hl.setScalar(this.paneSize[e]*s),Ll.compose(t,i,Hl),this.mesh.setMatrixAt(e,Ll)}hitPlayer(e,t,i=18){if(!e.tryHit())return;ct.copy(e.pos).sub(t);let s=fn.copy(e.pos).normalize();ct.addScaledVector(s,-ct.dot(s)*.5),ct.lengthSq()<.01&&ct.copy(s),ct.normalize().addScaledVector(s,.3),e.applyKnockback(ct,i)}update(e,t){this.time+=e;let i=this.time,s=this.brain.phase(i);s==="whole"&&this.wasPhase!=="whole"&&(this.brain.finishReform(i),this.onToast?.("THE GLASS FLIES BACK TOGETHER")),this.wasPhase=s;let n=Te[0].dir.clone().multiplyScalar(Mt(Te[0].dir,"surface")+13),o=this.headPos.distanceTo(t.pos),a=t.pos.distanceTo(n);this.hunting=s==="whole"&&o<260&&a>80&&t.layer==="surface";let l,c=26;if(this.hunting){c=35;let p=i*.22,g=ct.copy(t.pos).normalize().clone(),v=fn.crossVectors(g,this.headVel.clone().normalize()).normalize().clone();l=t.pos.clone().addScaledVector(v,Math.cos(p)*78).addScaledVector(g,14+Math.sin(i*.4)*10)}else(i>this.roamPickAt||this.headPos.distanceTo(this.roamTarget)<70)&&this.pickRoamTarget(),l=this.roamTarget;if(s==="whole"){let p=ct.copy(l).sub(this.headPos).normalize().multiplyScalar(c),g=1-Math.exp(-e*(this.hunting?.55:.35));this.headVel.lerp(p,g);let v=fn.copy(this.headPos).normalize(),f=this.headPos.length()-Mt(v,"surface");f<26&&this.headVel.addScaledVector(v,(26-f)*e*6),f>140&&this.headVel.addScaledVector(v,-(f-140)*e*4),this.headPos.addScaledVector(this.headVel,e),this.trail[0].pos.distanceTo(this.headPos)>1.2&&(this.trail.unshift({pos:this.headPos.clone(),up:this.headPos.clone().normalize()}),this.trail.length>190&&this.trail.pop())}if(this.computeHomes(),this.hunting&&!this.move&&i>this.nextMoveAt&&s==="whole"){let p=this.brain.pickMove(i);this.startMove(p,t)}if(this.move&&this.updateMove(e,t),s==="down"||s==="reforming"){let p=this.brain.downAtValue(),g=i-p;for(let v=0;v<Xi;v++)if(s==="down"){let f=Math.min(1,Math.max(0,(g-v%12*.05)/.9)),m=1-Math.pow(1-f,3);ct.lerpVectors(this.fallFrom[v],this.fallTo[v],m),Il.copy(this.fallQuat[v]).slerp(this.fallQuatTo[v],m),this.writePane(v,ct,Il)}else{let f=Math.min(1,(i-(p+xd))/If),m=f*f*(3-2*f);ct.lerpVectors(this.fallTo[v],this.homePos[v],m),Il.copy(this.fallQuatTo[v]).slerp(this.homeQuat[v],m),this.writePane(v,ct,Il)}}else for(let p=0;p<Xi;p++)this.claimed.has(p)||this.writeHome(p);this.mesh.instanceMatrix.needsUpdate=!0;let h=ct.copy(this.headVel).normalize(),u=fn.copy(this.headPos).normalize(),d=Pl.crossVectors(u,h).normalize();for(let[p,g]of[[this.eyeL,-1],[this.eyeR,1]])p.position.copy(this.headPos).addScaledVector(h,4.2).addScaledVector(d,g*1.7).addScaledVector(u,1.3),p.visible=s==="whole"}startMove(e,t){let i=[],s=o=>{for(let a=0;a<Xi;a++)o(this.paneT[a],a)&&i.push(a)};e==="lances"&&s(o=>o>.01&&o<.1&&Math.random()<.5),e==="wheels"&&s(o=>o>.78),e==="dragonflies"&&s((o,a)=>o>.3&&o<.6&&a%13===0),e==="cage"&&s((o,a)=>a%7<3),(e==="bird"||e==="sword")&&s(()=>!0);let n={lances:6,wheels:6.5,dragonflies:7,cage:6.2,bird:9,sword:9}[e];this.move={name:e,t:0,dur:n,panes:i.slice(0,e==="lances"?14:e==="wheels"?66:e==="dragonflies"?20:void 0),targets:[],froms:[],hitDone:[],centre:this.headPos.clone(),angle:0};for(let o of this.move.panes)this.claimed.add(o);(e==="bird"||e==="sword")&&this.move.centre.copy(t.pos)}releaseMove(){if(this.move){for(let e of this.move.panes)this.claimed.delete(e);this.move=null,this.nextMoveAt=this.time+3.5+this.rng()*3}}updateMove(e,t){var o;let i=this.move;i.t+=e;let s=i.t;if(s>=i.dur){this.releaseMove();return}let n=ct.copy(t.pos).normalize().clone();if(i.name==="lances"){let a=fn.copy(this.headVel).normalize().clone(),l=Pl.copy(this.headPos).normalize().clone(),c=new x().crossVectors(l,a).normalize();i.panes.forEach((h,u)=>{let d=1.1+u*.26;if(s<d){let p=(u/Math.max(1,i.panes.length-1)-.5)*1.9,g=this.headPos.clone().addScaledVector(l,11+Math.sin(u*2.3)*2).addScaledVector(c,Math.sin(p)*13).addScaledVector(a,Math.cos(p)*4-2),v=Math.min(1,s/.9);ct.lerpVectors(this.homePos[h],g,v*v),this.writePane(h,ct,this.homeQuat[h]),i.targets.length<=u&&(i.targets.push(new x),i.hitDone.push(!1))}else if(s<d+.5){if(i.targets[u].lengthSq()===0){let g=t.pos.clone().normalize();Nt(g,"surface",i.targets[u]),i.targets[u].addScaledVector(g,.6),i.froms[u]=this.homePos[h].clone(),i.hitDone[u]=!1,i.targets[u+100]=t.pos.clone()}let p=(s-d)/.5;ct.lerpVectors(i.froms[u],i.targets[u],p*p),this.writePane(h,ct,this.homeQuat[h]),p>=.98&&!i.hitDone[u]&&(i.hitDone[u]=!0,t.pos.distanceTo(i.targets[u+100])<14&&this.hitPlayer(t,i.targets[u],16))}else if(s<d+1.6)this.writePane(h,i.targets[u],this.homeQuat[h]);else{let p=Math.min(1,(s-d-1.6)/.9);ct.lerpVectors(i.targets[u],this.homePos[h],p*p*(3-2*p)),this.writePane(h,ct,this.homeQuat[h])}});return}if(i.name==="wheels"){[0,1,2].map(l=>i.panes.filter((c,h)=>h%3===l)).forEach((l,c)=>{var f;let h=Math.min(1,Math.max(0,(s-c*.5)/5.2)),u=Math.sin(h*Math.PI),d=this.homePos[i.panes[c]]??this.headPos,p=(f=i.targets)[c]??(f[c]=t.pos.clone()),g=d.clone().lerp(p,u).addScaledVector(n,Math.sin(h*Math.PI*2)*3+2);h>.4&&h<.6&&!i.hitDone[c]&&g.distanceTo(t.pos)<10&&(this.hitPlayer(t,g,17),i.hitDone[c]=!0);let v=s*3.2+c*2.1;l.forEach((m,E)=>{let _=E/l.length*Math.PI*2+v,y=new x(Math.cos(_)*8.5,Math.sin(_)*8.5,0),R=new xe().setFromUnitVectors(new x(0,0,1),fn.copy(p).sub(d).normalize());y.applyQuaternion(R),ct.copy(g).add(y);let T=Math.max(0,(s-(i.dur-1.2))/1.2);ct.lerp(this.homePos[m],T*T),this.writePane(m,ct,this.homeQuat[m])})});return}if(i.name==="dragonflies"){i.panes.forEach((a,l)=>{let c=l/i.panes.length*Math.PI*2+s*.9,h=t.pos.clone().addScaledVector(n,3+Math.sin(s*1.7+l*2)*2.5).add(fn.set(Math.cos(c)*8,0,Math.sin(c)*8).applyQuaternion(new xe().setFromUnitVectors(new x(0,1,0),n))),u=1.2+l*.24,d=h;if(s>u&&s<u+.55){let g=Math.sin((s-u)/.55*Math.PI);d=h.clone().lerp(t.pos,g*.82),g>.9&&!i.hitDone[l]&&(i.hitDone[l]=!0,d.distanceTo(t.pos)<4.5&&this.hitPlayer(t,d,15))}let p=Math.max(0,(s-(i.dur-1.1))/1.1);d.lerp(this.homePos[a],p*p),this.writePane(a,d,this.homeQuat[a])});return}if(i.name==="cage"){let a=(o=i.targets)[0]??(o[0]=t.pos.clone()),l=Math.min(1,s/1.4),c=s<2.4?0:Math.min(1,(s-2.4)/1),h=s<4.2?0:Math.min(1,(s-4.2)/.5),u=(10-c*4)*(1+h*1.6);s>=3.4&&s<3.6&&!i.hitDone[0]&&(i.hitDone[0]=!0,t.pos.distanceTo(a)<7.5&&this.hitPlayer(t,a,22));let d=Math.PI*(3-Math.sqrt(5));i.panes.forEach((p,g)=>{let v=1-g/Math.max(1,i.panes.length-1)*2,f=Math.sqrt(Math.max(0,1-v*v)),m=d*g,E=new x(Math.cos(m)*f,v,Math.sin(m)*f).multiplyScalar(u).add(a),_=Math.max(0,(s-(i.dur-1.3))/1.3);ct.lerpVectors(this.homePos[p],E,Math.min(1,l+_*0)),ct.lerp(this.homePos[p],_*_),this.writePane(p,ct,this.homeQuat[p])});return}if(i.name==="bird"||i.name==="sword"){let a=i.name==="bird",l=s*.45,c,h;if(s<4.2){let p=fn.crossVectors(n,new x(1,0,0)).normalize();p.lengthSq()<.1&&p.set(1,0,0),c=t.pos.clone().addScaledVector(p,Math.cos(l)*68).addScaledVector(n,16+Math.sin(s*.8)*6).add(Pl.set(Math.sin(l)*68,0,0).applyQuaternion(new xe().setFromUnitVectors(new x(0,1,0),n))),h=new xe().setFromUnitVectors(new x(0,1,0),n)}else if(s<5.6){let p=(s-4.2)/1.4;c=i.centre.clone().lerp(t.pos,p*.35+.15),i.centre.lerp(t.pos,1-Math.exp(-e*1.4)),c.copy(i.centre),h=new xe().setFromUnitVectors(new x(0,1,0),n),!i.hitDone[0]&&c.distanceTo(t.pos)<(a?9:7)&&(i.hitDone[0]=!0,this.hitPlayer(t,c,20))}else c=i.centre.clone().addScaledVector(n,(s-5.6)*12),h=new xe().setFromUnitVectors(new x(0,1,0),n);let u=Math.min(1,s/1.3),d=Math.max(0,(s-(i.dur-1.6))/1.6);i.panes.forEach(p=>{let g=this.paneT[p],v;if(a)if(g<.14)v=new x(0,0,16-g*130);else{let f=(g-.14)/.86,m=p%2===0?1:-1;v=new x(m*(3+f*42),3.5*Math.sin(f*Math.PI*.55)-f*5,8-f*15)}else{let f=g;v=new x(Math.sin(p*12.9898)*.9,Math.cos(p*78.233)*.5,-50+f*100)}if(v.applyQuaternion(h).add(c),ct.lerpVectors(this.homePos[p],v,u),!a&&s>5.6&&s<6.8){let f=ct.clone().normalize(),m=new x;Nt(f,"surface",m),m.addScaledVector(f,.6).addScaledVector(Pl.set(Math.sin(p*12.9898),0,Math.cos(p*78.233)),2.5);let E=Math.min(1,(s-5.6)/.55);ct.lerp(m,E*E)}ct.lerp(this.homePos[p],d*d),this.writePane(p,ct,this.homeQuat[p])});return}}};var iT=["puddle","horse","bird","whale","cat"],sT=`
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,nT=`
  precision highp float;
  precision highp sampler3D;
  uniform sampler3D uTexA;
  uniform sampler3D uTexB;
  uniform vec3 uOrgA, uSizA, uOrgB, uSizB;
  uniform float uRngA, uRngB, uTopA, uTopB, uExtA, uExtB;
  uniform float uMelt, uRise, uHasB, uBlob, uShiver, uSettle, uTime, uThick, uPoolR, uSway;
  uniform vec4 uDrips[8];
  uniform vec4 uEyes[4];
  uniform float uEyeA, uEyeB;
  uniform vec3 uCam, uBoxMin, uBoxMax;
  uniform mat4 uPMV;
  uniform vec3 uLight, uLightCol, uSkyTop, uSkyHor, uEyeCol, uFogCol;
  uniform float uFogDensity;
  uniform float uSteps;
  varying vec3 vPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float vnoise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float smin(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }
  float smax(float a, float b, float k) { return -smin(-a, -b, k); }
  // The flowing front: ink fills (or drains) from the middle outward and
  // upward, so wing tips and tails are the last to arrive and the first to go.
  const float FRONT_K = 0.45;
  float grid(sampler3D t, vec3 o, vec3 s, float r, vec3 p) {
    vec3 uvw = (p - o) / s;
    float d = (texture(t, clamp(uvw, 0.0, 1.0)).r * 2.0 - 1.0) * r;
    vec3 e = max(abs(uvw - 0.5) - 0.5, 0.0) * s;
    return d + length(e);
  }

  // Breath and a sway from the feet up: every form, always, so the rising
  // form is already moving the same way when it becomes the held one.
  vec3 idleWarp(vec3 p) {
    vec3 q = p;
    q.x -= sin(uTime * 0.7) * uSway * p.y;
    q.z -= sin(uTime * 0.53 + 1.7) * uSway * 0.6 * p.y;
    q.y *= 1.0 + sin(uTime * 0.9) * 0.008;
    return q;
  }
  // The held / melting form.
  float formA(vec3 p) {
    float m = uMelt;
    vec3 q = idleWarp(p);
    if (uShiver > 0.001) {
      vec3 j = vec3(vnoise(p * 2.7 + uTime * 7.0), vnoise(p * 2.7 + 13.0 + uTime * 7.0), vnoise(p * 2.7 + 29.0 + uTime * 7.0)) - 0.5;
      q += j * uShiver * 0.09;
      q.y *= 1.0 + uShiver * 0.05;
    }
    float slump = 1.0;
    if (m > 0.001) {
      float base = 1.0 - smoothstep(0.0, 2.8, p.y);
      float spread = 1.0 + m * 0.85 * base;
      q.xz /= spread;
      slump = 1.0 + m * 1.5;
      q.y = q.y * slump + m * m * 0.5;
      q.y += m * vnoise(vec3(p.x * 1.1, uTime * 0.35, p.z * 1.1)) * 0.7;
    }
    float d = grid(uTexA, uOrgA, uSizA, uRngA, q) / slump - uThick;
    if (m > 0.001) {
      float level = mix(uTopA + 0.8 + FRONT_K * uExtA, -0.8, smoothstep(0.1, 1.0, m))
        + (vnoise(vec3(p.xz * 0.9, uTime * 0.5)) - 0.5) * 1.1 * m;
      d = smax(d, (p.y + FRONT_K * length(p.xz) - level) * 0.7, 0.35);
    }
    return d;
  }
  // The rising form.
  float formB(vec3 p) {
    float r = uRise;
    vec3 q = idleWarp(p);
    float stretch = 1.0 + (1.0 - r) * 1.5;
    q.y *= stretch;
    // Settle: a damped jelly wobble once it has risen.
    q.y *= 1.0 - uSettle * 0.06;
    q.xz *= 1.0 + uSettle * 0.03;
    float d = grid(uTexB, uOrgB, uSizB, uRngB, q) / stretch - uThick;
    float level = mix(-0.8, uTopB + 0.8 + FRONT_K * uExtB, smoothstep(0.0, 0.92, r))
      + (vnoise(vec3(p.xz * 0.8, uTime * 0.6)) - 0.5) * 0.9 * (1.0 - r);
    return smax(d, (p.y + FRONT_K * length(p.xz) - level) * 0.7, 0.35);
  }
  // The pool underfoot: a thin disc with slow rings, swelling to a mound.
  float pool(vec3 p) {
    float rr = length(p.xz);
    float ring = sin(rr * 4.5 - uTime * 1.4) * 0.012 * (1.0 - smoothstep(0.0, uPoolR, rr));
    // A lens of ink: flat top 6 cm up, a rounded rim like a fat drop.
    float disc = length(vec2(max(rr - (uPoolR - 0.3), 0.0), p.y + 0.16)) - 0.22 + ring;
    if (uBlob > 0.001) {
      float boil = (vnoise(p * 1.8 + vec3(0.0, -uTime * 1.6, 0.0)) - 0.5) * 0.5 * uBlob;
      float mound = length(p * vec3(1.0, 1.25, 1.0) - vec3(0.0, -1.4 + uBlob * 2.3, 0.0)) - (0.6 + uBlob * 1.35) + boil;
      disc = smin(disc, mound, 1.1);
    }
    return disc;
  }
  float map(vec3 p) {
    float d = pool(p);
    if (uMelt < 0.995) d = smin(d, formA(p), 0.45);
    if (uHasB > 0.5) d = smin(d, formB(p), 0.45);
    for (int i = 0; i < 8; i++) {
      if (uDrips[i].w > 0.0) d = smin(d, length(p - uDrips[i].xyz) - uDrips[i].w, 0.35);
    }
    d += (vnoise(p * 2.2 + vec3(0.0, uTime * 0.6, 0.0)) - 0.5) * 0.022;
    return d;
  }
  vec3 normalAt(vec3 p) {
    const vec2 k = vec2(1.0, -1.0);
    float e = 0.018;
    return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) + k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e));
  }
  vec2 boxHit(vec3 ro, vec3 rd) {
    vec3 inv = 1.0 / rd;
    vec3 t0 = (uBoxMin - ro) * inv, t1 = (uBoxMax - ro) * inv;
    vec3 tmin = min(t0, t1), tmax = max(t0, t1);
    return vec2(max(max(tmin.x, tmin.y), tmin.z), min(min(tmax.x, tmax.y), tmax.z));
  }

  void main() {
    vec3 ro = uCam;
    vec3 rd = normalize(vPos - uCam);
    vec2 tb = boxHit(ro, rd);
    if (tb.x > tb.y || tb.y < 0.0) discard;
    float t = max(tb.x, 0.0);
    bool hit = false;
    vec3 p;
    for (int i = 0; i < 96; i++) {
      if (float(i) >= uSteps) break;
      p = ro + rd * t;
      float d = map(p);
      if (d < 0.003 + t * 0.0012) { hit = true; break; }
      t += max(d * 0.8, 0.004);
      if (t > tb.y) break;
    }
    if (!hit) discard;

    vec3 n = normalAt(p);
    vec3 v = -rd;
    float nv = max(dot(n, v), 0.0);
    vec3 r = reflect(rd, n);
    float ndl = max(dot(n, uLight), 0.0);
    vec3 env = mix(uSkyHor, uSkyTop, smoothstep(-0.05, 0.55, r.y)) * 0.6;
    env *= mix(0.18, 1.0, smoothstep(-0.3, 0.02, r.y));
    float fres = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
    float rl = max(dot(r, uLight), 0.0);
    float spec = pow(rl, 220.0) * 5.0 + pow(rl, 28.0) * 0.22;
    vec3 col = vec3(0.010, 0.010, 0.016) * (0.3 + ndl);
    col += env * (0.07 + fres * 0.95);
    col += uLightCol * spec;
    col += vec3(0.13, 0.22, 0.19) * pow(1.0 - nv, 3.0) * 0.3;

    // Eyes: glowing points riding the surface.
    float glow = 0.0;
    for (int i = 0; i < 4; i++) {
      vec4 e = uEyes[i];
      if (e.w <= 0.0) continue;
      float vis = i < 2 ? uEyeA : uEyeB;
      if (vis <= 0.0) continue;
      float de = length(p - e.xyz) - (e.w + uThick + 0.05);
      glow += (1.0 - smoothstep(-0.03, 0.07, de)) * vis;
    }
    col = mix(col, uEyeCol * 1.6, clamp(glow, 0.0, 1.0));

    // Fog (FogExp2) to match the world.
    float fogF = 1.0 - exp(-uFogDensity * uFogDensity * t * t);
    col = mix(col, uFogCol, clamp(fogF, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    vec4 clip = uPMV * vec4(p, 1.0);
    gl_FragDepth = clamp(clip.z / clip.w * 0.5 + 0.5, 0.0, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;async function Hf(r="models/shapeshifter/ink/ink-sdf.bin.gz"){let e=await fetch(r);if(!e.ok)return null;let t=new Uint8Array(await e.arrayBuffer());if(t[0]===31&&t[1]===139){let l=globalThis.DecompressionStream;if(!l)return null;let c=new Blob([t]).stream().pipeThrough(new l("gzip"));t=new Uint8Array(await new Response(c).arrayBuffer())}if(String.fromCharCode(t[0],t[1],t[2],t[3])!=="INK1")return null;let s=new DataView(t.buffer,t.byteOffset).getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(8,8+s))),o=8+s,a=new Map;for(let l of iT){let c=n.forms[l];if(!c)return null;let h=t.slice(o+c.offset,o+c.offset+c.bytes),[u,d,p]=c.dims,g=new uo(h,u,d,p);g.format=tf,g.type=ef,g.minFilter=g.magFilter=$m,g.wrapS=g.wrapT=g.wrapR=Jm,g.unpackAlignment=1,g.generateMipmaps=!1,g.needsUpdate=!0;let v={name:l,tex:g,data:h,dims:[u,d,p],voxel:c.voxel,range:c.range,top:c.top,ext:Math.max(...[c.bmin[0],c.bmax[0]].flatMap(f=>[c.bmin[2],c.bmax[2]].map(m=>Math.hypot(f,m)))),origin:new x(c.origin[0]-c.voxel/2,c.origin[1]-c.voxel/2,c.origin[2]-c.voxel/2),size:new x(u*c.voxel,d*c.voxel,p*c.voxel),eyes:c.eyes.map(f=>new rt(f[0],f[1],f[2],f[3])),drips:[]};v.drips=oT(v,40),a.set(l,v)}return a}function rT(r,e,t,i){let[s,n,o]=r.dims,a=Math.round((e-r.origin.x)/r.voxel-.5),l=Math.round((t-r.origin.y)/r.voxel-.5),c=Math.round((i-r.origin.z)/r.voxel-.5);return a<0||l<0||c<0||a>=s||l>=n||c>=o?r.range:(r.data[(c*n+l)*s+a]/255*2-1)*r.range}function oT(r,e){let t=4242+r.dims[0],i=()=>(t=t*16807%2147483647,t/2147483647),s=[];for(let n=0;n<4e4&&s.length<e;n++){let o=r.origin.x+i()*r.size.x,a=r.origin.y+i()*r.size.y,l=r.origin.z+i()*r.size.z;a<r.top*.35||Math.abs(rT(r,o,a,l))<r.voxel*.8&&s.push(new x(o,a,l))}return s}var Oo={gather:.55,melt:1.7,rise:1.9,settle:.9},Lf=Oo.gather+Oo.melt+Oo.rise+Oo.settle,gn=r=>r<=0?0:r>=1?1:r*r*(3-2*r),Ul=class{constructor(e){S(this,"grids",e);S(this,"mesh");S(this,"mat");S(this,"current","puddle");S(this,"next",null);S(this,"t",0);S(this,"time",0);S(this,"drips",[]);S(this,"rnd",(()=>{let e=9137;return()=>(e=e*16807%2147483647,e/2147483647)})());S(this,"_inv",new he);S(this,"unit");S(this,"_lo",new x);S(this,"_hi",new x);S(this,"_v3",new x);S(this,"onFormReached",null);let t=new _i(1,1,1);this.unit=Float32Array.from(t.getAttribute("position").array);let i=new x(-3,-.5,-3),s=new x(3,1,3),n=e.get("puddle");this.mat=new at({vertexShader:sT,fragmentShader:nT,side:Pr,uniforms:{uTexA:{value:n.tex},uTexB:{value:n.tex},uOrgA:{value:n.origin.clone()},uSizA:{value:n.size.clone()},uOrgB:{value:n.origin.clone()},uSizB:{value:n.size.clone()},uRngA:{value:n.range},uRngB:{value:n.range},uTopA:{value:n.top},uTopB:{value:n.top},uExtA:{value:n.ext},uExtB:{value:n.ext},uMelt:{value:0},uRise:{value:0},uHasB:{value:0},uBlob:{value:0},uShiver:{value:0},uSettle:{value:0},uTime:{value:0},uThick:{value:.07},uPoolR:{value:2.4},uSway:{value:.012},uDrips:{value:Array.from({length:8},()=>new rt(0,0,0,0))},uEyes:{value:Array.from({length:4},()=>new rt(0,0,0,0))},uEyeA:{value:1},uEyeB:{value:0},uCam:{value:new x},uPMV:{value:new he},uBoxMin:{value:i.clone()},uBoxMax:{value:s.clone()},uLight:{value:new x(0,1,0)},uLightCol:{value:new I(12890352)},uSkyTop:{value:new I(1709112)},uSkyHor:{value:new I(8021192)},uEyeCol:{value:new I(9067775)},uFogCol:{value:new I(2761040)},uFogDensity:{value:18e-5},uSteps:{value:80}}}),this.mesh=new ce(t,this.mat),this.mesh.name="living-ink",this.mesh.onBeforeRender=(o,a,l)=>{let c=this.mat.uniforms;c.uPMV.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(this.mesh.matrixWorld),this._inv.copy(this.mesh.matrixWorld).invert(),c.uCam.value.setFromMatrixPosition(l.matrixWorld).applyMatrix4(this._inv)},this.mesh.renderOrder=1,this.setForm("puddle")}get form(){return this.current}get changing(){return this.next!==null}static get changeSeconds(){return Lf}setQuality(e){this.mat.uniforms.uSteps.value=e==="high"?80:e==="medium"?56:44}bind(e,t){let i=this.grids.get(t),s=this.mat.uniforms;s[`uTex${e}`].value=i.tex,s[`uOrg${e}`].value.copy(i.origin),s[`uSiz${e}`].value.copy(i.size),s[`uRng${e}`].value=i.range,s[`uTop${e}`].value=i.top,s[`uExt${e}`].value=i.ext;let n=s.uEyes.value,o=e==="A"?0:2;for(let a=0;a<2;a++){let l=i.eyes[a];l?n[o+a].copy(l):n[o+a].set(0,0,0,0)}}setForm(e){this.current=e,this.next=null,this.bind("A",e);let t=this.mat.uniforms;t.uMelt.value=0,t.uRise.value=0,t.uHasB.value=0,t.uBlob.value=0,t.uShiver.value=0,t.uSettle.value=0,t.uEyeA.value=1,t.uEyeB.value=0,t.uPoolR.value=e==="puddle"?2:2.4;for(let i of this.drips)i.life=0;this.fitBox()}change(e){e!==this.next&&(this.next&&this.setForm(this.next),e!==this.current&&(this.next=e,this.t=0,this.bind("B",e),this.fitBox()))}fitBox(){let e=this.grids.get(this.current),t=this.next?this.grids.get(this.next):null,i=this._lo,s=this._hi,n=t?4.4:this.current==="puddle"?2.3:2.7;i.set(-n,-.45,-n),s.set(n,t?3.2:.3,n);let o=t?1.85:1,a=t?.9:0;i.x=Math.min(i.x,e.origin.x*o-a),s.x=Math.max(s.x,(e.origin.x+e.size.x)*o+a),i.z=Math.min(i.z,e.origin.z*o-a),s.z=Math.max(s.z,(e.origin.z+e.size.z)*o+a),i.y=Math.min(i.y,e.origin.y),s.y=Math.max(s.y,e.origin.y+e.size.y),t&&(i.min(t.origin),s.max(this._v3.copy(t.origin).add(t.size))),i.addScalar(-.35),s.addScalar(.35),i.y=Math.max(i.y,-.6);let l=this.mat.uniforms;l.uBoxMin.value.copy(i),l.uBoxMax.value.copy(s);let c=this.mesh.geometry.getAttribute("position"),h=c.array;for(let u=0;u<h.length;u+=3)h[u]=(i.x+s.x)/2+this.unit[u]*(s.x-i.x),h[u+1]=(i.y+s.y)/2+this.unit[u+1]*(s.y-i.y),h[u+2]=(i.z+s.z)/2+this.unit[u+2]*(s.z-i.z);c.needsUpdate=!0,this.mesh.geometry.computeBoundingSphere(),this.mesh.geometry.computeBoundingBox()}spawnDrip(e,t){let i=this.drips.length<8?null:this.drips.find(a=>a.life<=0);if(!i&&this.drips.length>=8)return;let s=e.drips;if(!s.length)return;let n=s[Math.floor(this.rnd()*s.length)],o=i??{pos:new x,vel:new x,r:0,life:0};o.pos.set(n.x,n.y/t,n.z),o.vel.set((this.rnd()-.5)*1.2,-.4-this.rnd()*.8,(this.rnd()-.5)*1.2),o.r=.1+this.rnd()*.12,o.life=1,i||this.drips.push(o)}update(e,t,i,s){this.time+=e;let n=this.mat.uniforms;n.uTime.value=this.time,this.mesh.updateWorldMatrix(!0,!1),this._inv.copy(this.mesh.matrixWorld).invert(),n.uCam.value.copy(t).applyMatrix4(this._inv),n.uLight.value.copy(i).transformDirection(this._inv),n.uSkyTop.value.copy(s.top),n.uSkyHor.value.copy(s.hor),n.uFogCol.value.copy(s.fog),n.uLightCol.value.copy(s.light),n.uFogDensity.value=s.fogDensity;let o=1;if(this.next){this.t+=e;let{gather:l,melt:c,rise:h,settle:u}=Oo,d=this.t,p=this.current==="puddle",g=this.next==="puddle";n.uShiver.value=gn(d/l)*(1-gn((d-l)/.4));let v=gn((d-l)/c);n.uMelt.value=p?Math.min(1,v*1.3):v,o=1+v*1.5,n.uEyeA.value=1-gn((d-l)/(c*.35));let f=l+c*.8,m=gn((d-f)/h);n.uHasB.value=d>f-.05?1:0,n.uRise.value=m,n.uEyeB.value=gn((d-f-h*.7)/(h*.3));let E=gn((d-l-c*.35)/(c*.6)),_=gn((d-f)/(h*.85));n.uBlob.value=(g||p?.75:1)*E*(1-_);let y=(p?2:2.4)+((g?2:2.4)-(p?2:2.4))*m;n.uPoolR.value=y+1.5*Math.max(E*(1-_),0);let R=d-f-h;if(n.uSettle.value=R>0?Math.sin(R*9)*Math.exp(-R*3.5):0,!p&&d>l&&d<l+c*.85&&this.rnd()<e*9&&this.spawnDrip(this.grids.get(this.current),o),d>=Lf){let T=this.next;this.setForm(T),this.onFormReached?.(T)}}let a=n.uDrips.value;for(let l=0;l<8;l++){let c=this.drips[l];if(!c||c.life<=0){a[l].w=0;continue}c.vel.y-=6.5*e,c.vel.multiplyScalar(Math.exp(-e*.6)),c.pos.addScaledVector(c.vel,e),c.pos.y<.15&&(c.pos.y=.15,c.life-=e*2.2,c.vel.set(0,0,0)),c.pos.clamp(this._lo,this._hi),a[l].set(c.pos.x,c.pos.y,c.pos.z,c.r*Math.min(1,c.life*1.5))}}};var Vs=["horse","bird","whale","cat"];function aT(r){return`models/shapeshifter/forms/${r}.glb`}function lT(r,e){return`models/shapeshifter/transitions/${r}_to_${e}.glb`}var Df=95,Td=140,Md=.45,wd=.8,cT={puddle:0,horse:.75,bird:.35,whale:1,cat:1.4},bd=r=>Math.atan2(Math.sin(r),Math.cos(r)),zo={uMeltAmt:{value:0},uInkTime:{value:0},uToCreature:{value:new he},uFromCreature:{value:new he}},Vo=new ft({color:526350,roughness:.07,metalness:0,clearcoat:1,clearcoatRoughness:.04,sheen:.5,sheenColor:new I(3758158),envMapIntensity:1.1});Vo.onBeforeCompile=r=>{Object.assign(r.uniforms,zo),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uMeltAmt;
uniform float uInkTime;
uniform mat4 uToCreature;
uniform mat4 uFromCreature;
float inkHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float inkNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(inkHash(i), inkHash(i + vec2(1, 0)), f.x), mix(inkHash(i + vec2(0, 1)), inkHash(i + vec2(1, 1)), f.x), f.y);
}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 inkWorld = modelMatrix * mvPosition;
if (uMeltAmt > 0.0005) {
  vec3 c = (uToCreature * inkWorld).xyz;
  float h = max(c.y, 0.0);
  float streak = inkNoise(c.xz * 1.7 + vec2(0.0, uInkTime * 0.2));
  c.y -= uMeltAmt * (h * 0.32 + streak * 0.55 * smoothstep(0.2, 2.0, h));
  float foot = 1.0 - smoothstep(0.0, 1.8, c.y);
  c.xz *= 1.0 + uMeltAmt * 0.35 * foot;
  c.y = max(c.y, 0.02);
  inkWorld = uFromCreature * vec4(c, 1.0);
}
mvPosition = viewMatrix * inkWorld;
gl_Position = projectionMatrix * mvPosition;`)};Vo.customProgramCacheKey=()=>"ink-melt";var hT=new Ie({color:1313316,roughness:.2,emissive:6963156,emissiveIntensity:.7}),Ff=/eye|glint|pupil/i;function Uf(r,e){r.traverse(t=>{let i=t;i.isMesh&&(i.frustumCulled=e,Ff.test(i.name)?i.material=hT:i.material=Vo)})}function Nf(r,e,t){let i=[];if(r.traverse(o=>{o!==r&&e.test(o.name)&&o.parent&&!o.parent.isPivot&&i.push(o)}),!i.length)return null;let s=i[0].parent,n=new Re;n.isPivot=!0,n.name="pivot:"+e.source,n.position.copy(t),s.add(n);for(let o of i)o.parent&&(o.parent.remove(o),o.position.sub(t),n.add(o));return n}function uT(r,e){let t=e.children[0]??e,i=(c,h,u)=>new x(c,h,u),s=(c,h)=>Nf(t,c,h),n=[],o=[],a=(c,h,u=0)=>c&&o.push(c)&&n.push((d,p,g,v)=>{let f=Math.max(-h,Math.min(h,Math.atan2(-g.z,g.x)))*v;c.rotation.y+=(f-c.rotation.y)*Math.min(1,p*3),c.rotation.z=u*Math.sin(d*.7)*v}),l=(c,h,u,d,p=0)=>c&&o.push(c)&&n.push((g,v,f,m)=>{c.rotation[h]=Math.sin(g*d+p)*u*m});switch(r){case"horse":a(s(/^(Head|Ear-?1|Eye\w*|Muzzle|Nostril-?1)$/,i(2.76,3.42,0)),.45,.05),l(s(/^Tail\d$/,i(-2.1,2.15,0)),"y",.22,1.3),l(s(/^WingL/,i(.97,2.45,-.2)),"x",.07,.8),l(s(/^WingR/,i(.97,2.45,.2)),"x",-.07,.8),l(s(/^Mane\d$/,i(2.2,2.9,0)),"z",.03,1.7);break;case"bird":a(s(/^(Head|BeakUpper|BeakLower|Brow-?1|Eye\w*)$/,i(2.66,3.5,0)),.6,.08),l(s(/^WingL/,i(.2,2.95,-.25)),"x",.09,.7),l(s(/^WingR/,i(.2,2.95,.25)),"x",-.09,.7),l(s(/^TailF\d$/,i(-2.35,2.95,0)),"y",.12,1.1);break;case"whale":l(s(/^Fluke-?1$/,i(-6.7,2.85,0)),"z",.12,.9),l(s(/^PecFin-1$/,i(1.65,1.75,1.53)),"x",.1,.8),l(s(/^PecFin1$/,i(1.65,1.75,-1.53)),"x",-.1,.8),l(s(/^(Jaw|ToothL[-\w]*)$/,i(3.03,2.2,0)),"z",.04,.5);break;case"cat":a(s(/^(Head|Ear-?1|Eye\w*|Muzzle|Nose|Nostril-?1|Fang-?1|TearMark-?1|Whisker[-\w]*)$/,i(2.1,2,0)),.5,.06),l(s(/^(Tail|TailTip)$/,i(-1.92,1.45,0)),"y",.3,1.6);break;case"puddle":{t.updateMatrixWorld(!0);let c=new he().copy(t.matrixWorld).invert(),h=[];t.traverse(d=>{/^(Ripple|Bubble)\d$/.test(d.name)&&h.push(d)});let u=[];for(let d of h){let p=new Hi().setFromObject(d).getCenter(new x).applyMatrix4(c),g=Nf(t,new RegExp(`^${d.name}$`),p);g&&(o.push(g),u.push({o:g,ph:u.length*1.7,kind:d.name.startsWith("Ripple")?"ripple":"bubble"}))}n.push((d,p,g,v)=>{for(let f of u)f.kind==="ripple"?f.o.scale.setScalar(1+Math.sin(d*.9+f.ph)*.035*v):f.o.scale.setScalar(1+Math.sin(d*.7+f.ph)*.15*v)});break}}return{animate:(c,h,u,d)=>{for(let p of n)p(c,h,u,d)},reset:()=>{for(let c of o)c.rotation.set(0,0,0),c.scale.set(1,1,1)}}}function dT(r){let e=r.children[0]??r;e.updateMatrixWorld(!0);let t=new he().copy(e.matrixWorld).invert(),i=[];if(e.traverse(o=>{let a=o;if(!(!a.isMesh||Ff.test(a.name))){for(let l=a.parent;l&&l!==e;l=l.parent)if(l.isPivot)return;i.push(a)}}),i.length<2)return;let s=i.map(o=>{let a=o.geometry.clone();for(let l of Object.keys(a.attributes))l!=="position"&&l!=="normal"&&a.deleteAttribute(l);return a.applyMatrix4(new he().multiplyMatrices(t,o.matrixWorld)),a}),n=new ce(ko(s),Vo);n.name="still-pieces";for(let o of i)o.parent?.remove(o);e.add(n)}var Nl=class r{constructor(){S(this,"group",new Re);S(this,"idle",new Re);S(this,"loader",new is);S(this,"forms",new Map);S(this,"transitions",new Map);S(this,"loading",new Map);S(this,"prefetchChain",Promise.resolve());S(this,"prefetched",new Set);S(this,"current","puddle");S(this,"currentObj",null);S(this,"state","dormant");S(this,"holdTimer",0);S(this,"changeElapsed",0);S(this,"changeDuration",0);S(this,"gatherTimer",0);S(this,"settleTimer",0);S(this,"pendingTo",null);S(this,"rng",Wi(1357));S(this,"time",0);S(this,"enso");S(this,"ensoMat");S(this,"ensoTarget",0);S(this,"drops",[]);S(this,"poolPos",new x);S(this,"ink",null);S(this,"mode","clips");S(this,"quality","high");S(this,"yaw",0);S(this,"side",1);S(this,"rigAmp",0);S(this,"dtFar",1/60);S(this,"dtNear",1/60);S(this,"nearTime",0);S(this,"inkTooSlow",!1);S(this,"costWatch",!0);S(this,"_look",new x);S(this,"_m",new he);S(this,"_sky",{top:new I(1709112),hor:new I(8021192),fog:new I(2761040),fogDensity:18e-5,light:new I(12890352)});let e=Te[4];Nt(e.dir,"surface",this.poolPos),this.group.position.copy(this.poolPos),this.group.quaternion.copy(fs(e.dir,2.1)),this.group.add(this.idle),this.ensoMat=new nt({color:657938,transparent:!0,opacity:0,depthWrite:!1}),this.enso=new ce(new Us(3.6,4.35,48,1,.35,Math.PI*1.72),this.ensoMat),this.enso.rotation.x=-Math.PI/2,this.enso.position.y=.06,this.group.add(this.enso);let t=new Ut(.32,10,8);for(let i=0;i<30;i++){let s=new ce(t,Vo);s.visible=!1,this.idle.add(s),this.drops.push({mesh:s,vel:new x,state:"idle",timer:0})}}static async load(){let e=new r;await e.loadForm("puddle"),e.showForm("puddle");for(let t of Vs)e.loadForm(t);return Hf().then(t=>{t&&(e.ink=new Ul(t),e.ink.setQuality(e.quality),e.ink.mesh.visible=!1,e.idle.add(e.ink.mesh),e.ink.onFormReached=i=>e.inkReached(i),e.applyMode())}).catch(()=>{}),e}setQuality(e){this.quality=e,this.ink?.setQuality(e),this.applyMode()}applyMode(){let e=this.ink&&this.quality!=="low"&&!this.inkTooSlow?"ink":"clips";if(e===this.mode&&(e==="clips"||this.ink?.mesh.visible))return;let t=this.pendingTo??this.current;for(let i of this.transitions.values())i.scene.visible=!1;for(let i of this.forms.values())i.scene.visible=!1;if(this.pendingTo=null,(this.state==="changing"||this.state==="gathering"||this.state==="waiting")&&this.enterHold(t),this.mode=e,e==="ink"&&this.ink){this.ink.setForm(t),this.ink.mesh.visible=!0,this.currentObj=null;for(let i of this.drops)i.state="idle",i.mesh.visible=!1}else this.ink&&(this.ink.mesh.visible=!1),this.showForm(t),this.prefetchFrom(t);this.current=t}async loadForm(e){if(this.forms.has(e))return;let t=await this.loader.loadAsync(aT(e));Uf(t.scene,!0);let i=uT(e,t.scene);dT(t.scene),t.scene.visible=!1,this.forms.set(e,{scene:t.scene,rig:i}),this.idle.add(t.scene),e===this.current&&this.mode==="clips"&&this.state!=="changing"&&this.showForm(e)}ensureTransition(e,t){let i=`${e}_to_${t}`;return this.transitions.has(i)?Promise.resolve():(this.loading.has(i)||this.loading.set(i,(async()=>{let s=await this.loader.loadAsync(lT(e,t));Uf(s.scene,!0),s.scene.traverse(l=>{let c=l.isMesh?l.geometry:null;c&&(c.boundingSphere||c.computeBoundingSphere(),c.boundingSphere&&(c.boundingSphere.radius+=1))}),s.scene.visible=!1,this.idle.add(s.scene);let n=new hn(s.scene),o=[],a=0;for(let l of s.animations){let c=n.clipAction(l);c.setLoop(Io,1),c.clampWhenFinished=!0,c.timeScale=.6,a=Math.max(a,l.duration/.6),o.push(c)}this.transitions.set(i,{scene:s.scene,mixer:n,actions:o,duration:a})})()),this.loading.get(i))}prefetchFrom(e){if(this.mode!=="clips"||this.prefetched.has(e))return;this.prefetched.add(e);let t=[...Vs.filter(i=>i!==e),...e!=="puddle"?["puddle"]:[]];for(let i of t)this.prefetchChain=this.prefetchChain.then(()=>this.ensureTransition(e,i)).catch(()=>{})}showForm(e){this.currentObj&&(this.currentObj.visible=!1);let t=this.forms.get(e);t&&this.mode==="clips"&&(t.rig.reset(),this.rigAmp=0,t.scene.visible=!0,this.currentObj=t.scene),this.current=e}enterHold(e){if(this.current=e,this.ensoTarget=.8,this.prefetchFrom(e),e==="puddle"){this.state="dormant";return}this.state="holding",this.holdTimer=11+this.rng()*7}inkReached(e){this.pendingTo=null,this.enterHold(e)}beginChange(e){let t=this.current;if(t!==e){if(this.pendingTo=e,this.mode==="ink"&&this.ink){this.ink.change(e),this.state="changing";return}this.state="gathering",this.gatherTimer=Md,this.ensureTransition(t,e).catch(()=>{})}}startClip(){let e=this.current,t=this.pendingTo,i=this.transitions.get(`${e}_to_${t}`);if(!i){let s=this.loading.get(`${e}_to_${t}`);this.state="waiting",(s??Promise.reject()).then(()=>{this.state==="waiting"&&this.pendingTo===t&&this.startClip()},()=>{this.state==="waiting"&&this.pendingTo===t&&(this.showForm(t),this.pendingTo=null,this.settleTimer=wd,this.enterHold(t))});return}this.forms.get(e)?.rig.reset(),this.currentObj&&(this.currentObj.visible=!1),i.scene.visible=!0,this.currentObj=i.scene;for(let s of i.actions)s.stop(),s.reset(),s.play();this.changeElapsed=0,this.changeDuration=i.duration,this.state="changing",this.burstDrops()}burstDrops(){for(let e of this.drops){let t=this.rng()*Math.PI*2,i=1+this.rng()*3.4;e.mesh.position.set(Math.cos(t)*i*.4,.4+this.rng()*1.6,Math.sin(t)*i*.4),e.vel.set(Math.cos(t)*(2+this.rng()*3),1+this.rng()*2,Math.sin(t)*(2+this.rng()*3)),e.state="out",e.timer=0,e.mesh.visible=!0,e.mesh.scale.setScalar(.01)}}updateDrops(e){let t=new x(0,1,0);for(let i of this.drops)if(i.state!=="idle")if(i.timer+=e,i.state==="out"){i.vel.y-=7.5*e,i.mesh.position.addScaledVector(i.vel,e);let s=i.vel.length(),n=Math.min(1,i.timer/.15);i.mesh.quaternion.setFromUnitVectors(t,this._look.copy(i.vel).normalize()),i.mesh.scale.set(.8*n,(.7+s*.12)*n,.8*n),i.mesh.position.y<=.1&&(i.mesh.position.y=.1,i.state="splat",i.timer=0,i.mesh.quaternion.identity())}else if(i.state==="splat"){let s=Math.min(1,i.timer/.3);i.mesh.scale.set(.8+s*.9,.7-s*.45,.8+s*.9),s>=1&&(i.state="home",i.timer=0)}else{let s=this._look.set(0,.1,0).sub(i.mesh.position);s.y=0;let n=s.length(),o=Math.min(8.7,Math.max(2.2,n*1.4));n>.001&&i.mesh.position.addScaledVector(s.normalize(),Math.min(n,o*e));let a=Math.min(1,n/1);i.mesh.scale.set(1.7*a,.25*a,1.7*a),n<.05&&(i.state="idle",i.mesh.visible=!1)}}update(e,t,i){this.time+=e;let s=t.distanceTo(this.poolPos);if(this.mode==="clips"&&this.updateDrops(e),this.ensoTarget>0?(this.ensoMat.opacity=Math.min(this.ensoTarget,this.ensoMat.opacity+e*2.2),this.ensoMat.opacity>=this.ensoTarget&&(this.ensoTarget=0)):this.ensoMat.opacity>0&&(this.ensoMat.opacity=Math.max(0,this.ensoMat.opacity-e*.13)),this.group.updateMatrixWorld(!0),this._m.copy(this.group.matrixWorld).invert(),this._look.copy(t).applyMatrix4(this._m),(this.state!=="dormant"||this.current!=="puddle")&&s<Td*1.5){let l=Math.atan2(-this._look.z,this._look.x),c=cT[this.pendingTo??this.current];Math.abs(bd(l-c*this.side-this.yaw))+.5<Math.abs(bd(l+c*this.side-this.yaw))&&(this.side=-this.side);let h=bd(l+c*this.side-this.yaw);this.yaw+=Math.max(-.25*e,Math.min(.25*e,h*1.6*e))}this.idle.rotation.y=this.yaw,this.idle.position.y=this.mode==="clips"&&this.current!=="puddle"?Math.sin(this.time*.9)*.08:0;let o=1,a=1;if(this.mode==="clips")if(this.state==="gathering"){let l=1-this.gatherTimer/Md;a=1-.05*l+Math.sin(this.time*38)*.012*l,o=1+.03*l}else if(this.settleTimer>0){this.settleTimer=Math.max(0,this.settleTimer-e);let l=wd-this.settleTimer,c=Math.sin(l*11)*Math.exp(-l*4.5)*.06;a=1+c,o=1-c*.5}else(this.state==="holding"||this.state==="waiting"||this.state==="dormant")&&(a=1+Math.sin(this.time*.8)*.006);if(this.idle.scale.set(o,a,o),this.mode==="clips"&&this.state!=="changing"){let l=this.state==="gathering"||this.state==="waiting";this.rigAmp=l?Math.max(0,this.rigAmp-e/Md):Math.min(1,this.rigAmp+e/1.2);let c=this._look.clone().applyAxisAngle(new x(0,1,0),-this.yaw);this.forms.get(this.current)?.rig.animate(this.time,e,c,this.rigAmp)}switch(zo.uInkTime.value=this.time,zo.uToCreature.value.copy(this._m),zo.uFromCreature.value.copy(this.group.matrixWorld),zo.uMeltAmt.value=this.mode==="clips"&&this.state==="changing"&&this.changeDuration>0?Math.pow(Math.sin(Math.PI*Math.min(1,this.changeElapsed/this.changeDuration)),.8)*.85:0,this.mode==="ink"&&this.ink&&i&&(i.sky&&Object.assign(this._sky,i.sky),this.ink.update(e,i.camera.position,i.lightDir,this._sky),this.watchCost(e,i.camera.position.distanceTo(this.poolPos))),this.state){case"dormant":if(s<Df){let l=Vs[Math.floor(this.rng()*Vs.length)];this.beginChange(l)}else s<Df*5&&this.prefetchFrom("puddle");break;case"gathering":this.gatherTimer-=e,this.gatherTimer<=0&&this.startClip();break;case"waiting":break;case"changing":{if(this.mode==="ink")break;this.changeElapsed+=e;let l=`${this.current}_to_${this.pendingTo}`,c=this.transitions.get(l);if(c&&c.mixer.update(e),this.changeElapsed>=this.changeDuration&&this.pendingTo){let h=this.pendingTo;c&&(c.scene.visible=!1),this.showForm(h),this.pendingTo=null,this.settleTimer=wd,this.enterHold(h)}break}case"holding":{if(this.holdTimer-=e,s>Td&&this.current!=="puddle"&&(this.holdTimer=Math.min(this.holdTimer,2.5)),this.holdTimer<=0)if(s>Td||this.current==="puddle")this.current!=="puddle"?this.beginChange("puddle"):this.state="dormant";else{let l=Vs[Math.floor(this.rng()*Vs.length)];l===this.current&&(l=Vs[(Vs.indexOf(l)+1)%Vs.length]),this.beginChange(l)}break}}}watchCost(e,t){this.inkTooSlow||!this.costWatch||(t>160?(this.dtFar+=(e-this.dtFar)*Math.min(1,e/2),this.nearTime=0):t<45&&(this.dtNear+=(e-this.dtNear)*Math.min(1,e/1.5),this.nearTime+=e,this.nearTime>4&&this.dtNear>1/40&&this.dtNear>this.dtFar*1.4&&(this.inkTooSlow=!0,this.applyMode())))}get status(){return{mode:this.mode,state:this.state,form:this.current,to:this.pendingTo}}};var pT=.5,Fl=class r{constructor(){S(this,"group",new Re);S(this,"mixer",null);S(this,"centreDir");S(this,"angle",0);S(this,"orbitRadius",135);S(this,"orbitHeight",17);S(this,"speed",9);S(this,"time",0);let e=Te[2],t=fl[1];this.centreDir=Af(e.dir,e.east,e.north,t.u,t.v)}static async load(){let e=new r,t=await new is().loadAsync("models/pink-smoke-fish.glb"),i=t.scene;if(i.traverse(s=>{let n=s;if(!n.isMesh)return;n.frustumCulled=!1;let o=Array.isArray(n.material)?n.material:[n.material];for(let a of o){let l=a;l.transparent=!0,l.opacity=(l.opacity??1)*pT,l.depthWrite=!1,"envMapIntensity"in l&&(l.envMapIntensity*=.7)}}),i.scale.setScalar(2.2),e.group.add(i),t.animations.length){e.mixer=new hn(i);let s=e.mixer.clipAction(t.animations[0]);s.setLoop(hl,1/0),s.play()}return e}posAt(e,t){let i=this.centreDir,s=Math.abs(i.y)>.9?new x(1,0,0):new x(0,1,0),n=new x().crossVectors(i,s).normalize(),o=new x().crossVectors(i,n).normalize(),a=this.orbitRadius/Ae;return t.copy(i).multiplyScalar(Math.cos(a)).addScaledVector(n,Math.sin(a)*Math.cos(e)).addScaledVector(o,Math.sin(a)*Math.sin(e)).normalize().multiplyScalar(Ae+this.orbitHeight+Math.sin(this.time*.45)*1.6),t}update(e){this.time+=e,this.angle+=this.speed/this.orbitRadius*e;let t=this.posAt(this.angle,new x),i=this.posAt(this.angle+.02,new x),s=t.clone().normalize(),n=i.sub(t).normalize();this.group.position.copy(t),this.group.quaternion.copy(Rf(s,n)),this.mixer?.update(e)}};var gt=100,Sd=3.2,mT=8.5,kf=2.6,Go=(r,e,t)=>new x(r,e,t);function Fn(r,e,t){return[r,t-12,-e]}function kn(r,e,t){return[r,t,-e]}function fT(r,e,t){let i=new Float32Array(gt*3),s=new Float32Array(gt*3),n=o=>{let a=o(),l=o(),c=2*Math.PI*a,h=Math.acos(2*l-1),u=11*Math.cbrt(o()),d=[u*Math.sin(h)*Math.cos(c)*1.25,u*Math.sin(h)*Math.sin(c)*.75,12+u*Math.cos(h)*.48],p=Go(o()*2-1,o()*2-1,o()*1.2-.6).normalize();return{p:d,d:[p.x,p.y,p.z]}};for(let o=0;o<gt;o++){let a=n(r),l=n(e),c=a.p[0]+(l.p[0]-a.p[0])*t,h=a.p[1]+(l.p[1]-a.p[1])*t,u=a.p[2]+(l.p[2]-a.p[2])*t,[d,p,g]=Fn(c,h,u);i.set([d,p,g],o*3);let v=Go(a.d[0]+(l.d[0]-a.d[0])*t,a.d[1]+(l.d[1]-a.d[1])*t,a.d[2]+(l.d[2]-a.d[2])*t).normalize(),[f,m,E]=kn(v.x,v.y,v.z);s.set([f,m,E],o*3)}return{pos:i,dir:s}}function gT(){let r=new Float32Array(gt*3),e=new Float32Array(gt*3),t=Math.PI*(3-Math.sqrt(5));for(let i=0;i<gt;i++){let s=1-i/Math.max(1,gt-1)*2,n=Math.sqrt(Math.max(0,1-s*s)),o=t*i,a=[Math.cos(o)*n,Math.sin(o)*n,s],[l,c,h]=Fn(a[0]*7,a[1]*7,12+a[2]*7);r.set([l,c,h],i*3);let[u,d,p]=kn(a[0],a[1],a[2]);e.set([u,d,p],i*3)}return{pos:r,dir:e}}function vT(){let r=new Float32Array(gt*3),e=new Float32Array(gt*3),t=0,i=Math.floor(gt/2),s=10,n=5;for(let o of[-1,1])for(let a=0;a<i;a++,t++){let l=a%s,c=Math.floor(a/s),h=l/(s-1),u=Wi(500+o*100+a),d=(u()*2-1)*.35,p=(u()*2-1)*.35,g=(u()*2-1)*.35,v=o*(1.6+h*16.5)+d,f=12+2.8*Math.sin(h*Math.PI*.55)-c*(.85+h*1.55)+g,m=c*.55+h*1.2+p,[E,_,y]=Fn(v,m,f);r.set([E,_,y],t*3);let R=Go(o*(.75+.35*h),.12,-.55-.12*c).normalize(),[T,C,P]=kn(R.x,R.y,R.z);e.set([T,C,P],t*3)}for(;t<gt;){let[o,a,l]=Fn(0,0,11);r.set([o,a,l],t*3);let[c,h,u]=kn(0,0,-1);e.set([c,h,u],t*3),t++}return{pos:r,dir:e}}function ET(){let r=new Float32Array(gt*3),e=new Float32Array(gt*3),t=Wi(23*7919);for(let i=0;i<gt;i++){let s=(i+.5)/gt,n=-11+26*s,o=4.8*(1-s)+.15,a=12+(t()*2-1)*o,l=(t()*2-1)*.8*(1-s*.4),[c,h,u]=Fn(n,l,a);r.set([c,h,u],i*3);let[d,p,g]=kn(1,0,0);e.set([d,p,g],i*3)}return{pos:r,dir:e}}function yT(r){let e=new Float32Array(gt*3),t=new Float32Array(gt*3);for(let i=0;i<gt;i++){let s=i/gt,n=r+s*2*2*Math.PI,o=3.5+5.5*s,a=Math.cos(n)*o,l=Math.sin(n)*1.6,c=12+Math.sin(n)*o,[h,u,d]=Fn(a,l,c);e.set([h,u,d],i*3);let p=Go(-Math.sin(n),.25,Math.cos(n)).normalize(),[g,v,f]=kn(p.x,p.y,p.z);t.set([g,v,f],i*3)}return{pos:e,dir:t}}function xT(){let r=new Float32Array(gt*3),e=new Float32Array(gt*3),t=Math.PI*(3-Math.sqrt(5)),i=8.5,s=-25*Math.PI/180;for(let n=0;n<gt;n++){let o=i*Math.sqrt((n+.5)/gt),a=t*n,l=Math.cos(a)*o,c=12+Math.sin(a)*o*.92,u=-(2.4*(1-(o/i)**2)),d=u,p=c-12;u=d*Math.cos(s)-p*Math.sin(s),c=12+d*Math.sin(s)+p*Math.cos(s);let[g,v,f]=Fn(l,u,c);r.set([g,v,f],n*3);let m=Go(l*.014,-1,(c-12)*.014).normalize(),[E,_,y]=kn(m.x,m.y,m.z);e.set([E,_,y],n*3)}return{pos:r,dir:e}}var Rd=["cloud","sphere","wing","spear","vortex","shield"];function Of(r,e,t){switch(r){case"cloud":return fT(Wi(11*7919),Wi(1011*7919),t);case"sphere":return gT();case"wing":return vT();case"spear":return ET();case"vortex":return yT(e);case"shield":return xT()}}function _T(r){r.updateMatrixWorld(!0);let e=null;if(r.traverse(f=>{!e&&f.isMesh&&(e=f)}),!e)throw new Error("shard-single.glb has no mesh");let t=e,i=t.geometry.clone().applyMatrix4(t.matrixWorld);i.computeBoundingBox();let s=i.boundingBox,n=new x;s.getSize(n);let o=n.y>=n.x&&n.y>=n.z?"y":n.x>=n.z?"x":"z",a=i.getAttribute("position"),l=s.min[o],c=s.max[o],h=(f,m)=>{let E=0,_=0;for(let y=0;y<a.count;y++){let R=a.getComponent(y,o==="x"?0:o==="y"?1:2);if(R>=f&&R<=m){let T=new x().fromBufferAttribute(a,y),C=o==="x"?[T.y,T.z]:o==="y"?[T.x,T.z]:[T.x,T.y];E+=Math.hypot(C[0],C[1]),_++}}return _?E/_:0},u=c-l,d=h(c-u*.12,c)<=h(l,l+u*.12),p=new x(o==="x"?1:0,o==="y"?1:0,o==="z"?1:0);d||p.negate();let g=new xe().setFromUnitVectors(p,new x(0,1,0));i.applyQuaternion(g),i.computeBoundingBox();let v=new x;return i.boundingBox.getCenter(v),i.translate(-v.x,-v.y,-v.z),i}var zf=new x,Bo=new x,Vf=new xe,Bf=new he,Gf=new x,TT=new x(0,1,0),kl=class r{constructor(){S(this,"group",new Re);S(this,"mesh");S(this,"curPos",[]);S(this,"curQuat",[]);S(this,"sizes",new Float32Array(gt));S(this,"formIdx",0);S(this,"cycleT",0);S(this,"spin",0);S(this,"time",0);let e=Te[3],t=new x;Nt(e.dir,"surface",t),this.group.position.copy(t).addScaledVector(e.dir,52),this.group.quaternion.copy(fs(e.dir,.6));let i=Of("cloud",0,0),s=Wi(60606);for(let n=0;n<gt;n++)this.curPos.push(new x(i.pos[n*3],i.pos[n*3+1],i.pos[n*3+2]).multiplyScalar(Sd)),this.curQuat.push(new xe),this.sizes[n]=.8+s()*.5}static async load(){let e=new r,t=await new is().loadAsync("models/shard-single.glb"),i=_T(t.scene),s=new ft({color:657934,metalness:.85,roughness:.07,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3});return e.mesh=new Rt(i,s,gt),e.mesh.frustumCulled=!1,e.mesh.instanceMatrix.setUsage(Ir),e.group.add(e.mesh),e}get formationName(){return Rd[this.formIdx]}update(e,t){this.time+=e,this.cycleT+=e,this.cycleT>mT+kf&&(this.formIdx=(this.formIdx+1)%Rd.length,this.cycleT=0);let i=Rd[this.formIdx];i==="vortex"&&(this.spin+=e*.55);let s=.5+.5*Math.sin(this.time*.11),n=Of(i,this.spin,s),o=t.distanceTo(this.group.position)>2600;if(this.group.visible=!o,o)return;let a=this.cycleT<kf,l=1-Math.exp(-e*(a?1.6:3.2)),c=1-Math.exp(-e*(a?1.9:3.6));for(let h=0;h<gt;h++){zf.set(n.pos[h*3],n.pos[h*3+1],n.pos[h*3+2]).multiplyScalar(Sd),this.curPos[h].lerp(zf,l),Bo.set(n.dir[h*3],n.dir[h*3+1],n.dir[h*3+2]),Bo.lengthSq()<.01&&Bo.set(0,1,0),Bo.normalize(),Vf.setFromUnitVectors(TT,Bo),this.curQuat[h].slerp(Vf,c);let u=Sd*this.sizes[h];Gf.set(u,u,u),Bf.compose(this.curPos[h],this.curQuat[h],Gf),this.mesh.setMatrixAt(h,Bf)}this.mesh.instanceMatrix.needsUpdate=!0}};var Wo=4,MT=5,wT=75,Xo=14,bT=.85,Ad=47,Wf=new x,ST=new x,Xf=new xe,Cd=new he,jf=new x,RT=new x(0,0,1),Ol=class{constructor(e){S(this,"vipers",[]);S(this,"lastCastAt",-1/0);S(this,"mesh",null);S(this,"burst",null);if(e){let t=new di(.5,0);t.scale(.62,.62,1.7);let i=new Ie({roughness:.35,metalness:.1,envMapIntensity:.9});this.mesh=new Rt(t,i,Wo*Xo),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ir);let s=new I(11542056),n=new I(2755858),o=new I;for(let u=0;u<Wo;u++)for(let d=0;d<Xo;d++)o.copy(d%3===2?n:s),this.mesh.setColorAt(u*Xo+d,o);this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),e.add(this.mesh);let a=48,l=new Float32Array(a*3).fill(99999),c=new Xe;c.setAttribute("position",new Pe(l,3));let h=new Yt(c,new Ti({color:16730684,size:1.5,transparent:!0,opacity:.95,blending:_t,depthWrite:!1,sizeAttenuation:!0}));h.frustumCulled=!1,e.add(h),this.burst={points:h,vel:new Float32Array(a*3),life:0}}}cooldownRemaining(e){return Math.max(0,MT-(e-this.lastCastAt))}cast(e,t,i,s){if(this.cooldownRemaining(e)>0)return!1;this.lastCastAt=e,this.vipers.length=0;let n=Wf.crossVectors(s,i).normalize().clone();for(let o=0;o<Wo;o++){let a=(o-(Wo-1)/2)*2.1,l=t.clone().addScaledVector(i,-3.5).addScaledVector(n,a).addScaledVector(s,o%2*1.2-.6),c=i.clone().multiplyScalar(Ad*.8).addScaledVector(n,a*1.5);this.vipers.push({pos:l,vel:c,trail:[l.clone()],trailAcc:0,age:0,alive:!0,seed:o*1.7+.6})}return!0}clear(){this.vipers.length=0}update(e,t,i,s,n,o){let a=null,l=240,c=new x;for(let h of o){if(!h.active)continue;h.getStrikePoint(c);let u=c.distanceTo(i);u<l&&(l=u,a=h)}for(let h of this.vipers){if(!h.alive)continue;if(h.age+=e,h.age>wT){h.alive=!1;continue}let u,d=!1;if(a)a.getStrikePoint(c),u=c,d=!0;else{let E=Wf.crossVectors(n,s).normalize();u=ST.copy(i).addScaledVector(s,-7-h.seed*2.2).addScaledVector(E,Math.sin(h.seed*3.1)*4.5).addScaledVector(n,Math.cos(h.seed*2.3)*1.8+.8).clone()}let p=u.clone().sub(h.pos),g=p.length();p.normalize().multiplyScalar(Ad);let v=Math.sin(h.age*9+h.seed*7)*6,f=new x().crossVectors(h.vel,n).normalize();p.addScaledVector(f,v);let m=1-Math.exp(-e*2.6);if(h.vel.lerp(p,m),h.vel.setLength(Ad),h.pos.addScaledVector(h.vel,e),d&&a&&g<a.strikeRadius){a.onStrike(h.pos)&&this.spawnBurst(h.pos),h.alive=!1;continue}h.trailAcc+=h.vel.length()*e,h.trailAcc>.4&&(h.trailAcc=0,h.trail.unshift(h.pos.clone()),h.trail.length>42&&h.trail.pop())}for(let h=this.vipers.length-1;h>=0;h--)this.vipers[h].alive||this.vipers.splice(h,1);this.syncRender(e)}spawnBurst(e){if(!this.burst)return;let t=this.burst.points.geometry.getAttribute("position"),i=t.array,s=Math.floor(e.x*100)+7,n=()=>(s=s*16807%2147483647,s/2147483647);for(let o=0;o<i.length/3;o++)i[o*3]=e.x,i[o*3+1]=e.y,i[o*3+2]=e.z,this.burst.vel[o*3]=(n()*2-1)*9,this.burst.vel[o*3+1]=(n()*2-1)*9,this.burst.vel[o*3+2]=(n()*2-1)*9;t.needsUpdate=!0,this.burst.life=.55,this.burst.points.visible=!0}syncRender(e){if(this.burst)if(this.burst.life>0){this.burst.life-=e;let s=this.burst.points.geometry.getAttribute("position"),n=s.array;for(let o=0;o<n.length;o++)n[o]+=this.burst.vel[o]*e;s.needsUpdate=!0,this.burst.points.material.opacity=Math.max(0,this.burst.life/.55)*.95,this.burst.life<=0&&(this.burst.points.visible=!1)}else this.burst.points.visible=!1;if(!this.mesh)return;let t=Cd.makeScale(0,0,0),i=0;for(let s=0;s<Wo;s++){let n=this.vipers[s];for(let o=0;o<Xo;o++,i++){if(!n){this.mesh.setMatrixAt(i,t);continue}let a=o*bT,l=n.pos,c=n.vel,h=0;for(let p=0;p+1<n.trail.length;p++){let g=n.trail[p],v=n.trail[p+1],f=g.distanceTo(v);if(h+f>=a){let m=f>0?(a-h)/f:0;l=g.clone().lerp(v,m),c=g.clone().sub(v);break}h+=f,l=v,c=g.clone().sub(v)}o===0&&(l=n.pos,c=n.vel);let u=c.clone().normalize();Xf.setFromUnitVectors(RT,u);let d=o===0?1.3:Math.max(.25,1-o/Xo*.8);jf.set(d,d,d),Cd.compose(l,Xf,jf),this.mesh.setMatrixAt(i,Cd)}}this.mesh.instanceMatrix.needsUpdate=!0}};var zl=class{constructor(e,t,i){S(this,"stickPointer",null);S(this,"knob");S(this,"base");S(this,"landBtn",null);S(this,"perchedShown",null);t.innerHTML=`
      <div id="stick"><div id="stick-knob"></div></div>
      <div id="touch-buttons">
        <button class="tbtn small" id="tb-roll-l" type="button">ROLL \u25C0</button>
        <button class="tbtn small" id="tb-roll-r" type="button">ROLL \u25B6</button>
        <button class="tbtn" id="tb-boost" type="button">BOOST</button>
        <button class="tbtn" id="tb-dive" type="button">DIVE</button>
        <button class="tbtn" id="tb-land" type="button">LAND</button>
        <button class="tbtn" id="tb-viper" type="button">VIPERS</button>
        <button class="tbtn big" id="tb-flap" type="button">FLAP</button>
      </div>`,this.base=t.querySelector("#stick"),this.knob=t.querySelector("#stick-knob");let s=window.matchMedia?.("(pointer: coarse)").matches??!1,n=new URLSearchParams(window.location.search).has("touch");(s||n||"ontouchstart"in window)&&t.classList.add("on"),window.addEventListener("touchstart",()=>t.classList.add("on"),{once:!0,passive:!0});let o=document.getElementById("app");o.addEventListener("contextmenu",p=>p.preventDefault()),t.addEventListener("contextmenu",p=>p.preventDefault()),document.addEventListener("gesturestart",p=>p.preventDefault());let a=0;o.addEventListener("touchend",p=>{let g=performance.now();g-a<320&&p.preventDefault(),a=g},{passive:!1}),o.addEventListener("touchmove",p=>p.preventDefault(),{passive:!1});let l=(p,g)=>{this.knob.style.transform=`translate(calc(-50% + ${p}px), calc(-50% + ${g}px))`},c=p=>{let g=this.base.getBoundingClientRect(),v=p.clientX-(g.left+g.width/2),f=p.clientY-(g.top+g.height/2),m=Math.hypot(v,f);m>46&&(v=v/m*46,f=f/m*46),l(v,f),e.touch.yaw=-(v/46),e.touch.pitch=-(f/46)};this.base.addEventListener("pointerdown",p=>{p.preventDefault(),this.stickPointer=p.pointerId,this.base.setPointerCapture(p.pointerId),c(p)}),this.base.addEventListener("pointermove",p=>{p.pointerId===this.stickPointer&&(p.preventDefault(),c(p))});let h=p=>{p.pointerId===this.stickPointer&&(p.preventDefault(),this.stickPointer=null,e.touch.yaw=0,e.touch.pitch=0,l(0,0))};this.base.addEventListener("pointerup",h),this.base.addEventListener("pointercancel",h);let u=(p,g,v)=>{let f=t.querySelector(p);f.addEventListener("pointerdown",E=>{E.preventDefault(),f.setPointerCapture(E.pointerId),f.classList.add("held"),g()});let m=E=>{E.preventDefault(),f.classList.remove("held"),v()};f.addEventListener("pointerup",m),f.addEventListener("pointercancel",m)},d=(p,g)=>{let v=t.querySelector(p);v.addEventListener("pointerdown",m=>{m.preventDefault(),v.classList.add("held"),g()});let f=m=>{m.preventDefault(),v.classList.remove("held")};v.addEventListener("pointerup",f),v.addEventListener("pointercancel",f)};u("#tb-flap",()=>{e.perched&&e.takeoff(),e.touch.flap=!0},()=>{e.touch.flap=!1}),u("#tb-dive",()=>{e.touch.dive=!0},()=>{e.touch.dive=!1}),u("#tb-boost",()=>{e.touch.boost=!0},()=>{e.touch.boost=!1}),u("#tb-roll-l",()=>{e.touch.roll=-1},()=>{e.touch.roll<0&&(e.touch.roll=0)}),u("#tb-roll-r",()=>{e.touch.roll=1},()=>{e.touch.roll>0&&(e.touch.roll=0)}),d("#tb-land",()=>{e.perched?e.hop():e.tryLand()}),d("#tb-viper",()=>i()),this.landBtn=t.querySelector("#tb-land")}setPerched(e){e===this.perchedShown||!this.landBtn||(this.perchedShown=e,this.landBtn.textContent=e?"HOP":"LAND")}};var Jf=new x(0,1,0),AT=new x,CT=`
  varying float vY;
  varying float vFacing;
  void main() {
    vY = position.y;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(mat3(modelMatrix) * normal);
    vec3 v = normalize(cameraPosition - wp.xyz);
    vFacing = abs(dot(n, v));
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,PT=`
  uniform vec3 uCol;
  uniform float uTime, uNear, uPhase;
  varying float vY;
  varying float vFacing;
  void main() {
    float core = pow(vFacing, 2.2);
    float fall = pow(max(0.0, 1.0 - vY), 1.6) * smoothstep(0.0, 0.004, vY);
    float pulse = 0.8 + 0.2 * sin(uTime * 0.9 + uPhase);
    float shimmer = 0.82 + 0.18 * sin(vY * 120.0 - uTime * 1.6 + uPhase);
    float a = core * fall * pulse * shimmer * uNear;
    gl_FragColor = vec4(uCol, a);
  }`;function ji(r,e,t,i,s,n=0,o=!1){let a=e==="surface"?Ae:Vt,l=r.dir.clone().addScaledVector(r.east,Math.tan(t/a)).addScaledVector(r.north,Math.tan(i/a)).normalize(),c=e==="surface"?l.clone():l.clone().negate(),h=o?e==="surface"?Ae:Vt:Mt(l,e),u=l.clone().multiplyScalar(h).addScaledVector(c,-n),d=new Re;d.position.copy(u);let p=(s?s.clone():r.dir.clone().sub(l)).addScaledVector(c,-(s?s.dot(c):r.dir.clone().sub(l).dot(c)));p.lengthSq()<1e-10&&p.copy(r.north),p.addScaledVector(c,-p.dot(c)).normalize();let g=new x().crossVectors(c,p).normalize();return d.quaternion.setFromRotationMatrix(new he().makeBasis(g,c,p)),d.updateMatrixWorld(!0),{group:d,dir:l,up:c,base:u}}function qi(r,e,t,i,s=0){e.updateMatrixWorld(!0);let n=e.localToWorld(t.clone()),o=e.quaternion.clone().multiply(new xe().setFromAxisAngle(Jf,s)),a=n.clone().normalize();return{name:r,dir:a,top:n,quat:o,layer:i}}var Nr=(r,e,t)=>new nt({color:new I(r,e,t)});function Qf(r){return Te[0].dir.clone().sub(r.dir)}function IT(){let r=Te[0],e=Gi.clone().addScaledVector(r.dir,-Gi.dot(r.dir)).normalize(),t=e.dot(r.east)*1200,i=e.dot(r.north)*1200,s=ji(r,"surface",t,i,r.dir.clone().sub(Gi)),n=s.group,o=new Ie({color:4078164,roughness:.85,flatShading:!0,emissive:1708080}),a=Nr(1.5,.9,3.2),l=[];[[13,6,10],[12,5.5,28],[11,5,44],[10,5,58],[9,4.5,71],[7.5,4,82],[6.5,3.6,92]].forEach(([v,f,m],E)=>{let _=new Re,y=new ce(new wi(1,0),o);y.scale.set(v,f,v*(.85+E%3*.08)),y.castShadow=!0;let R=new ce(new bi(v*.93,.32,6,48),a);R.rotation.x=Math.PI/2,_.add(y,R),_.position.y=m,n.add(_),l.push({m:_,y:m,spin:(E%2?-1:1)*(.03+E*.006),bob:E===3?0:1.4})});let h=new pn({count:320,kind:"flame",life:1.15,length:40,radius0:3.2,radius1:8,size:20,opacity:.32});h.setColours(new I(14206207),new I(9067760),new I(4858040)),h.setIntensity(1),h.object.position.y=95,n.add(h.object);let u=new Re,d=new ce(new wi(1,0),o);d.scale.set(7,3,7),d.castShadow=!0;let p=new ce(new bi(6.4,.28,6,40),a);p.rotation.x=Math.PI/2,u.add(d,p),u.position.set(34,40,0),n.add(u);let g=qi("the Violet Flame \xB7 pilgrim stone",n,new x(34,43+.35,0),"surface",-Math.PI/2);return{name:"The Violet Flame",zone:r,layer:"surface",group:n,perch:g,base:s.base,up:s.up,lightAt:new x(0,110,0),lightColor:10185983,lightPower:26e3,update:(v,f)=>{for(let m of l)m.m.rotation.y+=m.spin*v,m.m.position.y=m.y+Math.sin(f*.4+m.y)*m.bob;h.update(v,f)}}}function LT(){let r=Te[1],e=Qf(r).negate(),t=ji(r,"surface",e.dot(r.east)>0?520:-520,e.dot(r.north)>0?480:-480),i=t.group,s=36,n=new Ie({color:14348031,emissive:4880568,emissiveIntensity:.9,roughness:.12,metalness:.1,transparent:!0,opacity:.93,flatShading:!0}),o=new Rt(new _i(20,2,8),n,s),a=new he,l=new xe,c=new ri,h=0,u=0;for(let g=0;g<s;g++){let v=g*.42,f=10+g*7.8;c.set(0,-v,.08*Math.sin(g)),l.setFromEuler(c),a.compose(new x(Math.cos(v)*26,f,Math.sin(v)*26),l,new x(1,1,1)),o.setMatrixAt(g,a),h=v,u=f}o.castShadow=!0,i.add(o);let d=new ce(new di(7,0),Nr(1.8,2.4,3.4));d.scale.y=1.6,d.position.y=u+30,i.add(d);let p=qi("the Frozen Stair \xB7 top step",i,new x(Math.cos(h)*26,u+1.35,Math.sin(h)*26),"surface");return{name:"The Frozen Stair",zone:r,layer:"surface",group:i,perch:p,base:t.base,up:t.up,lightAt:new x(0,u+30,0),lightColor:12113151,lightPower:22e3,update:(g,v)=>{d.rotation.y+=g*.5,n.emissiveIntensity=.8+.25*Math.sin(v*.7)}}}var HT=`
  uniform float uTime; uniform vec3 uCol;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float swirl = 0.5 + 0.5 * sin(a * 3.0 + r * 9.0 - uTime * 0.6);
    float ripple = 0.5 + 0.5 * sin(r * 26.0 - uTime * 1.4);
    float edge = smoothstep(1.0, 0.85, r);
    float alpha = edge * (0.05 + 0.10 * swirl + 0.05 * ripple) + smoothstep(0.98, 0.9, r) * smoothstep(0.75, 0.95, r) * 0.18;
    gl_FragColor = vec4(uCol, alpha);
  }`,Pd=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;function qf(r){let e=r==="surface"?Te[2]:Zt[0],t=ji(e,r,450,-450,Qf(e),0,!0),i=t.group,s=new ce(new bi(130,5.5,16,140),new Ie({color:r==="surface"?14212336:15659263,metalness:.85,roughness:.22,emissive:r==="surface"?4864666:9079496,emissiveIntensity:.75}));s.castShadow=!0;let n=new at({vertexShader:Pd,fragmentShader:HT,uniforms:{uTime:{value:0},uCol:{value:new I(r==="surface"?12101887:15265023)}},transparent:!0,depthWrite:!1,blending:_t,side:zt}),o=new ce(new nn(126,64),n);i.add(s,o);let a=qi(r==="surface"?"the Moon Gate \xB7 apex":"the Moon Gate\u2019s reflection",i,new x(0,135.85,0),r);return{name:r==="surface"?"The Moon Gate":"The Gate Reflected",zone:e,layer:r,group:i,perch:a,base:t.base,up:t.up,lightAt:new x(0,60,0),lightColor:11577599,lightPower:7e3,update:(l,c)=>{n.uniforms.uTime.value=c}}}function DT(){let r=Te[3],e=Te[7].dir.clone().sub(r.dir),t=e.dot(r.east),i=e.dot(r.north),s=Math.hypot(t,i)||1,n=ji(r,"surface",t/s*1100,i/s*1100),o=n.group,a=new Re;a.position.y=190;let l=new Ie({color:1185830,metalness:.6,roughness:.14,emissive:2001584,emissiveIntensity:.9,flatShading:!0}),c=[];for(let g=0;g<9;g++){let v=g/9*Math.PI*2,f=new ce(new di(1,0),l);f.scale.set(6.5,48+g*37%45,6.5),f.position.set(Math.cos(v)*95,g*13%30-10,Math.sin(v)*95),f.rotation.set(Math.sin(v)*.35,0,-Math.cos(v)*.35),f.castShadow=!0,a.add(f),c.push(f)}let h=new ce(new di(14,0),new Ie({color:10481919,emissive:3721456,emissiveIntensity:1.6,roughness:.05,metalness:.3,flatShading:!0}));h.scale.y=1.5;let u=[];for(let g=0;g<3;g++){let v=new ce(new bi(34+g*9,.7,6,64),Nr(.8,2.2,2.8));v.rotation.set(g*1.1,g*.7,0),u.push(v)}let d=new Re;d.position.y=190,d.add(h,...u),o.add(a,d);let p=qi("the Broken Crown \xB7 the gem",o,new x(0,190+21.35,0),"surface");return{name:"The Broken Crown",zone:r,layer:"surface",group:o,perch:p,base:n.base,up:n.up,lightAt:new x(0,190,0),lightColor:8054527,lightPower:3e4,update:(g,v)=>{a.rotation.y+=g*.035;for(let f=0;f<c.length;f++)c[f].rotation.y+=g*(.1+f*.01);h.rotation.y+=g*.25,u.forEach((f,m)=>{f.rotation.x+=g*(.12+m*.05),f.rotation.z+=g*.07*(m-1)})}}}function Yf(r){let e=r==="surface"?Te[4]:Zt[3],t=ji(e,r,-650,620),i=t.group,s=5.5,n=110,o=9,a=new bi(n,o,14,160,s),l=a.getAttribute("position");for(let _=0;_<l.count;_++){let y=l.getX(_),R=l.getY(_),T=l.getZ(_),C=Math.atan2(R,y);C<0&&(C+=Math.PI*2);let P=Math.min(1,C/s),b=Math.cos(C)*n,w=Math.sin(C)*n,D=(.32+.95*Math.pow(1-P,.55))*(.88+.12*Math.sin(C*9+1.3));l.setXYZ(_,b+(y-b)*D,w+(R-w)*D,T*D*(.7+.3*(1-P)))}a.computeVertexNormals();let c=new ft({color:460557,roughness:.08,clearcoat:1,clearcoatRoughness:.05,emissive:r==="surface"?2757712:4860544,emissiveIntensity:.7}),h=new ce(a,c);h.position.y=135,h.rotation.z=2.2,h.castShadow=!0,i.add(h);let u=10,d=new Rt(new Ut(1.7,8,6),c,u),p=Array.from({length:u},(_,y)=>({th:3.3+y*.22,ph:y*.37,per:3.2+y%4*.6}));i.add(d);let g=new he,v=new xe,f=new x,m=new x,E=qi(r==="surface"?"the Ens\u014D \xB7 brush crest":"the Ens\u014D below",i,new x(Math.cos(Math.PI/2+2.2)*n,135+Math.sin(Math.PI/2+2.2)*n+o+.35,0),r);return{name:r==="surface"?"The Ens\u014D":"The Ens\u014D Below",zone:e,layer:r,group:i,perch:E,base:t.base,up:t.up,lightAt:new x(0,120,30),lightColor:9067775,lightPower:14e3,update:(_,y)=>{for(let R=0;R<u;R++){let T=p[R],C=T.th+2.2,P=(y+T.ph*T.per)%T.per/T.per,b=135+Math.sin(C)*n-o*.4;m.set(Math.cos(C)*n,b-P*P*b,0),f.set(1-P*.3,1+P*1.6,1-P*.3).multiplyScalar(P>.97?.01:1),g.compose(m,v,f),d.setMatrixAt(R,g)}d.instanceMatrix.needsUpdate=!0}}}function UT(){let r=Te[5],e=ji(r,"surface",120,80),t=e.group,i=new ce(new Di([[15,0],[10,8],[7.5,30],[6.5,62],[7.5,84],[11,96],[4,104]].map(([_,y])=>new ie(_,y)),14),new Ie({color:2896452,roughness:.9,flatShading:!0}));i.castShadow=!0,t.add(i);let s=new Ie({color:2046540,emissive:797252,roughness:.85,flatShading:!0});for(let _=0;_<7;_++){let y=_/7*Math.PI*2,R=new ce(new wi(1,0),s);R.scale.set(24+_%3*5,10+_%2*4,22+_%3*4),R.position.set(Math.cos(y)*22,104+_%3*6,Math.sin(y)*22),R.rotation.y=y,t.add(R)}let n=new ce(new wi(1,0),s);n.scale.set(26,12,26),n.position.y=116,t.add(n);let o=190,a=new xt(.24,.1,1,4,1,!0).translate(0,-.5,0),l=new Rt(a,Nr(.45,.85,1.4),o),c=[],h=4321,u=()=>(h=h*16807%2147483647,h/2147483647);for(let _=0;_<o;_++)c.push({a:u()*Math.PI*2,r:18+u()*30,y:98+u()*14,len:24+u()*52,ph:u()*6.28});t.add(l);let d=new he,p=new xe,g=new ri,v=new x,f=new x,m=_=>{for(let y=0;y<o;y++){let R=c[y];v.set(Math.cos(R.a)*R.r,R.y,Math.sin(R.a)*R.r),g.set(Math.sin(_*.6+R.ph)*.05,0,Math.cos(_*.5+R.ph)*.05),p.setFromEuler(g),f.set(1,R.len,1),d.compose(v,p,f),l.setMatrixAt(y,d)}l.instanceMatrix.needsUpdate=!0};m(0);let E=qi("the Weeping Tree \xB7 crown",t,new x(0,128.35,0),"surface");return{name:"The Weeping Tree",zone:r,layer:"surface",group:t,perch:E,base:e.base,up:e.up,lightAt:new x(0,80,0),lightColor:8040703,lightPower:16e3,update:(_,y)=>m(y)}}function NT(){let r=Te[6],e=ji(r,"surface",60,-40),t=e.group,i=new Re,s=new Ie({color:2758672,roughness:.9,flatShading:!0,emissive:16734744,emissiveIntensity:1.35}),n=64,o=new Rt(new wi(1,0),s,n),a=new he,l=new xe,c=new ri;for(let g=0;g<n;g++){let v=g/(n-1),f=v*14+g%2*Math.PI,m=22*(1-v*.5)+4,E=10.5-v*5.5;c.set(g*.7,g*1.3,g*.4),l.setFromEuler(c),a.compose(new x(Math.cos(f)*m,14+v*205,Math.sin(f)*m),l,new x(E,E*.8,E)),o.setMatrixAt(g,a)}o.castShadow=!0,i.add(o),t.add(i);let h=new ce(new wi(1,0),s);h.scale.set(11,4.5,11),h.position.set(44,62,0),t.add(h);let u=new pn({count:300,kind:"flame",life:1.2,length:38,radius0:5,radius1:10,size:20,opacity:.3});u.setColours(new I(16767392),new I(15759912),new I(11548678)),u.setIntensity(1),u.object.position.y=222;let d=new pn({count:220,kind:"ember",life:4.5,length:260,radius0:16,radius1:42,size:5,opacity:.6});d.setColours(new I(16769184),new I(16751168),new I(16732176)),d.setIntensity(1),t.add(u.object,d.object);let p=qi("the Ember Spire \xB7 the cool coal",t,new x(44,62+4.5+.35,0),"surface",-Math.PI/2);return{name:"The Ember Spire",zone:r,layer:"surface",group:t,perch:p,base:e.base,up:e.up,lightAt:new x(0,120,0),lightColor:16742960,lightPower:4e4,update:(g,v)=>{i.rotation.y+=g*.08,u.update(g,v),d.update(g,v)}}}function FT(){let r=Te[7],e=ji(r,"surface",300,160,void 0,16),t=e.group,i=new Re;i.rotation.z=.12,t.add(i);let s=[[2,0],[40,6],[55,30],[52,60],[30,80],[6,92],[4,95],[6,98],[30,110],[52,130],[55,160],[40,184],[2,190]],n=new ce(new Di(s.map(([v,f])=>new ie(v,f+6)),48),new ft({color:13169904,roughness:.04,metalness:0,transparent:!0,opacity:.24,side:zt,depthWrite:!1,envMapIntensity:1.7,emissive:670264,clearcoat:1}));n.renderOrder=3;let o=new Ie({color:10416352,emissive:2402456,emissiveIntensity:1,roughness:.9}),a=new ce(new Di([[0,10],[46,12],[44,24],[26,40],[0,48]].map(([v,f])=>new ie(v,f)),32),o),l=new ce(new Di([[0,100],[8,104],[34,124],[50,140],[0,140]].map(([v,f])=>new ie(v,f)),32),o),c=new ce(new xt(.9,.9,54,8,1,!0),Nr(.8,2.6,2.3));c.position.y=74;let h=new Ie({color:3813412,metalness:.6,roughness:.45}),u=new ce(new xt(62,62,6,40),h);u.position.y=199;let d=new ce(new xt(62,62,6,40),h);d.position.y=3,i.add(n,a,l,c,u,d);for(let v=0;v<3;v++){let f=v/3*Math.PI*2,m=new ce(new xt(2.4,2.4,196,8),h);m.position.set(Math.cos(f)*59,101,Math.sin(f)*59),i.add(m)}u.castShadow=!0,t.updateMatrixWorld(!0);let p=i.localToWorld(new x(0,202.35,0)),g=qi("the Hourglass \xB7 the lid",t,t.worldToLocal(p),"surface");return{name:"The Hourglass",zone:r,layer:"surface",group:t,perch:g,base:e.base,up:e.up,lightAt:new x(0,60,0),lightColor:7336152,lightPower:18e3,update:(v,f)=>{c.material.color.setRGB(.7+.15*Math.sin(f*3),2.4+.3*Math.sin(f*2.1),2.2)}}}function kT(){let r=Te[8],e=ji(r,"surface",-180,120),t=e.group,i=new Ie({color:16769712,emissive:16751168,emissiveIntensity:1.35,roughness:.8,side:zt,transparent:!0,opacity:.94}),s=new Ie({color:2759186,roughness:.7}),n=new Di([[2,0],[7,1],[10,4],[11,9],[10,14],[7,17],[2,18]].map(([c,h])=>new ie(c,h)),20),o=[];[[0,70,0,1.6],[90,120,60,1.3],[-110,160,40,1.9],[40,210,-120,1.2],[-60,95,-90,1.4],[150,240,-30,2],[-170,260,130,1.5]].forEach(([c,h,u,d],p)=>{let g=new Re,v=new ce(n,i),f=new ce(new xt(3,3,1.4,14),s);f.position.y=18.4;let m=new ce(new xt(3,3,1.4,14),s);g.add(v,f,m),g.scale.setScalar(d),g.position.set(c,h,u),t.add(g),o.push({grp:g,ax:c,az:u,y:h,r:10+p*2,per:60+p*9,ph:p*1.7,fixed:p===0})});let l=qi("the Lantern Drift \xB7 anchor lantern",t,new x(0,70+19.1*1.6+.35,0),"surface");return{name:"The Lantern Drift",zone:r,layer:"surface",group:t,perch:l,base:e.base,up:e.up,lightAt:new x(0,90,0),lightColor:16754784,lightPower:2e4,update:(c,h)=>{for(let u of o){if(u.fixed){u.grp.rotation.y=Math.sin(h*.2)*.1;continue}let d=h/u.per*Math.PI*2+u.ph;u.grp.position.set(u.ax+Math.cos(d)*u.r,u.y+Math.sin(h*.3+u.ph)*4,u.az+Math.sin(d)*u.r),u.grp.rotation.y=d*.3}}}}var OT=`
  uniform float uTime; uniform vec3 uCol;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float edge = smoothstep(1.0, 0.7, abs(p.x)) * smoothstep(1.0, 0.85, abs(p.y));
    float breathe = 0.8 + 0.2 * sin(uTime * 0.6);
    float swirl = 0.5 + 0.5 * sin(p.y * 6.0 + sin(p.x * 4.0 + uTime * 0.4) * 2.0 - uTime * 0.3);
    float a = edge * (0.55 + 0.25 * swirl) * breathe;
    gl_FragColor = vec4(uCol * (1.2 + 0.4 * swirl), a);
  }`;function Kf(r){let e=r==="surface"?Te[9]:Zt[4],t=ji(e,r,0,0,Te[6].dir.clone().sub(e.dir)),i=t.group,s=new Ie({color:15920610,roughness:.95,emissive:r==="surface"?2893856:3814440}),n=new ce(new _i(9,150,9),s);n.position.set(-36,75,0);let o=n.clone();o.position.x=36;let a=new ce(new _i(86,10,11),s);a.position.y=155;let l=new ce(new _i(86,3,14),s);l.position.y=1.5;for(let d of[n,o,a])d.castShadow=!0;let c=new at({vertexShader:Pd,fragmentShader:OT,uniforms:{uTime:{value:0},uCol:{value:new I(r==="surface"?16773848:15260927)}},transparent:!0,depthWrite:!1,blending:_t,side:zt}),h=new ce(new cs(63,148),c);h.position.y=76,i.add(n,o,a,l,h);let u=qi(r==="surface"?"the Door \xB7 lintel":"the back of the Door",i,new x(0,160.35,0),r);return{name:r==="surface"?"The Door":"The Back of the Door",zone:e,layer:r,group:i,perch:u,base:t.base,up:t.up,lightAt:new x(0,70,20),lightColor:16773328,lightPower:16e3,update:(d,p)=>{c.uniforms.uTime.value=p}}}function zT(){let r=Zt[1],e=ji(r,"under",0,0),t=e.group,i=new Ie({color:9071150,metalness:.85,roughness:.35,emissive:2759174,side:zt}),s=[[.5,30],[6,29],[9,24],[10,14],[12,6],[16,1],[17,0]].map(([l,c])=>new ie(l,c)),n=new Di(s,28),o=[];[[0,120,0,3.2],[-90,80,50,2.2],[80,160,-60,2.6],[40,70,110,2],[-70,200,-90,2.4]].forEach(([l,c,h,u],d)=>{let p=new ce(n,i);p.scale.setScalar(u),p.position.set(l,c,h),t.add(p),o.push({m:p,ph:d*1.3})});let a=qi("the Drowned Bells \xB7 great bell",t,new x(0,120+30*3.2+.35,0),"under");return{name:"The Drowned Bells",zone:r,layer:"under",group:t,perch:a,base:e.base,up:e.up,lightAt:new x(0,100,0),lightColor:14198880,lightPower:12e3,update:(l,c)=>{for(let h of o)h.ph!==0&&(h.m.rotation.z=Math.sin(c*.4+h.ph)*.12)}}}var VT=`
  uniform float uTime; uniform vec3 uCol;
  varying vec2 vUv;
  void main() {
    float streak = 0.5 + 0.5 * sin(vUv.x * 160.0 + sin(vUv.x * 23.0) * 3.0);
    float flow = 0.5 + 0.5 * sin(vUv.y * 40.0 - uTime * 3.0 + vUv.x * 30.0);
    float fade = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.7, 1.0, vUv.y));
    float a = fade * (0.12 + 0.25 * streak * flow);
    gl_FragColor = vec4(uCol, a);
  }`;function BT(){let r=Zt[2],e=ji(r,"under",0,0),t=e.group,i=new at({vertexShader:Pd,fragmentShader:VT,uniforms:{uTime:{value:0},uCol:{value:new I(15267071)}},transparent:!0,depthWrite:!1,blending:_t,side:zt}),s=new ce(new xt(30,34,320,40,1,!0).translate(0,160,0),i),n=new ce(new Us(26,60,48).rotateX(-Math.PI/2),Nr(.6,.75,.9));n.position.y=1,t.add(s,n);let o=new ce(new xt(6,8,14,7),new Ie({color:13156528,roughness:.9,flatShading:!0}));o.position.set(70,7,0),t.add(o);let a=qi("the Upward Fall \xB7 wash stone",t,new x(70,14.35,0),"under",-Math.PI/2);return{name:"The Upward Fall",zone:r,layer:"under",group:t,perch:a,base:e.base,up:e.up,lightAt:new x(0,60,0),lightColor:14740735,lightPower:12e3,update:(l,c)=>{i.uniforms.uTime.value=c}}}var Vl=class{constructor(){S(this,"surfaceGroup",new Re);S(this,"underGroup",new Re);S(this,"list");S(this,"light",new Fs(16777215,0,900,2));S(this,"beacons",[]);S(this,"time",0);S(this,"current",null);S(this,"lightLevel",0);this.list=[IT(),LT(),qf("surface"),DT(),Yf("surface"),UT(),NT(),FT(),kT(),Kf("surface"),qf("under"),zT(),BT(),Yf("under"),Kf("under")];let e=new xt(1,1,1,20,1,!0).translate(0,.5,0),t=0;for(let i of this.list){(i.layer==="surface"?this.surfaceGroup:this.underGroup).add(i.group);let s=new at({vertexShader:CT,fragmentShader:PT,uniforms:{uCol:{value:new I(i.zone.tint).multiplyScalar(1.7)},uTime:{value:0},uNear:{value:1},uPhase:{value:t+=1.7}},transparent:!0,depthWrite:!1,blending:_t,side:zt}),n=new ce(e,s);n.position.copy(i.base),n.quaternion.setFromUnitVectors(Jf,i.up),n.scale.set(34,i.layer==="surface"?5200:3800,34),n.frustumCulled=!1,n.renderOrder=6,(i.layer==="surface"?this.surfaceGroup:this.underGroup).add(n),this.beacons.push({mesh:n,mat:s,lm:i})}this.light.castShadow=!1,this.surfaceGroup.add(this.light)}get perches(){return this.list.map(e=>e.perch).filter(e=>!!e)}setLayer(e){this.surfaceGroup.visible=e==="surface",this.underGroup.visible=e==="under",(e==="surface"?this.surfaceGroup:this.underGroup).add(this.light),this.current=null}update(e,t,i){this.time+=e;let s=null,n=1/0;for(let a of this.beacons){if(a.lm.layer!==i)continue;let l=t.distanceTo(a.lm.base);a.mat.uniforms.uTime.value=this.time,a.mat.uniforms.uNear.value=Math.min(1,Math.max(0,(l-600)/1800)),l<n&&(n=l,s=a.lm);let c=l<11e3;a.lm.group.visible=c,c&&l<6e3&&a.lm.update?.(e,this.time)}let o=n<1600?s:null;o!==this.current&&(this.lightLevel=0,this.current=o,o&&(this.light.color.setHex(o.lightColor),o.group.updateMatrixWorld(!0),this.light.position.copy(o.group.localToWorld(AT.copy(o.lightAt))))),this.lightLevel+=((this.current?1:0)-this.lightLevel)*(1-Math.exp(-e*1.5)),this.light.intensity=this.current?this.current.lightPower*this.lightLevel*(.92+.08*Math.sin(this.time*2.3)):0,this.light.visible=this.light.intensity>1}nearest(e,t){let i=null,s=1/0;for(let n of this.list){if(n.layer!==t)continue;let o=Math.acos(Math.min(1,n.base.clone().normalize().dot(e)))*(t==="surface"?Ae:Vt);o<s&&(s=o,i=n)}return i?{lm:i,distM:s}:null}};var Bl=[{axis:new x(1,0,0),right:new x(0,0,-1),up:new x(0,1,0)},{axis:new x(-1,0,0),right:new x(0,0,1),up:new x(0,1,0)},{axis:new x(0,1,0),right:new x(1,0,0),up:new x(0,0,-1)},{axis:new x(0,-1,0),right:new x(1,0,0),up:new x(0,0,1)},{axis:new x(0,0,1),right:new x(1,0,0),up:new x(0,1,0)},{axis:new x(0,0,-1),right:new x(-1,0,0),up:new x(0,1,0)}],Zf=Math.PI/2*Ae,$f=new x,vn=class{constructor(e){S(this,"n");S(this,"cellM");this.n=Math.max(1,Math.round(Zf/e)),this.cellM=Zf/this.n}point(e,t,i,s,n,o){let a=(t+s)/this.n*2-1,l=(i+n)/this.n*2-1,c=Bl[e];return o.copy(c.axis).addScaledVector(c.right,Math.tan(a*Math.PI/4)).addScaledVector(c.up,Math.tan(l*Math.PI/4)).normalize()}key(e,t,i){return(e*this.n+i)*this.n+t}unkey(e){let t=e%this.n,i=(e-t)/this.n,s=i%this.n;return[(i-s)/this.n,t,s]}cellOf(e){let t=0,i=-1/0;for(let c=0;c<6;c++){let h=e.dot(Bl[c].axis);h>i&&(i=h,t=c)}let s=Bl[t],n=Math.atan(e.dot(s.right)/i)*4/Math.PI,o=Math.atan(e.dot(s.up)/i)*4/Math.PI,a=Math.min(this.n-1,Math.max(0,Math.floor((n+1)/2*this.n))),l=Math.min(this.n-1,Math.max(0,Math.floor((o+1)/2*this.n)));return this.key(t,a,l)}near(e,t,i){i.length=0;let s=(t+this.cellM*.75)/Ae,n=Math.cos(Math.min(Math.PI,s)),o=Math.ceil(t/this.cellM*1.4)+1;for(let a=0;a<6;a++){let l=Bl[a],c=e.dot(l.axis);if(c<.25)continue;let h=Math.atan(e.dot(l.right)/c)*4/Math.PI,u=Math.atan(e.dot(l.up)/c)*4/Math.PI,d=Math.floor((h+1)/2*this.n),p=Math.floor((u+1)/2*this.n),g=Math.max(0,d-o),v=Math.min(this.n-1,d+o),f=Math.max(0,p-o),m=Math.min(this.n-1,p+o);for(let E=f;E<=m;E++)for(let _=g;_<=v;_++)this.point(a,_,E,.5,.5,$f),$f.dot(e)>=n&&i.push(this.key(a,_,E))}return i}};function Gl(r,e){let t=(Math.imul(r^2654435769,2246822507)^Math.imul(e+1663821227,3266489909))>>>0;return t=(t^t>>>15)>>>0,t===0&&(t=19088743),()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var GT=[{a:0,b:1,name:"the Frost Road",seed:3},{a:0,b:2,name:"the Moon Run",seed:7},{a:0,b:3,name:"the Glass Way",seed:11},{a:0,b:4,name:"the Ink Thread",seed:13},{a:4,b:5,name:"the Rain Path",seed:17},{a:2,b:8,name:"the Lantern Way",seed:19},{a:3,b:7,name:"the Sand Stair",seed:23},{a:1,b:6,name:"the Ash Road",seed:29},{a:6,b:9,name:"the Long White",seed:31},{a:7,b:2,name:"the Tide Line",seed:37}],e0=12,WT=11,XT=4,t0=16,Wl=20,jT=130,Xl=45;var gi=new x,ei=new x,Ui=new x,Bs=new x;function i0(r,e,t,i,s,n,o){let a=new x().crossVectors(r.dir,e.dir).normalize(),l=Math.acos(Math.min(1,r.dir.dot(e.dir))),c=r.radius*t,h=l-e.radius*t,u=(h-c)*Ae,d=Math.max(2,Math.ceil(u/o)),p=new x().crossVectors(a,r.dir),g=[];for(let v=0;v<=d;v++){let f=v/d,m=c+(h-c)*f,E=f*u,_=gi.copy(r.dir).multiplyScalar(Math.cos(m)).addScaledVector(p,Math.sin(m)),y=Math.pow(Math.sin(Math.PI*f),.6),R=ds(E/s,n,.5)+.45*ds(E/s*2.3,n+5,1.5);g.push(_.clone().addScaledVector(a,Math.tan(y*i*R/Ae)).normalize())}return g}function s0(r,e,t){let i=new Float32Array(r.length);for(let s=0;s<t;s++){for(let n=0;n<r.length;n++){let o=0,a=0;for(let l=-e;l<=e;l++){let c=n+l;c>=0&&c<r.length&&(o+=r[c],a++)}i[n]=o/a}r.set(i)}}var n0=`
  attribute vec3 aCol;
  attribute vec2 aUV;
  uniform float uFogDensity;
  varying vec3 vCol;
  varying vec2 vUV;
  varying float vFog;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float d = -mv.z;
    vFog = 1.0 - exp(-uFogDensity * uFogDensity * d * d);
    vCol = aCol;
    vUV = aUV;
    gl_Position = projectionMatrix * mv;
  }`,qT=`
  uniform float uTime, uIntensity;
  varying vec3 vCol;
  varying vec2 vUV;
  varying float vFog;
  void main() {
    float across = abs(vUV.y * 2.0 - 1.0);
    float body = 1.0 - smoothstep(0.3, 1.0, across);
    float core = 1.0 - smoothstep(0.0, 0.35, across);
    float flow = 0.5 + 0.5 * sin(vUV.x * 0.06 - uTime * 1.7 + sin(vUV.x * 0.011) * 3.0);
    float ripple = 0.5 + 0.5 * sin(vUV.x * 0.23 + vUV.y * 7.0 - uTime * 2.3);
    float glint = pow(max(0.0, sin(vUV.x * 0.41 + vUV.y * 11.0 - uTime * 3.1)), 28.0);
    float a = body * (0.26 + 0.3 * flow + 0.12 * ripple) + core * 0.14 + glint * body * 0.7;
    vec3 c = vCol * (0.7 + 0.5 * flow) + vec3(glint) * 0.4;
    a *= (1.0 - vFog) * uIntensity;
    gl_FragColor = vec4(c, a);
  }`,YT=`
  uniform float uTime, uIntensity;
  varying vec3 vCol;
  varying vec2 vUV;
  varying float vFog;
  void main() {
    float v = vUV.y;
    float fall = pow(max(0.0, 1.0 - v), 2.4) * smoothstep(0.0, 0.06, v);
    float rays = 0.5 + 0.5 * sin(vUV.x * 0.19 + sin(vUV.x * 0.027 + uTime * 0.35) * 4.0 + uTime * 0.7);
    float a = fall * (0.2 + 0.8 * rays) * 0.26 * (1.0 - vFog) * uIntensity;
    gl_FragColor = vec4(vCol * 1.25, a);
  }`,KT=`
  attribute float aS;
  attribute float aSeed;
  attribute vec3 aCol;
  uniform float uTime, uFogDensity, uPx;
  varying float vA;
  varying vec3 vCol;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float d = max(1.0, -mv.z);
    float pulse = pow(max(0.0, 0.5 + 0.5 * sin(aS * 0.012 - uTime * 2.6 + aSeed * 6.283)), 5.0);
    float twinkle = 0.6 + 0.4 * sin(uTime * 3.1 + aSeed * 40.0);
    float fog = exp(-uFogDensity * uFogDensity * d * d * 0.6);
    vA = (0.18 + 0.82 * pulse) * twinkle * fog;
    vCol = aCol;
    gl_PointSize = clamp(uPx * 2.6 / d, 1.6, 10.0);
    gl_Position = projectionMatrix * mv;
  }`,JT=`
  varying float vA;
  varying vec3 vCol;
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float a = (1.0 - r * r) * vA;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vCol * 1.6, a);
  }`,jl=class{constructor(){S(this,"group",new Re);S(this,"perches",[]);S(this,"riverMat");S(this,"curtainMat");S(this,"windMat");S(this,"windPos");S(this,"windSegStart",[]);S(this,"grid",new vn(400));S(this,"cellSegs",new Map);S(this,"streaks");S(this,"streakPos");S(this,"streakSeed");S(this,"streakAmt",0);S(this,"time",0);S(this,"perchMeshes",[]);S(this,"riverLines",[]);S(this,"windRanges",[]);S(this,"_q",new x);S(this,"_best",new x);let e=(ue=1)=>({uTime:{value:0},uIntensity:{value:ue},uFogDensity:{value:18e-5}});this.riverMat=new at({vertexShader:n0,fragmentShader:qT,uniforms:e(.55),transparent:!0,depthWrite:!1,blending:_t,side:zt}),this.curtainMat=new at({vertexShader:n0,fragmentShader:YT,uniforms:e(.8),transparent:!0,depthWrite:!1,blending:_t,side:zt}),this.windMat=new at({vertexShader:KT,fragmentShader:JT,uniforms:{...e(),uPx:{value:600}},transparent:!0,depthWrite:!1,blending:_t});let t=[],i=[],s=[],n=[],o=[],a=[],l=[],c=[],h=[],u=[],d=[],p=[],g=[],v=[],f=9001,m=()=>(f=f*16807%2147483647,f/2147483647),E=new I,_=new I,y=new I;for(let ue of GT){let ze=Te[ue.a],Q=Te[ue.b];E.setHex(ze.tint),_.setHex(Q.tint);let ee=i0(ze,Q,.42,650,2600,ue.seed,e0),ge=ee.length,le=new Float32Array(ge);for(let H=0;H<ge;H++)le[H]=Math.max(0,ps(ee[H]));let Le=new Float32Array(le);s0(Le,4,2);let we=[];for(let H=0;H<ge;H++)we.push(ee[H].clone().multiplyScalar(Ae+Math.max(Le[H],le[H]+1.2)+XT));let Ve=new Float32Array(ge*3);we.forEach((H,G)=>Ve.set([H.x,H.y,H.z],G*3)),this.riverLines.push(Ve);let mt=t.length/3,Ge=o.length/3,it=0;for(let H=0;H<ge;H++){H>0&&(it+=we[H].distanceTo(we[H-1]));let G=ee[H];Ui.copy(we[Math.min(ge-1,H+1)]).sub(we[Math.max(0,H-1)]).normalize(),Bs.crossVectors(Ui,G).normalize(),y.copy(E).lerp(_,H/(ge-1)).multiplyScalar(1.15);for(let q of[-1,1])gi.copy(we[H]).addScaledVector(Bs,q*WT/2),t.push(gi.x,gi.y,gi.z),i.push(y.r,y.g,y.b),s.push(it,q<0?0:1);for(let q of[0,t0])gi.copy(we[H]).addScaledVector(G,q),o.push(gi.x,gi.y,gi.z),a.push(y.r,y.g,y.b),l.push(it,q/t0);if(H>0){let q=mt+(H-1)*2,V=mt+H*2;n.push(q,q+1,V+1,q,V+1,V);let ae=Ge+(H-1)*2,re=Ge+H*2;c.push(ae,ae+1,re+1,ae,re+1,re)}}let F=1700,Pt=650,je=1,Je=1;it=0;for(let H=1;H<ge;H++)if(it+=we[H].distanceTo(we[H-1]),it>=Pt&&it<(ge-1)*e0-500){let G=ee[H];Ui.copy(we[Math.min(ge-1,H+1)]).sub(we[H-1]).normalize();let q=new x().crossVectors(Ui,G).normalize(),V=ei.copy(we[H]).addScaledVector(q,je*38).normalize().clone(),ae=Math.max(0,ps(V));v.push({dir:V,r:Ae+ae+11,name:`${ue.name} \xB7 stone ${Je}`,side:Ui.clone()}),je=-je,Je++,Pt+=F}let Ce=i0(ze,Q,.25,320,5200,ue.seed+100,Wl),$e=Ce.length,j=new Float32Array($e);for(let H=0;H<$e;H++)j[H]=Math.max(0,ps(Ce[H]));let L=new Float32Array($e);for(let H=0;H<$e;H++){let G=0;for(let q=Math.max(0,H-20);q<=Math.min($e-1,H+20);q++)G=Math.max(G,j[q]);L[H]=G}s0(L,10,2);let M=g.length/3;this.windRanges.push([M,$e]),it=0;for(let H=0;H<$e;H++){let G=gi.copy(Ce[H]).multiplyScalar(Ae+Math.max(L[H],j[H]+40)+jT);g.push(G.x,G.y,G.z),H>0&&(ei.set(g[(M+H-1)*3],g[(M+H-1)*3+1],g[(M+H-1)*3+2]),it+=G.distanceTo(ei),this.windSegStart.push(M+H-1));let q=Ce[H],V=H<$e-1?Ce[H+1]:Ce[H];Ui.copy(V).sub(Ce[Math.max(0,H-1)]).normalize(),Bs.crossVectors(Ui,q).normalize(),y.copy(E).lerp(_,H/($e-1)).lerp(new I(1,1,1),.45);for(let ae=0;ae<3;ae++){let re=m()*Math.PI*2,me=Math.sqrt(m())*Xl*.8;ei.copy(G).addScaledVector(Bs,Math.cos(re)*me).addScaledVector(q,Math.sin(re)*me).addScaledVector(Ui,(m()-.5)*Wl),h.push(ei.x,ei.y,ei.z),u.push(it+(m()-.5)*Wl),d.push(m()),p.push(y.r,y.g,y.b)}}}let R=(ue,ze,Q,ee,ge)=>{let le=new Xe;le.setAttribute("position",new Pe(new Float32Array(ue),3)),le.setAttribute("aCol",new Pe(new Float32Array(ze),3)),le.setAttribute("aUV",new Pe(new Float32Array(Q),2)),le.setIndex(new Pe(new Uint32Array(ee),1)),le.computeBoundingSphere();let Le=new ce(le,ge);return Le.frustumCulled=!1,Le.renderOrder=4,Le};this.group.add(R(t,i,s,n,this.riverMat),R(o,a,l,c,this.curtainMat));let T=new Xe;T.setAttribute("position",new Pe(new Float32Array(h),3)),T.setAttribute("aS",new Pe(new Float32Array(u),1)),T.setAttribute("aSeed",new Pe(new Float32Array(d),1)),T.setAttribute("aCol",new Pe(new Float32Array(p),3));let C=new Yt(T,this.windMat);C.frustumCulled=!1,C.renderOrder=5,this.group.add(C),this.windPos=new Float32Array(g);let P=new x,b=[];for(let ue=0;ue<this.windSegStart.length;ue++){let ze=this.windSegStart[ue];P.set((this.windPos[ze*3]+this.windPos[ze*3+3])/2,(this.windPos[ze*3+1]+this.windPos[ze*3+4])/2,(this.windPos[ze*3+2]+this.windPos[ze*3+5])/2).normalize(),this.grid.near(P,Xl+Wl,b);for(let Q of b){let ee=this.cellSegs.get(Q);ee||(ee=[],this.cellSegs.set(Q,ee)),ee.push(ue)}}let w=new xt(1.6,2.3,9,7,3);{let ue=w.getAttribute("position"),ze=77,Q=()=>(ze=ze*16807%2147483647,ze/2147483647);for(let ee=0;ee<ue.count;ee++)Math.abs(ue.getY(ee))<4.49&&(ue.setX(ee,ue.getX(ee)+(Q()-.5)*.5),ue.setZ(ee,ue.getZ(ee)+(Q()-.5)*.5));w.computeVertexNormals()}let D=new bi(3.1,.22,4,20).rotateX(Math.PI/2),O=new Ie({color:6446712,roughness:.9,flatShading:!0,emissive:1182754}),z=new nt({color:new I(1.6,1.1,2.6)}),B=new Rt(w,O,v.length),K=new Rt(D,z,v.length),J=new he,$=new xe,Y=new x(0,1,0),se=new x(1,1,1);v.forEach((ue,ze)=>{$.setFromUnitVectors(Y,ue.dir);let Q=ue.dir.clone().multiplyScalar(ue.r-4.5);J.compose(Q,$,se),B.setMatrixAt(ze,J),J.compose(ue.dir.clone().multiplyScalar(ue.r-5.5),$,se),K.setMatrixAt(ze,J);let ee=ue.side.clone().addScaledVector(ue.dir,-ue.side.dot(ue.dir)).normalize(),ge=new x().crossVectors(ue.dir,ee).normalize(),le=new xe().setFromRotationMatrix(new he().makeBasis(ge,ue.dir.clone(),ee));this.perches.push({name:ue.name,dir:ue.dir.clone(),top:ue.dir.clone().multiplyScalar(ue.r+.35),quat:le})}),B.castShadow=!0,B.frustumCulled=!1,K.frustumCulled=!1,this.perchMeshes.push(B,K),this.group.add(B,K);let de=70;this.streakPos=new Float32Array(de*6),this.streakSeed=new Float32Array(de*4);for(let ue=0;ue<de;ue++)this.streakSeed[ue*4]=m()*Math.PI*2,this.streakSeed[ue*4+1]=3+m()*16,this.streakSeed[ue*4+2]=m(),this.streakSeed[ue*4+3]=3+m()*7;let Se=new Xe;Se.setAttribute("position",new Pe(this.streakPos,3)),this.streaks=new yo(Se,new Rr({color:14208255,transparent:!0,opacity:0,depthWrite:!1,blending:_t})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=7,this.group.add(this.streaks)}windAt(e,t,i){i.strength=0;let s=this.cellSegs.get(this.grid.cellOf(this._q.copy(e).normalize()));if(!s)return 0;let n=Xl,o=-1,a=this.windPos;for(let c of s){let h=this.windSegStart[c]*3;gi.set(a[h],a[h+1],a[h+2]),ei.set(a[h+3],a[h+4],a[h+5]),Ui.copy(ei).sub(gi);let u=Ui.lengthSq(),d=Math.max(0,Math.min(1,Bs.copy(e).sub(gi).dot(Ui)/u));Bs.copy(gi).addScaledVector(Ui,d);let p=Bs.distanceTo(e);p<n&&(n=p,o=c,this._best.copy(Bs),i.tangent.copy(Ui).normalize())}if(o<0)return 0;i.tangent.dot(t)<0&&i.tangent.negate(),i.axisPoint.copy(this._best);let l=n/Xl;return i.strength=1-l*l*(3-2*l),i.strength}along(e,t,i,s,n){let o,a,l;e==="river"?(o=this.riverLines[t],a=0,l=o.length/3):(o=this.windPos,[a,l]=this.windRanges[t]);let c=a+Math.min(l-2,Math.max(0,Math.floor(i*(l-1))));s.set(o[c*3],o[c*3+1],o[c*3+2]),n.set(o[c*3+3],o[c*3+4],o[c*3+5]).sub(s).normalize()}setFogDensity(e){this.riverMat.uniforms.uFogDensity.value=e,this.curtainMat.uniforms.uFogDensity.value=e,this.windMat.uniforms.uFogDensity.value=e}setViewport(e,t){this.windMat.uniforms.uPx.value=e/(2*Math.tan(t*Math.PI/360))}update(e,t,i,s,n){this.time+=e,this.riverMat.uniforms.uTime.value=this.time,this.curtainMat.uniforms.uTime.value=this.time,this.windMat.uniforms.uTime.value=this.time,this.streakAmt+=(s-this.streakAmt)*(1-Math.exp(-e*4));let o=this.streaks.material;if(o.opacity=this.streakAmt*.55,this.streaks.visible=this.streakAmt>.02,!this.streaks.visible)return;let a=Bs.crossVectors(i,n).normalize(),l=gi.crossVectors(a,i).normalize(),c=this.streakSeed.length/4;for(let h=0;h<c;h++){let u=this.streakSeed[h*4],d=this.streakSeed[h*4+1],g=((this.streakSeed[h*4+2]-this.time*2.2)%1+1)%1*90-45,v=this.streakSeed[h*4+3]*(.5+this.streakAmt);ei.copy(t).addScaledVector(a,Math.cos(u)*d).addScaledVector(l,Math.sin(u)*d).addScaledVector(i,g),this.streakPos.set([ei.x,ei.y,ei.z],h*6),ei.addScaledVector(i,-v),this.streakPos.set([ei.x,ei.y,ei.z],h*6+3)}this.streaks.geometry.getAttribute("position").needsUpdate=!0}};var r0=125,QT=90,l0=new x(0,1,0),o0=Te[0],ZT=Te[1],$T=Te[2],eM=Te[3],tM=Te[4],iM=Te[5],sM=Te[6],nM=Te[7],rM=Te[8],zn=new xe,Id=new xe,On=new x,ql=new x,Yl=new ri,a0=new x;function vi(r,e,t,i,s,n=0,o=1,a=1,l=1){zn.setFromUnitVectors(l0,r.dir),Yl.set((e()-.5)*s,e()*Math.PI*2,(e()-.5)*s),Id.setFromEuler(Yl),zn.multiply(Id),On.copy(r.dir).multiplyScalar(Ae+r.h+n),ql.set(i*o,i*a,i*l),t.compose(On,zn,ql)}var jo=(r,e,t,i)=>{let s=t(),n=0;for(;n<4&&(s-=r[n],!(s<=0));n++);i.setHex(e[n]);let o=.85+t()*.3;return i.multiplyScalar(o)};function gs(r,e,t){let i=Ae/e;return ds(r.x*i+t,r.y*i-t*.7,r.z*i+t*1.3)}var Kl=class{constructor(){S(this,"group",new Re);S(this,"grid",new vn(r0));S(this,"kinds",[]);S(this,"cells",new Map);S(this,"wanted",[]);S(this,"lastCentre",new x(1e9,0,0));S(this,"dirty",!0);S(this,"maxRadius",1e3);S(this,"radiusScale",1);S(this,"hab",{dir:new x,h:0,b:new Float32Array(5),wild:1,z:new Float32Array(Te.length)});this.buildKinds();for(let e of this.kinds)for(let t of e.parts)t.frustumCulled=!1,t.count=0,t.visible=!1,this.group.add(t)}setQuality(e){this.radiusScale=e==="high"?1:e==="medium"?.75:.55;for(let t of this.kinds)for(let i of t.parts){let s=i.material.userData.growUniform;s&&(s.value=t.radius*this.radiusScale)}this.dirty=!0}kind(e,t,i,s,n,o,a){let l=s.map(([c,h])=>{_f(h,t);let u=new Rt(c,h,i);return u.name="scatter:"+e,u});for(let c of l)c.setColorAt(0,new I(1,1,1));this.kinds.push({name:e,parts:l,radius:t,max:i,chance:n,place:o,needsFlat:a,count:0})}buildKinds(){{let e=new xt(.05,.09,2.4,4,1,!0).translate(0,1.2,0),t=new di(.34,0).scale(1,1.3,1).translate(0,2.6,0),i=new Ie({color:2893372,roughness:.9}),s=new nt({color:new I(2.4,2.4,2.4)}),n=[16765562,11111423,9434588,16751812,14083327];this.kind("lantern-flower",480,2600,[[e,i],[t,s]],o=>{let l=(o.b[0]*.35+o.b[1]*1+o.b[2]*.3+o.b[3]*.7+o.b[4]*.25)*o.wild+o.z[0]*.6;return l<.01?0:.2*l*pe(-.15,.55,gs(o.dir,70,11))},(o,a,l,c)=>(vi(o,a,l,.7+a()*1,.3,-.1),o.z[0]>.3?c.setHex(11898111).multiplyScalar(.9+a()*.3):jo(o.b,n,a,c),!0))}{let e=new xt(.18,.36,5,5,1,!0).translate(0,2.5,0),t=new di(1,0).scale(2.2,3.4,2.2).translate(0,6.8,0),i=new Ie({color:2235696,roughness:.85}),s=new Ie({color:12120298,emissive:2059888,emissiveIntensity:1,roughness:.12,metalness:.25,flatShading:!0}),n=[10479832,11837695,9434592,16756944,14215423];this.kind("crystal-tree",1e3,900,[[e,i],[t,s]],o=>o.wild<.01?0:.03*(o.b[0]*.15+o.b[1]*.35+o.b[2]*1+o.b[3]*.15+o.b[4]*.5)*o.wild*pe(-.3,.4,gs(o.dir,160,23)),(o,a,l,c)=>(vi(o,a,l,.8+a()*1.4,.12,-.4),jo(o.b,n,a,c),!0),.35)}{let e=new wi(1,0).scale(1.4,.8,1.1),t=new Ie({color:9210024,emissive:1840692,roughness:.8,flatShading:!0});this.kind("float-stone",800,500,[[e,t]],i=>.022*(i.b[0]*.35+i.b[1]*.3+i.b[2]*.2+i.b[3]*.2+i.b[4]*1)*i.wild,(i,s,n,o)=>{let a=.8+s()*2.6;return zn.setFromEuler(Yl.set(s()*6.3,s()*6.3,s()*6.3)),On.copy(i.dir).multiplyScalar(Ae+i.h+2.2+s()*8*a),n.compose(On,zn,ql.set(a,a,a)),o.setRGB(1,1,1).multiplyScalar(.85+s()*.3),!0})}{let e=new Ds(.22,6,5,8).translate(0,3,0),t=e.getAttribute("position");for(let n=0;n<t.count;n++){let o=t.getY(n),a=o*.55,l=t.getX(n),c=t.getZ(n);t.setXYZ(n,l*Math.cos(a)-c*Math.sin(a)+Math.sin(o*.5)*.35,o,l*Math.sin(a)+c*Math.cos(a))}e.computeVertexNormals(),Tf(e,0,6,new I(.05,.02,.05),new I(1.6,.7,1.1),2.2);let i=new nt({vertexColors:!0}),s=[16763040,13672703,10551272,16754896,14739711];this.kind("spiral-reed",520,1800,[[e,i]],n=>n.wild<.01?0:.09*(n.b[3]*1+n.b[1]*.35+n.b[2]*.15)*n.wild*pe(-.1,.5,gs(n.dir,55,31)),(n,o,a,l)=>(vi(n,o,a,.6+o()*.9,.35,-.2),jo(n.b,s,o,l),!0))}{let e=new wi(1,0).translate(0,.55,0),t=new wi(.75,0).translate(.9,.35,.3),i=ko([e,t]),s=new Ie({color:3819104,roughness:.95,flatShading:!0}),n=[5929556,6969996,4885124,9067120,6977686];this.kind("puff-bush",700,1500,[[i,s]],o=>o.wild<.01?0:.055*(o.b[0]*1+o.b[1]*.4+o.b[2]*.6+o.b[3]*.5+o.b[4]*.2)*o.wild*pe(-.2,.5,gs(o.dir,90,41)),(o,a,l,c)=>(vi(o,a,l,.9+a()*1.7,.3,-.35,1,.8,1),jo(o.b,n,a,c),!0),.45)}{let e=new nn(1.3,10).rotateX(-Math.PI/2),t=new nt({color:new I(1.5,1.5,1.5),side:zt,transparent:!0,opacity:.72,depthWrite:!1}),i=[16773320,14207231,13172720,16765156,15266047];this.kind("moon-petal",520,900,[[e,t]],s=>s.wild<.01?0:.03*(s.b[3]*.8+s.b[2]*.8+s.b[4]*.5+s.b[1]*.4)*s.wild*pe(0,.6,gs(s.dir,80,53)),(s,n,o,a)=>{let l=.7+n()*1.1;return zn.setFromUnitVectors(l0,s.dir).multiply(Id.setFromEuler(Yl.set((n()-.5)*.5,n()*6.3,(n()-.5)*.5))),On.copy(s.dir).multiplyScalar(Ae+s.h+1+n()*3.5),o.compose(On,zn,ql.set(l,l,l)),jo(s.b,i,n,a),!0})}{let e=new xt(.75,1.3,1,6,1).translate(0,.5,0),t=new Ie({color:6185584,roughness:.95,flatShading:!0,emissive:789014});this.kind("menhir",900,220,[[e,t]],i=>.005*(i.b[0]*1+i.b[1]*.6+i.b[4]*.4)*i.wild,(i,s,n,o)=>(vi(i,s,n,1+s()*1.1,.2,-1.2,1,4+s()*5,1),o.setRGB(1,1,1),!0),.3)}{let e=new xt(.09,.14,8.5,5).translate(0,4.25,0),t=new Ds(1.7,3.6,6).translate(0,9.6,0);this.kind("bamboo",620,3400,[[e,new Ie({color:5602374,roughness:.8})],[t,new Ie({color:3034410,roughness:.9})]],i=>.55*pe(.15,.6,i.z[8]),(i,s,n,o)=>(vi(i,s,n,.7+s()*.8,.08,-.3),o.setRGB(1,1,1).multiplyScalar(.85+s()*.3),!0))}{let e=new Ds(.55,9,5).translate(0,4.5,0),t=new Ie({color:723985,roughness:.22,metalness:.45,envMapIntensity:1.1});this.kind("glass-needle",1e3,1200,[[e,t]],i=>.075*pe(.1,.5,i.z[3]),(i,s,n,o)=>{let a=.6+s()*1.5;return vi(i,s,n,a,.7,-1.5,1,.8+s()*.9,1),o.setRGB(1,1,1),!0})}{let e=new wi(1,0),t=new Ie({color:3024418,roughness:.95,flatShading:!0});this.kind("ember-rock",800,900,[[e,t]],n=>.085*pe(.1,.5,n.z[6]),(n,o,a,l)=>{let c=.5+o()*2.2;return vi(n,o,a,c,.6,-c*.4,1,.7,1),l.setRGB(1,1,1),!0});let i=new di(.35,0),s=new nt({color:new I(3.2,1.1,.3)});this.kind("ember",450,900,[[i,s]],n=>n.z[6]<.2?0:.14*pe(.2,.6,n.z[6])*pe(0,.6,gs(n.dir,40,61)),(n,o,a,l)=>(vi(n,o,a,.6+o()*1.2,2,.05),l.setRGB(1,.6+o()*.4,.5+o()*.5),!0))}{let e=new Ds(.6,7,5).translate(0,3.5,0),t=new Ie({color:11070692,emissive:1727064,emissiveIntensity:1,roughness:.05,metalness:.3,transparent:!0,opacity:.78,flatShading:!0});this.kind("glass-spire",1e3,500,[[e,t]],i=>i.z[7]<.15?0:.02*pe(.15,.6,i.z[7])*pe(-.1,.5,gs(i.dir,120,71)),(i,s,n,o)=>(vi(i,s,n,.7+s()*1.8,.3,-.5,1,.7+s(),1),o.setRGB(1,1,1),!0))}{let e=new xt(.28,.5,6,5,1,!0).translate(0,3,0),t=new Ds(3.4,7.5,8,1,!0).rotateX(Math.PI).translate(0,5.2,0);this.kind("weeping-tree",900,700,[[e,new Ie({color:1975856,roughness:.9})],[t,new Ie({color:2772062,emissive:797246,roughness:.8,side:zt,flatShading:!0})]],i=>i.z[5]<.15?0:.05*pe(.15,.55,i.z[5])*pe(-.3,.4,gs(i.dir,110,83)),(i,s,n,o)=>(vi(i,s,n,.8+s()*1.1,.12,-.3),o.setRGB(1,1,1).multiplyScalar(.8+s()*.4),!0),.35)}{let e=new di(1,0).scale(.8,2.6,.8).translate(0,1.6,0),t=new Ie({color:14873343,emissive:3034234,emissiveIntensity:1,roughness:.08,metalness:.15,transparent:!0,opacity:.86,flatShading:!0});this.kind("ice-crystal",700,700,[[e,t]],i=>i.z[1]<.15||i.h<24?0:.06*pe(.15,.5,i.z[1])*pe(24,34,i.h)*pe(-.2,.5,gs(i.dir,60,97)),(i,s,n,o)=>(vi(i,s,n,.6+s()*1.8,.6,-.6),o.setRGB(1,1,1),!0))}{let e=new Ds(.75,1.3,5).translate(0,.55,0),t=new Ie({color:6965884,roughness:.95,flatShading:!0});this.kind("heather",460,2200,[[e,t]],i=>{let s=i.z[0]*.9+i.b[1]*i.wild*.45;return s<.01?0:.16*s*pe(-.1,.5,gs(i.dir,45,101))},(i,s,n,o)=>(vi(i,s,n,.7+s()*1.1,.3,-.1,1,.7+s()*.6,1),o.setRGB(.8+s()*.4,.75+s()*.3,.9+s()*.3),!0))}{let e=ko([0,1,2,3].map(i=>new xt(.03,.06,2.6+i*.3,3).translate(Math.cos(i*1.7)*.4,1.3+i*.15,Math.sin(i*1.7)*.4))),t=new Ie({color:6057036,roughness:.9});this.kind("shore-reed",460,1400,[[e,t]],i=>.45*pe(.1,.4,i.z[2])*pe(.4,.9,i.h)*pe(3.5,2.2,i.h),(i,s,n,o)=>(vi(i,s,n,.8+s()*.7,.3,-.2),o.setRGB(1,1,1),!0))}{let e=new sn(.5,2.4,3,6).translate(0,1.2,0),t=new ft({color:526350,roughness:.07,clearcoat:1,clearcoatRoughness:.04});this.kind("ink-drip",700,500,[[e,t]],i=>{if(i.z[4]<=0)return 0;let s=Math.acos(Math.min(1,i.dir.dot(tM.dir)));return .05*pe(.02,.04,s)*pe(.1,.07,s)},(i,s,n,o)=>(vi(i,s,n,.6+s()*1.4,.4,-.8,1,.6+s()*1.4,1),o.setRGB(1,1,1),!0))}for(let e of this.kinds)this.maxRadius=Math.max(this.maxRadius,e.radius)}generate(e){let[t,i,s]=this.grid.unkey(e),n=Gl(e,7),o=this.grid.point(t,i,s,.5,.5,new x),a=this.kinds.map(()=>({m:[],c:[],n:0})),l=this.hab,c=new he,h=new I,u=Math.acos(Math.min(1,o.dot(o0.dir)));for(let d=0;d<QT;d++){this.grid.point(t,i,s,n(),n(),l.dir);let p=n();if(u<oi(400)&&Math.acos(Math.min(1,l.dir.dot(o0.dir)))<oi(110)||(l.h=ps(l.dir),l.h<.5))continue;hd(l.dir,l.b);let g=0;for(let f=0;f<Te.length;f++){let m=Hr(Te[f],l.dir);l.z[f]=m,m>g&&(g=m)}if(l.wild=1-g,l.z[9]>.05)continue;let v=0;for(let f=0;f<this.kinds.length;f++){let m=this.kinds[f];if(v+=m.chance(l),!(p>=v)){if(m.needsFlat!==void 0&&(gl(l.dir,"surface",a0),1-a0.dot(l.dir)>m.needsFlat))break;if(m.place(l,n,c,h)){let E=a[f];for(let _=0;_<16;_++)E.m.push(c.elements[_]);E.c.push(h.r,h.g,h.b),E.n++}break}}}return{key:e,centre:o,per:a.map(d=>({m:new Float32Array(d.m),c:new Float32Array(d.c),n:d.n}))}}update(e,t,i=2.5){let s=On.copy(t).normalize();if(t.length()-Ae>2500)this.cells.size&&(this.cells.clear(),this.dirty=!0);else if(s.distanceTo(this.lastCentre)*Ae>30||this.dirty){this.lastCentre.copy(s),this.grid.near(s,this.maxRadius*this.radiusScale+60,this.wanted);let o=new Set(this.wanted);for(let c of this.cells.keys())o.has(c)||(this.cells.delete(c),this.dirty=!0);let a=new x,l=this.wanted.filter(c=>!this.cells.has(c)).map(c=>{let[h,u,d]=this.grid.unkey(c);return{k:c,d:this.grid.point(h,u,d,.5,.5,a).dot(s)}});if(l.length){l.sort((h,u)=>u.d-h.d);let c=performance.now();for(let{k:h}of l)if(this.cells.set(h,this.generate(h)),this.dirty=!0,performance.now()-c>i)break;this.cells.size<this.wanted.length&&this.lastCentre.set(1e9,0,0)}}this.dirty&&(this.repack(s),this.dirty=!1)}repack(e){let t=[...this.cells.values()].map(i=>({c:i,d:Math.acos(Math.min(1,i.centre.dot(e)))*Ae}));t.sort((i,s)=>i.d-s.d);for(let i=0;i<this.kinds.length;i++){let s=this.kinds[i],n=s.radius*this.radiusScale+r0,o=0,a=s.parts[0],l=a.instanceMatrix.array,c=a.instanceColor.array;for(let{c:h,d:u}of t){if(u>n)break;let d=h.per[i];if(!d.n)continue;let p=Math.min(d.n,s.max-o);if(l.set(d.m.subarray(0,p*16),o*16),c.set(d.c.subarray(0,p*3),o*3),o+=p,o>=s.max)break}s.count=o;for(let h=0;h<s.parts.length;h++){let u=s.parts[h];h>0&&(u.instanceMatrix.array.set(l.subarray(0,o*16)),u.instanceColor.array.set(c.subarray(0,o*3))),u.count=o,u.visible=o>0,u.instanceMatrix.clearUpdateRanges(),u.instanceMatrix.addUpdateRange(0,Math.max(16,o*16)),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.clearUpdateRanges(),u.instanceColor.addUpdateRange(0,Math.max(3,o*3)),u.instanceColor.needsUpdate=!0)}}}counts(){let e={};for(let t of this.kinds)e[t.name]=t.count;return e}};var oM=280,c0=1600,h0="violet-flame-planet:dreams:v1",aM=60,u0=["A DOOR YOU REMEMBER FROM SOMEWHERE","THE SKY HERE KNOWS YOUR NAME","EVERY STONE IS DREAMING OF FLIGHT","THE MOON LEFT THIS HERE FOR YOU","SOMEONE IS HUMMING UNDER THE HILLS","THE RIVERS RUN BOTH WAYS AT NIGHT","YOU HAVE FLOWN HERE BEFORE","THE WIND IS MADE OF OLD SONGS","A LANTERN WAITS IN THE BAMBOO","THE PAGE TURNS WHEN YOU SLEEP","FEATHERS FALL UPWARD HERE","THE LAKE REMEMBERS THE SKY","THE STARS ARE CLOSER THAN THEY LOOK","SOMEWHERE A BELL IS RINGING UNDERWATER"],d0=[11832575,16765562,9434588,16751812,14083327],lM=`
  attribute vec3 aDir;
  uniform float uT, uPx;
  varying float vA;
  void main() {
    float e = 1.0 - pow(1.0 - uT, 3.0);
    vec3 p = position + aDir * e * 16.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vA = 1.0 - uT;
    gl_PointSize = clamp(uPx * 0.9 * (1.0 - uT * 0.6) / max(1.0, -mv.z), 1.5, 24.0);
    gl_Position = projectionMatrix * mv;
  }`,cM=`
  uniform vec3 uCol;
  varying float vA;
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float a = (1.0 - r) * vA;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uCol * 1.8, a);
  }`;function hM(){let r=document.createElement("canvas");r.width=64,r.height=256;let e=r.getContext("2d");e.clearRect(0,0,64,256);let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(255,255,255,0.95)"),t.addColorStop(1,"rgba(220,200,255,0.75)"),e.fillStyle=t,e.beginPath(),e.moveTo(32,6),e.bezierCurveTo(58,60,54,170,34,232),e.lineTo(30,232),e.bezierCurveTo(10,170,6,60,32,6),e.fill(),e.strokeStyle="rgba(0,0,0,0.55)",e.lineWidth=1;for(let s=24;s<225;s+=7)e.beginPath(),e.moveTo(32,s),e.lineTo(8+s%3,s-9),e.stroke(),e.beginPath(),e.moveTo(32,s),e.lineTo(56-s%3,s-9),e.stroke();e.strokeStyle="rgba(255,255,255,1)",e.lineWidth=2.5,e.beginPath(),e.moveTo(32,4),e.lineTo(32,252),e.stroke();let i=new Mi(r);return i.colorSpace=Si,i}var Ld=class{constructor(){S(this,"points");S(this,"mat");S(this,"t",1);let t=new Float32Array(138);for(let s=0;s<46;s++){let n=new x(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(.4+Math.random()*.6);t.set([n.x,n.y,n.z],s*3)}let i=new Xe;i.setAttribute("position",new Pe(new Float32Array(138),3)),i.setAttribute("aDir",new Pe(t,3)),this.mat=new at({vertexShader:lM,fragmentShader:cM,uniforms:{uT:{value:1},uPx:{value:600},uCol:{value:new I}},transparent:!0,depthWrite:!1,blending:_t}),this.points=new Yt(i,this.mat),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=8}fire(e,t,i){this.points.position.copy(e),this.mat.uniforms.uCol.value.copy(t),this.mat.uniforms.uPx.value=i,this.t=0,this.points.visible=!0}update(e){this.t>=1||(this.t=Math.min(1,this.t+e/1.3),this.mat.uniforms.uT.value=this.t,this.t>=1&&(this.points.visible=!1))}},Jl=class{constructor(e){S(this,"events",e);S(this,"group",new Re);S(this,"grid",new vn(oM));S(this,"cells",new Map);S(this,"found",new Set);S(this,"featherTaken",new Map);S(this,"keys",[]);S(this,"lastDir",new x(1e9,0,0));S(this,"motes");S(this,"halos");S(this,"haloPos");S(this,"haloCol");S(this,"feathers");S(this,"rings");S(this,"gems");S(this,"bursts",[]);S(this,"time",0);S(this,"px",600);S(this,"active",[]);S(this,"_m",new he);S(this,"_q",new xe);S(this,"_q2",new xe);S(this,"_p",new x);S(this,"_s",new x);S(this,"_d",new x);try{let o=localStorage.getItem(h0);if(o)for(let a of JSON.parse(o))this.found.add(a)}catch{}let t=160,i=40,s=16;this.motes=new Rt(new Ut(.85,8,6),new nt({color:new I(2.6,2.6,2.6)}),t),this.motes.setColorAt(0,new I(1,1,1)),this.haloPos=new Float32Array(t*3),this.haloCol=new Float32Array(t*3);let n=new Xe;n.setAttribute("position",new Pe(this.haloPos,3)),n.setAttribute("color",new Pe(this.haloCol,3)),this.halos=new Yt(n,new Ti({size:11,sizeAttenuation:!0,map:Dr(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:_t})),this.feathers=new Rt(new cs(.9,3.2),new nt({map:hM(),color:new I(1.9,1.4,2.8),side:zt,alphaTest:.35,transparent:!0}),i),this.rings=new Rt(new bi(3.4,.24,8,40),new nt({color:new I(2.8,2.2,1.1)}),s),this.gems=new Rt(new di(.9,0),new nt({color:new I(3,2.6,1.6)}),s);for(let o of[this.motes,this.feathers,this.rings,this.gems])o.frustumCulled=!1,o.count=0;this.halos.frustumCulled=!1,this.group.add(this.motes,this.halos,this.feathers,this.rings,this.gems);for(let o=0;o<6;o++){let a=new Ld;this.bursts.push(a),this.group.add(a.points)}}get dreamsFound(){let e=0;for(let t of this.found)t.endsWith(":mote")&&e++;return e}setViewport(e,t){this.px=e/(2*Math.tan(t*Math.PI/360))}save(){try{localStorage.setItem(h0,JSON.stringify([...this.found]))}catch{}}generate(e){let[t,i,s]=this.grid.unkey(e),n=Gl(e,99),o=[],a=(h,u)=>{let d=this.grid.point(t,i,s,.1+n()*.8,.1+n()*.8,new x),p=Math.max(0,ps(d));return{dir:d,pos:d.clone().multiplyScalar(Ae+p+h+n()*u)}},l=this.grid.point(t,i,s,.5,.5,new x),c=Hr(Te[9],l)>.2;if(n()<(c?.2:.62)){let{dir:h,pos:u}=a(5,9);o.push({id:`${e}:mote`,kind:"mote",pos:u,up:h,phase:n()*6.28,color:new I(d0[Math.floor(n()*d0.length)]),line:""})}if(!c&&n()<.13){let{dir:h,pos:u}=a(7,14);o.push({id:`${e}:feather`,kind:"feather",pos:u,up:h,phase:n()*6.28,color:new I(13150463),line:""})}if(!c&&n()<.045){let{dir:h,pos:u}=a(14,16);o.push({id:`${e}:echo`,kind:"echo",pos:u,up:h,phase:n()*6.28,color:new I(16767120),line:u0[Math.floor(n()*u0.length)]})}return o}update(e,t,i,s){this.time+=e;for(let u of this.bursts)u.update(e);if(this.group.visible=s,!s)return;let n=this._d.copy(i).normalize();if(n.distanceTo(this.lastDir)*Ae>60){this.lastDir.copy(n),this.grid.near(n,c0,this.keys);let u=new Set(this.keys);for(let d of this.cells.keys())u.has(d)||this.cells.delete(d);for(let d of this.keys)this.cells.has(d)||this.cells.set(d,this.generate(d));this.active=[];for(let d of this.cells.values())for(let p of d)this.active.push(p)}let o=0,a=0,l=0,c=this.time;for(let u of this.active){if(u.kind!=="feather"&&this.found.has(u.id))continue;if(u.kind==="feather"){let v=this.featherTaken.get(u.id);if(v!==void 0&&c-v<aM)continue}let d=Math.sin(c*.9+u.phase)*1.2;this._p.copy(u.pos).addScaledVector(u.up,d);let p=this._p.distanceTo(t),g=u.kind==="mote"?7.5:u.kind==="feather"?8:6;if(p<g){this.collect(u,this._p);continue}if(!(p>c0))if(u.kind==="mote"&&o<160){let v=1+.15*Math.sin(c*3+u.phase);this._m.compose(this._p,this._q.identity(),this._s.set(v,v,v)),this.motes.setMatrixAt(o,this._m),this.motes.setColorAt(o,u.color),this.haloPos.set([this._p.x,this._p.y,this._p.z],o*3),this.haloCol.set([u.color.r*.9,u.color.g*.9,u.color.b*.9],o*3),o++}else u.kind==="feather"&&a<40?(this._q.setFromUnitVectors(qo,u.up),this._q2.setFromAxisAngle(qo,c*.8+u.phase),this._q.multiply(this._q2),this._q2.setFromAxisAngle(uM,.5+Math.sin(c*.7+u.phase)*.35),this._q.multiply(this._q2),this._m.compose(this._p,this._q,this._s.set(1,1,1)),this.feathers.setMatrixAt(a++,this._m)):u.kind==="echo"&&l<16&&(this._q.setFromUnitVectors(qo,u.up),this._q2.setFromAxisAngle(qo,c*.25+u.phase),this._q.multiply(this._q2),this._m.compose(this._p,this._q,this._s.set(1,1,1)),this.rings.setMatrixAt(l,this._m),this._q2.setFromAxisAngle(qo,c*1.4),this._q.multiply(this._q2),this._m.compose(this._p,this._q,this._s.set(1,1.5,1)),this.gems.setMatrixAt(l,this._m),l++)}this.motes.count=o,this.feathers.count=a,this.rings.count=l,this.gems.count=l;for(let u of[this.motes,this.feathers,this.rings,this.gems])u.visible=u.count>0,u.instanceMatrix.needsUpdate=!0;this.motes.instanceColor&&(this.motes.instanceColor.needsUpdate=!0);let h=this.halos.geometry;h.setDrawRange(0,o),h.getAttribute("position").needsUpdate=!0,h.getAttribute("color").needsUpdate=!0,this.halos.visible=o>0}collect(e,t){if((this.bursts.find(s=>s.t>=1)??this.bursts[0]).fire(t,e.color,this.px),e.kind==="feather"){this.featherTaken.set(e.id,this.time),this.events.onFeather();return}this.found.add(e.id),this.save(),e.kind==="mote"?this.events.onMote(this.dreamsFound):this.events.onEcho(e.line)}get loaded(){return this.active.length}},qo=new x(0,1,0),uM=new x(0,0,1);var dM=document.getElementById("loading-status"),pM=Math.cos(6e3/Ae),Fr=r=>{dM.textContent=r},Ql=()=>new Promise(r=>requestAnimationFrame(()=>r()));async function mM(){let r=document.getElementById("app"),e=new Xa({antialias:!0,powerPreference:"high-performance"});e.setSize(window.innerWidth,window.innerHeight),e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.toneMapping=Zm,e.toneMappingExposure=1.3,e.outputColorSpace=Si,e.shadowMap.enabled=!0,e.shadowMap.type=Qm,e.domElement.classList.add("webgl"),r.appendChild(e.domElement);let t=new ja,i=18e-5;t.fog=new tn(2761040,i);let s=new jt(62,window.innerWidth/window.innerHeight,.5,8e4);s.position.copy(Te[0].dir).multiplyScalar(Ae+100);let n=new _l(t),o=vf();Fr("RAISING THE MOOR\u2026"),await Ql();let a=gf(),l=new Fo("surface",a,o.surface);t.add(l.group),l.prewarm(Te[0].dir,30),Fr("PAINTING THE BACK OF THE PAGE\u2026"),await Ql();let c=new Fo("under",a,o.under);c.group.visible=!1,t.add(c.group);let h=wf(t),u=new Rl;t.add(u.surfaceGroup,u.underGroup),u.setLayer("surface"),Fr("LIGHTING THE DREAM ROADS\u2026"),await Ql();let d=new jl;t.add(d.group);let p=new Vl;t.add(p.surfaceGroup,p.underGroup),p.setLayer("surface"),Fr("GROWING THE WILDS\u2026"),await Ql();let g=new Kl;t.add(g.group),g.update(0,s.position,400),Fr("CALLING SHION\u2026");let[v]=await Promise.all([Tl.load("models/raven_game_photoreal.glb"),n.loadEnvironment(e,t).catch(()=>{})]),f=new Al,m=new bl(v),E=[...h.perches,...p.perches,...d.perches];m.setPerches(E),t.add(m.object),m.attachInput(e.domElement),m.wind=(j,L,M)=>m.layer==="surface"?d.windAt(j,L,M):0,m.onHopFail=()=>f.showToast("NO STONE THAT WAY \u2014 TURN WITH A / D"),e.domElement.addEventListener("click",()=>{if(document.pointerLockElement!==e.domElement){let j=e.domElement.requestPointerLock();j&&typeof j.catch=="function"&&j.catch(()=>{})}});let _=new Jl({onMote:j=>f.setDreams(j),onFeather:()=>{m.addTailwind(5),f.showToast("TAILWIND")},onEcho:j=>f.showToast(j)});t.add(_.group),f.setDreams(_.dreamsFound);let y=new ts(new zi({map:Dr("rgba(255,236,190,1)","rgba(200,160,255,0.4)"),color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1,opacity:.9}));y.scale.set(.045,.045,1),y.renderOrder=998,y.visible=!1,t.add(y);let R=new Ro(e);R.addPass(new Ao(t,s));let T=new Dn(new ie(window.innerWidth,window.innerHeight),.6,.55,.8);R.addPass(T),R.addPass(new Co);let C=!0,P="high",b=j=>{P=j,B?.setQuality(j),l.setQuality(j),c.setQuality(j),g.setQuality(j),j==="high"?(e.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.moonLight.castShadow=!0,C=!0,D.setQualityFrac(1)):j==="medium"?(e.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),n.moonLight.castShadow=!1,C=!0,D.setQualityFrac(.65)):(e.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),n.moonLight.castShadow=!1,C=!1,D.setQualityFrac(.35)),Le()},w=new Re;t.add(w);let D=new Cl;D.onToast=j=>f.showToast(j),D.attachWorld(t),w.add(D.group);let O=new Dl;O.onToast=j=>f.showToast(j),w.add(O.group);let z=[D,O],B=null,K=null,J={camera:s,lightDir:Gi,sky:{top:new I,hor:new I,fog:new I,fogDensity:0,light:new I}},$=null,Y=null;Nl.load().then(j=>{B=j,j.setQuality(P),w.add(j.group)}).catch(()=>{}),Fl.load().then(j=>{$=j,w.add(j.group)}).catch(()=>{}),kl.load().then(j=>{Y=j,w.add(j.group)}).catch(()=>{});let se=new Re;t.add(se);let de=new Ol(se),Se=()=>{if(m.layer!=="surface"){f.showToast("NO VIPERS IN THE REFLECTION");return}let j=new x;m.forward(j);let L=new x;m.upAt(m.pos,L),de.cast(m.time,m.pos,j,L)||f.showToast(`VIPERS RETURN IN ${Math.ceil(de.cooldownRemaining(m.time))}s`)};m.onSummon=Se;let ue=document.getElementById("touch-ui"),ze=new zl(m,ue,Se),Q=l;m.onLayerChange=j=>{n.setLayer(j,t),l.group.visible=j==="surface",c.group.visible=j==="under",w.visible=j==="surface",se.visible=j==="surface",g.group.visible=j==="surface",d.group.visible=j==="surface",d.setFogDensity(j==="surface"?i:85e-5),p.setLayer(j),de.clear(),u.setLayer(j),Q=j==="surface"?l:c;let L=m.pos.clone().normalize();Q.prewarm(L,40),f.showToast(j==="under"?"THE REFLECTION WORLD":"THE SURFACE")};let ee=document.getElementById("btn-labels"),ge=()=>{ee.textContent=u.visible?"On":"Off"};ee.addEventListener("click",()=>{u.toggle(),u.setLayer(m.layer),ge()});let le=document.getElementById("btn-invert");le.addEventListener("click",()=>{m.invertY=!m.invertY,le.textContent=m.invertY?"On":"Off"}),window.addEventListener("keydown",j=>{j.code==="KeyT"&&(u.toggle(),u.setLayer(m.layer),ge())}),document.getElementById("sel-quality").addEventListener("change",j=>{b(j.target.value)});function Le(){s.aspect=window.innerWidth/window.innerHeight,s.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight),R.setSize(window.innerWidth,window.innerHeight);let j=window.innerHeight*e.getPixelRatio();d.setViewport(j,s.fov),_.setViewport(j,s.fov)}window.addEventListener("resize",Le),Le();let we=new I,Ve=new I,mt=(j,L)=>{let M=L==="surface"?Te:Zt;we.setRGB(0,0,0);let H=0;for(let q of M){let V=Math.acos(Math.min(1,j.dot(q.dir))),ae=pe(q.radius*1.3,q.radius*.6,V);ae<=0||(Ve.setHex(q.tint),we.r+=Ve.r*ae,we.g+=Ve.g*ae,we.b+=Ve.b*ae,H+=ae)}let G=Math.max(0,1-H);return Ve.setHex(L==="surface"?sf:nf),we.r+=Ve.r*G,we.g+=Ve.g*G,we.b+=Ve.b*G,we.multiplyScalar(1/(H+G))},Ge=null;new URLSearchParams(window.location.search).has("debug")&&(Ge={flight:m,camera:s,scene:t,renderer:e,surfaceTerrain:l,underTerrain:c,scatter:g,finds:_,paths:d,landmarks:p,sky:n,perches:E,get shapeshifter(){return B},view(j,L){K=j&&L?{pos:j.clone(),target:L.clone()}:null},showShion(j){v.group.visible=j},teleport(j,L,M=60,H=0,G=35){let q=dl(j,L),V=q.clone(),ae=new x(0,1,0).addScaledVector(V,-V.y).normalize(),re=new x().crossVectors(ae,V).normalize(),me=H*Math.PI/180,Fe=ae.clone().multiplyScalar(Math.cos(me)).addScaledVector(re,Math.sin(me)).normalize(),ne=new x().crossVectors(V,Fe).normalize(),Ee=m;Ee.perched=!1,Ee.currentPerch=null,Ee.hopState=null,m.pos.copy(q).multiplyScalar(Mt(q,"surface")+M),m.quat.setFromRotationMatrix(new he().makeBasis(ne,V,Fe)),m.speed=G,Ee.camInit=!1,l.prewarm(q,M)},hud:()=>({zone:document.getElementById("hud-zone")?.textContent,speed:m.speed,alt:m.altitude,wind:m.windStrength}),onRoad(j,L,M,H=0,G=35){let q=new x,V=new x;d.along(j,L,M,q,V);let ae=q.clone().normalize();q.addScaledVector(ae,H);let re=V.addScaledVector(ae,-V.dot(ae)).normalize(),me=new x().crossVectors(ae,re).normalize(),Fe=m;Fe.perched=!1,Fe.currentPerch=null,Fe.hopState=null,Fe.camInit=!1,m.pos.copy(q),m.quat.setFromRotationMatrix(new he().makeBasis(me,ae,re)),m.speed=G,l.prewarm(ae,Math.max(20,m.pos.length()-Mt(ae,"surface")))},viewLandmark(j,L=700,M=80,H=0){let G=p.list[j],q=G.base.clone().normalize(),V=G.layer,ae=Te[0].dir,re=ae.clone().addScaledVector(q,-ae.dot(q));re.lengthSq()<1e-6&&(re=new x(0,1,0).addScaledVector(q,-q.y)),re.normalize(),H&&re.applyAxisAngle(q,H);let me=V==="surface"?Ae:Ae-700,Fe=q.clone().multiplyScalar(Math.cos(L/me)).addScaledVector(re,Math.sin(L/me)).normalize(),ne=V==="surface"?Fe.clone():Fe.clone().negate();m.layer!==V&&(m.layer=V,m.onLayerChange?.(V));let Ee=Mt(Fe,V);m.pos.copy(Fe).multiplyScalar(V==="surface"?Ee+M:Ee-M);let ke=G.base.clone().addScaledVector(G.up,M).sub(m.pos);ke.addScaledVector(ne,-ke.dot(ne)).normalize();let be=new x().crossVectors(ne,ke).normalize();m.quat.setFromRotationMatrix(new he().makeBasis(be,ne,ke));let et=m;return et.perched=!1,et.currentPerch=null,et.hopState=null,et.camInit=!1,m.speed=20,(V==="surface"?l:c).prewarm(Fe,M),G.name}},window.__vf=Ge);let it=new bo,F=new x,Pt=new x,je=new x,Je="1",Ce=!0;b("high"),document.getElementById("loading").classList.add("done"),f.showToast("ZONE 1 \u2014 HOME MOOR");let $e=j=>{m.update(j),m.updateCamera(s,j),K&&(s.position.copy(K.pos),s.up.copy(K.pos).normalize(),s.lookAt(K.target)),Q.update(j,s.position),m.upAt(m.pos,Pt),h.update(j,m.pos,Pt),F.copy(m.pos).normalize(),n.setTint(mt(F,m.layer)),n.update(j,s,m.pos,t),p.update(j,s.position,m.layer),m.forward(je);let L=m.windStrength>.01?m.windProbe.tangent:je;if(d.update(j,m.pos,L,m.layer==="surface"?m.windStrength:0,Pt),m.layer==="surface"&&g.update(j,s.position),_.update(j,m.pos,s.position,m.layer==="surface"),m.layer==="surface"){let V=Ee=>F.dot(Te[Ee].dir)>pM,ae=V(1),re=V(0),me=V(4),Fe=V(2),ne=V(3);D.group.visible=ae,O.group.visible=re,ae&&D.update(j,m),re&&O.update(j,m),B&&(B.group.visible=me,me&&(n.reflectColors(J.sky),J.sky.fog.copy(t.fog.color),J.sky.fogDensity=t.fog.density,B.update(j,m.pos,J))),$&&($.group.visible=Fe,Fe&&$.update(j)),Y&&(Y.group.visible=ne,ne&&Y.update(j,m.pos)),de.update(j,m.time,m.pos,je,Pt,z)}let M=ue.classList.contains("on");if(m.perched&&m.hopTarget){y.visible=!0,y.position.copy(m.hopTarget.top).addScaledVector(Pt,4);let V=m.pos.distanceTo(m.hopTarget.top)/1e3;f.hint(`${M?"HOP":"F \xB7 HOP"} TO ${m.hopTarget.name.toUpperCase()} \xB7 ${V.toFixed(1)} KM`)}else y.visible=!1,m.perched?f.hint(M?"STICK \xB7 TURN TO FIND A STONE":"A / D \xB7 TURN TO FIND A STONE"):Ce&&f.hint("");Ce=m.perched,ze.setPerched(m.perched);let H=lf(F,m.layer);H&&H.id!==Je&&(Je=H.id,f.showToast(`ZONE ${H.id} \u2014 ${H.name.toUpperCase()}`));let G=de.cooldownRemaining(m.time),q=de.vipers.filter(V=>V.alive).length;f.update({speed:m.speed,altitude:m.altitude,zone:H?H.name:m.layer==="surface"?"The Wilds":"Uncharted Dark",layer:m.hopping?"HOPPING":m.windStrength>.15?"WIND STREAM":m.layer==="surface"?"SURFACE":"REFLECTION",roll:m.rollRelative(),pitch:m.pitchRelative(),perched:m.perched,vipers:m.layer!=="surface"?"\u2014":q>0?`HUNTING \xB7 ${q}`:G>0?`READY IN ${Math.ceil(G)}s`:"READY"}),C?R.render():e.render(t,s)};e.setAnimationLoop(()=>$e(Math.min(it.getDelta(),.05))),Ge&&(Ge.pause=()=>e.setAnimationLoop(null),Ge.resume=()=>{it.getDelta(),e.setAnimationLoop(()=>$e(Math.min(it.getDelta(),.05)))},Ge.step=j=>$e(j))}mM().catch(r=>{console.error(r),Fr(`SOMETHING WENT WRONG \u2014 ${r instanceof Error?r.message:String(r)}`)});
