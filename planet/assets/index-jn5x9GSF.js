var S0=Object.defineProperty;var R0=(n,e,t)=>e in n?S0(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var T=(n,e,t)=>R0(n,typeof e!="symbol"?e+"":e,t);(function(){let n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(let i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(let s of i)if(s.type==="childList")for(let r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&t(r)}).observe(document,{childList:!0,subtree:!0});function e(i){let s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(i){if(i.ep)return;i.ep=!0;let s=e(i);fetch(i.href,s)}})();var qu="170",A0=0,Yd=1,C0=2,xm=1,P0=2,bs=3,Is=0,xi=1,os=2,Cs=0,pr=1,Gc=2,Kd=3,Jd=4,I0=5,Cn=100,L0=101,H0=102,D0=103,U0=104,F0=200,N0=201,k0=202,O0=203,Wc=204,Xc=205,z0=206,V0=207,B0=208,G0=209,W0=210,X0=211,j0=212,q0=213,Y0=214,jc=0,qc=1,Yc=2,Er=3,Kc=4,Jc=5,Zc=6,Qc=7,_m=0,K0=1,J0=2,en=0,Tm=1,Mm=2,bm=3,wm=4,Z0=5,Sm=6,Rm=7,Zd="attached",Q0="detached",Am=300,yr=301,xr=302,$c=303,eh=304,ll=306,_r=1e3,as=1001,Ua=1002,ui=1003,Cm=1004,to=1005,qt=1006,Ca=1007,ls=1008,Ls=1009,Pm=1010,Im=1011,co=1012,Yu=1013,Ln=1014,yi=1015,Pi=1016,Ku=1017,Ju=1018,Tr=1020,Lm=35902,Hm=1021,Dm=1022,ki=1023,Um=1024,Fm=1025,mr=1026,Mr=1027,Zu=1028,Qu=1029,Nm=1030,$u=1031,ed=1033,Pa=33776,Ia=33777,La=33778,Ha=33779,th=35840,ih=35841,sh=35842,nh=35843,rh=36196,oh=37492,ah=37496,lh=37808,ch=37809,hh=37810,uh=37811,dh=37812,ph=37813,mh=37814,fh=37815,gh=37816,vh=37817,Eh=37818,yh=37819,xh=37820,_h=37821,Da=36492,Th=36494,Mh=36495,km=36283,bh=36284,wh=36285,Sh=36286,$0=2200,eg=2201,tg=2202,ho=2300,uo=2301,sc=2302,cr=2400,hr=2401,Fa=2402,td=2500,ig=2501,sg=0,Om=1,Rh=2,ng=3200,rg=3201,zm=0,og=1,Zs="",Jt="srgb",ni="srgb-linear",cl="linear",pt="srgb",Wn=7680,Qd=519,ag=512,lg=513,cg=514,Vm=515,hg=516,ug=517,dg=518,pg=519,Ah=35044;var $d="300 es",As=2e3,Na=2001,Hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ep=1234567,no=Math.PI/180,br=180/Math.PI;function es(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function Dt(n,e,t){return Math.max(e,Math.min(t,n))}function id(n,e){return(n%e+e)%e}function mg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function fg(n,e,t){return n!==e?(t-n)/(e-n):0}function ro(n,e,t){return(1-t)*n+t*e}function gg(n,e,t,i){return ro(n,e,1-Math.exp(-t*i))}function vg(n,e=1){return e-Math.abs(id(n,e*2)-e)}function Eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function xg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _g(n,e){return n+Math.random()*(e-n)}function Tg(n){return n*(.5-Math.random())}function Mg(n){n!==void 0&&(ep=n);let e=ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bg(n){return n*no}function wg(n){return n*br}function Sg(n){return(n&n-1)===0&&n!==0}function Rg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ag(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Pg={DEG2RAD:no,RAD2DEG:br,generateUUID:es,clamp:Dt,euclideanModulo:id,mapLinear:mg,inverseLerp:fg,lerp:ro,damp:gg,pingpong:vg,smoothstep:Eg,smootherstep:yg,randInt:xg,randFloat:_g,randFloatSpread:Tg,seededRandom:Mg,degToRad:bg,radToDeg:wg,isPowerOfTwo:Sg,ceilPowerOfTwo:Rg,floorPowerOfTwo:Ag,setQuaternionFromProperEuler:Cg,normalize:mt,denormalize:$i},se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=s[0],f=s[3],m=s[6],E=s[1],_=s[4],y=s[7],R=s[2],b=s[5],A=s[8];return r[0]=o*v+a*E+l*R,r[3]=o*f+a*_+l*b,r[6]=o*m+a*y+l*A,r[1]=c*v+h*E+u*R,r[4]=c*f+h*_+u*b,r[7]=c*m+h*y+u*A,r[2]=d*v+p*E+g*R,r[5]=d*f+p*_+g*b,r[8]=d*m+p*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nc.makeScale(e,t)),this}rotate(e){return this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nc=new Qe;function Bm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ig(){let n=po("canvas");return n.style.display="block",n}var tp={};function io(n){n in tp||(tp[n]=!0,console.warn(n))}function Lg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Hg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nt={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=Ps(n.r),n.g=Ps(n.g),n.b=Ps(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=fr(n.r),n.g=fr(n.g),n.b=fr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zs?cl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ip=[.64,.33,.3,.6,.15,.06],sp=[.2126,.7152,.0722],np=[.3127,.329],rp=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[ni]:{primaries:ip,whitePoint:np,transfer:cl,toXYZ:rp,fromXYZ:op,luminanceCoefficients:sp,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:ip,whitePoint:np,transfer:pt,toXYZ:rp,fromXYZ:op,luminanceCoefficients:sp,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});var Xn,Ch=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xn===void 0&&(Xn=po("canvas")),Xn.width=e.width,Xn.height=e.height;let i=Xn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Xn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ps(t[i]/255)*255):t[i]=Ps(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ug=0,ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function rc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ch.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,Zt=class n extends Hs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=as,s=as,r=qt,o=ls,a=ki,l=Ls,c=n.DEFAULT_ANISOTROPY,h=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=es(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Am)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Am;Zt.DEFAULT_ANISOTROPY=1;var at=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],p=o[2],g=o[6],v=o[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(d+g)<.1&&Math.abs(a+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(a+1)/2,E=(u+1)/2,_=(v+1)/2,y=(l+h)/4,R=(c+p)/4,b=(d+g)/4;return m>E&&m>_?m<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(m),s=y/i,r=R/i):E>_?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=y/s,r=b/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=R/r,s=b/r),this.set(i,s,r,t),this}let f=Math.sqrt((g-d)*(g-d)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(c-p)/f,this.z=(h-l)/f,this.w=Math.acos((a+u+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ph=class extends Hs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Zt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Ph{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oa=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mo=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ye=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let f=1-a,m=l*d+c*p+h*g+u*v,E=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let R=Math.sqrt(_),b=Math.atan2(R,m*E);f=Math.sin(f*b)/R,a=Math.sin(a*b)/R}let y=a*E;if(l=l*f+d*y,c=c*f+p*y,h=h*f+g*y,u=u*f+v*y,f===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},x=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new x,ap=new ye,Hi=class{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ji):Ji.fromBufferAttribute(r,o),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Qo.subVectors(this.max,Gr),jn.subVectors(e.a,Gr),qn.subVectors(e.b,Gr),Yn.subVectors(e.c,Gr),Ws.subVectors(qn,jn),Xs.subVectors(Yn,qn),_n.subVectors(jn,Yn);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-_n.z,_n.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,_n.z,0,-_n.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-_n.y,_n.x,0];return!ac(t,jn,qn,Yn,Qo)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,jn,qn,Yn,Qo))?!1:($o.crossVectors(Ws,Xs),t=[$o.x,$o.y,$o.z],ac(t,jn,qn,Yn,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Es=[new x,new x,new x,new x,new x,new x,new x,new x],Ji=new x,Zo=new Hi,jn=new x,qn=new x,Yn=new x,Ws=new x,Xs=new x,_n=new x,Gr=new x,Qo=new x,$o=new x,Tn=new x;function ac(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Tn.fromArray(n,r);let a=s.x*Math.abs(Tn.x)+s.y*Math.abs(Tn.y)+s.z*Math.abs(Tn.z),l=e.dot(Tn),c=t.dot(Tn),h=i.dot(Tn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ng=new Hi,Wr=new x,lc=new x,Oi=class{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ng.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Wr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(lc)),this.expandByPoint(Wr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ys=new x,cc=new x,ea=new x,js=new x,hc=new x,ta=new x,uc=new x,wr=class{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cc.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),js.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=js.dot(this.direction),l=-js.dot(ea),c=js.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cc).addScaledVector(ea,d),p}intersectSphere(e,t){ys.subVectors(e.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,i,s,r){hc.subVectors(t,e),ta.subVectors(i,e),uc.crossVectors(hc,ta);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;js.subVectors(this.origin,e);let l=a*this.direction.dot(ta.crossVectors(js,ta));if(l<0)return null;let c=a*this.direction.dot(hc.cross(js));if(c<0||l+c>o)return null;let h=-a*js.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,p,g,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,p,g,v,f)}set(e,t,i,s,r,o,a,l,c,h,u,d,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Kn.setFromMatrixColumn(e,0).length(),r=1/Kn.setFromMatrixColumn(e,1).length(),o=1/Kn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kg,e,Og)}lookAt(e,t,i){let s=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),qs.crossVectors(i,Ai),qs.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),qs.crossVectors(i,Ai)),qs.normalize(),ia.crossVectors(Ai,qs),s[0]=qs.x,s[4]=ia.x,s[8]=Ai.x,s[1]=qs.y,s[5]=ia.y,s[9]=Ai.y,s[2]=qs.z,s[6]=ia.z,s[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],f=i[10],m=i[14],E=i[3],_=i[7],y=i[11],R=i[15],b=s[0],A=s[4],P=s[8],w=s[12],M=s[1],H=s[5],F=s[9],z=s[13],V=s[2],j=s[6],q=s[10],$=s[14],W=s[3],ne=s[7],fe=s[11],Ae=s[15];return r[0]=o*b+a*M+l*V+c*W,r[4]=o*A+a*H+l*j+c*ne,r[8]=o*P+a*F+l*q+c*fe,r[12]=o*w+a*z+l*$+c*Ae,r[1]=h*b+u*M+d*V+p*W,r[5]=h*A+u*H+d*j+p*ne,r[9]=h*P+u*F+d*q+p*fe,r[13]=h*w+u*z+d*$+p*Ae,r[2]=g*b+v*M+f*V+m*W,r[6]=g*A+v*H+f*j+m*ne,r[10]=g*P+v*F+f*q+m*fe,r[14]=g*w+v*z+f*$+m*Ae,r[3]=E*b+_*M+y*V+R*W,r[7]=E*A+_*H+y*j+R*ne,r[11]=E*P+_*F+y*q+R*fe,r[15]=E*w+_*z+y*$+R*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+v*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+f*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],E=u*f*c-v*d*c+v*l*p-a*f*p-u*l*m+a*d*m,_=g*d*c-h*f*c-g*l*p+o*f*p+h*l*m-o*d*m,y=h*v*c-g*u*c+g*a*p-o*v*p-h*a*m+o*u*m,R=g*u*l-h*v*l-g*a*d+o*v*d+h*a*f-o*u*f,b=t*E+i*_+s*y+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=E*A,e[1]=(v*d*r-u*f*r-v*s*p+i*f*p+u*s*m-i*d*m)*A,e[2]=(a*f*r-v*l*r+v*s*c-i*f*c-a*s*m+i*l*m)*A,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*A,e[4]=_*A,e[5]=(h*f*r-g*d*r+g*s*p-t*f*p-h*s*m+t*d*m)*A,e[6]=(g*l*r-o*f*r-g*s*c+t*f*c+o*s*m-t*l*m)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*A,e[8]=y*A,e[9]=(g*u*r-h*v*r-g*i*p+t*v*p+h*i*m-t*u*m)*A,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*A,e[12]=R*A,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*f+t*u*f)*A,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*f-t*a*f)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,v=o*h,f=o*u,m=a*u,E=l*c,_=l*h,y=l*u,R=i.x,b=i.y,A=i.z;return s[0]=(1-(v+m))*R,s[1]=(p+y)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(d+m))*b,s[6]=(f+E)*b,s[7]=0,s[8]=(g+_)*A,s[9]=(f-E)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Kn.set(s[0],s[1],s[2]).length(),o=Kn.set(s[4],s[5],s[6]).length(),a=Kn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zi.copy(this);let l=1/r,c=1/o,h=1/a;return Zi.elements[0]*=l,Zi.elements[1]*=l,Zi.elements[2]*=l,Zi.elements[4]*=c,Zi.elements[5]*=c,Zi.elements[6]*=c,Zi.elements[8]*=h,Zi.elements[9]*=h,Zi.elements[10]*=h,t.setFromRotationMatrix(Zi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=As){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(a===As)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Na)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=As){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,p=(i+s)*h,g,v;if(a===As)g=(o+r)*u,v=-2*u;else if(a===Na)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Kn=new x,Zi=new he,kg=new x(0,0,0),Og=new x(1,1,1),qs=new x,ia=new x,Ai=new x,lp=new he,cp=new ye,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,hp=new x,Jn=new ye,xs=new he,sa=new x,Xr=new x,Vg=new x,Bg=new ye,up=new x(1,0,0),dp=new x(0,1,0),pp=new x(0,0,1),mp={type:"added"},Gg={type:"removed"},Zn={type:"childadded",child:null},dc={type:"childremoved",child:null},Ct=class n extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new x,t=new ri,i=new ye,s=new x(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Qe}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jn.setFromAxisAngle(e,t),this.quaternion.multiply(Jn),this}rotateOnWorldAxis(e,t){return Jn.setFromAxisAngle(e,t),this.quaternion.premultiply(Jn),this}rotateX(e){return this.rotateOnAxis(up,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(pp,e)}translateOnAxis(e,t){return hp.copy(e).applyQuaternion(this.quaternion),this.position.add(hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(up,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sa.copy(e):sa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Xr,sa,this.up):xs.lookAt(sa,Xr,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Jn.setFromRotationMatrix(xs),this.quaternion.premultiply(Jn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mp),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mp),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new x(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=new x,_s=new x,pc=new x,Ts=new x,Qn=new x,$n=new x,fp=new x,mc=new x,fc=new x,gc=new x,vc=new at,Ec=new at,yc=new at,Qs=class n{constructor(e=new x,t=new x,i=new x){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qi.subVectors(e,t),s.cross(Qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qi.subVectors(s,t),_s.subVectors(i,t),pc.subVectors(e,t);let o=Qi.dot(Qi),a=Qi.dot(_s),l=Qi.dot(pc),c=_s.dot(_s),h=_s.dot(pc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return vc.setScalar(0),Ec.setScalar(0),yc.setScalar(0),vc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),yc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(e,t,i,s){return Qi.subVectors(i,t),_s.subVectors(e,t),Qi.cross(_s).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Qi.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Qn.subVectors(s,i),$n.subVectors(r,i),mc.subVectors(e,i);let l=Qn.dot(mc),c=$n.dot(mc);if(l<=0&&c<=0)return t.copy(i);fc.subVectors(e,s);let h=Qn.dot(fc),u=$n.dot(fc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Qn,o);gc.subVectors(e,r);let p=Qn.dot(gc),g=$n.dot(gc);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector($n,a);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return fp.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(fp,a);let m=1/(f+v+d);return o=v*m,a=d*m,t.copy(i).addScaledVector(Qn,o).addScaledVector($n,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},na={h:0,s:0,l:0};function xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var I=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=id(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xc(o,r,e+1/3),this.g=xc(o,r,e),this.b=xc(o,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Gm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return nt.fromWorkingColorSpace(si.copy(this),e),Math.round(Dt(si.r*255,0,255))*65536+Math.round(Dt(si.g*255,0,255))*256+Math.round(Dt(si.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(si.copy(this),t);let i=si.r,s=si.g,r=si.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Jt){nt.fromWorkingColorSpace(si.copy(this),e);let t=si.r,i=si.g,s=si.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ys),this.setHSL(Ys.h+e,Ys.s+t,Ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ys),e.getHSL(na);let i=ro(Ys.h,na.h,t),s=ro(Ys.s,na.s,t),r=ro(Ys.l,na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new I;I.NAMES=Gm;var Wg=0,Li=class extends Hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=es(),this.name="",this.blending=pr,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new I(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(i.blending=this.blending),this.side!==Is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Xc&&(i.blendDst=this.blendDst),this.blendEquation!==Cn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rt=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new I(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=_m,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rs=Xg();function Xg(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function jg(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Dt(n,-65504,65504),Rs.floatView[0]=n;let e=Rs.uint32View[0],t=e>>23&511;return Rs.baseTable[t]+((e&8388607)>>Rs.shiftTable[t])}function qg(n){let e=n>>10;return Rs.uint32View[0]=Rs.mantissaTable[Rs.offsetTable[e]+(n&1023)]+Rs.exponentTable[e],Rs.floatView[0]}var ra={toHalfFloat:jg,fromHalfFloat:qg},Ht=new x,oa=new se,Ue=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ah,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ah&&(e.usage=this.usage),e}},Va=class extends Ue{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ba=class extends Ue{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ct=class extends Ue{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yg=0,Fi=new he,_c=new Ct,er=new x,Ci=new Hi,jr=new Hi,Wt=new x,qe=class n extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bm(e)?Ba:Va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,i){return Fi.makeTranslation(e,t,i),this.applyMatrix4(Fi),this}scale(e,t,i){return Fi.makeScale(e,t,i),this.applyMatrix4(Fi),this}lookAt(e){return _c.lookAt(e),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Ci.min,jr.min),Ci.expandByPoint(Wt),Wt.addVectors(Ci.max,jr.max),Ci.expandByPoint(Wt)):(Ci.expandByPoint(jr.min),Ci.expandByPoint(jr.max))}Ci.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(e,c),Wt.add(er)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new x,l[P]=new x;let c=new x,h=new x,u=new x,d=new se,p=new se,g=new se,v=new x,f=new x;function m(P,w,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let H=1/(p.x*g.y-g.x*p.y);isFinite(H)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(H),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(H),a[P].add(v),a[w].add(v),a[M].add(v),l[P].add(f),l[w].add(f),l[M].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,w=E.length;P<w;++P){let M=E[P],H=M.start,F=M.count;for(let z=H,V=H+F;z<V;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new x,y=new x,R=new x,b=new x;function A(P){R.fromBufferAttribute(s,P),b.copy(R);let w=a[P];_.copy(w),_.sub(R.multiplyScalar(R.dot(w))).normalize(),y.crossVectors(b,w);let M=y.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,M)}for(let P=0,w=E.length;P<w;++P){let M=E[P],H=M.start,F=M.count;for(let z=H,V=H+F;z<V;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new x,r=new x,o=new x,a=new x,l=new x,c=new x,h=new x,u=new x;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,f=l.length;v<f;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Ue(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gp=new he,Mn=new wr,aa=new Oi,vp=new x,la=new x,ca=new x,ha=new x,Tc=new x,ua=new x,Ep=new x,da=new x,ce=class extends Ct{constructor(e=new qe,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Tc.fromBufferAttribute(u,e),o?ua.addScaledVector(Tc,h):ua.addScaledVector(Tc.sub(t),h))}t.add(ua)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),Mn.copy(e.ray).recast(e.near),!(aa.containsPoint(Mn.origin)===!1&&(Mn.intersectSphere(aa,vp)===null||Mn.origin.distanceToSquared(vp)>(e.far-e.near)**2))&&(gp.copy(r).invert(),Mn.copy(e.ray).applyMatrix4(gp),!(i.boundingBox!==null&&Mn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mn)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=o[f.materialIndex],E=Math.max(f.start,p.start),_=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let y=E,R=_;y<R;y+=3){let b=a.getX(y),A=a.getX(y+1),P=a.getX(y+2);s=pa(this,m,e,i,c,h,u,b,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let E=a.getX(f),_=a.getX(f+1),y=a.getX(f+2);s=pa(this,o,e,i,c,h,u,E,_,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=o[f.materialIndex],E=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let y=E,R=_;y<R;y+=3){let b=y,A=y+1,P=y+2;s=pa(this,m,e,i,c,h,u,b,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let E=f,_=f+1,y=f+2;s=pa(this,o,e,i,c,h,u,E,_,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Kg(n,e,t,i,s,r,o,a){let l;if(e.side===xi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Is,a),l===null)return null;da.copy(a),da.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:n}}function pa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,la),n.getVertexPosition(l,ca),n.getVertexPosition(c,ha);let h=Kg(n,e,t,i,la,ca,ha,Ep);if(h){let u=new x;Qs.getBarycoord(Ep,la,ca,ha,u),s&&(h.uv=Qs.getInterpolatedAttribute(s,a,l,c,u,new se)),r&&(h.uv1=Qs.getInterpolatedAttribute(r,a,l,c,u,new se)),o&&(h.normal=Qs.getInterpolatedAttribute(o,a,l,c,u,new x),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new x,materialIndex:0};Qs.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=u}return h}var _i=class n extends qe{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function g(v,f,m,E,_,y,R,b,A,P,w){let M=y/A,H=R/P,F=y/2,z=R/2,V=b/2,j=A+1,q=P+1,$=0,W=0,ne=new x;for(let fe=0;fe<q;fe++){let Ae=fe*H-z;for(let ue=0;ue<j;ue++){let Ge=ue*M-F;ne[v]=Ge*E,ne[f]=Ae*_,ne[m]=V,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[f]=0,ne[m]=b>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(ue/A),u.push(1-fe/P),$+=1}}for(let fe=0;fe<P;fe++)for(let Ae=0;Ae<A;Ae++){let ue=d+Ae+j*fe,Ge=d+Ae+j*(fe+1),Y=d+(Ae+1)+j*(fe+1),te=d+(Ae+1)+j*fe;l.push(ue,Ge,te),l.push(Ge,Y,te),W+=6}a.addGroup(p,W,w),p+=W,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ci(n){let e={};for(let t=0;t<n.length;t++){let i=Sr(n[t]);for(let s in i)e[s]=i[s]}return e}function Jg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var fo={clone:Sr,merge:ci},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ga=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=As}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ks=new x,yp=new se,xp=new se,jt=class extends Ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,yp,xp),t.subVectors(xp,yp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tr=-90,ir=1,Ih=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(tr,ir,e,t);s.layers=this.layers,this.add(s);let r=new jt(tr,ir,e,t);r.layers=this.layers,this.add(r);let o=new jt(tr,ir,e,t);o.layers=this.layers,this.add(o);let a=new jt(tr,ir,e,t);a.layers=this.layers,this.add(a);let l=new jt(tr,ir,e,t);l.layers=this.layers,this.add(l);let c=new jt(tr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===As)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wa=class extends Zt{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:yr,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lh=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:Cs});r.uniforms.tEquirect.value=t;let o=new ce(s,r),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=qt),new Ih(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Mc=new x,$g=new x,ev=new Qe,Ss=class{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mc.subVectors(i,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ev.getNormalMatrix(e),s=this.coplanarPoint(Mc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bn=new Oi,ma=new x,go=class{constructor(e=new Ss,t=new Ss,i=new Ss,s=new Ss,r=new Ss,o=new Ss){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=As){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],f=s[11],m=s[12],E=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,f-p,y-m).normalize(),i[1].setComponents(l+r,d+c,f+p,y+m).normalize(),i[2].setComponents(l+o,d+h,f+g,y+E).normalize(),i[3].setComponents(l-o,d-h,f-g,y-E).normalize(),i[4].setComponents(l-a,d-u,f-v,y-_).normalize(),t===As)i[5].setComponents(l+a,d+u,f+v,y+_).normalize();else if(t===Na)i[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bn)}intersectsSprite(e){return bn.center.set(0,0,0),bn.radius=.7071067811865476,bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(bn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function tv(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cs=class n extends qe{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],v=[],f=[];for(let m=0;m<h;m++){let E=m*d-o;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-E,0),v.push(0,0,1),f.push(_/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let _=E+c*m,y=E+c*(m+1),R=E+1+c*(m+1),b=E+1+c*m;p.push(_,y,b),p.push(y,R,b)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ov=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lv=`#ifdef USE_AOMAP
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
#endif`,cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hv=`#ifdef USE_BATCHING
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
#endif`,uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fv=`#ifdef USE_IRIDESCENCE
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
#endif`,gv=`#ifdef USE_BUMPMAP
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
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wv=`#define PI 3.141592653589793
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
} // validated`,Sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rv=`vec3 transformedNormal = objectNormal;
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
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gv=`#ifdef USE_GRADIENTMAP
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
}`,Wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,e1=`struct PhysicalMaterial {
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
}`,t1=`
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u1=`#if defined( USE_POINTS_UV )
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
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b1=`#ifdef USE_NORMALMAP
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
#endif`,w1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z1=`float getShadowMask() {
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
}`,V1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,X1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iE=`uniform sampler2D t2D;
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
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aE=`#include <common>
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
}`,lE=`#if DEPTH_PACKING == 3200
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
}`,cE=`#define DISTANCE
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
}`,hE=`#define DISTANCE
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
}`,uE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pE=`uniform float scale;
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
}`,mE=`uniform vec3 diffuse;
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
}`,fE=`#include <common>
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
}`,gE=`uniform vec3 diffuse;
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
}`,vE=`#define LAMBERT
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
}`,EE=`#define LAMBERT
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
}`,yE=`#define MATCAP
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
}`,xE=`#define MATCAP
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
}`,_E=`#define NORMAL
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
}`,TE=`#define NORMAL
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
}`,ME=`#define PHONG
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
}`,bE=`#define PHONG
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
}`,wE=`#define STANDARD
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
}`,SE=`#define STANDARD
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
}`,RE=`#define TOON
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
}`,AE=`#define TOON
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
}`,CE=`uniform float size;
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
}`,PE=`uniform vec3 diffuse;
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
}`,IE=`#include <common>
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
}`,LE=`uniform vec3 color;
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
}`,HE=`uniform float rotation;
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
}`,DE=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:iv,alphahash_pars_fragment:sv,alphamap_fragment:nv,alphamap_pars_fragment:rv,alphatest_fragment:ov,alphatest_pars_fragment:av,aomap_fragment:lv,aomap_pars_fragment:cv,batching_pars_vertex:hv,batching_vertex:uv,begin_vertex:dv,beginnormal_vertex:pv,bsdfs:mv,iridescence_fragment:fv,bumpmap_pars_fragment:gv,clipping_planes_fragment:vv,clipping_planes_pars_fragment:Ev,clipping_planes_pars_vertex:yv,clipping_planes_vertex:xv,color_fragment:_v,color_pars_fragment:Tv,color_pars_vertex:Mv,color_vertex:bv,common:wv,cube_uv_reflection_fragment:Sv,defaultnormal_vertex:Rv,displacementmap_pars_vertex:Av,displacementmap_vertex:Cv,emissivemap_fragment:Pv,emissivemap_pars_fragment:Iv,colorspace_fragment:Lv,colorspace_pars_fragment:Hv,envmap_fragment:Dv,envmap_common_pars_fragment:Uv,envmap_pars_fragment:Fv,envmap_pars_vertex:Nv,envmap_physical_pars_fragment:Yv,envmap_vertex:kv,fog_vertex:Ov,fog_pars_vertex:zv,fog_fragment:Vv,fog_pars_fragment:Bv,gradientmap_pars_fragment:Gv,lightmap_pars_fragment:Wv,lights_lambert_fragment:Xv,lights_lambert_pars_fragment:jv,lights_pars_begin:qv,lights_toon_fragment:Kv,lights_toon_pars_fragment:Jv,lights_phong_fragment:Zv,lights_phong_pars_fragment:Qv,lights_physical_fragment:$v,lights_physical_pars_fragment:e1,lights_fragment_begin:t1,lights_fragment_maps:i1,lights_fragment_end:s1,logdepthbuf_fragment:n1,logdepthbuf_pars_fragment:r1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:a1,map_fragment:l1,map_pars_fragment:c1,map_particle_fragment:h1,map_particle_pars_fragment:u1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:p1,morphinstance_vertex:m1,morphcolor_vertex:f1,morphnormal_vertex:g1,morphtarget_pars_vertex:v1,morphtarget_vertex:E1,normal_fragment_begin:y1,normal_fragment_maps:x1,normal_pars_fragment:_1,normal_pars_vertex:T1,normal_vertex:M1,normalmap_pars_fragment:b1,clearcoat_normal_fragment_begin:w1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:A1,opaque_fragment:C1,packing:P1,premultiplied_alpha_fragment:I1,project_vertex:L1,dithering_fragment:H1,dithering_pars_fragment:D1,roughnessmap_fragment:U1,roughnessmap_pars_fragment:F1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:k1,shadowmap_vertex:O1,shadowmask_pars_fragment:z1,skinbase_vertex:V1,skinning_pars_vertex:B1,skinning_vertex:G1,skinnormal_vertex:W1,specularmap_fragment:X1,specularmap_pars_fragment:j1,tonemapping_fragment:q1,tonemapping_pars_fragment:Y1,transmission_fragment:K1,transmission_pars_fragment:J1,uv_pars_fragment:Z1,uv_pars_vertex:Q1,uv_vertex:$1,worldpos_vertex:eE,background_vert:tE,background_frag:iE,backgroundCube_vert:sE,backgroundCube_frag:nE,cube_vert:rE,cube_frag:oE,depth_vert:aE,depth_frag:lE,distanceRGBA_vert:cE,distanceRGBA_frag:hE,equirect_vert:uE,equirect_frag:dE,linedashed_vert:pE,linedashed_frag:mE,meshbasic_vert:fE,meshbasic_frag:gE,meshlambert_vert:vE,meshlambert_frag:EE,meshmatcap_vert:yE,meshmatcap_frag:xE,meshnormal_vert:_E,meshnormal_frag:TE,meshphong_vert:ME,meshphong_frag:bE,meshphysical_vert:wE,meshphysical_frag:SE,meshtoon_vert:RE,meshtoon_frag:AE,points_vert:CE,points_frag:PE,shadow_vert:IE,shadow_frag:LE,sprite_vert:HE,sprite_frag:DE},ve={common:{diffuse:{value:new I(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new I(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new I(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},rs={basic:{uniforms:ci([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ci([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new I(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ci([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ci([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ci([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new I(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ci([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ci([ve.points,ve.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ci([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ci([ve.common,ve.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ci([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ci([ve.sprite,ve.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:ci([ve.common,ve.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:ci([ve.lights,ve.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};rs.physical={uniforms:ci([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var fa={r:0,b:0,g:0},wn=new ri,UE=new he;function FE(n,e,t,i,s,r,o){let a=new I(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?t:e).get(_)),_}function v(E){let _=!1,y=g(E);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(E,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===ll)?(h===void 0&&(h=new ce(new _i(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Sr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wn.copy(_.backgroundRotation),wn.x*=-1,wn.y*=-1,wn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(UE.makeRotationFromEuler(wn)),h.material.toneMapped=nt.getTransfer(y.colorSpace)!==pt,(u!==y||d!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new cs(2,2),new lt({name:"BackgroundMaterial",uniforms:Sr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function m(E,_){E.getRGB(fa,Wm(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(a,l)},render:v,addToRenderList:f}}function NE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,H,F,z,V){let j=!1,q=u(z,F,H);r!==q&&(r=q,c(r.object)),j=p(M,z,F,V),j&&g(M,z,F,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(M,H,F,z),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,H,F){let z=F.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let j=V[H.id];j===void 0&&(j={},V[H.id]=j);let q=j[z];return q===void 0&&(q=d(l()),j[z]=q),q}function d(M){let H=[],F=[],z=[];for(let V=0;V<t;V++)H[V]=0,F[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,H,F,z){let V=r.attributes,j=H.attributes,q=0,$=F.getAttributes();for(let W in $)if($[W].location>=0){let ne=V[W],fe=j[W];if(fe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),ne===void 0||ne.attribute!==fe||fe&&ne.data!==fe.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function g(M,H,F,z){let V={},j=H.attributes,q=0,$=F.getAttributes();for(let W in $)if($[W].location>=0){let ne=j[W];ne===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));let fe={};fe.attribute=ne,ne&&ne.data&&(fe.data=ne.data),V[W]=fe,q++}r.attributes=V,r.attributesNum=q,r.index=z}function v(){let M=r.newAttributes;for(let H=0,F=M.length;H<F;H++)M[H]=0}function f(M){m(M,0)}function m(M,H){let F=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;F[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),V[M]!==H&&(n.vertexAttribDivisor(M,H),V[M]=H)}function E(){let M=r.newAttributes,H=r.enabledAttributes;for(let F=0,z=H.length;F<z;F++)H[F]!==M[F]&&(n.disableVertexAttribArray(F),H[F]=0)}function _(M,H,F,z,V,j,q){q===!0?n.vertexAttribIPointer(M,H,F,V,j):n.vertexAttribPointer(M,H,F,z,V,j)}function y(M,H,F,z){v();let V=z.attributes,j=F.getAttributes(),q=H.defaultAttributeValues;for(let $ in j){let W=j[$];if(W.location>=0){let ne=V[$];if(ne===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),ne!==void 0){let fe=ne.normalized,Ae=ne.itemSize,ue=e.get(ne);if(ue===void 0)continue;let Ge=ue.buffer,Y=ue.type,te=ue.bytesPerElement,Ee=Y===n.INT||Y===n.UNSIGNED_INT||ne.gpuType===Yu;if(ne.isInterleavedBufferAttribute){let ae=ne.data,ke=ae.stride,De=ne.offset;if(ae.isInstancedInterleavedBuffer){for(let Ye=0;Ye<W.locationSize;Ye++)m(W.location+Ye,ae.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ye=0;Ye<W.locationSize;Ye++)f(W.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let Ye=0;Ye<W.locationSize;Ye++)_(W.location+Ye,Ae/W.locationSize,Y,fe,ke*te,(De+Ae/W.locationSize*Ye)*te,Ee)}else{if(ne.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)m(W.location+ae,ne.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ae=0;ae<W.locationSize;ae++)f(W.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let ae=0;ae<W.locationSize;ae++)_(W.location+ae,Ae/W.locationSize,Y,fe,Ae*te,Ae/W.locationSize*ae*te,Ee)}}else if(q!==void 0){let fe=q[$];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(W.location,fe);break;case 3:n.vertexAttrib3fv(W.location,fe);break;case 4:n.vertexAttrib4fv(W.location,fe);break;default:n.vertexAttrib1fv(W.location,fe)}}}}E()}function R(){P();for(let M in i){let H=i[M];for(let F in H){let z=H[F];for(let V in z)h(z[V].object),delete z[V];delete H[F]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let H=i[M.id];for(let F in H){let z=H[F];for(let V in z)h(z[V].object),delete z[V];delete H[F]}delete i[M.id]}function A(M){for(let H in i){let F=i[H];if(F[M.id]===void 0)continue;let z=F[M.id];for(let V in z)h(z[V].object),delete z[V];delete F[M.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:f,disableUnusedAttributes:E}}function kE(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function OE(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ki&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ls&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:b}}function zE(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ss,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let E=r?0:i,_=E*4,y=m.clippingState||null;l.value=y,y=h(g,d,_,p);for(let R=0;R!==_;++R)y[R]=t[R];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,y=p;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(E,a),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function VE(n){let e=new WeakMap;function t(o,a){return a===$c?o.mapping=yr:a===eh&&(o.mapping=xr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===eh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Lh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Rr=class extends Ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ur=4,_p=[.125,.215,.35,.446,.526,.582],Pn=20,bc=new Rr,Tp=new I,wc=null,Sc=0,Rc=0,Ac=!1,An=(1+Math.sqrt(5))/2,sr=1/An,Mp=[new x(-An,sr,0),new x(An,sr,0),new x(-sr,0,An),new x(sr,0,An),new x(0,An,-sr),new x(0,An,sr),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)],Ar=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){wc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wc,Sc,Rc),this._renderer.xr.enabled=Ac,e.scissorTest=!1,ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Pi,format:ki,colorSpace:ni,depthBuffer:!1},s=bp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=BE(r)),this._blurMaterial=GE(r,e,t)}return s}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,bc)}_sceneToCubeUV(e,t,i,s){let r=new jt(90,1,t,i),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Tp),l.toneMapping=en,l.autoClear=!1;let u=new rt({name:"PMREM.Background",side:xi,depthWrite:!1,depthTest:!1}),d=new ce(new _i,u),p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(Tp),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(r.up.set(0,o[v],0),r.lookAt(a[v],0,0)):f===1?(r.up.set(0,0,o[v]),r.lookAt(0,a[v],0)):(r.up.set(0,o[v],0),r.lookAt(0,0,a[v]));let m=this._cubeSize;ga(s,f*m,v>2?m:0,m,m),l.setRenderTarget(s),p&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===yr||e.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ga(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,bc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mp[(s-r-1)%Mp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pn-1),v=r/g,f=isFinite(r)?1+Math.floor(h*v):Pn;f>Pn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Pn}`);let m=[],E=0;for(let A=0;A<Pn;++A){let P=A/v,w=Math.exp(-P*P/2);m.push(w),A===0?E+=w:A<f&&(E+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/E;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let y=this._sizeLods[s],R=3*y*(s>_-ur?s-_+ur:0),b=4*(this._cubeSize-y);ga(t,R,b,3*y,2*y),l.setRenderTarget(t),l.render(u,bc)}};function BE(n){let e=[],t=[],i=[],s=n,r=n-ur+1+_p.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ur?l=_p[o-n+ur-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,f=2,m=1,E=new Float32Array(v*g*p),_=new Float32Array(f*g*p),y=new Float32Array(m*g*p);for(let b=0;b<p;b++){let A=b%3*2/3-1,P=b>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];E.set(w,v*g*b),_.set(d,f*g*b);let M=[b,b,b,b,b,b];y.set(M,m*g*b)}let R=new qe;R.setAttribute("position",new Ue(E,v)),R.setAttribute("uv",new Ue(_,f)),R.setAttribute("faceIndex",new Ue(y,m)),e.push(R),s>ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bp(n,e,t){let i=new Ii(n,e,t);return i.texture.mapping=ll,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ga(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function GE(n,e,t){let i=new Float32Array(Pn),s=new x(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:Pn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sd(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function wp(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Sp(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function sd(){return`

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
	`}function WE(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===$c||l===eh,h=l===yr||l===xr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ar(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ar(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function XE(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&io("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function jE(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let f=0,m=v.length;f<m;f++)e.remove(v[f])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let f=0,m=v.length;f<m;f++)e.update(v[f],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let _=0,y=E.length;_<y;_+=3){let R=E[_+0],b=E[_+1],A=E[_+2];d.push(R,b,b,A,A,R)}}else if(g!==void 0){let E=g.array;v=g.version;for(let _=0,y=E.length/3-1;_<y;_+=3){let R=_+0,b=_+1,A=_+2;d.push(R,b,b,A,A,R)}}else return;let f=new(Bm(d)?Ba:Va)(d,1);f.version=v;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qE(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let v=0;for(let f=0;f<g;f++)v+=p[f];t.update(v,i,1)}function u(d,p,g,v){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let m=0;for(let E=0;E<g;E++)m+=p[E]*v[E];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function YE(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function KE(n,e,t){let i=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let g=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",g)};var p=g;d!==void 0&&d.texture.dispose();let v=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,E=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;v===!0&&(R=1),f===!0&&(R=2),m===!0&&(R=3);let b=a.attributes.position.count*R,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let P=new Float32Array(b*A*4*u),w=new Oa(P,b,A,u);w.type=yi,w.needsUpdate=!0;let M=R*4;for(let H=0;H<u;H++){let F=E[H],z=_[H],V=y[H],j=b*A*4*H;for(let q=0;q<F.count;q++){let $=q*M;v===!0&&(s.fromBufferAttribute(F,q),P[j+$+0]=s.x,P[j+$+1]=s.y,P[j+$+2]=s.z,P[j+$+3]=0),f===!0&&(s.fromBufferAttribute(z,q),P[j+$+4]=s.x,P[j+$+5]=s.y,P[j+$+6]=s.z,P[j+$+7]=0),m===!0&&(s.fromBufferAttribute(V,q),P[j+$+8]=s.x,P[j+$+9]=s.y,P[j+$+10]=s.z,P[j+$+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new se(b,A)},i.set(a,d),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];let v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function JE(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Xa=class extends Zt{constructor(e,t,i,s,r,o,a,l,c,h=mr){if(h!==mr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===mr&&(i=Ln),i===void 0&&h===Mr&&(i=Tr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ui,this.minFilter=l!==void 0?l:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jm=new Zt,Rp=new Xa(1,1),qm=new Oa,Ym=new mo,Km=new Wa,Ap=[],Cp=[],Pp=new Float32Array(16),Ip=new Float32Array(9),Lp=new Float32Array(4);function Ir(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ap[s];if(r===void 0&&(r=new Float32Array(s),Ap[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hl(n,e){let t=Cp[e];t===void 0&&(t=new Int32Array(e),Cp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function QE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function $E(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;Lp.set(i),n.uniformMatrix2fv(this.addr,!1,Lp),Ot(t,i)}}function iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;Ip.set(i),n.uniformMatrix3fv(this.addr,!1,Ip),Ot(t,i)}}function sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;Pp.set(i),n.uniformMatrix4fv(this.addr,!1,Pp),Ot(t,i)}}function ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function dy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rp.compareFunction=Vm,r=Rp):r=jm,t.setTexture2D(e||r,s)}function py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ym,s)}function my(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Km,s)}function fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qm,s)}function gy(n){switch(n){case 5126:return ZE;case 35664:return QE;case 35665:return $E;case 35666:return ey;case 35674:return ty;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ny;case 35667:case 35671:return ry;case 35668:case 35672:return oy;case 35669:case 35673:return ay;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return fy}}function vy(n,e){n.uniform1fv(this.addr,e)}function Ey(n,e){let t=Ir(e,this.size,2);n.uniform2fv(this.addr,t)}function yy(n,e){let t=Ir(e,this.size,3);n.uniform3fv(this.addr,t)}function xy(n,e){let t=Ir(e,this.size,4);n.uniform4fv(this.addr,t)}function _y(n,e){let t=Ir(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ty(n,e){let t=Ir(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function My(n,e){let t=Ir(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function by(n,e){n.uniform1iv(this.addr,e)}function wy(n,e){n.uniform2iv(this.addr,e)}function Sy(n,e){n.uniform3iv(this.addr,e)}function Ry(n,e){n.uniform4iv(this.addr,e)}function Ay(n,e){n.uniform1uiv(this.addr,e)}function Cy(n,e){n.uniform2uiv(this.addr,e)}function Py(n,e){n.uniform3uiv(this.addr,e)}function Iy(n,e){n.uniform4uiv(this.addr,e)}function Ly(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jm,r[o])}function Hy(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ym,r[o])}function Dy(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Km,r[o])}function Uy(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qm,r[o])}function Fy(n){switch(n){case 5126:return vy;case 35664:return Ey;case 35665:return yy;case 35666:return xy;case 35674:return _y;case 35675:return Ty;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return wy;case 35668:case 35672:return Sy;case 35669:case 35673:return Ry;case 5125:return Ay;case 36294:return Cy;case 36295:return Py;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Uy}}var Hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gy(t.type)}},Dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fy(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function Hp(n,e){n.seq.push(e),n.map[e.id]=e}function Ny(n,e,t){let i=n.name,s=i.length;for(Cc.lastIndex=0;;){let r=Cc.exec(i),o=Cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hp(t,c===void 0?new Hh(a,n,e):new Dh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Uh(a),Hp(t,h)),t=h}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ny(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Dp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ky=37297,Oy=0;function zy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Up=new Qe;function Vy(n){nt._getMatrix(Up,nt.workingColorSpace,n);let e=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case cl:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+zy(n.getShaderSource(e),o)}else return s}function By(n,e){let t=Vy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gy(n,e){let t;switch(e){case Tm:t="Linear";break;case Mm:t="Reinhard";break;case bm:t="Cineon";break;case wm:t="ACESFilmic";break;case Sm:t="AgX";break;case Rm:t="Neutral";break;case Z0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var va=new x;function Wy(){nt.getLuminanceCoefficients(va);let n=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function jy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function so(n){return n!==""}function Np(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(n){return n.replace(Yy,Jy)}var Ky=new Map;function Jy(n,e){let t=et[e];if(t===void 0){let i=Ky.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fh(t)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(n){return n.replace(Zy,Qy)}function Qy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $y(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===P0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bs&&(e="SHADOWMAP_TYPE_VSM"),e}function ex(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case xr:e="ENVMAP_TYPE_CUBE";break;case ll:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xr&&(e="ENVMAP_MODE_REFRACTION"),e}function ix(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _m:e="ENVMAP_BLENDING_MULTIPLY";break;case K0:e="ENVMAP_BLENDING_MIX";break;case J0:e="ENVMAP_BLENDING_ADD";break}return e}function sx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$y(t),c=ex(t),h=tx(t),u=ix(t),d=sx(t),p=Xy(t),g=jy(r),v=s.createProgram(),f,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(so).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(so).join(`
`),m.length>0&&(m+=`
`)):(f=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==en?"#define TONE_MAPPING":"",t.toneMapping!==en?et.tonemapping_pars_fragment:"",t.toneMapping!==en?Gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,By("linearToOutputTexel",t.outputColorSpace),Wy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=Fh(o),o=Np(o,t),o=kp(o,t),a=Fh(a),a=Np(a,t),a=kp(a,t),o=Op(o),a=Op(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===$d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=E+f+o,y=E+m+a,R=Dp(s,s.VERTEX_SHADER,_),b=Dp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(H){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(b).trim(),j=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,b);else{let $=Fp(s,R,"vertex"),W=Fp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+F+`
`+$+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||V==="")&&(q=!1);q&&(H.diagnostics={runnable:j,programLog:F,vertexShader:{log:z,prefix:f},fragmentShader:{log:V,prefix:m}})}s.deleteShader(R),s.deleteShader(b),P=new gr(s,v),w=qy(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,ky)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Oy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=b,this}var rx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kh(e),t.set(e,i)),i}},kh=class{constructor(e){this.id=rx++,this.code=e,this.usedTimes=0}};function ox(n,e,t,i,s,r,o){let a=new za,l=new Nh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,M,H,F,z){let V=F.fog,j=z.geometry,q=w.isMeshStandardMaterial?F.environment:null,$=(w.isMeshStandardMaterial?t:e).get(w.envMap||q),W=$&&$.mapping===ll?$.image.height:null,ne=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let fe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ae=fe!==void 0?fe.length:0,ue=0;j.morphAttributes.position!==void 0&&(ue=1),j.morphAttributes.normal!==void 0&&(ue=2),j.morphAttributes.color!==void 0&&(ue=3);let Ge,Y,te,Ee;if(ne){let dt=rs[ne];Ge=dt.vertexShader,Y=dt.fragmentShader}else Ge=w.vertexShader,Y=w.fragmentShader,l.update(w),te=l.getVertexShaderID(w),Ee=l.getFragmentShaderID(w);let ae=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),De=z.isInstancedMesh===!0,Ye=z.isBatchedMesh===!0,ft=!!w.map,We=!!w.matcap,ot=!!$,k=!!w.aoMap,Pt=!!w.lightMap,Ze=!!w.bumpMap,tt=!!w.normalMap,He=!!w.displacementMap,Xe=!!w.emissiveMap,Ce=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,D=w.clearcoat>0,K=w.dispersion>0,Q=w.iridescence>0,Z=w.sheen>0,Te=w.transmission>0,de=S&&!!w.anisotropyMap,_e=D&&!!w.clearcoatMap,J=D&&!!w.clearcoatNormalMap,ie=D&&!!w.clearcoatRoughnessMap,me=Q&&!!w.iridescenceMap,be=Q&&!!w.iridescenceThicknessMap,Pe=Z&&!!w.sheenColorMap,le=Z&&!!w.sheenRoughnessMap,Se=!!w.specularMap,Re=!!w.specularColorMap,$e=!!w.specularIntensityMap,U=Te&&!!w.transmissionMap,oe=Te&&!!w.thicknessMap,X=!!w.gradientMap,ee=!!w.alphaMap,xe=w.alphaTest>0,pe=!!w.alphaHash,st=!!w.extensions,vt=en;w.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(vt=n.toneMapping);let ti={shaderID:ne,shaderType:w.type,shaderName:w.name,vertexShader:Ge,fragmentShader:Y,defines:w.defines,customVertexShaderID:te,customFragmentShaderID:Ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ye,batchingColor:Ye&&z._colorsTexture!==null,instancing:De,instancingColor:De&&z.instanceColor!==null,instancingMorph:De&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ni,alphaToCoverage:!!w.alphaToCoverage,map:ft,matcap:We,envMap:ot,envMapMode:ot&&$.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:Pt,bumpMap:Ze,normalMap:tt,displacementMap:d&&He,emissiveMap:Xe,normalMapObjectSpace:tt&&w.normalMapType===og,normalMapTangentSpace:tt&&w.normalMapType===zm,metalnessMap:Ce,roughnessMap:L,anisotropy:S,anisotropyMap:de,clearcoat:D,clearcoatMap:_e,clearcoatNormalMap:J,clearcoatRoughnessMap:ie,dispersion:K,iridescence:Q,iridescenceMap:me,iridescenceThicknessMap:be,sheen:Z,sheenColorMap:Pe,sheenRoughnessMap:le,specularMap:Se,specularColorMap:Re,specularIntensityMap:$e,transmission:Te,transmissionMap:U,thicknessMap:oe,gradientMap:X,opaque:w.transparent===!1&&w.blending===pr&&w.alphaToCoverage===!1,alphaMap:ee,alphaTest:xe,alphaHash:pe,combine:w.combine,mapUv:ft&&v(w.map.channel),aoMapUv:k&&v(w.aoMap.channel),lightMapUv:Pt&&v(w.lightMap.channel),bumpMapUv:Ze&&v(w.bumpMap.channel),normalMapUv:tt&&v(w.normalMap.channel),displacementMapUv:He&&v(w.displacementMap.channel),emissiveMapUv:Xe&&v(w.emissiveMap.channel),metalnessMapUv:Ce&&v(w.metalnessMap.channel),roughnessMapUv:L&&v(w.roughnessMap.channel),anisotropyMapUv:de&&v(w.anisotropyMap.channel),clearcoatMapUv:_e&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:J&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:le&&v(w.sheenRoughnessMap.channel),specularMapUv:Se&&v(w.specularMap.channel),specularColorMapUv:Re&&v(w.specularColorMap.channel),specularIntensityMapUv:$e&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:oe&&v(w.thicknessMap.channel),alphaMapUv:ee&&v(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(tt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(ft||ee),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ke,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:ft&&w.map.isVideoTexture===!0&&nt.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:Xe&&w.emissiveMap.isVideoTexture===!0&&nt.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===os,flipSided:w.side===xi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:st&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&w.extensions.multiDraw===!0||Ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ti.vertexUv1s=c.has(1),ti.vertexUv2s=c.has(2),ti.vertexUv3s=c.has(3),c.clear(),ti}function m(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let H in w.defines)M.push(H),M.push(w.defines[H]);return w.isRawShaderMaterial===!1&&(E(M,w),_(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function E(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],H;if(M){let F=rs[M];H=fo.clone(F.uniforms)}else H=w.uniforms;return H}function R(w,M){let H;for(let F=0,z=h.length;F<z;F++){let V=h[F];if(V.cacheKey===M){H=V,++H.usedTimes;break}}return H===void 0&&(H=new nx(n,M,w,r),h.push(H)),H}function b(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:y,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:P}}function ax(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function lx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,g,v,f){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:f},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=f),e++,m}function a(u,d,p,g,v,f){let m=o(u,d,p,g,v,f);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,v,f){let m=o(u,d,p,g,v,f);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||lx),i.length>1&&i.sort(d||Vp),s.length>1&&s.sort(d||Vp)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function cx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Bp,n.set(i,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function hx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new I};break;case"SpotLight":t={position:new x,direction:new x,color:new I,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new I,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new I,groundColor:new I};break;case"RectAreaLight":t={color:new I,position:new x,halfWidth:new x,halfHeight:new x};break}return n[e.id]=t,t}}}function ux(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var dx=0;function px(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mx(n){let e=new hx,t=ux(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new x);let s=new x,r=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,E=0,_=0,y=0,R=0,b=0,A=0;c.sort(px);for(let w=0,M=c.length;w<M;w++){let H=c[w],F=H.color,z=H.intensity,V=H.distance,j=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)h+=F.r*z,u+=F.g*z,d+=F.b*z;else if(H.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(H.sh.coefficients[q],z);A++}else if(H.isDirectionalLight){let q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let $=H.shadow,W=t.get(H);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=H.shadow.matrix,E++}i.directional[p]=q,p++}else if(H.isSpotLight){let q=e.get(H);q.position.setFromMatrixPosition(H.matrixWorld),q.color.copy(F).multiplyScalar(z),q.distance=V,q.coneCos=Math.cos(H.angle),q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),q.decay=H.decay,i.spot[v]=q;let $=H.shadow;if(H.map&&(i.spotLightMap[R]=H.map,R++,$.updateMatrices(H),H.castShadow&&b++),i.spotLightMatrix[v]=$.matrix,H.castShadow){let W=t.get(H);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=j,y++}v++}else if(H.isRectAreaLight){let q=e.get(H);q.color.copy(F).multiplyScalar(z),q.halfWidth.set(H.width*.5,0,0),q.halfHeight.set(0,H.height*.5,0),i.rectArea[f]=q,f++}else if(H.isPointLight){let q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),q.distance=H.distance,q.decay=H.decay,H.castShadow){let $=H.shadow,W=t.get(H);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=H.shadow.matrix,_++}i.point[g]=q,g++}else if(H.isHemisphereLight){let q=e.get(H);q.skyColor.copy(H.color).multiplyScalar(z),q.groundColor.copy(H.groundColor).multiplyScalar(z),i.hemi[m]=q,m++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==f||P.hemiLength!==m||P.numDirectionalShadows!==E||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==R||P.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=f,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=f,P.hemiLength=m,P.numDirectionalShadows=E,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=R,P.numLightProbes=A,i.version=dx++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,f=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){let _=c[m];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),p++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),d++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function Gp(n){let e=new mx(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gp(n),e.set(s,[a])):r>=o.length?(a=new Gp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Oh=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zh=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`;function Ex(n,e,t){let i=new go,s=new se,r=new se,o=new at,a=new Oh({depthPacking:rg}),l=new zh,c={},h=t.maxTextureSize,u={[Is]:xi,[xi]:Is,[os]:os},d=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:gx,fragmentShader:vx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new qe;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xm;let m=this.type;this.render=function(b,A,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Cs),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=m!==bs&&this.type===bs,V=m===bs&&this.type!==bs;for(let j=0,q=b.length;j<q;j++){let $=b[j],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ne=W.getFrameExtents();if(s.multiply(ne),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,W.mapSize.y=r.y)),W.map===null||z===!0||V===!0){let Ae=this.type!==bs?{minFilter:ui,magFilter:ui}:{};W.map!==null&&W.map.dispose(),W.map=new Ii(s.x,s.y,Ae),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let fe=W.getViewportCount();for(let Ae=0;Ae<fe;Ae++){let ue=W.getViewport(Ae);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),F.viewport(o),W.updateMatrices($,Ae),i=W.getFrustum(),y(A,P,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===bs&&E(W,P),W.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(w,M,H)};function E(b,A){let P=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ii(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,P,p,v,null)}function _(b,A,P,w){let M=null,H=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(H!==void 0)M=H;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=M.uuid,z=A.uuid,V=c[F];V===void 0&&(V={},c[F]=V);let j=V[z];j===void 0&&(j=M.clone(),V[z]=j,A.addEventListener("dispose",R)),M=j}if(M.visible=A.visible,M.wireframe=A.wireframe,w===bs?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=P}return M}function y(b,A,P,w,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===bs)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let F=e.update(b),z=b.material;if(Array.isArray(z)){let V=F.groups;for(let j=0,q=V.length;j<q;j++){let $=V[j],W=z[$.materialIndex];if(W&&W.visible){let ne=_(b,W,w,M);b.onBeforeShadow(n,b,A,P,F,ne,$),n.renderBufferDirect(P,null,F,ne,b,$),b.onAfterShadow(n,b,A,P,F,ne,$)}}}else if(z.visible){let V=_(b,z,w,M);b.onBeforeShadow(n,b,A,P,F,V,null),n.renderBufferDirect(P,null,F,V,b,null),b.onAfterShadow(n,b,A,P,F,V,null)}}let H=b.children;for(let F=0,z=H.length;F<z;F++)y(H[F],A,P,w,M)}function R(b){b.target.removeEventListener("dispose",R);for(let A in c){let P=c[A],w=b.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}var yx={[jc]:qc,[Yc]:Zc,[Kc]:Qc,[Er]:Jc,[qc]:jc,[Zc]:Yc,[Qc]:Kc,[Jc]:Er};function xx(n,e){function t(){let U=!1,oe=new at,X=null,ee=new at(0,0,0,0);return{setMask:function(xe){X!==xe&&!U&&(n.colorMask(xe,xe,xe,xe),X=xe)},setLocked:function(xe){U=xe},setClear:function(xe,pe,st,vt,ti){ti===!0&&(xe*=vt,pe*=vt,st*=vt),oe.set(xe,pe,st,vt),ee.equals(oe)===!1&&(n.clearColor(xe,pe,st,vt),ee.copy(oe))},reset:function(){U=!1,X=null,ee.set(-1,0,0,0)}}}function i(){let U=!1,oe=!1,X=null,ee=null,xe=null;return{setReversed:function(pe){if(oe!==pe){let st=e.get("EXT_clip_control");oe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);let vt=xe;xe=null,this.setClear(vt)}oe=pe},getReversed:function(){return oe},setTest:function(pe){pe?ae(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(pe){X!==pe&&!U&&(n.depthMask(pe),X=pe)},setFunc:function(pe){if(oe&&(pe=yx[pe]),ee!==pe){switch(pe){case jc:n.depthFunc(n.NEVER);break;case qc:n.depthFunc(n.ALWAYS);break;case Yc:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case Kc:n.depthFunc(n.EQUAL);break;case Jc:n.depthFunc(n.GEQUAL);break;case Zc:n.depthFunc(n.GREATER);break;case Qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=pe}},setLocked:function(pe){U=pe},setClear:function(pe){xe!==pe&&(oe&&(pe=1-pe),n.clearDepth(pe),xe=pe)},reset:function(){U=!1,X=null,ee=null,xe=null,oe=!1}}}function s(){let U=!1,oe=null,X=null,ee=null,xe=null,pe=null,st=null,vt=null,ti=null;return{setTest:function(dt){U||(dt?ae(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(dt){oe!==dt&&!U&&(n.stencilMask(dt),oe=dt)},setFunc:function(dt,Yi,vs){(X!==dt||ee!==Yi||xe!==vs)&&(n.stencilFunc(dt,Yi,vs),X=dt,ee=Yi,xe=vs)},setOp:function(dt,Yi,vs){(pe!==dt||st!==Yi||vt!==vs)&&(n.stencilOp(dt,Yi,vs),pe=dt,st=Yi,vt=vs)},setLocked:function(dt){U=dt},setClear:function(dt){ti!==dt&&(n.clearStencil(dt),ti=dt)},reset:function(){U=!1,oe=null,X=null,ee=null,xe=null,pe=null,st=null,vt=null,ti=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,f=null,m=null,E=null,_=null,y=null,R=null,b=null,A=new I(0,0,0),P=0,w=!1,M=null,H=null,F=null,z=null,V=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,$=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=$>=2);let ne=null,fe={},Ae=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),Ge=new at().fromArray(Ae),Y=new at().fromArray(ue);function te(U,oe,X,ee){let xe=new Uint8Array(4),pe=n.createTexture();n.bindTexture(U,pe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<X;st++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(oe+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return pe}let Ee={};Ee[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Er),Ze(!1),tt(Yd),ae(n.CULL_FACE),k(Cs);function ae(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ke(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function De(U,oe){return u[U]!==oe?(n.bindFramebuffer(U,oe),u[U]=oe,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oe),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ye(U,oe){let X=p,ee=!1;if(U){X=d.get(oe),X===void 0&&(X=[],d.set(oe,X));let xe=U.textures;if(X.length!==xe.length||X[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,st=xe.length;pe<st;pe++)X[pe]=n.COLOR_ATTACHMENT0+pe;X.length=xe.length,ee=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ee=!0);ee&&n.drawBuffers(X)}function ft(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let We={[Cn]:n.FUNC_ADD,[L0]:n.FUNC_SUBTRACT,[H0]:n.FUNC_REVERSE_SUBTRACT};We[D0]=n.MIN,We[U0]=n.MAX;let ot={[F0]:n.ZERO,[N0]:n.ONE,[k0]:n.SRC_COLOR,[Wc]:n.SRC_ALPHA,[W0]:n.SRC_ALPHA_SATURATE,[B0]:n.DST_COLOR,[z0]:n.DST_ALPHA,[O0]:n.ONE_MINUS_SRC_COLOR,[Xc]:n.ONE_MINUS_SRC_ALPHA,[G0]:n.ONE_MINUS_DST_COLOR,[V0]:n.ONE_MINUS_DST_ALPHA,[X0]:n.CONSTANT_COLOR,[j0]:n.ONE_MINUS_CONSTANT_COLOR,[q0]:n.CONSTANT_ALPHA,[Y0]:n.ONE_MINUS_CONSTANT_ALPHA};function k(U,oe,X,ee,xe,pe,st,vt,ti,dt){if(U===Cs){v===!0&&(ke(n.BLEND),v=!1);return}if(v===!1&&(ae(n.BLEND),v=!0),U!==I0){if(U!==f||dt!==w){if((m!==Cn||y!==Cn)&&(n.blendEquation(n.FUNC_ADD),m=Cn,y=Cn),dt)switch(U){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gc:n.blendFunc(n.ONE,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,_=null,R=null,b=null,A.set(0,0,0),P=0,f=U,w=dt}return}xe=xe||oe,pe=pe||X,st=st||ee,(oe!==m||xe!==y)&&(n.blendEquationSeparate(We[oe],We[xe]),m=oe,y=xe),(X!==E||ee!==_||pe!==R||st!==b)&&(n.blendFuncSeparate(ot[X],ot[ee],ot[pe],ot[st]),E=X,_=ee,R=pe,b=st),(vt.equals(A)===!1||ti!==P)&&(n.blendColor(vt.r,vt.g,vt.b,ti),A.copy(vt),P=ti),f=U,w=!1}function Pt(U,oe){U.side===os?ke(n.CULL_FACE):ae(n.CULL_FACE);let X=U.side===xi;oe&&(X=!X),Ze(X),U.blending===pr&&U.transparent===!1?k(Cs):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ee=U.stencilWrite;a.setTest(ee),ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function tt(U){U!==A0?(ae(n.CULL_FACE),U!==H&&(U===Yd?n.cullFace(n.BACK):U===C0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),H=U}function He(U){U!==F&&(q&&n.lineWidth(U),F=U)}function Xe(U,oe,X){U?(ae(n.POLYGON_OFFSET_FILL),(z!==oe||V!==X)&&(n.polygonOffset(oe,X),z=oe,V=X)):ke(n.POLYGON_OFFSET_FILL)}function Ce(U){U?ae(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function L(U){U===void 0&&(U=n.TEXTURE0+j-1),ne!==U&&(n.activeTexture(U),ne=U)}function S(U,oe,X){X===void 0&&(ne===null?X=n.TEXTURE0+j-1:X=ne);let ee=fe[X];ee===void 0&&(ee={type:void 0,texture:void 0},fe[X]=ee),(ee.type!==U||ee.texture!==oe)&&(ne!==X&&(n.activeTexture(X),ne=X),n.bindTexture(U,oe||Ee[U]),ee.type=U,ee.texture=oe)}function D(){let U=fe[ne];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(U){Ge.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ge.copy(U))}function le(U){Y.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function Se(U,oe){let X=c.get(oe);X===void 0&&(X=new WeakMap,c.set(oe,X));let ee=X.get(U);ee===void 0&&(ee=n.getUniformBlockIndex(oe,U.name),X.set(U,ee))}function Re(U,oe){let X=c.get(oe).get(U);l.get(oe)!==X&&(n.uniformBlockBinding(oe,X,U.__bindingPointIndex),l.set(oe,X))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ne=null,fe={},u={},d=new WeakMap,p=[],g=null,v=!1,f=null,m=null,E=null,_=null,y=null,R=null,b=null,A=new I(0,0,0),P=0,w=!1,M=null,H=null,F=null,z=null,V=null,Ge.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:ke,bindFramebuffer:De,drawBuffers:Ye,useProgram:ft,setBlending:k,setMaterial:Pt,setFlipSided:Ze,setCullFace:tt,setLineWidth:He,setPolygonOffset:Xe,setScissorTest:Ce,activeTexture:L,bindTexture:S,unbindTexture:D,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:me,texImage3D:be,updateUBOMapping:Se,uniformBlockBinding:Re,texStorage2D:J,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:Te,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Pe,viewport:le,reset:$e}}function Wp(n,e,t,i){let s=_x(i);switch(t){case Hm:return n*e;case Um:return n*e;case Fm:return n*e*2;case Zu:return n*e/s.components*s.byteLength;case Qu:return n*e/s.components*s.byteLength;case Nm:return n*e*2/s.components*s.byteLength;case $u:return n*e*2/s.components*s.byteLength;case Dm:return n*e*3/s.components*s.byteLength;case ki:return n*e*4/s.components*s.byteLength;case ed:return n*e*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case La:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ih:case nh:return Math.max(n,16)*Math.max(e,8)/4;case th:case sh:return Math.max(n,8)*Math.max(e,8)/2;case rh:case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Da:case Th:case Mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case km:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wh:case Sh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _x(n){switch(n){case Ls:case Pm:return{byteLength:1,components:1};case co:case Im:case Pi:return{byteLength:2,components:1};case Ku:case Ju:return{byteLength:2,components:4};case Ln:case Yu:case yi:return{byteLength:4,components:1};case Lm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Tx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return p?new OffscreenCanvas(L,S):po("canvas")}function v(L,S,D){let K=1,Q=Ce(L);if((Q.width>D||Q.height>D)&&(K=D/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Z=Math.floor(K*Q.width),Te=Math.floor(K*Q.height);u===void 0&&(u=g(Z,Te));let de=S?g(Z,Te):u;return de.width=Z,de.height=Te,de.getContext("2d").drawImage(L,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Te+")."),de}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function f(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,S,D,K,Q=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=S;if(S===n.RED&&(D===n.FLOAT&&(Z=n.R32F),D===n.HALF_FLOAT&&(Z=n.R16F),D===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(Z=n.R8UI),D===n.UNSIGNED_SHORT&&(Z=n.R16UI),D===n.UNSIGNED_INT&&(Z=n.R32UI),D===n.BYTE&&(Z=n.R8I),D===n.SHORT&&(Z=n.R16I),D===n.INT&&(Z=n.R32I)),S===n.RG&&(D===n.FLOAT&&(Z=n.RG32F),D===n.HALF_FLOAT&&(Z=n.RG16F),D===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(Z=n.RG8UI),D===n.UNSIGNED_SHORT&&(Z=n.RG16UI),D===n.UNSIGNED_INT&&(Z=n.RG32UI),D===n.BYTE&&(Z=n.RG8I),D===n.SHORT&&(Z=n.RG16I),D===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),D===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),D===n.UNSIGNED_INT&&(Z=n.RGB32UI),D===n.BYTE&&(Z=n.RGB8I),D===n.SHORT&&(Z=n.RGB16I),D===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),D===n.UNSIGNED_INT&&(Z=n.RGBA32UI),D===n.BYTE&&(Z=n.RGBA8I),D===n.SHORT&&(Z=n.RGBA16I),D===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&D===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),S===n.RGBA){let Te=Q?cl:nt.getTransfer(K);D===n.FLOAT&&(Z=n.RGBA32F),D===n.HALF_FLOAT&&(Z=n.RGBA16F),D===n.UNSIGNED_BYTE&&(Z=Te===pt?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(L,S){let D;return L?S===null||S===Ln||S===Tr?D=n.DEPTH24_STENCIL8:S===yi?D=n.DEPTH32F_STENCIL8:S===co&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ln||S===Tr?D=n.DEPTH_COMPONENT24:S===yi?D=n.DEPTH_COMPONENT32F:S===co&&(D=n.DEPTH_COMPONENT16),D}function R(L,S){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==ui&&L.minFilter!==qt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function b(L){let S=L.target;S.removeEventListener("dispose",b),P(S),S.isVideoTexture&&h.delete(S)}function A(L){let S=L.target;S.removeEventListener("dispose",A),M(S)}function P(L){let S=i.get(L);if(S.__webglInit===void 0)return;let D=L.source,K=d.get(D);if(K){let Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(L),Object.keys(K).length===0&&d.delete(D)}i.remove(L)}function w(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let D=L.source,K=d.get(D);delete K[S.__cacheKey],o.memory.textures--}function M(L){let S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let D=L.textures;for(let K=0,Q=D.length;K<Q;K++){let Z=i.get(D[K]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(D[K])}i.remove(L)}let H=0;function F(){H=0}function z(){let L=H;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),H+=1,L}function V(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function j(L,S){let D=i.get(L);if(L.isVideoTexture&&He(L),L.isRenderTargetTexture===!1&&L.version>0&&D.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(D,L,S);return}}t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+S)}function q(L,S){let D=i.get(L);if(L.version>0&&D.__version!==L.version){Y(D,L,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+S)}function $(L,S){let D=i.get(L);if(L.version>0&&D.__version!==L.version){Y(D,L,S);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+S)}function W(L,S){let D=i.get(L);if(L.version>0&&D.__version!==L.version){te(D,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+S)}let ne={[_r]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},fe={[ui]:n.NEAREST,[Cm]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Ca]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},Ae={[ag]:n.NEVER,[pg]:n.ALWAYS,[lg]:n.LESS,[Vm]:n.LEQUAL,[cg]:n.EQUAL,[dg]:n.GEQUAL,[hg]:n.GREATER,[ug]:n.NOTEQUAL};function ue(L,S){if(S.type===yi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qt||S.magFilter===Ca||S.magFilter===to||S.magFilter===ls||S.minFilter===qt||S.minFilter===Ca||S.minFilter===to||S.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ne[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ne[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ne[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,fe[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,fe[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ui||S.minFilter!==to&&S.minFilter!==ls||S.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ge(L,S){let D=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",b));let K=S.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let Z=V(S);if(Z!==L.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),Q[Z].usedTimes++;let Te=Q[L.__cacheKey];Te!==void 0&&(Q[L.__cacheKey].usedTimes--,Te.usedTimes===0&&w(S)),L.__cacheKey=Z,L.__webglTexture=Q[Z].texture}return D}function Y(L,S,D){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let Q=Ge(L,S),Z=S.source;t.bindTexture(K,L.__webglTexture,n.TEXTURE0+D);let Te=i.get(Z);if(Z.version!==Te.__version||Q===!0){t.activeTexture(n.TEXTURE0+D);let de=nt.getPrimaries(nt.workingColorSpace),_e=S.colorSpace===Zs?null:nt.getPrimaries(S.colorSpace),J=S.colorSpace===Zs||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ie=v(S.image,!1,s.maxTextureSize);ie=Xe(S,ie);let me=r.convert(S.format,S.colorSpace),be=r.convert(S.type),Pe=_(S.internalFormat,me,be,S.colorSpace,S.isVideoTexture);ue(K,S);let le,Se=S.mipmaps,Re=S.isVideoTexture!==!0,$e=Te.__version===void 0||Q===!0,U=Z.dataReady,oe=R(S,ie);if(S.isDepthTexture)Pe=y(S.format===Mr,S.type),$e&&(Re?t.texStorage2D(n.TEXTURE_2D,1,Pe,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Pe,ie.width,ie.height,0,me,be,null));else if(S.isDataTexture)if(Se.length>0){Re&&$e&&t.texStorage2D(n.TEXTURE_2D,oe,Pe,Se[0].width,Se[0].height);for(let X=0,ee=Se.length;X<ee;X++)le=Se[X],Re?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,le.width,le.height,me,be,le.data):t.texImage2D(n.TEXTURE_2D,X,Pe,le.width,le.height,0,me,be,le.data);S.generateMipmaps=!1}else Re?($e&&t.texStorage2D(n.TEXTURE_2D,oe,Pe,ie.width,ie.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,me,be,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,ie.width,ie.height,0,me,be,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Re&&$e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Pe,Se[0].width,Se[0].height,ie.depth);for(let X=0,ee=Se.length;X<ee;X++)if(le=Se[X],S.format!==ki)if(me!==null)if(Re){if(U)if(S.layerUpdates.size>0){let xe=Wp(le.width,le.height,S.format,S.type);for(let pe of S.layerUpdates){let st=le.data.subarray(pe*xe/le.data.BYTES_PER_ELEMENT,(pe+1)*xe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,pe,le.width,le.height,1,me,st)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,le.width,le.height,ie.depth,me,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Pe,le.width,le.height,ie.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,le.width,le.height,ie.depth,me,be,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Pe,le.width,le.height,ie.depth,0,me,be,le.data)}else{Re&&$e&&t.texStorage2D(n.TEXTURE_2D,oe,Pe,Se[0].width,Se[0].height);for(let X=0,ee=Se.length;X<ee;X++)le=Se[X],S.format!==ki?me!==null?Re?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,le.width,le.height,me,le.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Pe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,le.width,le.height,me,be,le.data):t.texImage2D(n.TEXTURE_2D,X,Pe,le.width,le.height,0,me,be,le.data)}else if(S.isDataArrayTexture)if(Re){if($e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Pe,ie.width,ie.height,ie.depth),U)if(S.layerUpdates.size>0){let X=Wp(ie.width,ie.height,S.format,S.type);for(let ee of S.layerUpdates){let xe=ie.data.subarray(ee*X/ie.data.BYTES_PER_ELEMENT,(ee+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ie.width,ie.height,1,me,be,xe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,be,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,ie.width,ie.height,ie.depth,0,me,be,ie.data);else if(S.isData3DTexture)Re?($e&&t.texStorage3D(n.TEXTURE_3D,oe,Pe,ie.width,ie.height,ie.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,be,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,ie.width,ie.height,ie.depth,0,me,be,ie.data);else if(S.isFramebufferTexture){if($e)if(Re)t.texStorage2D(n.TEXTURE_2D,oe,Pe,ie.width,ie.height);else{let X=ie.width,ee=ie.height;for(let xe=0;xe<oe;xe++)t.texImage2D(n.TEXTURE_2D,xe,Pe,X,ee,0,me,be,null),X>>=1,ee>>=1}}else if(Se.length>0){if(Re&&$e){let X=Ce(Se[0]);t.texStorage2D(n.TEXTURE_2D,oe,Pe,X.width,X.height)}for(let X=0,ee=Se.length;X<ee;X++)le=Se[X],Re?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,me,be,le):t.texImage2D(n.TEXTURE_2D,X,Pe,me,be,le);S.generateMipmaps=!1}else if(Re){if($e){let X=Ce(ie);t.texStorage2D(n.TEXTURE_2D,oe,Pe,X.width,X.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,be,ie)}else t.texImage2D(n.TEXTURE_2D,0,Pe,me,be,ie);f(S)&&m(K),Te.__version=Z.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function te(L,S,D){if(S.image.length!==6)return;let K=Ge(L,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+D);let Z=i.get(Q);if(Q.version!==Z.__version||K===!0){t.activeTexture(n.TEXTURE0+D);let Te=nt.getPrimaries(nt.workingColorSpace),de=S.colorSpace===Zs?null:nt.getPrimaries(S.colorSpace),_e=S.colorSpace===Zs||Te===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let J=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,me=[];for(let ee=0;ee<6;ee++)!J&&!ie?me[ee]=v(S.image[ee],!0,s.maxCubemapSize):me[ee]=ie?S.image[ee].image:S.image[ee],me[ee]=Xe(S,me[ee]);let be=me[0],Pe=r.convert(S.format,S.colorSpace),le=r.convert(S.type),Se=_(S.internalFormat,Pe,le,S.colorSpace),Re=S.isVideoTexture!==!0,$e=Z.__version===void 0||K===!0,U=Q.dataReady,oe=R(S,be);ue(n.TEXTURE_CUBE_MAP,S);let X;if(J){Re&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Se,be.width,be.height);for(let ee=0;ee<6;ee++){X=me[ee].mipmaps;for(let xe=0;xe<X.length;xe++){let pe=X[xe];S.format!==ki?Pe!==null?Re?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,pe.width,pe.height,Pe,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,Se,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,pe.width,pe.height,Pe,le,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,Se,pe.width,pe.height,0,Pe,le,pe.data)}}}else{if(X=S.mipmaps,Re&&$e){X.length>0&&oe++;let ee=Ce(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Se,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ie){Re?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,me[ee].width,me[ee].height,Pe,le,me[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Se,me[ee].width,me[ee].height,0,Pe,le,me[ee].data);for(let xe=0;xe<X.length;xe++){let pe=X[xe].image[ee].image;Re?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,pe.width,pe.height,Pe,le,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,Se,pe.width,pe.height,0,Pe,le,pe.data)}}else{Re?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Pe,le,me[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Se,Pe,le,me[ee]);for(let xe=0;xe<X.length;xe++){let pe=X[xe];Re?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,Pe,le,pe.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,Se,Pe,le,pe.image[ee])}}}f(S)&&m(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Ee(L,S,D,K,Q,Z){let Te=r.convert(D.format,D.colorSpace),de=r.convert(D.type),_e=_(D.internalFormat,Te,de,D.colorSpace),J=i.get(S),ie=i.get(D);if(ie.__renderTarget=S,!J.__hasExternalTextures){let me=Math.max(1,S.width>>Z),be=Math.max(1,S.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,_e,me,be,S.depth,0,Te,de,null):t.texImage2D(Q,Z,_e,me,be,0,Te,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,ie.__webglTexture,0,Ze(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,ie.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(L,S,D){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){let K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Z=y(S.stencilBuffer,Q),Te=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=Ze(S);tt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,Z,S.width,S.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,L)}else{let K=S.textures;for(let Q=0;Q<K.length;Q++){let Z=K[Q],Te=r.convert(Z.format,Z.colorSpace),de=r.convert(Z.type),_e=_(Z.internalFormat,Te,de,Z.colorSpace),J=Ze(S);D&&tt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,J,_e,S.width,S.height):tt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=i.get(S.depthTexture);D.__renderTarget=S,(!D.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let K=D.__webglTexture,Q=Ze(S);if(S.depthTexture.format===mr)tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(S.depthTexture.format===Mr)tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function De(L){let S=i.get(L),D=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");ke(S.__webglFramebuffer,L)}else if(D){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),ae(S.__webglDepthbuffer[K],L,!1);else{let Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ae(S.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(L,S,D){let K=i.get(L);S!==void 0&&Ee(K.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&De(L)}function ft(L){let S=L.texture,D=i.get(L),K=i.get(S);L.addEventListener("dispose",A);let Q=L.textures,Z=L.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),Z){D.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer[de]=[];for(let _e=0;_e<S.mipmaps.length;_e++)D.__webglFramebuffer[de][_e]=n.createFramebuffer()}else D.__webglFramebuffer[de]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)D.__webglFramebuffer[de]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(Te)for(let de=0,_e=Q.length;de<_e;de++){let J=i.get(Q[de]);J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&tt(L)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){let _e=Q[de];D.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[de]);let J=r.convert(_e.format,_e.colorSpace),ie=r.convert(_e.type),me=_(_e.internalFormat,J,ie,_e.colorSpace,L.isXRRenderTarget===!0),be=Ze(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,be,me,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,D.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(D.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ue(n.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)Ee(D.__webglFramebuffer[de][_e],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else Ee(D.__webglFramebuffer[de],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);f(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let de=0,_e=Q.length;de<_e;de++){let J=Q[de],ie=i.get(J);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),ue(n.TEXTURE_2D,J),Ee(D.__webglFramebuffer,L,J,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),f(J)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),ue(de,S),S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)Ee(D.__webglFramebuffer[_e],L,S,n.COLOR_ATTACHMENT0,de,_e);else Ee(D.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,de,0);f(S)&&m(de),t.unbindTexture()}L.depthBuffer&&De(L)}function We(L){let S=L.textures;for(let D=0,K=S.length;D<K;D++){let Q=S[D];if(f(Q)){let Z=E(L),Te=i.get(Q).__webglTexture;t.bindTexture(Z,Te),m(Z),t.unbindTexture()}}}let ot=[],k=[];function Pt(L){if(L.samples>0){if(tt(L)===!1){let S=L.textures,D=L.width,K=L.height,Q=n.COLOR_BUFFER_BIT,Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(L),de=S.length>1;if(de)for(let _e=0;_e<S.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);let J=i.get(S[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,D,K,0,0,D,K,Q,n.NEAREST),l===!0&&(ot.length=0,k.length=0,ot.push(n.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ot.push(Z),k.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<S.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);let J=i.get(S[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,J,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ze(L){return Math.min(s.maxSamples,L.samples)}function tt(L){let S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function He(L){let S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function Xe(L,S){let D=L.colorSpace,K=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||D!==ni&&D!==Zs&&(nt.getTransfer(D)===pt?(K!==ki||Q!==Ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),S}function Ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=Ye,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=tt}function Mx(n,e){function t(i,s=Zs){let r,o=nt.getTransfer(s);if(i===Ls)return n.UNSIGNED_BYTE;if(i===Ku)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pm)return n.BYTE;if(i===Im)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===Yu)return n.INT;if(i===Ln)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===Hm)return n.ALPHA;if(i===Dm)return n.RGB;if(i===ki)return n.RGBA;if(i===Um)return n.LUMINANCE;if(i===Fm)return n.LUMINANCE_ALPHA;if(i===mr)return n.DEPTH_COMPONENT;if(i===Mr)return n.DEPTH_STENCIL;if(i===Zu)return n.RED;if(i===Qu)return n.RED_INTEGER;if(i===Nm)return n.RG;if(i===$u)return n.RG_INTEGER;if(i===ed)return n.RGBA_INTEGER;if(i===Pa||i===Ia||i===La||i===Ha)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===ih||i===sh||i===nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===oh||i===ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rh||i===oh)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ah)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lh||i===ch||i===hh||i===uh||i===dh||i===ph||i===mh||i===fh||i===gh||i===vh||i===Eh||i===yh||i===xh||i===_h)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_h)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Da||i===Th||i===Mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Da)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===km||i===bh||i===wh||i===Sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Vh=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ie=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},bx={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new lt({vertexShader:wx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Hs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=new Bh,f=t.getContextAttributes(),m=null,E=null,_=[],y=[],R=new se,b=null,A=new jt;A.viewport=new at;let P=new jt;P.viewport=new at;let w=[A,P],M=new Vh,H=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=_[Y];return te===void 0&&(te=new oo,_[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=_[Y];return te===void 0&&(te=new oo,_[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=_[Y];return te===void 0&&(te=new oo,_[Y]=te),te.getHandSpace()};function z(Y){let te=y.indexOf(Y.inputSource);if(te===-1)return;let Ee=_[te];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,c||o),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<_.length;Y++){let te=y[Y];te!==null&&(y[Y]=null,_[Y].disconnect(te))}H=null,F=null,v.reset(),e.setRenderTarget(m),p=null,d=null,u=null,s=null,E=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),f.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let te={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Ii(p.framebufferWidth,p.framebufferHeight,{format:ki,type:Ls,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let te=null,Ee=null,ae=null;f.depth&&(ae=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=f.stencil?Mr:mr,Ee=f.stencil?Tr:Ln);let ke={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Ii(d.textureWidth,d.textureHeight,{format:ki,type:Ls,depthTexture:new Xa(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(Y){for(let te=0;te<Y.removed.length;te++){let Ee=Y.removed[te],ae=y.indexOf(Ee);ae>=0&&(y[ae]=null,_[ae].disconnect(Ee))}for(let te=0;te<Y.added.length;te++){let Ee=Y.added[te],ae=y.indexOf(Ee);if(ae===-1){for(let De=0;De<_.length;De++)if(De>=y.length){y.push(Ee),ae=De;break}else if(y[De]===null){y[De]=Ee,ae=De;break}if(ae===-1)break}let ke=_[ae];ke&&ke.connect(Ee)}}let q=new x,$=new x;function W(Y,te,Ee){q.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(Ee.matrixWorld);let ae=q.distanceTo($),ke=te.projectionMatrix.elements,De=Ee.projectionMatrix.elements,Ye=ke[14]/(ke[10]-1),ft=ke[14]/(ke[10]+1),We=(ke[9]+1)/ke[5],ot=(ke[9]-1)/ke[5],k=(ke[8]-1)/ke[0],Pt=(De[8]+1)/De[0],Ze=Ye*k,tt=Ye*Pt,He=ae/(-k+Pt),Xe=He*-k;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xe),Y.translateZ(He),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ke[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ce=Ye+He,L=ft+He,S=Ze-Xe,D=tt+(ae-Xe),K=We*ft/L*Ce,Q=ot*ft/L*Ce;Y.projectionMatrix.makePerspective(S,D,K,Q,Ce,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ne(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let te=Y.near,Ee=Y.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),M.near=P.near=A.near=te,M.far=P.far=A.far=Ee,(H!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),H=M.near,F=M.far),A.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let ae=Y.parent,ke=M.cameras;ne(M,ae);for(let De=0;De<ke.length;De++)ne(ke[De],ae);ke.length===2?W(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),fe(Y,M,ae)};function fe(Y,te,Ee){Ee===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=br*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Ae=null;function ue(Y,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let Ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ae=!1;Ee.length!==M.cameras.length&&(M.cameras.length=0,ae=!0);for(let De=0;De<Ee.length;De++){let Ye=Ee[De],ft=null;if(p!==null)ft=p.getViewport(Ye);else{let ot=u.getViewSubImage(d,Ye);ft=ot.viewport,De===0&&(e.setRenderTargetTextures(E,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(E))}let We=w[De];We===void 0&&(We=new jt,We.layers.enable(De),We.viewport=new at,w[De]=We),We.matrix.fromArray(Ye.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ye.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(ft.x,ft.y,ft.width,ft.height),De===0&&(M.matrix.copy(We.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ae===!0&&M.cameras.push(We)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")){let De=u.getDepthInformation(Ee[0]);De&&De.isValid&&De.texture&&v.init(e,De,s.renderState)}}for(let Ee=0;Ee<_.length;Ee++){let ae=y[Ee],ke=_[Ee];ae!==null&&ke!==void 0&&ke.update(ae,te,c||o)}Ae&&Ae(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ge=new Xm;Ge.setAnimationLoop(ue),this.setAnimationLoop=function(Y){Ae=Y},this.dispose=function(){}}},Sn=new ri,Rx=new he;function Ax(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Wm(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,E,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,E,_):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===xi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===xi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let E=e.get(m),_=E.envMap,y=E.envMapRotation;_&&(f.envMap.value=_,Sn.copy(y),Sn.x*=-1,Sn.y*=-1,Sn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Sn.y*=-1,Sn.z*=-1),f.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Sn)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,E,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*E,f.scale.value=_*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,E){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let E=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cx(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,_){let y=_.program;i.uniformBlockBinding(E,y)}function c(E,_){let y=s[E.id];y===void 0&&(g(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",f));let R=_.program;i.updateUBOMapping(E,R);let b=e.render.frame;r[E.id]!==b&&(d(E),r[E.id]=b)}function h(E){let _=u();E.__bindingPointIndex=_;let y=n.createBuffer(),R=E.__size,b=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let _=s[E.id],y=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,A=y.length;b<A;b++){let P=Array.isArray(y[b])?y[b]:[y[b]];for(let w=0,M=P.length;w<M;w++){let H=P[w];if(p(H,b,w,R)===!0){let F=H.__offset,z=Array.isArray(H.value)?H.value:[H.value],V=0;for(let j=0;j<z.length;j++){let q=z[j],$=v(q);typeof q=="number"||typeof q=="boolean"?(H.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,F+V,H.__data)):q.isMatrix3?(H.__data[0]=q.elements[0],H.__data[1]=q.elements[1],H.__data[2]=q.elements[2],H.__data[3]=0,H.__data[4]=q.elements[3],H.__data[5]=q.elements[4],H.__data[6]=q.elements[5],H.__data[7]=0,H.__data[8]=q.elements[6],H.__data[9]=q.elements[7],H.__data[10]=q.elements[8],H.__data[11]=0):(q.toArray(H.__data,V),V+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,H.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,_,y,R){let b=E.value,A=_+"_"+y;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:R[A]=b.clone(),!0;{let P=R[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return R[A]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(E){let _=E.uniforms,y=0,R=16;for(let A=0,P=_.length;A<P;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,H=w.length;M<H;M++){let F=w[M],z=Array.isArray(F.value)?F.value:[F.value];for(let V=0,j=z.length;V<j;V++){let q=z[V],$=v(q),W=y%R,ne=W%$.boundary,fe=W+ne;y+=ne,fe!==0&&R-fe<$.storage&&(y+=R-fe),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=$.storage}}}let b=y%R;return b>0&&(y+=R-b),E.__size=y,E.__cache={},this}function v(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function f(E){let _=E.target;_.removeEventListener("dispose",f);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ja=class{constructor(e={}){let{canvas:t=Ig(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),f=null,m=null,E=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=en,this.toneMappingExposure=1;let y=this,R=!1,b=0,A=0,P=null,w=-1,M=null,H=new at,F=new at,z=null,V=new I(0),j=0,q=t.width,$=t.height,W=1,ne=null,fe=null,Ae=new at(0,0,q,$),ue=new at(0,0,q,$),Ge=!1,Y=new go,te=!1,Ee=!1,ae=new he,ke=new he,De=new x,Ye=new at,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function ot(){return P===null?W:1}let k=i;function Pt(C,O){return t.getContext(C,O)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qu}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",pe,!1),k===null){let O="webgl2";if(k=Pt(O,C),k===null)throw Pt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ze,tt,He,Xe,Ce,L,S,D,K,Q,Z,Te,de,_e,J,ie,me,be,Pe,le,Se,Re,$e,U;function oe(){Ze=new XE(k),Ze.init(),Re=new Mx(k,Ze),tt=new OE(k,Ze,e,Re),He=new xx(k,Ze),tt.reverseDepthBuffer&&d&&He.buffers.depth.setReversed(!0),Xe=new YE(k),Ce=new ax,L=new Tx(k,Ze,He,Ce,tt,Re,Xe),S=new VE(y),D=new WE(y),K=new tv(k),$e=new NE(k,K),Q=new jE(k,K,Xe,$e),Z=new JE(k,Q,K,Xe),Pe=new KE(k,tt,L),ie=new zE(Ce),Te=new ox(y,S,D,Ze,tt,$e,ie),de=new Ax(y,Ce),_e=new cx,J=new fx(Ze),be=new FE(y,S,D,He,Z,p,l),me=new Ex(y,Z,tt),U=new Cx(k,Xe,tt,He),le=new kE(k,Ze,Xe),Se=new qE(k,Ze,Xe),Xe.programs=Te.programs,y.capabilities=tt,y.extensions=Ze,y.properties=Ce,y.renderLists=_e,y.shadowMap=me,y.state=He,y.info=Xe}oe();let X=new Gh(y,k);this.xr=X,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=Ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(q,$,!1))},this.getSize=function(C){return C.set(q,$)},this.setSize=function(C,O,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,$=O,t.width=Math.floor(C*W),t.height=Math.floor(O*W),B===!0&&(t.style.width=C+"px",t.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(q*W,$*W).floor()},this.setDrawingBufferSize=function(C,O,B){q=C,$=O,W=B,t.width=Math.floor(C*B),t.height=Math.floor(O*B),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(Ae)},this.setViewport=function(C,O,B,G){C.isVector4?Ae.set(C.x,C.y,C.z,C.w):Ae.set(C,O,B,G),He.viewport(H.copy(Ae).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(ue)},this.setScissor=function(C,O,B,G){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,O,B,G),He.scissor(F.copy(ue).multiplyScalar(W).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){He.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){ne=C},this.setTransparentSort=function(C){fe=C},this.getClearColor=function(C){return C.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(C=!0,O=!0,B=!0){let G=0;if(C){let N=!1;if(P!==null){let re=P.texture.format;N=re===ed||re===$u||re===Qu}if(N){let re=P.texture.type,we=re===Ls||re===Ln||re===co||re===Tr||re===Ku||re===Ju,Ne=be.getClearColor(),Oe=be.getClearAlpha(),je=Ne.r,Ke=Ne.g,Be=Ne.b;we?(g[0]=je,g[1]=Ke,g[2]=Be,g[3]=Oe,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=je,v[1]=Ke,v[2]=Be,v[3]=Oe,k.clearBufferiv(k.COLOR,0,v))}else G|=k.COLOR_BUFFER_BIT}O&&(G|=k.DEPTH_BUFFER_BIT),B&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),_e.dispose(),J.dispose(),Ce.dispose(),S.dispose(),D.dispose(),Z.dispose(),$e.dispose(),U.dispose(),Te.dispose(),X.dispose(),X.removeEventListener("sessionstart",zd),X.removeEventListener("sessionend",Vd),En.stop()};function ee(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let C=Xe.autoReset,O=me.enabled,B=me.autoUpdate,G=me.needsUpdate,N=me.type;oe(),Xe.autoReset=C,me.enabled=O,me.autoUpdate=B,me.needsUpdate=G,me.type=N}function pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function st(C){let O=C.target;O.removeEventListener("dispose",st),vt(O)}function vt(C){ti(C),Ce.remove(C)}function ti(C){let O=Ce.get(C).programs;O!==void 0&&(O.forEach(function(B){Te.releaseProgram(B)}),C.isShaderMaterial&&Te.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,B,G,N,re){O===null&&(O=ft);let we=N.isMesh&&N.matrixWorld.determinant()<0,Ne=M0(C,O,B,G,N);He.setMaterial(G,we);let Oe=B.index,je=1;if(G.wireframe===!0){if(Oe=Q.getWireframeAttribute(B),Oe===void 0)return;je=2}let Ke=B.drawRange,Be=B.attributes.position,ut=Ke.start*je,wt=(Ke.start+Ke.count)*je;re!==null&&(ut=Math.max(ut,re.start*je),wt=Math.min(wt,(re.start+re.count)*je)),Oe!==null?(ut=Math.max(ut,0),wt=Math.min(wt,Oe.count)):Be!=null&&(ut=Math.max(ut,0),wt=Math.min(wt,Be.count));let St=wt-ut;if(St<0||St===1/0)return;$e.setup(N,G,Ne,B,Oe);let Lt,Rt=le;if(Oe!==null&&(Lt=K.get(Oe),Rt=Se,Rt.setIndex(Lt)),N.isMesh)G.wireframe===!0?(He.setLineWidth(G.wireframeLinewidth*ot()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(N.isLine){let ze=G.linewidth;ze===void 0&&(ze=1),He.setLineWidth(ze*ot()),N.isLineSegments?Rt.setMode(k.LINES):N.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else N.isPoints?Rt.setMode(k.POINTS):N.isSprite&&Rt.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Rt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))Rt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let ze=N._multiDrawStarts,yn=N._multiDrawCounts,xn=N._multiDrawCount,Ki=Oe?K.get(Oe).bytesPerElement:1,Gn=Ce.get(G).currentProgram.getUniforms();for(let Ri=0;Ri<xn;Ri++)Gn.setValue(k,"_gl_DrawID",Ri),Rt.render(ze[Ri]/Ki,yn[Ri])}else if(N.isInstancedMesh)Rt.renderInstances(ut,St,N.count);else if(B.isInstancedBufferGeometry){let ze=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,yn=Math.min(B.instanceCount,ze);Rt.renderInstances(ut,St,yn)}else Rt.render(ut,St)};function dt(C,O,B){C.transparent===!0&&C.side===os&&C.forceSinglePass===!1?(C.side=xi,C.needsUpdate=!0,Jo(C,O,B),C.side=Is,C.needsUpdate=!0,Jo(C,O,B),C.side=os):Jo(C,O,B)}this.compile=function(C,O,B=null){B===null&&(B=C),m=J.get(B),m.init(O),_.push(m),B.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),C!==B&&C.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let G=new Set;return C.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let re=N.material;if(re)if(Array.isArray(re))for(let we=0;we<re.length;we++){let Ne=re[we];dt(Ne,B,N),G.add(Ne)}else dt(re,B,N),G.add(re)}),_.pop(),m=null,G},this.compileAsync=function(C,O,B=null){let G=this.compile(C,O,B);return new Promise(N=>{function re(){if(G.forEach(function(we){Ce.get(we).currentProgram.isReady()&&G.delete(we)}),G.size===0){N(C);return}setTimeout(re,10)}Ze.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Yi=null;function vs(C){Yi&&Yi(C)}function zd(){En.stop()}function Vd(){En.start()}let En=new Xm;En.setAnimationLoop(vs),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(C){Yi=C,X.setAnimationLoop(C),C===null?En.stop():En.start()},X.addEventListener("sessionstart",zd),X.addEventListener("sessionend",Vd),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(O),O=X.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,O,P),m=J.get(C,_.length),m.init(O),_.push(m),ke.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(ke),Ee=this.localClippingEnabled,te=ie.init(this.clippingPlanes,Ee),f=_e.get(C,E.length),f.init(),E.push(f),X.enabled===!0&&X.isPresenting===!0){let re=y.xr.getDepthSensingMesh();re!==null&&ic(re,O,-1/0,y.sortObjects)}ic(C,O,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(ne,fe),We=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,We&&be.addToRenderList(f,C),this.info.render.frame++,te===!0&&ie.beginShadows();let B=m.state.shadowsArray;me.render(B,C,O),te===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=f.opaque,N=f.transmissive;if(m.setupLights(),O.isArrayCamera){let re=O.cameras;if(N.length>0)for(let we=0,Ne=re.length;we<Ne;we++){let Oe=re[we];Gd(G,N,C,Oe)}We&&be.render(C);for(let we=0,Ne=re.length;we<Ne;we++){let Oe=re[we];Bd(f,C,Oe,Oe.viewport)}}else N.length>0&&Gd(G,N,C,O),We&&be.render(C),Bd(f,C,O);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,O),$e.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],te===!0&&ie.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function ic(C,O,B,G){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)B=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){G&&Ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ke);let re=Z.update(C),we=C.material;we.visible&&f.push(C,re,we,B,Ye.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let re=Z.update(C),we=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ye.copy(C.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Ye.copy(re.boundingSphere.center)),Ye.applyMatrix4(C.matrixWorld).applyMatrix4(ke)),Array.isArray(we)){let Ne=re.groups;for(let Oe=0,je=Ne.length;Oe<je;Oe++){let Ke=Ne[Oe],Be=we[Ke.materialIndex];Be&&Be.visible&&f.push(C,re,Be,B,Ye.z,Ke)}}else we.visible&&f.push(C,re,we,B,Ye.z,null)}}let N=C.children;for(let re=0,we=N.length;re<we;re++)ic(N[re],O,B,G)}function Bd(C,O,B,G){let N=C.opaque,re=C.transmissive,we=C.transparent;m.setupLightsView(B),te===!0&&ie.setGlobalState(y.clippingPlanes,B),G&&He.viewport(H.copy(G)),N.length>0&&Ko(N,O,B),re.length>0&&Ko(re,O,B),we.length>0&&Ko(we,O,B),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Gd(C,O,B,G){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Ii(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?Pi:Ls,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let N=m.state.transmissionRenderTarget[G.id],re=G.viewport||H;N.setSize(re.z,re.w);let we=y.getRenderTarget();y.setRenderTarget(N),y.getClearColor(V),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),We&&be.render(B);let Ne=y.toneMapping;y.toneMapping=en;let Oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),te===!0&&ie.setGlobalState(y.clippingPlanes,G),Ko(C,B,G),L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ke=0,Be=O.length;Ke<Be;Ke++){let ut=O[Ke],wt=ut.object,St=ut.geometry,Lt=ut.material,Rt=ut.group;if(Lt.side===os&&wt.layers.test(G.layers)){let ze=Lt.side;Lt.side=xi,Lt.needsUpdate=!0,Wd(wt,B,G,St,Lt,Rt),Lt.side=ze,Lt.needsUpdate=!0,je=!0}}je===!0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N))}y.setRenderTarget(we),y.setClearColor(V,j),Oe!==void 0&&(G.viewport=Oe),y.toneMapping=Ne}function Ko(C,O,B){let G=O.isScene===!0?O.overrideMaterial:null;for(let N=0,re=C.length;N<re;N++){let we=C[N],Ne=we.object,Oe=we.geometry,je=G===null?we.material:G,Ke=we.group;Ne.layers.test(B.layers)&&Wd(Ne,O,B,Oe,je,Ke)}}function Wd(C,O,B,G,N,re){C.onBeforeRender(y,O,B,G,N,re),C.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),N.onBeforeRender(y,O,B,G,C,re),N.transparent===!0&&N.side===os&&N.forceSinglePass===!1?(N.side=xi,N.needsUpdate=!0,y.renderBufferDirect(B,O,G,N,C,re),N.side=Is,N.needsUpdate=!0,y.renderBufferDirect(B,O,G,N,C,re),N.side=os):y.renderBufferDirect(B,O,G,N,C,re),C.onAfterRender(y,O,B,G,N,re)}function Jo(C,O,B){O.isScene!==!0&&(O=ft);let G=Ce.get(C),N=m.state.lights,re=m.state.shadowsArray,we=N.state.version,Ne=Te.getParameters(C,N.state,re,O,B),Oe=Te.getProgramCacheKey(Ne),je=G.programs;G.environment=C.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(C.isMeshStandardMaterial?D:S).get(C.envMap||G.environment),G.envMapRotation=G.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",st),je=new Map,G.programs=je);let Ke=je.get(Oe);if(Ke!==void 0){if(G.currentProgram===Ke&&G.lightsStateVersion===we)return jd(C,Ne),Ke}else Ne.uniforms=Te.getUniforms(C),C.onBeforeCompile(Ne,y),Ke=Te.acquireProgram(Ne,Oe),je.set(Oe,Ke),G.uniforms=Ne.uniforms;let Be=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=ie.uniform),jd(C,Ne),G.needsLights=w0(C),G.lightsStateVersion=we,G.needsLights&&(Be.ambientLightColor.value=N.state.ambient,Be.lightProbe.value=N.state.probe,Be.directionalLights.value=N.state.directional,Be.directionalLightShadows.value=N.state.directionalShadow,Be.spotLights.value=N.state.spot,Be.spotLightShadows.value=N.state.spotShadow,Be.rectAreaLights.value=N.state.rectArea,Be.ltc_1.value=N.state.rectAreaLTC1,Be.ltc_2.value=N.state.rectAreaLTC2,Be.pointLights.value=N.state.point,Be.pointLightShadows.value=N.state.pointShadow,Be.hemisphereLights.value=N.state.hemi,Be.directionalShadowMap.value=N.state.directionalShadowMap,Be.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Be.spotShadowMap.value=N.state.spotShadowMap,Be.spotLightMatrix.value=N.state.spotLightMatrix,Be.spotLightMap.value=N.state.spotLightMap,Be.pointShadowMap.value=N.state.pointShadowMap,Be.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ke,G.uniformsList=null,Ke}function Xd(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=gr.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function jd(C,O){let B=Ce.get(C);B.outputColorSpace=O.outputColorSpace,B.batching=O.batching,B.batchingColor=O.batchingColor,B.instancing=O.instancing,B.instancingColor=O.instancingColor,B.instancingMorph=O.instancingMorph,B.skinning=O.skinning,B.morphTargets=O.morphTargets,B.morphNormals=O.morphNormals,B.morphColors=O.morphColors,B.morphTargetsCount=O.morphTargetsCount,B.numClippingPlanes=O.numClippingPlanes,B.numIntersection=O.numClipIntersection,B.vertexAlphas=O.vertexAlphas,B.vertexTangents=O.vertexTangents,B.toneMapping=O.toneMapping}function M0(C,O,B,G,N){O.isScene!==!0&&(O=ft),L.resetTextureUnits();let re=O.fog,we=G.isMeshStandardMaterial?O.environment:null,Ne=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ni,Oe=(G.isMeshStandardMaterial?D:S).get(G.envMap||we),je=G.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ke=!!B.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!B.morphAttributes.position,ut=!!B.morphAttributes.normal,wt=!!B.morphAttributes.color,St=en;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(St=y.toneMapping);let Lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Rt=Lt!==void 0?Lt.length:0,ze=Ce.get(G),yn=m.state.lights;if(te===!0&&(Ee===!0||C!==M)){let Ei=C===M&&G.id===w;ie.setState(G,C,Ei)}let xn=!1;G.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==yn.state.version||ze.outputColorSpace!==Ne||N.isBatchedMesh&&ze.batching===!1||!N.isBatchedMesh&&ze.batching===!0||N.isBatchedMesh&&ze.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&ze.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&ze.instancing===!1||!N.isInstancedMesh&&ze.instancing===!0||N.isSkinnedMesh&&ze.skinning===!1||!N.isSkinnedMesh&&ze.skinning===!0||N.isInstancedMesh&&ze.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ze.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ze.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ze.instancingMorph===!1&&N.morphTexture!==null||ze.envMap!==Oe||G.fog===!0&&ze.fog!==re||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ie.numPlanes||ze.numIntersection!==ie.numIntersection)||ze.vertexAlphas!==je||ze.vertexTangents!==Ke||ze.morphTargets!==Be||ze.morphNormals!==ut||ze.morphColors!==wt||ze.toneMapping!==St||ze.morphTargetsCount!==Rt)&&(xn=!0):(xn=!0,ze.__version=G.version);let Ki=ze.currentProgram;xn===!0&&(Ki=Jo(G,O,N));let Gn=!1,Ri=!1,zr=!1,xt=Ki.getUniforms(),ns=ze.uniforms;if(He.useProgram(Ki.program)&&(Gn=!0,Ri=!0,zr=!0),G.id!==w&&(w=G.id,Ri=!0),Gn||M!==C){He.buffers.depth.getReversed()?(ae.copy(C.projectionMatrix),Hg(ae),Dg(ae),xt.setValue(k,"projectionMatrix",ae)):xt.setValue(k,"projectionMatrix",C.projectionMatrix),xt.setValue(k,"viewMatrix",C.matrixWorldInverse);let Ei=xt.map.cameraPosition;Ei!==void 0&&Ei.setValue(k,De.setFromMatrixPosition(C.matrixWorld)),tt.logarithmicDepthBuffer&&xt.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xt.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Ri=!0,zr=!0)}if(N.isSkinnedMesh){xt.setOptional(k,N,"bindMatrix"),xt.setOptional(k,N,"bindMatrixInverse");let Ei=N.skeleton;Ei&&(Ei.boneTexture===null&&Ei.computeBoneTexture(),xt.setValue(k,"boneTexture",Ei.boneTexture,L))}N.isBatchedMesh&&(xt.setOptional(k,N,"batchingTexture"),xt.setValue(k,"batchingTexture",N._matricesTexture,L),xt.setOptional(k,N,"batchingIdTexture"),xt.setValue(k,"batchingIdTexture",N._indirectTexture,L),xt.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&xt.setValue(k,"batchingColorTexture",N._colorsTexture,L));let Vr=B.morphAttributes;if((Vr.position!==void 0||Vr.normal!==void 0||Vr.color!==void 0)&&Pe.update(N,B,Ki),(Ri||ze.receiveShadow!==N.receiveShadow)&&(ze.receiveShadow=N.receiveShadow,xt.setValue(k,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ns.envMap.value=Oe,ns.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(ns.envMapIntensity.value=O.environmentIntensity),Ri&&(xt.setValue(k,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&b0(ns,zr),re&&G.fog===!0&&de.refreshFogUniforms(ns,re),de.refreshMaterialUniforms(ns,G,W,$,m.state.transmissionRenderTarget[C.id]),gr.upload(k,Xd(ze),ns,L)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(gr.upload(k,Xd(ze),ns,L),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xt.setValue(k,"center",N.center),xt.setValue(k,"modelViewMatrix",N.modelViewMatrix),xt.setValue(k,"normalMatrix",N.normalMatrix),xt.setValue(k,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Ei=G.uniformsGroups;for(let Br=0,Gs=Ei.length;Br<Gs;Br++){let qd=Ei[Br];U.update(qd,Ki),U.bind(qd,Ki)}}return Ki}function b0(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function w0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,O,B){Ce.get(C.texture).__webglTexture=O,Ce.get(C.depthTexture).__webglTexture=B;let G=Ce.get(C);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=B===void 0,G.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,O){let B=Ce.get(C);B.__webglFramebuffer=O,B.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,B=0){P=C,b=O,A=B;let G=!0,N=null,re=!1,we=!1;if(C){let Ne=Ce.get(C);if(Ne.__useDefaultFramebuffer!==void 0)He.bindFramebuffer(k.FRAMEBUFFER,null),G=!1;else if(Ne.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Ne.__hasExternalTextures)L.rebindTextures(C,Ce.get(C.texture).__webglTexture,Ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ke=C.depthTexture;if(Ne.__boundDepthTexture!==Ke){if(Ke!==null&&Ce.has(Ke)&&(C.width!==Ke.image.width||C.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(we=!0);let je=Ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(je[O])?N=je[O][B]:N=je[O],re=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?N=Ce.get(C).__webglMultisampledFramebuffer:Array.isArray(je)?N=je[B]:N=je,H.copy(C.viewport),F.copy(C.scissor),z=C.scissorTest}else H.copy(Ae).multiplyScalar(W).floor(),F.copy(ue).multiplyScalar(W).floor(),z=Ge;if(He.bindFramebuffer(k.FRAMEBUFFER,N)&&G&&He.drawBuffers(C,N),He.viewport(H),He.scissor(F),He.setScissorTest(z),re){let Ne=Ce.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ne.__webglTexture,B)}else if(we){let Ne=Ce.get(C.texture),Oe=O||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.__webglTexture,B||0,Oe)}w=-1},this.readRenderTargetPixels=function(C,O,B,G,N,re,we){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Ne=Ne[we]),Ne){He.bindFramebuffer(k.FRAMEBUFFER,Ne);try{let Oe=C.texture,je=Oe.format,Ke=Oe.type;if(!tt.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-G&&B>=0&&B<=C.height-N&&k.readPixels(O,B,G,N,Re.convert(je),Re.convert(Ke),re)}finally{let Oe=P!==null?Ce.get(P).__webglFramebuffer:null;He.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,O,B,G,N,re,we){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Ne=Ne[we]),Ne){let Oe=C.texture,je=Oe.format,Ke=Oe.type;if(!tt.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=C.width-G&&B>=0&&B<=C.height-N){He.bindFramebuffer(k.FRAMEBUFFER,Ne);let Be=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Be),k.bufferData(k.PIXEL_PACK_BUFFER,re.byteLength,k.STREAM_READ),k.readPixels(O,B,G,N,Re.convert(je),Re.convert(Ke),0);let ut=P!==null?Ce.get(P).__webglFramebuffer:null;He.bindFramebuffer(k.FRAMEBUFFER,ut);let wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Lg(k,wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Be),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,re),k.deleteBuffer(Be),k.deleteSync(wt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,O=null,B=0){C.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,C=arguments[1]);let G=Math.pow(2,-B),N=Math.floor(C.image.width*G),re=Math.floor(C.image.height*G),we=O!==null?O.x:0,Ne=O!==null?O.y:0;L.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,B,0,0,we,Ne,N,re),He.unbindTexture()},this.copyTextureToTexture=function(C,O,B=null,G=null,N=0){C.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1],O=arguments[2],N=arguments[3]||0,B=null);let re,we,Ne,Oe,je,Ke,Be,ut,wt,St=C.isCompressedTexture?C.mipmaps[N]:C.image;B!==null?(re=B.max.x-B.min.x,we=B.max.y-B.min.y,Ne=B.isBox3?B.max.z-B.min.z:1,Oe=B.min.x,je=B.min.y,Ke=B.isBox3?B.min.z:0):(re=St.width,we=St.height,Ne=St.depth||1,Oe=0,je=0,Ke=0),G!==null?(Be=G.x,ut=G.y,wt=G.z):(Be=0,ut=0,wt=0);let Lt=Re.convert(O.format),Rt=Re.convert(O.type),ze;O.isData3DTexture?(L.setTexture3D(O,0),ze=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(L.setTexture2DArray(O,0),ze=k.TEXTURE_2D_ARRAY):(L.setTexture2D(O,0),ze=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let yn=k.getParameter(k.UNPACK_ROW_LENGTH),xn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ki=k.getParameter(k.UNPACK_SKIP_PIXELS),Gn=k.getParameter(k.UNPACK_SKIP_ROWS),Ri=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,St.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),k.pixelStorei(k.UNPACK_SKIP_ROWS,je),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke);let zr=C.isDataArrayTexture||C.isData3DTexture,xt=O.isDataArrayTexture||O.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ns=Ce.get(C),Vr=Ce.get(O),Ei=Ce.get(ns.__renderTarget),Br=Ce.get(Vr.__renderTarget);He.bindFramebuffer(k.READ_FRAMEBUFFER,Ei.__webglFramebuffer),He.bindFramebuffer(k.DRAW_FRAMEBUFFER,Br.__webglFramebuffer);for(let Gs=0;Gs<Ne;Gs++)zr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(C).__webglTexture,N,Ke+Gs),C.isDepthTexture?(xt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(O).__webglTexture,N,wt+Gs),k.blitFramebuffer(Oe,je,re,we,Be,ut,re,we,k.DEPTH_BUFFER_BIT,k.NEAREST)):xt?k.copyTexSubImage3D(ze,N,Be,ut,wt+Gs,Oe,je,re,we):k.copyTexSubImage2D(ze,N,Be,ut,wt+Gs,Oe,je,re,we);He.bindFramebuffer(k.READ_FRAMEBUFFER,null),He.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xt?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(ze,N,Be,ut,wt,re,we,Ne,Lt,Rt,St.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,N,Be,ut,wt,re,we,Ne,Lt,St.data):k.texSubImage3D(ze,N,Be,ut,wt,re,we,Ne,Lt,Rt,St):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,N,Be,ut,re,we,Lt,Rt,St.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,N,Be,ut,St.width,St.height,Lt,St.data):k.texSubImage2D(k.TEXTURE_2D,N,Be,ut,re,we,Lt,Rt,St);k.pixelStorei(k.UNPACK_ROW_LENGTH,yn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ki),k.pixelStorei(k.UNPACK_SKIP_ROWS,Gn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ri),N===0&&O.generateMipmaps&&k.generateMipmap(ze),He.unbindTexture()},this.copyTextureToTexture3D=function(C,O,B=null,G=null,N=0){return C.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,G=arguments[1]||null,C=arguments[2],O=arguments[3],N=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,B,G,N)},this.initRenderTarget=function(C){Ce.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),He.unbindTexture()},this.resetState=function(){b=0,A=0,P=null,He.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return As}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}},tn=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new I(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},qa=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ah,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},li=new x,vo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$i(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ue(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zi=class extends Li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new I(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nr,qr=new x,rr=new x,or=new x,ar=new se,Yr=new se,Jm=new he,Ea=new x,Kr=new x,ya=new x,Xp=new se,Pc=new se,jp=new se,ts=class extends Ct{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ya(t,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new vo(i,3,0,!1)),nr.setAttribute("uv",new vo(i,2,3,!1))}this.geometry=nr,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Jm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;xa(Ea.set(-.5,-.5,0),or,o,rr,s,r),xa(Kr.set(.5,-.5,0),or,o,rr,s,r),xa(ya.set(.5,.5,0),or,o,rr,s,r),Xp.set(0,0),Pc.set(1,0),jp.set(1,1);let a=e.ray.intersectTriangle(Ea,Kr,ya,!1,qr);if(a===null&&(xa(Kr.set(-.5,.5,0),or,o,rr,s,r),Pc.set(0,1),a=e.ray.intersectTriangle(Ea,ya,Kr,!1,qr),a===null))return;let l=e.ray.origin.distanceTo(qr);l<e.near||l>e.far||t.push({distance:l,point:qr.clone(),uv:Qs.getInterpolation(qr,Ea,Kr,ya,Xp,Pc,jp,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function xa(n,e,t,i,s,r){ar.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Yr.x=r*ar.x-s*ar.y,Yr.y=s*ar.x+r*ar.y):Yr.copy(ar),n.copy(e),n.x+=Yr.x,n.y+=Yr.y,n.applyMatrix4(Jm)}var qp=new x,Yp=new at,Kp=new at,Px=new x,Jp=new he,_a=new x,Ic=new Oi,Zp=new he,Lc=new wr,Wh=class extends ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zd,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_a),this.boundingSphere.expandByPoint(_a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ic.copy(this.boundingSphere),Ic.applyMatrix4(s),e.ray.intersectsSphere(Ic)!==!1&&(Zp.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(Zp),!(this.boundingBox!==null&&Lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Yp.fromBufferAttribute(s.attributes.skinIndex,e),Kp.fromBufferAttribute(s.attributes.skinWeight,e),qp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Kp.getComponent(r);if(o!==0){let a=Yp.getComponent(r);Jp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Px.copy(qp).applyMatrix4(Jp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ka=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hn=class extends Zt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ui,h=ui,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qp=new he,Ix=new he,Xh=class n{constructor(e=[],t=[]){this.uuid=es(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new he;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ix;Qp.multiplyMatrices(a,t[r]),Qp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Hn(t,e,e,ki,yi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ka),this.bones.push(o),this.boneInverses.push(new he().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Eo=class extends Ue{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new he,$p=new he,Ta=[],em=new Hi,Lx=new he,Jr=new ce,Zr=new Oi,At=class extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),em.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(em)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),Zr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(i),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),$p.multiplyMatrices(i,lr),Jr.matrixWorld=$p,Jr.raycast(e,Ta);for(let o=0,a=Ta.length;o<a;o++){let l=Ta[o];l.instanceId=r,l.object=this,t.push(l)}Ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(s*this.count),s,this.count,Zu,yi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Cr=class extends Li{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new I(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new x,Za=new x,tm=new he,Qr=new wr,Ma=new Oi,Hc=new x,im=new x,yo=class extends Ct{constructor(e=new qe,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),Za.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ja.distanceTo(Za);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;tm.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(tm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,v=p-1;g<v;g+=c){let f=h.getX(g),m=h.getX(g+1),E=ba(this,e,Qr,l,f,m);E&&t.push(E)}if(this.isLineLoop){let g=h.getX(p-1),v=h.getX(d),f=ba(this,e,Qr,l,g,v);f&&t.push(f)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p-1;g<v;g+=c){let f=ba(this,e,Qr,l,g,g+1);f&&t.push(f)}if(this.isLineLoop){let g=ba(this,e,Qr,l,p-1,d);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ba(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Ja.fromBufferAttribute(o,s),Za.fromBufferAttribute(o,r),t.distanceSqToSegment(Ja,Za,Hc,im)>i)return;Hc.applyMatrix4(n.matrixWorld);let a=e.ray.origin.distanceTo(Hc);if(!(a<e.near||a>e.far))return{distance:a,point:im.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var sm=new x,nm=new x,xo=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)sm.fromBufferAttribute(t,s),nm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sm.distanceTo(nm);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jh=class extends yo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ti=class extends Li{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new I(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rm=new he,qh=new wr,wa=new Oi,Sa=new x,Yt=class extends Ct{constructor(e=new qe,t=new Ti){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;rm.copy(s).invert(),qh.copy(e.ray).applyMatrix4(rm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,g=d;p<g;p++){let v=c.getX(p);Sa.fromBufferAttribute(h,v),om(Sa,v,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,g=d;p<g;p++)Sa.fromBufferAttribute(h,p),om(Sa,p,l,s,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function om(n,e,t,i,s,r,o){let a=qh.distanceSqToPoint(n);if(a<t){let l=new x;qh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mi=class extends Zt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new se:new x);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new x,s=[],r=[],o=[],a=new x,l=new he;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new x)}r[0]=new x,o[0]=new x;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_o=class extends Vi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yh=class extends _o{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ra=new x,Dc=new nd,Uc=new nd,Fc=new nd,Kh=class extends Vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new x){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),c=Ra);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Dc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,f),Uc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,f),Fc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,f)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Uc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Dc.calc(l),Uc.calc(l),Fc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new x().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function am(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Hx(n,e){let t=1-n;return t*t*e}function Dx(n,e){return 2*(1-n)*n*e}function Ux(n,e){return n*n*e}function ao(n,e,t,i){return Hx(n,e)+Dx(n,t)+Ux(n,i)}function Fx(n,e){let t=1-n;return t*t*t*e}function Nx(n,e){let t=1-n;return 3*t*t*n*e}function kx(n,e){return 3*(1-n)*n*n*e}function Ox(n,e){return n*n*n*e}function lo(n,e,t,i,s){return Fx(n,e)+Nx(n,t)+kx(n,i)+Ox(n,s)}var Qa=class extends Vi{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lo(e,s.x,r.x,o.x,a.x),lo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jh=class extends Vi{constructor(e=new x,t=new x,i=new x,s=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new x){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lo(e,s.x,r.x,o.x,a.x),lo(e,s.y,r.y,o.y,a.y),lo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends Vi{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zh=class extends Vi{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Vi{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qh=class extends Vi{constructor(e=new x,t=new x,i=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new x){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y),ao(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(am(a,l.x,c.x,h.x,u.x),am(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},lm=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:Kh,CubicBezierCurve:Qa,CubicBezierCurve3:Jh,EllipseCurve:_o,LineCurve:$a,LineCurve3:Zh,QuadraticBezierCurve:el,QuadraticBezierCurve3:Qh,SplineCurve:tl}),$h=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lm[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new lm[s.type]().fromJSON(s))}return this}},eu=class extends $h{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $a(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new el(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Qa(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new tl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new _o(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Di=class n extends qe{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new x,d=new se,p=new x,g=new x,v=new x,f=0,m=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:f=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,p.x=m*1,p.y=-f,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let E=0;E<=t;E++){let _=i+E*h*s,y=Math.sin(_),R=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*R,o.push(u.x,u.y,u.z),d.x=E/t,d.y=b/(e.length-1),a.push(d.x,d.y);let A=l[3*b+0]*y,P=l[3*b+1],w=l[3*b+0]*R;c.push(A,P,w)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let y=_+E*e.length,R=y,b=y+e.length,A=y+e.length+1,P=y+1;r.push(R,b,P),r.push(A,P,b)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},sn=class n extends Di{constructor(e=1,t=1,i=4,s=8){let r=new eu;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},nn=class n extends qe{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new x,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class n extends qe{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],f=i/2,m=0;E(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(p,2));function E(){let y=new x,R=new x,b=0,A=(t-e)/i;for(let P=0;P<=r;P++){let w=[],M=P/r,H=M*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,V=z*l+a,j=Math.sin(V),q=Math.cos(V);R.x=H*j,R.y=-M*i+f,R.z=H*q,u.push(R.x,R.y,R.z),y.set(j,A,q).normalize(),d.push(y.x,y.y,y.z),p.push(z,1-M),w.push(g++)}v.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let M=v[w][P],H=v[w+1][P],F=v[w+1][P+1],z=v[w][P+1];(e>0||w!==0)&&(h.push(M,H,z),b+=3),(t>0||w!==r-1)&&(h.push(H,F,z),b+=3)}c.addGroup(m,b,0),m+=b}function _(y){let R=g,b=new se,A=new x,P=0,w=y===!0?e:t,M=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,f*M,0),d.push(0,M,0),p.push(.5,.5),g++;let H=g;for(let F=0;F<=s;F++){let z=F/s*l+a,V=Math.cos(z),j=Math.sin(z);A.x=w*j,A.y=f*M,A.z=w*V,u.push(A.x,A.y,A.z),d.push(0,M,0),b.x=V*.5+.5,b.y=j*.5*M+.5,p.push(b.x,b.y),g++}for(let F=0;F<s;F++){let z=R+F,V=H+F;y===!0?h.push(V,V+1,z):h.push(V+1,V,z),P+=3}c.addGroup(m,P,y===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ds=class n extends _t{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},il=class n extends qe{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new x,y=new x,R=new x;for(let b=0;b<t.length;b+=3)p(t[b+0],_),p(t[b+1],y),p(t[b+2],R),l(_,y,R,E)}function l(E,_,y,R){let b=R+1,A=[];for(let P=0;P<=b;P++){A[P]=[];let w=E.clone().lerp(y,P/b),M=_.clone().lerp(y,P/b),H=b-P;for(let F=0;F<=H;F++)F===0&&P===b?A[P][F]=w:A[P][F]=w.clone().lerp(M,F/H)}for(let P=0;P<b;P++)for(let w=0;w<2*(b-P)-1;w++){let M=Math.floor(w/2);w%2===0?(d(A[P][M+1]),d(A[P+1][M]),d(A[P][M])):(d(A[P][M+1]),d(A[P+1][M+1]),d(A[P+1][M]))}}function c(E){let _=new x;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(E),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let E=new x;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let y=f(E)/2/Math.PI+.5,R=m(E)/Math.PI+.5;o.push(y,1-R)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){let _=o[E+0],y=o[E+2],R=o[E+4],b=Math.max(_,y,R),A=Math.min(_,y,R);b>.9&&A<.1&&(_<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),R<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,_){let y=E*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let E=new x,_=new x,y=new x,R=new x,b=new se,A=new se,P=new se;for(let w=0,M=0;w<r.length;w+=9,M+=6){E.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),b.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),R.copy(E).add(_).add(y).divideScalar(3);let H=f(R);v(b,M+0,E,H),v(A,M+2,_,H),v(P,M+4,y,H)}}function v(E,_,y,R){R<0&&E.x===1&&(o[_]=E.x-1),y.x===0&&y.z===0&&(o[_]=R/2/Math.PI+.5)}function f(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},bi=class n extends il{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},di=class n extends il{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Us=class n extends qe{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new x,g=new se;for(let v=0;v<=s;v++){for(let f=0;f<=i;f++){let m=r+f/i*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let f=v*(i+1);for(let m=0;m<i;m++){let E=m+f,_=E,y=E+i+1,R=E+i+2,b=E+1;a.push(_,y,b),a.push(y,R,b)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ut=class n extends qe{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new x,d=new x,p=[],g=[],v=[],f=[];for(let m=0;m<=i;m++){let E=[],_=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let b=R/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(b+y,1-_),E.push(c++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<t;E++){let _=h[m][E+1],y=h[m][E],R=h[m+1][E],b=h[m+1][E+1];(m!==0||o>0)&&p.push(_,y,b),(m!==i-1||l<Math.PI)&&p.push(y,R,b)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},wi=class n extends qe{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new x,u=new x,d=new x;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let v=g/s*r,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,E=(s+1)*p+g;o.push(v,f,E),o.push(f,m,E)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},tu=class extends lt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Fe=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new I(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zm,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gt=class extends Fe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new I(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new I(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new I(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Aa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function cm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Zm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Dn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;i:{s:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break s;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break i}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break i}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},iu=class extends Dn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cr,endingEnd:cr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hr:r=e,a=2*t-i;break;case Fa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hr:o=e,l=2*i-t;break;case Fa:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,f=v*g,m=-d*f+2*d*v-d*g,E=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-p)*f+(1.5+p)*v+.5*g,y=p*f-p*v;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+E*o[c+R]+_*o[l+R]+y*o[u+R];return r}},sl=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},su=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=uo;var rn=class extends Bi{constructor(e,t,i){super(e,t,i)}};rn.prototype.ValueTypeName="bool";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=ho;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Bi{};nl.prototype.ValueTypeName="color";var on=class extends Bi{};on.prototype.ValueTypeName="number";var nu=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ye.slerpFlat(r,0,o,c-a,o,c,l);return r}},an=class extends Bi{InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}};an.prototype.ValueTypeName="quaternion";an.prototype.InterpolantFactoryMethodSmooth=void 0;var ln=class extends Bi{constructor(e,t,i){super(e,t,i)}};ln.prototype.ValueTypeName="string";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=ho;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var cn=class extends Bi{};cn.prototype.ValueTypeName="vector";var To=class{constructor(e="",t=-1,i=[],s=td){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=es(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Gx(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(Bi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Vx(l);l=cm(l,1,h),c=cm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new on(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,u,d,p,g){if(d.length!==0){let v=[],f=[];Zm(d,v,f,p),v.length!==0&&g.push(new h(u,v,f))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let g=0;g<u[p].morphTargets.length;g++)d[u[p].morphTargets[g]]=-1;for(let g in d){let v=[],f=[];for(let m=0;m!==u[p].morphTargets.length;++m){let E=u[p];v.push(E.time),f.push(E.morphTarget===g?1:0)}s.push(new on(".morphTargetInfluence["+g+"]",v,f))}l=d.length*o}else{let d=".bones["+t[h].name+"]";i(cn,d+".position",u,"pos",s),i(an,d+".quaternion",u,"rot",s),i(cn,d+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Bx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return on;case"vector":case"vector2":case"vector3":case"vector4":return cn;case"color":return nl;case"quaternion":return an;case"bool":case"boolean":return rn;case"string":return ln}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Gx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Bx(n.type);if(n.times===void 0){let t=[],i=[];Zm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var $s={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ru=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Wx=new ru,Fs=class{constructor(e){this.manager=e!==void 0?e:Wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms={},ou=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends Fs{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$s.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ms[e]!==void 0){Ms[e].push({onLoad:t,onProgress:i,onError:s});return}Ms[e]=[],Ms[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ms[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,v=0,f=new ReadableStream({start(m){E();function E(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{v+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let b=0,A=h.length;b<A;b++){let P=h[b];P.onProgress&&P.onProgress(R)}m.enqueue(y),E()}},_=>{m.error(_)})}}});return new Response(f)}else throw new ou(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{$s.add(e,c);let h=Ms[e];delete Ms[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ms[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ms[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},au=class extends Fs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$s.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=po("img");function l(){h(),$s.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},lu=class extends Fs{constructor(e){super(e)}load(e,t,i,s){let r=this,o=new Hn,a=new Mo(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:as,o.wrapT=c.wrapT!==void 0?c.wrapT:as,o.magFilter=c.magFilter!==void 0?c.magFilter:qt,o.minFilter=c.minFilter!==void 0?c.minFilter:qt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=ls),c.mipmapCount===1&&(o.minFilter=qt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},i,s),o}},cu=class extends Fs{constructor(e){super(e)}load(e,t,i,s){let r=new Zt,o=new au(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Pr=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new I(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},rl=class extends Pr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new I(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nc=new he,hm=new x,um=new x,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(um),t.updateMatrixWorld(),Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hu=class extends bo{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=br*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},uu=class extends Pr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dm=new he,$r=new x,kc=new x,du=class extends bo{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$r.setFromMatrixPosition(e.matrixWorld),i.position.copy($r),kc.copy(i.position),kc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kc),i.updateMatrixWorld(),s.makeTranslation(-$r.x,-$r.y,-$r.z),dm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dm)}},Ns=class extends Pr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pu=class extends bo{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new pu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},In=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},mu=class extends Fs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$s.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $s.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),$s.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});$s.add(e,l),r.manager.itemStart(e)}},So=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function pm(){return performance.now()}var fu=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){ye.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;ye.multiplyQuaternionsFlat(e,o,e,t,e,i),ye.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},rd="\\[\\]\\.:\\/",Xx=new RegExp("["+rd+"]","g"),od="[^"+rd+"]",jx="[^"+rd.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",od),Yx=/(WCOD+)?/.source.replace("WCOD",jx),Kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),Jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),Zx=new RegExp("^"+qx+Yx+Kx+Jx+"$"),Qx=["material","materials","bones","map"],gu=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(e){let t=Zx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=gu;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vu=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:cr,endingEnd:cr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=eg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ig:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case td:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===tg;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===$0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=hr,s.endingEnd=hr):(e?s.endingStart=this.zeroSlopeAtStart?hr:cr:s.endingStart=Fa,t?s.endingEnd=this.zeroSlopeAtEnd?hr:cr:s.endingEnd=Fa)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},$x=new Float32Array(1),hn=class extends Hs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],p=d.name,g=h[p];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;g=new fu(yt.create(i,p,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new sl(new Float32Array(2),new Float32Array(2),1,$x),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?To.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=td),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new vu(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?To.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qu);var Qm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},e_=new Rr(-1,1,1,-1,0,1),Eu=class extends qe{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},t_=new Eu,Ro=class{constructor(e){this._mesh=new ce(t_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,e_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},yu=class extends un{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fo.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ro(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},ol=class extends un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xu=class extends un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ao=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new se);this._width=i.width,this._height=i.height,t=new Ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yu(Qm),this.copyPass.material.blending=Cs,this.clock=new So}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ol!==void 0&&(o instanceof ol?i=!0:o instanceof xu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Co=class extends un{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new I}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}},i_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Un=class n extends un{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ii(r,o,{type:Pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ii(r,o,{type:Pi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Ii(r,o,{type:Pi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=i_;this.highPassUniforms=fo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Qm;this.copyUniforms=fo.clone(h.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Gc,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new rt,this.fsQuad=new Ro(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Un.BlurDirectionX=new se(1,0);Un.BlurDirectionY=new se(0,1);var s_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Po=class extends un{constructor(){super();let e=s_;this.uniforms=fo.clone(e.uniforms),this.material=new tu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ro(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wm?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rm&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},n_=5e3,r_=700,CM=n_-r_;function $m(n,e,t=new x){let i=n*Math.PI/180,s=e*Math.PI/180;return t.set(Math.cos(i)*Math.cos(s),Math.sin(i),Math.cos(i)*Math.sin(s)).normalize()}var PM=$m(-18,-38);function hi(n,e,t,i,s){let r=$m(t,i),o=Math.abs(r.y)>.9?new x(1,0,0):new x(0,1,0),a=new x().crossVectors(o,r).normalize(),l=new x().crossVectors(r,a).normalize();return{id:n,name:e,lat:t,lon:i,radius:s*Math.PI/180,dir:r,east:a,north:l}}var IM=[hi("1","Home Moor",0,0,9),hi("2","Storm Basin",18,25,10),hi("3","The Lake",-15,-28,9.5),hi("4","Shard Fields",-12,30,9),hi("5","Ink Pool",14,-30,8.5),hi("6","Weeping Vale",35,-55,10),hi("7","Ember Flats",2,70,10),hi("8","Glass Dunes",-38,15,11),hi("9","Bamboo Dark",-30,-65,10),hi("10","The Margin",5,160,12)],LM=[hi("U1","Mirror Lake",-15,-28,9.5),hi("U2","Drowned Bells",-28,-5,9),hi("U3","The Wash",12,55,10),hi("U4","Deep Ink",14,-30,9),hi("U5","Back of the Page",0,180,11)];var dr=new Uint8Array(256);for(let n=0;n<256;n++)dr[n]=n;var Oc=1337,o_=()=>(Oc=Oc*16807%2147483647,Oc/2147483647);for(let n=255;n>0;n--){let e=Math.floor(o_()*(n+1)),t=dr[n];dr[n]=dr[e],dr[e]=t}var mm=new Uint8Array(512),a_=new Uint8Array(512);for(let n=0;n<512;n++)mm[n]=dr[n&255],a_[n]=mm[n]%12;var HM=1/3,DM=1/6;var UM=new x;var FM=new x,NM=new x,kM=new x,OM=new x,zM=new x;var VM={moorDark:new I(3753007),moorLight:new I(6781007),moorHollow:new I(2567969),moorPath:new I(9077864),heather:new I(7031400),rock:new I(6448747),rockDark:new I(4145992),sand:new I(8222307),sandLight:new I(10129268),shoreWet:new I(3814186),shingle:new I(10130314),lakebed:new I(2567728),snow:new I(14542318),snowBright:new I(15659768),snowShadow:new I(10334924),snowDirty:new I(9274744),ash:new I(4207659),ashLight:new I(6112307),emberFleck:new I(12999200),emberCrust:new I(2365972),emberGlow:new I(8011032),glass:new I(10469063),duneCrest:new I(13886180),duneTrough:new I(8231331),duneGlint:new I(8377544),bamboo:new I(2901552),bambooShade:new I(1912607),litter:new I(4864038),vale:new I(4938818),valeMoss:new I(6126148),valeStreak:new I(3030312),ink:new I(657936),inkStain:new I(1314844),inkSheen:new I(1971752),margin:new I(15395041),paperBand:new I(14736334),marginEdge:new I(11907494),shard:new I(5593702),shardGlint:new I(10129376),shardVein:new I(1316381),underBase:new I(9408424),mirrorSilver:new I(14080998),bellsDeep:new I(3753018),bellBronze:new I(7035438),deepInk:new I(394764),deepInkEdge:new I(2760258),wash:new I(13288114),page:new I(14209208),pageStroke:new I(4866100)};var Xt=(n,e,t)=>new x(n,e,t),BM=[{axis:Xt(1,0,0),right:Xt(0,0,-1),up:Xt(0,1,0)},{axis:Xt(-1,0,0),right:Xt(0,0,1),up:Xt(0,1,0)},{axis:Xt(0,1,0),right:Xt(1,0,0),up:Xt(0,0,-1)},{axis:Xt(0,-1,0),right:Xt(1,0,0),up:Xt(0,0,1)},{axis:Xt(0,0,1),right:Xt(1,0,0),up:Xt(0,1,0)},{axis:Xt(0,0,-1),right:Xt(-1,0,0),up:Xt(0,1,0)}],l_=8;var GM=Math.PI/2*5e3/l_;var WM=new x,XM=new x,jM=new x,qM=new I;var Io=class extends lu{constructor(e){super(e),this.type=Pi}parse(e){let t=function(f,m){switch(f){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(m||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(m||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(m||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(m||""))}},i=function(f,m,E){m=m||1024;let _=f.pos,y=-1,R=0,b="",A=String.fromCharCode.apply(null,new Uint16Array(f.subarray(_,_+128)));for(;0>(y=A.indexOf(`
`))&&R<m&&_<f.byteLength;)b+=A,R+=A.length,_+=128,A+=String.fromCharCode.apply(null,new Uint16Array(f.subarray(_,_+128)));return-1<y?(f.pos+=R+y+1,b+A.slice(0,y)):!1},s=function(f){let m=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,_=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,y=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,b={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},A,P;for((f.pos>=f.byteLength||!(A=i(f)))&&t(1,"no header found"),(P=A.match(m))||t(3,"bad initial token"),b.valid|=1,b.programtype=P[1],b.string+=A+`
`;A=i(f),A!==!1;){if(b.string+=A+`
`,A.charAt(0)==="#"){b.comments+=A+`
`;continue}if((P=A.match(E))&&(b.gamma=parseFloat(P[1])),(P=A.match(_))&&(b.exposure=parseFloat(P[1])),(P=A.match(y))&&(b.valid|=2,b.format=P[1]),(P=A.match(R))&&(b.valid|=4,b.height=parseInt(P[1],10),b.width=parseInt(P[2],10)),b.valid&2&&b.valid&4)break}return b.valid&2||t(3,"missing format specifier"),b.valid&4||t(3,"missing image size specifier"),b},r=function(f,m,E){let _=m;if(_<8||_>32767||f[0]!==2||f[1]!==2||f[2]&128)return new Uint8Array(f);_!==(f[2]<<8|f[3])&&t(3,"wrong scanline width");let y=new Uint8Array(4*m*E);y.length||t(4,"unable to allocate buffer space");let R=0,b=0,A=4*_,P=new Uint8Array(4),w=new Uint8Array(A),M=E;for(;M>0&&b<f.byteLength;){b+4>f.byteLength&&t(1),P[0]=f[b++],P[1]=f[b++],P[2]=f[b++],P[3]=f[b++],(P[0]!=2||P[1]!=2||(P[2]<<8|P[3])!=_)&&t(3,"bad rgbe scanline format");let H=0,F;for(;H<A&&b<f.byteLength;){F=f[b++];let V=F>128;if(V&&(F-=128),(F===0||H+F>A)&&t(3,"bad scanline data"),V){let j=f[b++];for(let q=0;q<F;q++)w[H++]=j}else w.set(f.subarray(b,b+F),H),H+=F,b+=F}let z=_;for(let V=0;V<z;V++){let j=0;y[R]=w[V+j],j+=_,y[R+1]=w[V+j],j+=_,y[R+2]=w[V+j],j+=_,y[R+3]=w[V+j],R+=4}M--}return y},o=function(f,m,E,_){let y=f[m+3],R=Math.pow(2,y-128)/255;E[_+0]=f[m+0]*R,E[_+1]=f[m+1]*R,E[_+2]=f[m+2]*R,E[_+3]=1},a=function(f,m,E,_){let y=f[m+3],R=Math.pow(2,y-128)/255;E[_+0]=ra.toHalfFloat(Math.min(f[m+0]*R,65504)),E[_+1]=ra.toHalfFloat(Math.min(f[m+1]*R,65504)),E[_+2]=ra.toHalfFloat(Math.min(f[m+2]*R,65504)),E[_+3]=ra.toHalfFloat(1)},l=new Uint8Array(e);l.pos=0;let c=s(l),h=c.width,u=c.height,d=r(l.subarray(l.pos),h,u),p,g,v;switch(this.type){case yi:v=d.length/4;let f=new Float32Array(v*4);for(let E=0;E<v;E++)o(d,E*4,f,E*4);p=f,g=yi;break;case Pi:v=d.length/4;let m=new Uint16Array(v*4);for(let E=0;E<v;E++)a(d,E*4,m,E*4);p=m,g=Pi;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:h,height:u,data:p,header:c.string,gamma:c.gamma,exposure:c.exposure,type:g}}setDataType(e){return this.type=e,this}load(e,t,i,s){function r(o,a){switch(o.type){case yi:case Pi:o.colorSpace=ni,o.minFilter=qt,o.magFilter=qt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,i,s)}};function fm(n,e){if(e===sg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Rh||e===Om){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Rh)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var is=class extends Fs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new ku(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=In.extractUrlBase(e);o=In.resolveURL(c,this.path)}else o=In.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Mo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ef){try{o[it.KHR_BINARY_GLTF]=new Ou(e)}catch(h){s&&s(h);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new Tu;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new zu(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new Vu;break;case it.KHR_MESH_QUANTIZATION:o[u]=new Bu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function c_(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_u=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],a,l=new I(16777215);o.color!==void 0&&l.setRGB(o.color[0],o.color[1],o.color[2],ni);let c=o.range!==void 0?o.range:0;switch(o.type){case"directional":a=new wo(l),a.target.position.set(0,0,-1),a.add(a.target);break;case"point":a=new Ns(l),a.distance=c;break;case"spot":a=new uu(l),a.distance=c,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,a.angle=o.spot.outerConeAngle,a.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,a.target.position.set(0,0,-1),a.add(a.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return a.position.set(0,0,0),a.decay=2,ws(a,o),o.intensity!==void 0&&(a.intensity=o.intensity),a.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(a),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(o){return i._getNodeRef(t.cache,r,o)})}},Tu=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return rt}extendParams(e,t,i){let s=[];e.color=new I(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ni),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Jt))}return Promise.all(s)}},Mu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},bu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Su=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new I(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ni)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Jt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new I().setRGB(a[0],a[1],a[2],ni),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new I().setRGB(a[0],a[1],a[2],ni),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Jt)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:gt}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uu=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Fu=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Nu=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},ku=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Ni.TRIANGLES&&l.mode!==Ni.TRIANGLE_STRIP&&l.mode!==Ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=i.extensions[this.name].attributes,o=[],a={};for(let l in r)o.push(this.parser.getDependency("accessor",r[l]).then(c=>(a[l]=c,a[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let c=l.pop(),h=c.isGroup?c.children:[c],u=l[0].count,d=[];for(let p of h){let g=new he,v=new x,f=new ye,m=new x(1,1,1),E=new At(p.geometry,p.material,u);for(let _=0;_<u;_++)a.TRANSLATION&&v.fromBufferAttribute(a.TRANSLATION,_),a.ROTATION&&f.fromBufferAttribute(a.ROTATION,_),a.SCALE&&m.fromBufferAttribute(a.SCALE,_),E.setMatrixAt(_,g.compose(v,f,m));for(let _ in a)if(_==="_COLOR_0"){let y=a[_];E.instanceColor=new Eo(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,a[_]);Ct.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}},ef="glTF",eo=12,gm={JSON:1313821514,BIN:5130562},Ou=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,eo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ef)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-eo,r=new DataView(e,eo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===gm.JSON){let c=new Uint8Array(e,eo+o,a);this.content=i.decode(c)}else if(l===gm.BIN){let c=eo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Wu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Wu[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],p=vr[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let v=p.attributes[g],f=l[g];f!==void 0&&(v.normalized=f)}u(p)},a,c,ni,d)})})}},Vu=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bu=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},al=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,d=u*u,p=d*u,g=e*c,v=g-c,f=-2*p+3*d,m=p-d,E=1-f,_=m-d+u;for(let y=0;y!==a;y++){let R=o[v+y+a],b=o[v+y+l]*h,A=o[g+y+a],P=o[g+y]*h;r[y]=E*R+_*b+f*A+m*P}return r}},h_=new ye,Gu=class extends al{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return h_.fromArray(r).normalize().toArray(r),r}},Ni={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vm={9728:ui,9729:qt,9984:Cm,9985:Ca,9986:to,9987:ls},Em={33071:as,33648:Ua,10497:_r},zc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},u_={CUBICSPLINE:void 0,LINEAR:uo,STEP:ho},Vc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function d_(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Fe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Is})),n.DefaultMaterial}function Rn(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ws(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function p_(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function m_(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function f_(n){let e,t=n.extensions&&n.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bc(t.attributes):e=n.indices+":"+Bc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Bc(n.targets[i]);return e}function Bc(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Xu(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g_(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var v_=new he,ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new cu(this.options.manager):this.textureLoader=new mu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Rn(r,a,s),ws(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(In.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=zc[s.type],a=vr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ue(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=zc[s.type],c=vr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,f;if(p&&p!==u){let m=Math.floor(d/p),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(E);_||(v=new c(a,m*p,s.count*p/h),_=new Ya(v,p/h),t.cache.add(E,_)),f=new vo(_,l,d%p/h,g)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),f=new Ue(v,l,g);if(s.sparse!==void 0){let m=zc.SCALAR,E=vr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new E(o[1],_,s.sparse.count*m),b=new c(o[2],y,s.sparse.count*l);a!==null&&(f=new Ue(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let A=0,P=R.length;A<P;A++){let w=R[A];if(f.setX(w,b[A*l]),l>=2&&f.setY(w,b[A*l+1]),l>=3&&f.setZ(w,b[A*l+2]),l>=4&&f.setW(w,b[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let a=i.manager.getHandler(r.uri);a!==null&&(o=a)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=vm[u.magFilter]||qt,h.minFilter=vm[u.minFilter]||ls,h.wrapS=Em[u.wrapS]||_r,h.wrapT=Em[u.wrapT]||_r,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ui&&h.minFilter!==qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let f=new Zt(v);f.needsUpdate=!0,d(f)}),t.load(In.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ws(u,o),u.userData.mimeType=o.mimeType||g_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ti,Li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Cr,Li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Fe}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){let u=s[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new I(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],ni),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Jt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=os);let h=r.alphaMode||Vc.OPAQUE;if(h===Vc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Vc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rt){let u=r.emissiveFactor;a.emissive=new I().setRGB(u[0],u[1],u[2],ni)}return r.emissiveTexture!==void 0&&o!==rt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Jt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ws(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rn(s,u,r),u})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ym(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=f_(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ym(new qe,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?d_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let v=h[p],f=o[p],m,E=c[p];if(f.mode===Ni.TRIANGLES||f.mode===Ni.TRIANGLE_STRIP||f.mode===Ni.TRIANGLE_FAN||f.mode===void 0)m=r.isSkinnedMesh===!0?new Wh(v,E):new ce(v,E),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===Ni.TRIANGLE_STRIP?m.geometry=fm(m.geometry,Om):f.mode===Ni.TRIANGLE_FAN&&(m.geometry=fm(m.geometry,Rh));else if(f.mode===Ni.LINES)m=new xo(v,E);else if(f.mode===Ni.LINE_STRIP)m=new yo(v,E);else if(f.mode===Ni.LINE_LOOP)m=new jh(v,E);else if(f.mode===Ni.POINTS)m=new Yt(v,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&m_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ws(m,r),f.extensions&&Rn(s,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Rn(s,u[0],r),u[0];let d=new Ie;r.extensions&&Rn(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new jt(Pg.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Rr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ws(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new he;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xh(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],v=p.target,f=v.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,E=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",E)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],v=u[3],f=u[4],m=[];for(let E=0,_=d.length;E<_;E++){let y=d[E],R=p[E],b=g[E],A=v[E],P=f[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let w=i._createAnimationTracks(y,R,b,A,P);if(w)for(let M=0;M<w.length;M++)m.push(w[M])}return new To(r,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,v_)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ka:c.length>1?h=new Ie:c.length===1?h=c[0]:h=new Ct,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ws(h,r),r.extensions&&Rn(i,h,r),r.matrix!==void 0){let u=new he;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Ie;i.name&&(r.name=s.createUniqueName(i.name)),ws(r,i),i.extensions&&Rn(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Li||d instanceof Zt)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Js[r.path]===Js.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Js[r.path]){case Js.weights:c=on;break;case Js.rotation:c=an;break;case Js.position:case Js.scale:c=cn;break;default:i.itemSize===1?c=on:c=cn;break}let h=s.interpolation!==void 0?u_[s.interpolation]:uo,u=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Js[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Xu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let i=this instanceof an?Gu:al;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E_(n,e,t){let i=e.attributes,s=new Hi;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new x(l[0],l[1],l[2]),new x(c[0],c[1],c[2])),a.normalized){let h=Xu(vr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new x,l=new x;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let v=Xu(vr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Oi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function ym(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Wu[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return nt.workingColorSpace!==ni&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),ws(n,e),E_(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?p_(n,e.targets,t):n})}var YM=new x,KM=new x,JM=new x,ZM=new ye,QM=new he,$M=new x(1,0,0),eb=new x(0,1,0),tb=new x(0,0,1);var ib=new x,sb=new x,nb=new ye,rb=new he,ob=new x(0,1,0);var ab=new Fe({color:5791075,roughness:.95,metalness:.02,flatShading:!0,envMapIntensity:.35});var lb=new x(0,1,0);var cb=new x,hb=new x,ub=new x,db=new ye;var pb=new x,mb=new x,fb=new x,gb=new ye,vb=new he,Eb=new x;var yb=new gt({color:526350,roughness:.07,metalness:0,clearcoat:1,clearcoatRoughness:.04,sheen:.5,sheenColor:new I(3758158),envMapIntensity:1.1}),xb=new Fe({color:1313316,roughness:.2,emissive:6963156,emissiveIntensity:.7});var _b=new x,Tb=new x,Mb=new ye,bb=new he,wb=new x,Sb=new x(0,1,0);var Rb=new x,Ab=new x,Cb=new ye,Pb=new he,Ib=new x,Lb=new x(0,0,1);var y_=document.getElementById("loading-status"),x_=n=>{y_.textContent=n};Promise.resolve().catch(n=>{console.error(n),x_(`SOMETHING WENT WRONG \u2014 ${n instanceof Error?n.message:String(n)}`)});var tf=1,Tt=2;var Lr=1,zt=2;var Si="srgb";var Lo=2200,ul=2201;var Hr=35048,sf=1e3,ad=1001;var nf=2;var rf=4;var ld=1006;var of=1009;var af=1016;var cd=1028;var Le=15e3,Vb=2*Math.PI*Le,__=700,Vt=Le-__,dl=35,oi=n=>n/Le;function pl(n,e,t=new x){let i=n*Math.PI/180,s=e*Math.PI/180;return t.set(Math.cos(i)*Math.cos(s),Math.sin(i),Math.cos(i)*Math.sin(s)).normalize()}var Gi=pl(-18,-38);function pi(n,e,t,i,s,r){let o=pl(t,i),a=Math.abs(o.y)>.9?new x(1,0,0):new x(0,1,0),l=new x().crossVectors(a,o).normalize(),c=new x().crossVectors(o,l).normalize();return{id:n,name:e,lat:t,lon:i,radius:s*Math.PI/180,dir:o,east:l,north:c,tint:r}}var Me=[pi("1","Home Moor",0,0,9,9071328),pi("2","Storm Basin",18,25,10,11126002),pi("3","The Lake",-15,-28,9.5,10132720),pi("4","Shard Fields",-12,30,9,7657198),pi("5","Ink Pool",14,-30,8.5,9063128),pi("6","Weeping Vale",35,-55,10,6064848),pi("7","Ember Flats",2,70,10,15762496),pi("8","Glass Dunes",-38,15,11,6480072),pi("9","Bamboo Dark",-30,-65,10,7129226),pi("10","The Margin",5,160,12,15918792)],Qt=[pi("U1","Mirror Lake",-15,-28,9.5,14212338),pi("U2","Drowned Bells",-28,-5,9,13148240),pi("U3","The Wash",12,55,10,15261904),pi("U4","Deep Ink",14,-30,9,10116336),pi("U5","Back of the Page",0,180,11,15259824)],lf=8022200,cf=9075392;function ks(n,e){return Math.acos(Math.min(1,Math.max(-1,n.dot(e))))}var ml=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],Dr=new Uint8Array(256);for(let n=0;n<256;n++)Dr[n]=n;var hd=1337,T_=()=>(hd=hd*16807%2147483647,hd/2147483647);for(let n=255;n>0;n--){let e=Math.floor(T_()*(n+1)),t=Dr[n];Dr[n]=Dr[e],Dr[e]=t}var us=new Uint8Array(512),Ho=new Uint8Array(512);for(let n=0;n<512;n++)us[n]=Dr[n&255],Ho[n]=us[n]%12;var M_=1/3,hs=1/6;function ds(n,e,t){let i=0,s=0,r=0,o=0,a=(n+e+t)*M_,l=Math.floor(n+a),c=Math.floor(e+a),h=Math.floor(t+a),u=(l+c+h)*hs,d=n-(l-u),p=e-(c-u),g=t-(h-u),v,f,m,E,_,y;d>=p?p>=g?(v=1,f=0,m=0,E=1,_=1,y=0):d>=g?(v=1,f=0,m=0,E=1,_=0,y=1):(v=0,f=0,m=1,E=1,_=0,y=1):p<g?(v=0,f=0,m=1,E=0,_=1,y=1):d<g?(v=0,f=1,m=0,E=0,_=1,y=1):(v=0,f=1,m=0,E=1,_=1,y=0);let R=d-v+hs,b=p-f+hs,A=g-m+hs,P=d-E+2*hs,w=p-_+2*hs,M=g-y+2*hs,H=d-1+3*hs,F=p-1+3*hs,z=g-1+3*hs,V=l&255,j=c&255,q=h&255,$=.6-d*d-p*p-g*g;if($>=0){let Ae=ml[Ho[V+us[j+us[q]]]];$*=$,i=$*$*(Ae[0]*d+Ae[1]*p+Ae[2]*g)}let W=.6-R*R-b*b-A*A;if(W>=0){let Ae=ml[Ho[V+v+us[j+f+us[q+m]]]];W*=W,s=W*W*(Ae[0]*R+Ae[1]*b+Ae[2]*A)}let ne=.6-P*P-w*w-M*M;if(ne>=0){let Ae=ml[Ho[V+E+us[j+_+us[q+y]]]];ne*=ne,r=ne*ne*(Ae[0]*P+Ae[1]*w+Ae[2]*M)}let fe=.6-H*H-F*F-z*z;if(fe>=0){let Ae=ml[Ho[V+1+us[j+1+us[q+1]]]];fe*=fe,o=fe*fe*(Ae[0]*H+Ae[1]*F+Ae[2]*z)}return 32*(i+s+r+o)}function Je(n,e,t,i){let s=.5,r=1,o=0,a=0;for(let l=0;l<i;l++)o+=s*ds(n*r,e*r,t*r),a+=s,s*=.5,r*=2.03;return o/a}function Do(n,e,t,i){let s=.5,r=1,o=0,a=0;for(let l=0;l<i;l++){let c=1-Math.abs(ds(n*r,e*r,t*r));o+=s*c*c,a+=s,s*=.5,r*=2.11}return o/a}var Fn=(n,e,t)=>Math.min(t,Math.max(e,n)),mi=(n,e,t)=>n+(e-n)*t;function ge(n,e,t){let i=Fn((t-n)/(e-n),0,1);return i*i*(3-2*i)}var hf=new x;function Fo(n,e){return ge(n.radius,n.radius*.5,e)}function Ur(n,e){let t=e.dot(n.dir);return t<Math.cos(n.radius)?0:Fo(n,Math.acos(Math.min(1,t)))}var gd=new Map,fd=new Map;for(let n of[...Me,...Qt])gd.set(n,Math.cos(n.radius*1.6)),fd.set(n,Math.cos(n.radius*1.4));function Os(n,e){return[Math.asin(Fn(e.dot(n.east),-1,1)),Math.asin(Fn(e.dot(n.north),-1,1))]}var gl=[{u:.018,v:.006,h:44,s:.0096},{u:-.03,v:.021,h:52,s:.0114},{u:.024,v:-.0195,h:38,s:.0078}],b_=-30;function ps(n){let e=n.x,t=n.y,i=n.z,s=Je(e*1.15+31,t*1.15-5,i*1.15+2,2),r=Je(e*2.3+11,t*2.3,i*2.3,4),o=Je(e*7.4,t*7.4+7,i*7.4,3),a=Je(e*25.5+4,t*25.5,i*25.5-3,2),l=Do(e*1.4+3,t*1.4,i*1.4,3),c=Do(e*4.2-9,t*4.2+1,i*4.2,2),h=l*l*l,u=c*c*c*c,d=18+s*36+r*26+o*9+a*3+h*70+u*26;for(let p of Me){if(n.dot(p.dir)<gd.get(p))continue;let g=ks(n,p.dir),v=Fo(p,g);switch(p.id){case"1":d=mi(d,9+Je(e*9,t*9+3,i*9,2)*5+Je(e*27,t*27+3,i*27,2)*2.5,v*.92);break;case"2":{let f=ge(.2,.09,g),[m,E]=Os(p,n),_=Me[0].dir,y=_.dot(p.east),R=_.dot(p.north),b=Math.hypot(y,R)||1,A=Math.atan2(E,m),P=Math.atan2(R/b,y/b),w=Math.abs(A-P);w>Math.PI&&(w=2*Math.PI-w);let M=Math.exp(-(w/.45*(w/.45))),F=230*(1+.25*Je(e*21+5,t*21,i*21,2))*Math.exp(-Math.pow((g-.088)/.018,2))*(1-.78*M),z=30+Je(e*15,t*15,i*15,2)*6;d=mi(d,z+F,f*.95);break}case"3":{let f=b_+Je(e*42,t*42,i*42,2)*2.5,[m,E]=Os(p,n);for(let _ of gl){let y=Math.hypot(m-_.u,E-_.v);f+=_.h*Math.exp(-(y/_.s*(y/_.s)))}d=mi(d,f,v);break}case"4":{let f=Math.pow(Math.max(0,Je(e*60,t*60+5,i*60,2)),3)*30;d=mi(d,12+f+Je(e*18,t*18,i*18,2)*6,v*.8);break}case"5":d=mi(d,4,v*.85);break;case"6":{let f=34*Math.exp(-Math.pow((g-.155)/.03,2))*(.75+.5*Je(e*12,t*12+2,i*12,2));d=mi(d,6.5+Je(e*21,t*21,i*21,2)*4+f,v*.75);break}case"7":d=mi(d,5+Je(e*33,t*33+8,i*33,2)*1.8,v*.93);break;case"8":{let[,f]=Os(p,n),m=Je(e*7.5,t*7.5+4,i*7.5,2)*5.5,E=Math.pow(.5+.5*Math.sin(f*Le*.01+m),1.6);d=mi(d,7+E*22,v*.88);break}case"9":d=mi(d,7.5+Je(e*18,t*18+2,i*18,2)*4,v*.85);break;case"10":d=mi(d,2.2,v*.96);break}}return d}function w_(n){let e=ps(n)*.75+Je(n.x*9.9+40,n.y*9.9,n.z*9.9,2)*3;for(let t of Qt){if(n.dot(t.dir)<gd.get(t))continue;let i=ks(n,t.dir),s=Fo(t,i);switch(t.id){case"U1":e=mi(e,-9,s*.95);break;case"U3":e=mi(e,5,s*.8);break;case"U4":e=mi(e,2.5,s*.85);break;case"U5":{let r=Do(n.x*1.1+9,n.y*1.1,n.z*1.1,3)*64;e=mi(e,6+r,s*.9);break}}}return Math.max(e,-14)}function bt(n,e){return e==="surface"?Le+ps(n):Vt-w_(n)}function Ft(n,e,t){return t.copy(n).multiplyScalar(bt(n,e))}var ud=new x,uf=new x,dd=new x,pd=new x,md=new x;function vl(n,e,t){let i=Math.abs(n.y)>.9?hf.set(1,0,0):hf.set(0,1,0);ud.crossVectors(n,i).normalize(),uf.crossVectors(n,ud).normalize();let s=oi(6);Ft(n,e,dd),Ft(pd.copy(n).addScaledVector(ud,s).normalize(),e,pd),Ft(md.copy(n).addScaledVector(uf,s).normalize(),e,md),t.crossVectors(pd.sub(dd),md.sub(dd)).normalize();let r=e==="surface"?1:-1;return t.dot(n)*r<0&&t.negate(),t}function pf(n,e){let t=e==="surface"?Me:Qt,i=null,s=1/0;for(let r of t){let o=ks(n,r.dir);o<r.radius*1.2&&o<s&&(i=r,s=o)}return i}var S_=[[71,-13,5],[-37,19,11],[13,47,-29],[-61,-7,37],[29,-41,-17]];function vd(n,e){let t=ds(n.x*4.1+3,n.y*4.1,n.z*4.1)*.12,i=n.x+t,s=n.y-t,r=n.z+t*.5,o=-1/0;for(let l=0;l<5;l++){let c=S_[l],h=ds(i*1.5+c[0],s*1.5+c[1],r*1.5+c[2])+(l===0?.12:0);e[l]=h,h>o&&(o=h)}let a=0;for(let l=0;l<5;l++){let c=Math.exp((e[l]-o)*9);e[l]=c,a+=c}for(let l=0;l<5;l++)e[l]/=a}var Ve={moorDark:new I(3753007),moorLight:new I(6781007),moorHollow:new I(2567969),moorPath:new I(9077864),heather:new I(7031400),rock:new I(6448747),rockDark:new I(4145992),sand:new I(8222307),sandLight:new I(10129268),shoreWet:new I(3814186),shingle:new I(10130314),islandMoss:new I(5073498),lakebed:new I(2567728),snow:new I(14542318),snowBright:new I(15659768),snowShadow:new I(10334924),snowDirty:new I(9274744),ash:new I(4207659),ashLight:new I(6112307),emberFleck:new I(12999200),emberCrust:new I(2365972),emberGlow:new I(8011032),glass:new I(10469063),duneCrest:new I(13886180),duneTrough:new I(8231331),duneGlint:new I(8377544),bamboo:new I(2901552),bambooShade:new I(1912607),litter:new I(4864038),vale:new I(4938818),valeMoss:new I(6126148),valeStreak:new I(3030312),ink:new I(657936),inkStain:new I(1314844),inkSheen:new I(1971752),margin:new I(15395041),paperBand:new I(14736334),marginEdge:new I(11907494),shard:new I(5593702),shardGlint:new I(10129376),shardVein:new I(1316381),underBase:new I(9408424),mirrorSilver:new I(14080998),bellsDeep:new I(3753018),bellBronze:new I(7035438),deepInk:new I(394764),deepInkEdge:new I(2760258),wash:new I(13288114),page:new I(14209208),pageStroke:new I(4866100)},R_=[[new I(3753007),new I(6781007),new I(7031400)],[new I(3811925),new I(7230880),new I(11570431)],[new I(2312776),new I(5212800),new I(10481884)],[new I(5123136),new I(9327728),new I(16756940)],[new I(3818598),new I(6978216),new I(15660287)]],df=new Float32Array(5),fl=new I,Uo=new I,A_=new I;function mf(n,e,t,i,s){let r=Je(n.x*39+5,n.y*39,n.z*39,3)*.5+.5,o=Je(n.x*93+17,n.y*93,n.z*93,2)*.5+.5;vd(n,df),s.setRGB(0,0,0),Uo.setRGB(0,0,0);for(let f=0;f<5;f++){let m=df[f];if(m<.002)continue;let[E,_,y]=R_[f];fl.copy(E).lerp(_,r),s.r+=fl.r*m,s.g+=fl.g*m,s.b+=fl.b*m,Uo.r+=y.r*m,Uo.g+=y.g*m,Uo.b+=y.b*m}let a=Je(n.x*60+23,n.y*60,n.z*60,2)*.5+.5,l=1-Fn(t*2.2,0,1);s.lerp(Uo,ge(.62,.8,a)*.45*l);let c=ge(.42,.18,o)*ge(16,7,e)*l;s.lerp(Ve.moorHollow,c*.35),s.lerp(Ve.sand,ge(3,.5,e)),s.lerp(Ve.lakebed,ge(-4,-14,e));let h=ge(.22,.48,t);s.lerp(Ve.rock,h),s.lerp(Ve.rockDark,ge(.55,.8,t)*.5);let u=ge(125,170,e)*(1-h*.55),d=0,p=0,g=0;for(let f of Me){if(n.dot(f.dir)<fd.get(f))continue;let m=ks(n,f.dir),E=Fo(f,m);if(!(E<=0))switch(f.id){case"1":{s.lerp(A_.copy(Ve.moorDark).lerp(Ve.moorLight,r),E*.85);let _=Je(n.x*171+23,n.y*171,n.z*171,2)*.5+.5;s.lerp(Ve.heather,ge(.64,.8,_)*.55*E);let y=Je(n.x*123+8,n.y*123,n.z*123,2)*.5+.5,R=ge(oi(85),oi(30),m),b=Math.exp(-Math.pow((m-oi(55))/oi(17.5),2)),A=Math.max(R,b)*(.45+.55*y);s.lerp(Ve.moorPath,A*.55*E),s.lerp(Ve.moorHollow,ge(.38,.16,o)*ge(12,7,e)*.3*E);break}case"2":{let[_,y]=Os(f,n);d=E,p=m;let R=Me[0].dir,b=R.dot(f.east),A=R.dot(f.north),P=Math.hypot(b,A)||1,w=Math.atan2(y,_),M=Math.atan2(A/P,b/P),H=Math.abs(w-M);H>Math.PI&&(H=2*Math.PI-H);let F=Math.exp(-(H/.45*(H/.45)));g=Math.exp(-Math.pow((m-.088)/.018,2))*F,u=Math.max(u,ge(18,36,e)*E*.85,ge(60,110,e)*E);break}case"3":{let[_,y]=Os(f,n),R=ge(3.5,1,e)*ge(-2.5,-1,e);s.lerp(Ve.shoreWet,R*.75*E);let b=Je(n.x*141+3,n.y*141,n.z*141,2)*.5+.5,A=ge(2.5,.5,e)*ge(-4,-2,e);s.lerp(Ve.sandLight,ge(.6,.85,b)*A*.5*E);for(let P of gl){let w=Math.hypot(_-P.u,y-P.v),M=Math.exp(-Math.pow(w/(P.s*1.5),2));s.lerp(Ve.shingle,M*ge(-6,-2,e)*ge(5,2,e)*.7*E),s.lerp(Ve.islandMoss,M*ge(3,7,e)*(1-h)*.75*E)}break}case"4":{s.lerp(Ve.shard,E*.6);let _=Je(n.x*249+51,n.y*249,n.z*249,2)*.5+.5;s.lerp(Ve.shardGlint,ge(.74,.87,_)*.7*E);let y=Math.abs(Je(n.x*69+13,n.y*69,n.z*69,2));s.lerp(Ve.shardVein,ge(.09,.02,y)*.6*E);break}case"5":{s.lerp(Ve.ink,ge(.035,.012,m)*.9);let _=ge(.1,.06,m)*ge(.015,.035,m);s.lerp(Ve.inkStain,_*.8*E);let y=Je(n.x*141+61,n.y*141,n.z*141,2)*.5+.5;s.lerp(Ve.inkSheen,ge(.58,.78,y)*.4*E);break}case"6":{s.lerp(Ve.vale,E*.75);let[,_]=Os(f,n),y=Je(n.x*18+19,n.y*18,n.z*18,2)*3,R=.5+.5*Math.sin(_*Le*.045+y);s.lerp(Ve.valeStreak,ge(.55,.85,R)*.4*E);let b=Je(n.x*57+27,n.y*57,n.z*57,2)*.5+.5;s.lerp(Ve.valeMoss,ge(.55,.75,b)*ge(10,7,e)*l*.55*E);break}case"7":{s.lerp(Ve.ash,E*.85);let _=Je(n.x*72,n.y*72+9,n.z*72,2)*.5+.5;s.lerp(Ve.ashLight,E*_*.5);let y=Je(n.x*255+71,n.y*255,n.z*255,2)*.5+.5;s.lerp(Ve.emberFleck,ge(.76,.88,y)*.85*E);let R=Je(n.x*51+43,n.y*51,n.z*51,2)*.5+.5;s.lerp(Ve.emberCrust,ge(.36,.16,R)*.55*E);let b=Math.abs(Je(n.x*78+5,n.y*78,n.z*78,2));s.lerp(Ve.emberGlow,ge(.07,.02,b)*ge(8,4.5,e)*.4*E);break}case"8":{let[,_]=Os(f,n),y=Je(n.x*7.5,n.y*7.5+4,n.z*7.5,2)*5.5,R=Math.pow(.5+.5*Math.sin(_*Le*.01+y),1.6);s.lerp(Ve.glass,E*.55),s.lerp(Ve.duneCrest,ge(.55,.85,R)*.8*E),s.lerp(Ve.duneTrough,ge(.45,.15,R)*.7*E);let b=Je(n.x*237+91,n.y*237,n.z*237,2)*.5+.5;s.lerp(Ve.duneGlint,ge(.78,.9,b)*.5*E);break}case"9":{s.lerp(Ve.bamboo,E*.75);let _=Je(n.x*69+37,n.y*69,n.z*69,2)*.5+.5;s.lerp(Ve.litter,ge(.55,.75,_)*.45*E);let y=Je(n.x*39+59,n.y*39,n.z*39,2)*.5+.5;s.lerp(Ve.bambooShade,ge(.5,.72,y)*.4*E),s.lerp(Ve.bambooShade,ge(.05,.02,m)*.25*E);break}case"10":{let[,_]=Os(f,n),y=Je(n.x*9+11,n.y*9,n.z*9,2)*2.5,R=.5+.5*Math.sin(_*Le*.02+y);s.lerp(Ve.margin,E*.95),s.lerp(Ve.paperBand,R*.22*E);let b=4*E*(1-E);s.lerp(Ve.marginEdge,Fn(b,0,1)*.5);break}}}if(s.lerp(Ve.snow,Fn(u,0,1)),d>0&&u>0){let f=Je(n.x*63+31,n.y*63,n.z*63,2)*.5+.5;s.lerp(Ve.snowShadow,ge(.5,.24,f)*u*.5*d),s.lerp(Ve.snowBright,ge(.62,.82,f)*u*.3*d),s.lerp(Ve.snowBright,ge(.07,.03,p)*u*.45*d),s.lerp(Ve.snowDirty,g*u*.55)}let v=Je(n.x*213+31,n.y*213,n.z*213,2)*.5+.5;if(s.multiplyScalar(.92+.08*v),i==="under"){s.lerp(Ve.underBase,.35);for(let f of Qt){if(n.dot(f.dir)<fd.get(f))continue;let m=ks(n,f.dir),E=Fo(f,m);if(!(E<=0))switch(f.id){case"U1":{s.lerp(Ve.mirrorSilver,E*.8);let _=Je(n.x*117+7,n.y*117,n.z*117,2)*.5+.5;s.lerp(Ve.snowShadow,ge(.62,.8,_)*.25*E);break}case"U2":{s.lerp(Ve.bellsDeep,E*.7);let _=Je(n.x*201+21,n.y*201,n.z*201,2)*.5+.5;s.lerp(Ve.bellBronze,ge(.74,.88,_)*.5*E);break}case"U3":s.lerp(Ve.wash,E*.8);break;case"U4":{s.lerp(Ve.deepInk,E*.92);let _=ge(f.radius*.55,f.radius*.85,m);s.lerp(Ve.deepInkEdge,_*E*.55);break}case"U5":{s.lerp(Ve.page,E*.7);let _=Do(n.x*1.1+9,n.y*1.1,n.z*1.1,3);s.lerp(Ve.pageStroke,ge(.55,.75,_)*.55*E);let[,y]=Os(f,n),R=.5+.5*Math.sin(y*Le*.03);s.lerp(Ve.pageStroke,R*.12*E);break}}}}return s}var Kt=(n,e,t)=>new x(n,e,t),C_=[{axis:Kt(1,0,0),right:Kt(0,0,-1),up:Kt(0,1,0)},{axis:Kt(-1,0,0),right:Kt(0,0,1),up:Kt(0,1,0)},{axis:Kt(0,1,0),right:Kt(1,0,0),up:Kt(0,0,-1)},{axis:Kt(0,-1,0),right:Kt(1,0,0),up:Kt(0,0,1)},{axis:Kt(0,0,1),right:Kt(1,0,0),up:Kt(0,1,0)},{axis:Kt(0,0,-1),right:Kt(-1,0,0),up:Kt(0,1,0)}],Nt=32,It=Nt+1,ss=It*It,El=4*It,xf=Nt*Nt*6,P_=22,I_=Math.PI/2*Le,ff=Math.PI/4*Le/P_,Ed={high:{splitK:1.05,maxLevel:7,budgetMs:6},medium:{splitK:.9,maxLevel:6,budgetMs:4.5},low:{splitK:.8,maxLevel:6,budgetMs:3.5}},gf=n=>Math.tan(n*Math.PI/4);function _l(n,e,t,i){let s=C_[n];return i.copy(s.axis).addScaledVector(s.right,gf(e)).addScaledVector(s.up,gf(t)).normalize()}function L_(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=[],s=42,r=()=>(s=s*16807%2147483647,s/2147483647);for(let E=0;E<26;E++)i.push([Math.floor(r()*24)+2,Math.floor(r()*24)+2,r()*Math.PI*2,.4+r()*.6]);let o=new Float32Array(512*512);for(let E=0;E<512;E++)for(let _=0;_<512;_++){let y=0;for(let[R,b,A,P]of i)y+=P*Math.sin(_/512*R*Math.PI*2+A)*Math.sin(E/512*b*Math.PI*2+A*1.7);o[E*512+_]=y}for(let E=0;E<512*512;E++)o[E]+=(r()-.5)*.55;let a=document.createElement("canvas");a.width=a.height=512;let l=a.getContext("2d"),c=l.createImageData(512,512),h=document.createElement("canvas");h.width=h.height=512;let u=h.getContext("2d"),d=u.createImageData(512,512),p=document.createElement("canvas");p.width=p.height=512;let g=p.getContext("2d"),v=g.createImageData(512,512),f=(E,_)=>o[(_+512)%512*512+(E+512)%512];for(let E=0;E<512;E++)for(let _=0;_<512;_++){let y=(E*512+_)*4,R=(f(_-1,E)-f(_+1,E))*1.4,b=(f(_,E-1)-f(_,E+1))*1.4,A=1/Math.hypot(R,b,1);c.data[y]=(-R*A*.5+.5)*255,c.data[y+1]=(-b*A*.5+.5)*255,c.data[y+2]=(A*.5+.5)*255,c.data[y+3]=255;let P=o[E*512+_],w=232+Math.max(-26,Math.min(23,P*9));d.data[y]=d.data[y+1]=d.data[y+2]=w,d.data[y+3]=255;let M=205+Math.max(-45,Math.min(50,-P*16));v.data[y]=v.data[y+1]=v.data[y+2]=M,v.data[y+3]=255}l.putImageData(c,0,0),u.putImageData(d,0,0),g.putImageData(v,0,0);let m=(E,_=!1)=>{let y=new Mi(E);return y.wrapS=y.wrapT=sf,_&&(y.colorSpace=Si),y.anisotropy=4,y};return{map:m(h,!0),normalMap:m(a),roughnessMap:m(p)}}function _f(){let n=L_();return new Fe({vertexColors:!0,map:n.map,normalMap:n.normalMap,normalScale:new se(.55,.55),roughnessMap:n.roughnessMap,roughness:1,metalness:.02,envMapIntensity:.45})}function vf(n){let e=new Uint16Array(xf+4*Nt*12),t=0,i=(r,o,a)=>{n?(e[t++]=r,e[t++]=a,e[t++]=o):(e[t++]=r,e[t++]=o,e[t++]=a)};for(let r=0;r<Nt;r++)for(let o=0;o<Nt;o++){let a=r*It+o,l=a+1,c=a+It,h=c+1;i(a,l,h),i(a,h,c)}let s=(r,o)=>{switch(r){case 0:return o;case 1:return o*It+Nt;case 2:return Nt*It+(Nt-o);default:return(Nt-o)*It}};for(let r=0;r<4;r++)for(let o=0;o<Nt;o++){let a=s(r,o),l=s(r,o+1),c=ss+r*It+o,h=c+1;i(a,c,l),i(l,c,h),i(a,l,c),i(l,h,c)}return new Ue(e,1)}var yl=null,Ef=null,ai=new x,Kb=new x,zs=new x,xl=new I,yf=new x;function No(n,e,t,i,s,r){let o=_l(n,(t+i)/2,(s+r)/2,new x),a=0;for(let[l,c]of[[t,s],[i,s],[t,r],[i,r],[(t+i)/2,s],[t,(s+r)/2]])_l(n,l,c,ai),a=Math.max(a,Math.acos(Math.min(1,ai.dot(o))));return{face:n,level:e,a0:t,a1:i,b0:s,b1:r,centreDir:o,angRadius:a,widthM:(i-t)/2*I_,minH:-60,maxH:320,mesh:null,water:null,children:null,queued:!1,priority:0,job:null}}var ko=class{constructor(e,t,i=null){T(this,"layer",e);T(this,"material",t);T(this,"waterMaterial",i);T(this,"group",new Ie);T(this,"waterGroup",new Ie);T(this,"roots",[]);T(this,"queue",[]);T(this,"quality",Ed.high);T(this,"seaR");T(this,"lastCam",new x);T(this,"camSpeed",0);T(this,"frameStats",{tiles:0,built:0,live:0});T(this,"queuedThisVisit",0);T(this,"liveMeshes",new Set);T(this,"camPos",new x);T(this,"camDir",new x);T(this,"camDist",0);T(this,"horizonCam",Math.PI);T(this,"splitK",1.05);yl||(yl=vf(!1),Ef=vf(!0)),this.seaR=e==="surface"?Le+.15:Vt-.15;for(let s=0;s<6;s++){let r=No(s,0,-1,1,-1,1);this.roots.push(r),this.runJob(this.buildTile(r))}this.group.add(this.waterGroup)}setQuality(e){this.quality=Ed[e]??Ed.high}get stats(){return this.frameStats}runJob(e){for(let t=e.next();!t.done;t=e.next());}*buildTile(e){let t=this.layer==="surface",i=new Float32Array((ss+El)*3),s=new Float32Array((ss+El)*3),r=new Float32Array((ss+El)*3),o=new Float32Array((ss+El)*2),a=new Float32Array(ss*3),l=new Float32Array(ss),c=_l(e.face,(e.a0+e.a1)/2,(e.b0+e.b1)/2,new x),h=bt(c,this.layer),u=c.clone().multiplyScalar(h),d=1/0,p=-1/0;for(let _=0;_<It;_++){let y=e.b0+(e.b1-e.b0)*_/Nt;for(let R=0;R<It;R++){let b=e.a0+(e.a1-e.a0)*R/Nt;_l(e.face,b,y,ai);let A=bt(ai,this.layer),P=_*It+R;a[P*3]=ai.x,a[P*3+1]=ai.y,a[P*3+2]=ai.z,l[P]=A,i[P*3]=ai.x*A-u.x,i[P*3+1]=ai.y*A-u.y,i[P*3+2]=ai.z*A-u.z,o[P*2]=b*ff,o[P*2+1]=y*ff;let w=t?A-Le:Vt-A;w<d&&(d=w),w>p&&(p=w)}(_&3)===3&&(yield)}let g=(_,y)=>(y*It+_)*3;for(let _=0;_<It;_++){for(let y=0;y<It;y++){let R=_*It+y;if(ai.set(a[R*3],a[R*3+1],a[R*3+2]),y===0||_===0||y===Nt||_===Nt)vl(ai,this.layer,zs);else{let M=g(y-1,_),H=g(y+1,_),F=g(y,_-1),z=g(y,_+1),V=i[H]-i[M],j=i[H+1]-i[M+1],q=i[H+2]-i[M+2],$=i[z]-i[F],W=i[z+1]-i[F+1],ne=i[z+2]-i[F+2];zs.set(j*ne-q*W,q*$-V*ne,V*W-j*$).normalize();let fe=t?1:-1;zs.dot(ai)*fe<0&&zs.negate()}s[R*3]=zs.x,s[R*3+1]=zs.y,s[R*3+2]=zs.z;let A=t?zs.dot(ai):-zs.dot(ai),P=1-Math.min(1,Math.max(0,A)),w=t?l[R]-Le:Vt-l[R];mf(ai,w,P,this.layer,xl),r[R*3]=xl.r,r[R*3+1]=xl.g,r[R*3+2]=xl.b}(_&3)===3&&(yield)}let v=e.widthM/Nt*1.6+3,f=(_,y)=>{switch(_){case 0:return y;case 1:return y*It+Nt;case 2:return Nt*It+(Nt-y);default:return(Nt-y)*It}};for(let _=0;_<4;_++)for(let y=0;y<It;y++){let R=f(_,y),b=ss+_*It+y,A=l[R]+(t?-v:v);i[b*3]=a[R*3]*A-u.x,i[b*3+1]=a[R*3+1]*A-u.y,i[b*3+2]=a[R*3+2]*A-u.z;for(let P=0;P<3;P++)s[b*3+P]=s[R*3+P],r[b*3+P]=r[R*3+P]*.85;o[b*2]=o[R*2],o[b*2+1]=o[R*2+1]}let m=new qe;m.setAttribute("position",new Ue(i,3)),m.setAttribute("normal",new Ue(s,3)),m.setAttribute("color",new Ue(r,3)),m.setAttribute("uv",new Ue(o,2)),m.setIndex(t?yl:Ef),m.computeBoundingSphere();let E=new ce(m,this.material);if(E.position.copy(u),E.receiveShadow=!0,E.visible=!1,E.matrixAutoUpdate=!1,E.updateMatrix(),e.mesh=E,e.minH=d,e.maxH=p,this.group.add(E),this.waterMaterial&&d<.6){let _=new Float32Array(ss*3),y=new Float32Array(ss*3);for(let A=0;A<ss;A++){let P=a[A*3],w=a[A*3+1],M=a[A*3+2];_[A*3]=P*this.seaR-u.x,_[A*3+1]=w*this.seaR-u.y,_[A*3+2]=M*this.seaR-u.z,y[A*3]=P,y[A*3+1]=w,y[A*3+2]=M}let R=new qe;R.setAttribute("position",new Ue(_,3)),R.setAttribute("normal",new Ue(y,3)),R.setIndex(yl),R.setDrawRange(0,xf),R.computeBoundingSphere();let b=new ce(R,this.waterMaterial);b.position.copy(u),b.renderOrder=2,b.visible=!1,b.matrixAutoUpdate=!1,b.updateMatrix(),e.water=b,this.waterGroup.add(b)}}disposeNode(e){if(e.children)for(let t of e.children)this.disposeNode(t);e.children=null,e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose(),this.liveMeshes.delete(e.mesh),e.mesh=null),e.water&&(this.waterGroup.remove(e.water),e.water.geometry.dispose(),this.liveMeshes.delete(e.water),e.water=null),e.job=null,e.queued=!1}ensureChildren(e){if(!e.children){let t=(e.a0+e.a1)/2,i=(e.b0+e.b1)/2,s=e.level+1;e.children=[No(e.face,s,e.a0,t,e.b0,i),No(e.face,s,t,e.a1,e.b0,i),No(e.face,s,e.a0,t,i,e.b1),No(e.face,s,t,e.a1,i,e.b1)];for(let r of e.children)r.minH=e.minH-30,r.maxH=e.maxH+30}return e.children}show(e){e.mesh&&(e.mesh.visible=!0,this.liveMeshes.add(e.mesh)),e.water&&(e.water.visible=!0,this.liveMeshes.add(e.water)),this.frameStats.tiles++}horizonVisible(e){if(this.layer!=="surface")return(Math.acos(Math.min(1,e.centreDir.dot(this.camDir)))-e.angRadius)*Vt<6500;let t=Math.acos(Math.min(1,e.centreDir.dot(this.camDir)));if((t-e.angRadius)*Le>14e3+(this.camDist-Le))return!1;let i=Le-40,s=Math.acos(Math.min(1,i/(Le+Math.max(0,e.maxH)+40)));return t-e.angRadius<=this.horizonCam+s}distanceTo(e){let t=this.layer==="surface"?Le+(e.minH+e.maxH)/2:Vt-(e.minH+e.maxH)/2;yf.copy(e.centreDir).multiplyScalar(t);let i=e.angRadius*t+(e.maxH-e.minH)/2;return Math.max(0,this.camPos.distanceTo(yf)-i)}visit(e){if(!this.horizonVisible(e))return;let t=this.distanceTo(e),i=e.level<this.quality.maxLevel&&t<this.splitK*e.widthM;if(e.children&&!i&&t>this.splitK*1.25*e.widthM){for(let s of e.children)this.disposeNode(s);e.children=null}if(i||e.children&&e.children.every(s=>s.mesh)){let s=this.ensureChildren(e),r=!0;for(let o of s)o.mesh||(r=!1,o.queued||(o.queued=!0,this.queue.push(o),this.queuedThisVisit++),o.priority=this.distanceTo(o)/(1+.15*o.level));if(r){for(let o of s)this.visit(o);return}}this.show(e)}update(e,t,i=!1){if(e>0){let a=t.distanceTo(this.lastCam)/e;this.camSpeed+=(Math.min(a,400)-this.camSpeed)*Math.min(1,e*2)}this.lastCam.copy(t),this.camPos.copy(t),this.camDist=t.length(),this.camDir.copy(t).normalize();let s=Le-40;this.horizonCam=this.camDist>s?Math.acos(s/this.camDist):.05,this.splitK=this.quality.splitK*(this.camSpeed>90?.8:1);for(let a of this.liveMeshes)a.visible=!1;this.liveMeshes.clear(),this.frameStats.tiles=0,this.queuedThisVisit=0;for(let a of this.roots)this.visit(a);if(this.frameStats.built=0,this.frameStats.live=this.group.children.length+this.waterGroup.children.length,!this.queue.length)return;this.queue=this.queue.filter(a=>a.queued),this.queue.sort((a,l)=>a.priority-l.priority);let r=performance.now(),o=i?1/0:this.quality.budgetMs;for(;this.queue.length&&performance.now()-r<o;){let a=this.queue[0];a.job||(a.job=this.buildTile(a));let l=!1;for(;performance.now()-r<o;)if(a.job.next().done){l=!0;break}l&&(a.job=null,a.queued=!1,this.queue.shift(),this.frameStats.built++)}}prewarm(e,t=40){let i=this.layer==="surface"?bt(e,this.layer)+t:bt(e,this.layer)-t,s=e.clone().multiplyScalar(i);for(let r=0;r<24&&(this.update(0,s,!0),!(this.queuedThisVisit===0&&!this.queue.length));r++);}get queuedCount(){return this.queue.length}};function yd(n,e){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d"),s=i.createRadialGradient(128,128,8,128,128,128);s.addColorStop(0,n),s.addColorStop(.35,e),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,256,256);let r=new Mi(t);return r.colorSpace=Si,r}var H_=5e4,D_=48e3,U_=45e3,dn={zenith:new I(657440),mid:new I(1906240),horizon:new I(4075374),ground:new I(723220),hemiSky:new I(5921430),hemiGround:new I(1511950),fog:new I(2761040),moon:new I(12890352)},F_={zenith:new I(1182758),mid:new I(1840180),horizon:new I(2760776),ground:new I(460300),hemiSky:new I(4867184),hemiGround:new I(854544),fog:new I(788760),moon:new I(10127560)},Tl=class{constructor(e){T(this,"group",new Ie);T(this,"world",new Ie);T(this,"domeMat");T(this,"stars");T(this,"moonGroup",new Ie);T(this,"coreGlow");T(this,"moonLight");T(this,"hemi");T(this,"layer","surface");T(this,"tint",new I(8022200));T(this,"tintTarget",new I(8022200));T(this,"time",0);T(this,"_up",new x);T(this,"_c",new I);T(this,"_t",new I);this.domeMat=new lt({side:Lr,depthWrite:!1,fog:!1,uniforms:{uUp:{value:new x(0,1,0)},uMoonDir:{value:Gi.clone()},uZenith:{value:dn.zenith.clone()},uMid:{value:dn.mid.clone()},uHorizon:{value:dn.horizon.clone()},uGround:{value:dn.ground.clone()},uMoonTint:{value:new I(9401568)},uHorizonY:{value:0},uGlow:{value:1},uAurora:{value:1},uTime:{value:0},uDim:{value:1}},vertexShader:`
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
        }`});let t=new ce(new Ut(H_,48,24),this.domeMat);t.renderOrder=-10,t.frustumCulled=!1,this.group.add(t);let i=4200,s=new Float32Array(i*3),r=new Float32Array(i*3),o=[new I(16777215),new I(13483253),new I(10467071),new I(16771529),new I(16762082)],a=777,l=()=>(a=a*16807%2147483647,a/2147483647),c=new x;for(let g=0;g<i;g++){do c.set(l()*2-1,l()*2-1,l()*2-1);while(c.lengthSq()>1||c.lengthSq()<.01);c.normalize().multiplyScalar(D_),s.set([c.x,c.y,c.z],g*3);let v=o[Math.floor(l()*o.length)],f=.35+l()*.65;r.set([v.r*f,v.g*f,v.b*f],g*3)}let h=new qe;h.setAttribute("position",new Ue(s,3)),h.setAttribute("color",new Ue(r,3)),this.stars=new Yt(h,new Ti({size:1.7,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,this.group.add(this.stars);let u=Gi.clone().multiplyScalar(U_),d=new ce(new nn(2200,48),new rt({map:yd("rgba(243,238,255,1)","rgba(168,140,230,0.55)"),transparent:!0,fog:!1,depthWrite:!1}));d.position.copy(u),d.lookAt(0,0,0);let p=new ts(new zi({map:yd("rgba(150,110,255,0.85)","rgba(90,50,200,0.25)"),transparent:!0,opacity:.6,fog:!1,depthWrite:!1,blending:Tt}));p.scale.setScalar(16800),p.position.copy(u),d.frustumCulled=!1,p.frustumCulled=!1,this.moonGroup.add(d,p),this.group.add(this.moonGroup),this.coreGlow=new ts(new zi({map:yd("rgba(190,150,255,0.9)","rgba(110,60,220,0.3)"),transparent:!0,opacity:0,fog:!1,depthWrite:!1,blending:Tt})),this.coreGlow.scale.setScalar(7800),this.world.add(this.coreGlow),this.moonLight=new wo(dn.moon.getHex(),3),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(2048,2048),this.moonLight.shadow.camera.left=-110,this.moonLight.shadow.camera.right=110,this.moonLight.shadow.camera.top=110,this.moonLight.shadow.camera.bottom=-110,this.moonLight.shadow.camera.near=50,this.moonLight.shadow.camera.far=1500,this.moonLight.shadow.bias=-4e-4,this.moonLight.shadow.normalBias=1.5,this.world.add(this.moonLight,this.moonLight.target),this.hemi=new rl(dn.hemiSky.getHex(),dn.hemiGround.getHex(),.8),this.world.add(this.hemi),e.add(this.group,this.world)}async loadEnvironment(e,t){let i=await new Io().loadAsync("hdri/dikhololo_night_1k.hdr"),s=new Ar(e),r=s.fromEquirectangular(i).texture;t.environment=r,t.environmentIntensity=.6,i.dispose(),s.dispose()}setLayer(e,t){this.layer=e;let i=e==="under";this.stars.visible=!i,this.moonGroup.visible=!i,this.domeMat.uniforms.uDim.value=1,this.domeMat.uniforms.uAurora.value=i?0:1,this.domeMat.uniforms.uGlow.value=i?0:1,this.coreGlow.material.opacity=i?.85:0,this.moonLight.intensity=i?.9:3,this.hemi.intensity=i?.5:.8,t.fog instanceof tn&&(t.fog.density=i?85e-5:18e-5)}setTint(e){this.tintTarget.copy(e)}reflectColors(e){let t=this.domeMat.uniforms;e.top.copy(t.uZenith.value),e.hor.copy(t.uHorizon.value).lerp(t.uMid.value,.35),e.light.copy(this.moonLight.color)}update(e,t,i,s){this.time+=e,this.group.position.copy(t.position);let r=t.position.length(),o=this._up.copy(t.position).normalize();this.layer==="under"&&o.negate();let a=this.domeMat.uniforms;a.uUp.value.copy(o),a.uTime.value=this.time,a.uHorizonY.value=this.layer==="surface"&&r>Le?-Math.sqrt(Math.max(0,1-Le/r*(Le/r))):0,this.tint.lerp(this.tintTarget,1-Math.exp(-e*1.2));let l=this.layer==="surface"?dn:F_;if(a.uHorizon.value.copy(l.horizon).lerp(this._c.copy(this.tint).multiplyScalar(.62),.55),a.uMid.value.copy(l.mid).lerp(this._c.copy(this.tint).multiplyScalar(.18),.25),a.uZenith.value.copy(l.zenith),a.uGround.value.copy(l.ground),this.layer==="under"&&s.fog instanceof tn){let c=this._c.copy(l.fog).lerp(this._t.copy(this.tint).multiplyScalar(.42),.45);for(let h of["uHorizon","uMid","uZenith","uGround"])a[h].value.copy(c)}this.hemi.color.copy(l.hemiSky).lerp(this.tint,.5),this.hemi.groundColor.copy(l.hemiGround).lerp(this._c.copy(this.tint).multiplyScalar(.25),.3),this.hemi.position.copy(o),this.moonLight.color.copy(l.moon).lerp(this.tint,.12),s.fog instanceof tn&&s.fog.color.copy(l.fog).lerp(this._c.copy(this.tint).multiplyScalar(.42),.45),this.updateShadows(i)}updateShadows(e){this.moonLight.position.copy(e).addScaledVector(Gi,700),this.moonLight.target.position.copy(e)}};function Tf(){let n=new gt({color:1320508,roughness:.07,metalness:0,transparent:!0,opacity:.86,envMapIntensity:1.35,clearcoat:.5,clearcoatRoughness:.25}),e=new gt({color:6255752,roughness:.16,metalness:0,transparent:!0,opacity:.55,envMapIntensity:.8,side:Lr});return{surface:n,under:e}}var N_=1.95,Ml=class n{constructor(e,t){T(this,"group",new Ie);T(this,"mixer");T(this,"actions",new Map);T(this,"mode","perch");T(this,"flapWeight",0);T(this,"glideWeight",0);this.group.add(e),this.group.scale.setScalar(N_),this.mixer=new hn(e);for(let i of t){let s=this.mixer.clipAction(i);s.enabled=!0,s.setLoop(ul,1/0),(i.name==="Takeoff"||i.name==="Land")&&(s.setLoop(Lo,1),s.clampWhenFinished=!0),s.weight=0,s.play(),this.actions.set(i.name,s)}this.setModeImmediate("perch")}static async load(e){let t=await new is().loadAsync(e),i=t.scene;i.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.frustumCulled=!1);let a=o.material;if(a&&a.isMeshPhysicalMaterial){let l=a;l.envMapIntensity=.75,"sheen"in l&&(l.sheen=.3,l.sheenColor=new I(6968760)),"iridescence"in l&&(l.iridescence=.32,l.iridescenceIOR=1.3)}else a&&a.isMeshStandardMaterial&&(a.envMapIntensity=.7)});let s=new Ns(9071871,26,0,2);s.position.set(0,1.5,-2.5);let r=new n(i,t.animations);return r.group.add(s),r}setModeImmediate(e){this.mode=e;let t={perch:"Perch_Idle",takeoff:"Takeoff",flap:"Flap_Loop",glide:"Glide",land:"Land"};for(let[i,s]of this.actions)s.weight=i===t[e]?1:0,i===t[e]&&(e==="takeoff"||e==="land")&&s.reset().setLoop(Lo,1).play()}setMode(e){if(e!==this.mode){if(e==="takeoff"||e==="land"||e==="perch"){this.setModeImmediate(e);return}this.mode=e}}setFlapBlend(e){this.flapWeight=e,this.glideWeight=1-e}setFlapRate(e){let t=this.actions.get("Flap_Loop");t&&(t.timeScale=e)}update(e){if(this.mode==="flap"||this.mode==="glide"){let t=this.actions.get("Flap_Loop"),i=this.actions.get("Glide");t&&(t.weight=this.flapWeight),i&&(i.weight=this.glideWeight)}this.mixer.update(e)}};var k_=6e3,O_=.6,z_=95,V_=1.2,B_=1.3,G_=2.5,bl=1.7,Bt=new x,fi=new x,Gt=new x,$t=new ye,Mf=new ye,wl=new he,bf=new x(1,0,0),W_=new x(0,1,0),X_=new x(0,0,1),Sl=class{constructor(e){T(this,"object",new Ie);T(this,"pos",new x);T(this,"quat",new ye);T(this,"speed",0);T(this,"layer","surface");T(this,"perched",!0);T(this,"altitude",0);T(this,"zoneName","Home Moor");T(this,"invertY",!0);T(this,"onLayerChange",null);T(this,"onSummon",null);T(this,"onHopFail",null);T(this,"wind",null);T(this,"windProbe",{strength:0,tangent:new x,axisPoint:new x});T(this,"windStrength",0);T(this,"tailwind",0);T(this,"hopTarget",null);T(this,"hopState",null);T(this,"touch",{pitch:0,yaw:0,roll:0,flap:!1,boost:!1,dive:!1});T(this,"pad",{pitch:0,yaw:0,roll:0,flap:!1,boost:!1,dive:0,brake:!1});T(this,"time",0);T(this,"knockbackVel",new x);T(this,"shake",0);T(this,"lastHitAt",-10);T(this,"raven");T(this,"perches",[]);T(this,"currentPerch",null);T(this,"keys",new Set);T(this,"mouseDx",0);T(this,"mouseDy",0);T(this,"takeoffTimer",0);T(this,"landTimer",0);T(this,"flapBlend",0);T(this,"prevPos",new x);T(this,"radialVel",0);T(this,"camPos",new x);T(this,"camUp",new x(0,1,0));T(this,"camInit",!1);this.raven=e,this.object.add(e.group)}setPerches(e){this.perches=e,e.length&&this.sitOn(e[0])}sitOn(e){this.currentPerch=e,this.perched=!0,this.speed=0,this.pos.copy(e.top),this.quat.copy(e.quat),this.syncObject(),this.raven.setMode("perch")}syncObject(){this.object.position.copy(this.pos),this.object.quaternion.copy(this.quat)}attachInput(e){window.addEventListener("keydown",t=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),t.code==="KeyC"&&this.tryLand(),t.code==="KeyF"&&!t.repeat&&this.hop(),t.code==="KeyQ"&&!t.repeat&&this.onSummon?.()}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("mousemove",t=>{document.pointerLockElement===e&&(this.mouseDx+=t.movementX,this.mouseDy+=t.movementY)}),e.addEventListener("click",()=>{this.perched&&this.takeoff()})}get boostHeld(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}tryHit(){return this.perched||this.hopState||this.time-this.lastHitAt<.9?!1:(this.lastHitAt=this.time,!0)}applyKnockback(e,t){this.knockbackVel.addScaledVector(e,t),this.shake=Math.min(1.2,this.shake+t/26)}takeoff(){this.perched&&(this.perched=!1,this.currentPerch=null,this.takeoffTimer=1.15,this.speed=19,$t.setFromAxisAngle(bf,-.22),this.quat.multiply($t),this.raven.setMode("takeoff"))}tryLand(){if(this.perched||this.speed>27)return;let e=null,t=70;for(let i of this.perches){if((i.layer??"surface")!==this.layer)continue;let s=this.pos.distanceTo(i.top);s<t&&(t=s,e=i)}e&&(this.landTimer=.9,this.sitOn(e))}get hopping(){return this.hopState!==null}pickHopTarget(){this.upAt(this.pos,Gt),this.forward(fi);let e=fi.addScaledVector(Gt,-fi.dot(Gt));if(e.lengthSq()<1e-8)return null;e.normalize();let t=null,i=1/0;for(let s of this.perches){if(s===this.currentPerch||(s.layer??"surface")!==this.layer)continue;let r=this.pos.distanceTo(s.top);if(r<40||r>k_||(Bt.copy(s.top).sub(this.pos),Bt.addScaledVector(Gt,-Bt.dot(Gt)),Bt.lengthSq()<1e-6))continue;let o=Math.acos(Math.min(1,Math.max(-1,Bt.normalize().dot(e))));if(o>O_)continue;let a=r*(1+o*2.5);a<i&&(i=a,t=s)}return t}hop(){if(!this.perched)return!1;let e=this.pickHopTarget();if(!e)return this.onHopFail?.(),!1;let t=this.pos.clone().normalize(),i=e.top.clone().normalize(),s=this.pos.distanceTo(e.top);return this.hopState={fromDir:t,toDir:i,to:e,r0:this.pos.length(),r1:e.top.length(),t:0,dur:2.4+s/340,arc:Math.min(650,Math.max(40,s*.14)),omega:Math.max(1e-6,Math.acos(Math.min(1,t.dot(i)))),grace:.35},this.perched=!1,this.currentPerch=null,this.hopTarget=null,this.takeoffTimer=.7,this.raven.setMode("takeoff"),!0}addTailwind(e){this.tailwind=Math.max(this.tailwind,e)}updateHop(e){let t=this.hopState;t.grace-=e;let i=this.keys.has("Space")||this.keys.has("KeyW")||this.keys.has("KeyS")||this.keys.has("KeyA")||this.keys.has("KeyD")||this.keys.has("ArrowUp")||this.keys.has("ArrowDown")||this.keys.has("ArrowLeft")||this.keys.has("ArrowRight")||this.touch.flap||Math.abs(this.touch.pitch)>.2||Math.abs(this.touch.yaw)>.2||this.pad.flap||Math.abs(this.pad.pitch)>.3||Math.abs(this.pad.yaw)>.3||Math.abs(this.mouseDx)+Math.abs(this.mouseDy)>30;if(t.grace<=0&&i){this.hopState=null,this.speed=Math.min(this.speed,110);return}t.t=Math.min(1,t.t+e/t.dur);let s=t.t*t.t*(3-2*t.t),r=Math.sin(t.omega);Bt.copy(t.fromDir).multiplyScalar(Math.sin((1-s)*t.omega)/r).addScaledVector(t.toDir,Math.sin(s*t.omega)/r).normalize();let o=this.layer==="surface"?1:-1,a=t.r0+(t.r1-t.r0)*s+o*t.arc*4*s*(1-s),l=bt(Bt,this.layer);a=o>0?Math.max(a,l+8*Math.min(1,6*s*(1-s)+.01)):Math.min(a,l-8*Math.min(1,6*s*(1-s)+.01));let c=fi.copy(Bt).multiplyScalar(a);this.altitude=o>0?a-l:l-a;let h=c.clone().sub(this.pos),u=h.length();if(e>0&&(this.speed=u/e),this.pos.copy(c),this.upAt(this.pos,Gt),u>1e-4){h.normalize();let d=new x().crossVectors(Gt,h).normalize(),p=new x().crossVectors(h,d).normalize();wl.makeBasis(d,p,h),$t.setFromRotationMatrix(wl),this.quat.slerp($t,1-Math.exp(-e*8))}t.t>=1&&(this.hopState=null,this.landTimer=.9,this.sitOn(t.to))}upAt(e,t){return t.copy(e).normalize(),this.layer==="under"&&t.negate(),t}forward(e){return e.set(0,0,1).applyQuaternion(this.quat)}rollRelative(){this.upAt(this.pos,Gt);let e=$t.copy(this.quat).invert(),t=Gt.applyQuaternion(e);return Math.atan2(t.x,t.y)}pitchRelative(){return this.upAt(this.pos,Gt),this.forward(fi),Math.asin(Math.min(1,Math.max(-1,fi.dot(Gt))))}update(e){if(e=Math.min(e,.05),this.time+=e,this.prevPos.copy(this.pos),this.shake*=Math.exp(-e*2.4),this.hopState&&(this.updateHop(e),this.hopState||this.perched)){this.takeoffTimer>0&&(this.takeoffTimer-=e,this.takeoffTimer<=0&&this.raven.setMode("glide")),this.mouseDx=0,this.mouseDy=0,this.raven.update(e),this.syncObject();return}if(this.perched)if(this.keys.has("Space")||this.keys.has("KeyW")||this.touch.flap||this.pad.flap)this.takeoff();else{let E=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(E+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(E-=1),E+=this.touch.yaw+this.pad.yaw,Math.abs(E)>.05&&(this.upAt(this.pos,Gt),$t.setFromAxisAngle(Gt,Math.max(-1.3,Math.min(1.3,E))*1.2*e),this.quat.premultiply($t).normalize()),this.hopTarget=this.pickHopTarget(),this.raven.update(e),this.syncObject();return}this.hopTarget=null;let t=0,i=0,s=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(i+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(i-=1),(this.keys.has("KeyE")||this.keys.has("KeyX"))&&(s+=1),this.keys.has("KeyZ")&&(s-=1),t+=this.touch.pitch,i+=this.touch.yaw,s+=this.touch.roll,this.touch.dive&&(t-=1.15),t+=this.pad.pitch-this.pad.dive*1.15,i+=this.pad.yaw,s+=this.pad.roll;let r=this.mouseDx,o=this.mouseDy;if(this.mouseDx=0,this.mouseDy=0,i+=-r*.0035,s+=-r*.0016,t+=(this.invertY?o:-o)*.0038,t=Math.max(-1.5,Math.min(1.5,t)),i=Math.max(-1.5,Math.min(1.5,i)),s=Math.max(-1.6,Math.min(1.6,s)),Math.abs(i)>.05&&!this.keys.has("KeyZ")&&!this.keys.has("KeyX")&&!this.keys.has("KeyE")&&Math.abs(this.touch.roll)<.05&&Math.abs(this.pad.roll)<.05&&Math.abs(r)<2){let _=-i*.55-this.rollRelative();s+=Math.max(-1.1,Math.min(1.1,_*2))}$t.setFromAxisAngle(bf,-t*V_*e),this.quat.multiply($t),$t.setFromAxisAngle(W_,i*B_*e),this.quat.multiply($t),$t.setFromAxisAngle(X_,s*G_*e),this.quat.multiply($t),this.quat.normalize(),this.upAt(this.pos,Gt),this.forward(fi);let a=fi.dot(Gt),l=dl-a*(a<0?74:34),c=this.keys.has("Space")||this.touch.flap||this.pad.flap;c&&(l+=15),(this.boostHeld||this.touch.boost||this.pad.boost)&&(l+=18),this.tailwind>0&&(this.tailwind-=e,l+=42);let h=this.wind?this.wind(this.pos,fi,this.windProbe):0;this.windStrength=h,h>0&&(l+=z_*h);let u=this.keys.has("KeyB")||this.pad.brake;u&&(l=13);let d=78+(a<-.2?55:0)+h*72+(this.tailwind>0?40:0);l=Math.max(9,Math.min(d,l));let p;l>this.speed?p=a<-.25?1.1:h>.05?.9:.55:u||a>.25?p=1.35:p=this.speed>60?.32:1.35,this.speed+=(l-this.speed)*(1-Math.exp(-e*p)),h>.02&&($t.setFromUnitVectors(fi,this.windProbe.tangent),Mf.identity().slerp($t,Math.min(1,e*1.6*h)),this.quat.premultiply(Mf).normalize(),this.pos.lerp(this.windProbe.axisPoint,Math.min(1,e*.6*h))),this.pos.addScaledVector(fi,this.speed*e),this.knockbackVel.lengthSq()>.001&&(this.pos.addScaledVector(this.knockbackVel,e),this.knockbackVel.multiplyScalar(Math.exp(-e*2))),c&&this.pos.addScaledVector(Gt,2.3*e),this.speed<17&&this.pos.addScaledVector(Gt,-(17-this.speed)*.3*e);{let E=Gt.copy(this.prevPos).normalize().clone(),_=this.pos.clone().normalize();E.angleTo(_)>1e-7&&($t.setFromUnitVectors(E,_),this.quat.premultiply($t).normalize())}Bt.copy(this.pos).normalize();let g=this.pos.length(),v=this.prevPos.length();if(this.radialVel=e>0?(g-v)/e:0,this.layer==="surface"){let E=Me[2];g<Le+.4&&(ks(Bt,E.dir)<.075&&this.radialVel<-3?(this.layer="under",this.pos.copy(Bt).multiplyScalar(Vt-10),this.speed*=.8,this.onLayerChange?.("under")):this.pos.copy(Bt).multiplyScalar(Le+.4))}else{let E=Qt[0];g>Vt-.4&&ks(Bt,E.dir)<.075&&this.radialVel>3&&(this.layer="surface",this.pos.copy(Bt).multiplyScalar(Le+10),this.speed*=.9,this.onLayerChange?.("surface")),this.layer==="under"&&this.pos.length()>Vt-.4&&this.pos.copy(Bt).multiplyScalar(Vt-.4),g<Vt-2600&&this.pos.copy(Bt).multiplyScalar(Vt-2600)}Bt.copy(this.pos).normalize();let f=bt(Bt,this.layer),m=this.pos.length();if(this.altitude=this.layer==="surface"?m-f:f-m,this.altitude<bl){let E=this.layer==="surface"?f+bl:f-bl;this.pos.copy(Bt).multiplyScalar(E),this.altitude=bl,this.speed=Math.max(this.speed*.8,11)}if(this.takeoffTimer>0)this.takeoffTimer-=e,this.takeoffTimer<=0&&this.raven.setMode("flap");else if(this.landTimer>0)this.landTimer-=e;else{let E=c||a>.22||this.speed<24?1:0;this.flapBlend+=(E-this.flapBlend)*(1-Math.exp(-e*3.2)),this.raven.setMode(this.flapBlend>.45?"flap":"glide"),this.raven.setFlapBlend(this.flapBlend),this.raven.setFlapRate(1.05+this.speed/dl*.25)}this.raven.update(e),this.syncObject()}updateCamera(e,t){this.forward(fi);let i=Gt.set(0,1,0).applyQuaternion(this.quat).clone();this.camInit||(this.camPos.copy(this.pos).addScaledVector(fi,-9).addScaledVector(i,3),this.camUp.copy(i),this.camInit=!0);let s=this.pos.clone().addScaledVector(fi,this.perched?-7.5:-9.5).addScaledVector(i,this.perched?2.2:3),r=1-Math.exp(-t*5.5);this.camPos.lerp(s,r);let o=1-Math.exp(-t*3.4);if(this.camUp.lerp(i,o).normalize(),e.position.copy(this.camPos),this.shake>.004){let l=this.shake*.4;e.position.x+=(Math.random()*2-1)*l,e.position.y+=(Math.random()*2-1)*l,e.position.z+=(Math.random()*2-1)*l}wl.lookAt(this.camPos,fi.clone().multiplyScalar(14).add(this.pos),this.camUp),e.quaternion.setFromRotationMatrix(wl);let a=62+Math.max(0,Math.min(7,(this.speed-dl)*.14));Math.abs(e.fov-a)>.05&&(e.fov+=(a-e.fov)*(1-Math.exp(-t*3)),e.updateProjectionMatrix())}};function Sf(n,e){let t={value:e};return n.onBeforeCompile=i=>{i.uniforms.uGrowFar=t,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uGrowFar;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  vec3 growOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float growD = distance(growOrigin, cameraPosition);
  transformed *= 1.0 - smoothstep(uGrowFar * 0.78, uGrowFar, growD);
#endif`)},n.customProgramCacheKey=()=>"grow-with-distance",n.userData.growUniform=t,n}function Oo(n){let e=n.map(c=>c.index?c.toNonIndexed():c),t=e.every(c=>c.getAttribute("color")),i=0;for(let c of e)i+=c.getAttribute("position").count;let s=new Float32Array(i*3),r=new Float32Array(i*3),o=t?new Float32Array(i*3):null,a=0;for(let c of e){let h=c.getAttribute("position");c.getAttribute("normal")||c.computeVertexNormals();let u=c.getAttribute("normal"),d=c.getAttribute("color");for(let p=0;p<h.count;p++,a++)s[a*3]=h.getX(p),s[a*3+1]=h.getY(p),s[a*3+2]=h.getZ(p),r[a*3]=u.getX(p),r[a*3+1]=u.getY(p),r[a*3+2]=u.getZ(p),o&&d&&(o[a*3]=d.getX(p),o[a*3+1]=d.getY(p),o[a*3+2]=d.getZ(p))}let l=new qe;return l.setAttribute("position",new Ue(s,3)),l.setAttribute("normal",new Ue(r,3)),o&&l.setAttribute("color",new Ue(o,3)),l.computeBoundingSphere(),l}function Rf(n,e,t,i,s,r=1){let o=n.getAttribute("position"),a=new Float32Array(o.count*3),l=new I;for(let c=0;c<o.count;c++){let h=Math.pow(Math.min(1,Math.max(0,(o.getY(c)-e)/(t-e))),r);l.copy(i).lerp(s,h),a[c*3]=l.r,a[c*3+1]=l.g,a[c*3+2]=l.b}return n.setAttribute("color",new Ue(a,3)),n}var wf=new Map;function Fr(n="rgba(255,255,255,1)",e="rgba(255,255,255,0.35)"){let t=n+e,i=wf.get(t);if(i)return i;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,2,64,64,64);o.addColorStop(0,n),o.addColorStop(.3,e),o.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Mi(s);return a.colorSpace=Si,wf.set(t,a),a}var mw=new x(0,1,0);var _d=new x,ms=new x,Td=new x(0,1,0);function Af(n,e){let t=n.clone(),i=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new x().crossVectors(t,i).normalize(),r=new he().makeBasis(s,t,i);return new ye().setFromRotationMatrix(r)}function j_(n,e=0){let t=new ye().setFromUnitVectors(Td,n);return e&&t.multiply(new ye().setFromAxisAngle(Td,e)),t}var q_=new Fe({color:5791075,roughness:.95,metalness:.02,flatShading:!0,envMapIntensity:.35});function Y_(n,e,t){let i=new _t(t,e,n,7,3),s=i.getAttribute("position"),r=Math.floor(n*977)+13,o=()=>(r=r*16807%2147483647,r/2147483647);for(let l=0;l<s.count;l++){let c=s.getY(l);Math.abs(c)<n/2-.01&&(s.setX(l,s.getX(l)+(o()-.5)*.35),s.setZ(l,s.getZ(l)+(o()-.5)*.35))}i.computeVertexNormals();let a=new ce(i,q_);return a.castShadow=!0,a.receiveShadow=!0,a}function xd(n,e,t,i,s){let r=Y_(t,i,s);return Ft(e,"surface",ms),r.position.copy(ms).addScaledVector(e,t/2-1.2),r.quaternion.copy(j_(e,e.x*40)),n.add(r),r}function K_(n,e,t,i,s){return _d.copy(n).addScaledVector(e,Math.tan(i)).addScaledVector(t,Math.tan(s)).normalize().clone()}var Rl=class{constructor(e,t,i,s,r,o,a,l=170){T(this,"zone",t);T(this,"opacity",o);T(this,"fall",a);T(this,"points");T(this,"speeds");T(this,"radius");T(this,"height",180);T(this,"level",0);T(this,"anchor",new x);T(this,"placed",!1);this.radius=l;let c=new Float32Array(i*3);this.speeds=new Float32Array(i);let h=i*31+7,u=()=>(h=h*16807%2147483647,h/2147483647);for(let p=0;p<i;p++)this.speeds[p]=.75+u()*.5;let d=new qe;d.setAttribute("position",new Ue(c,3)),this.points=new Yt(d,new Ti({color:s,size:r*1.6,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,map:Fr("rgba(255,255,255,1)","rgba(255,255,255,0.5)")})),this.points.frustumCulled=!1,this.points.visible=!1,e.add(this.points)}scatterAround(e,t){let i=this.points.geometry.getAttribute("position").array,s=new ye().setFromUnitVectors(Td,t),r=new x;for(let o=0;o<this.speeds.length;o++){let a=Math.random()*Math.PI*2,l=Math.sqrt(Math.random())*this.radius;r.set(Math.cos(a)*l,(Math.random()-.45)*this.height,Math.sin(a)*l).applyQuaternion(s).add(e),i.set([r.x,r.y,r.z],o*3)}this.anchor.copy(e),this.placed=!0}update(e,t,i){let s=Ur(this.zone,_d.copy(t).normalize())>.02?1:0;this.level+=(s-this.level)*(1-Math.exp(-e*1.5));let r=this.points.material;if(r.opacity=this.opacity*this.level,this.placed&&!s&&t.distanceTo(this.anchor)>this.radius*3&&(this.level=0),this.points.visible=this.level>.01,!this.points.visible){this.placed=!1;return}(!this.placed||t.distanceTo(this.anchor)>this.radius*3)&&this.scatterAround(t,i),this.anchor.copy(t);let o=this.points.geometry.getAttribute("position"),a=o.array,l=this.radius*this.radius;for(let c=0;c<this.speeds.length;c++){let h=this.fall*this.speeds[c]*e;ms.set(a[c*3]-i.x*h,a[c*3+1]-i.y*h,a[c*3+2]-i.z*h);let u=_d.copy(ms).sub(t),d=u.dot(i);u.addScaledVector(i,-d),u.lengthSq()>l&&ms.addScaledVector(u,-1.9),d<-this.height*.45?ms.addScaledVector(i,this.height):d>this.height*.55&&ms.addScaledVector(i,-this.height),a[c*3]=ms.x,a[c*3+1]=ms.y,a[c*3+2]=ms.z}o.needsUpdate=!0}};function Cf(n){let e=[],t=Me[0],i=Me[1],s=Me[5],r=13;xd(n,t.dir,r,2.4,1.5);{let l=bt(t.dir,"surface")+r-1.2,c=t.dir.clone().multiplyScalar(l+.35);e.push({name:"Home Stone",dir:t.dir.clone(),top:c,quat:Af(t.dir,Gi),layer:"surface"})}for(let l=0;l<5;l++){let c=l/5*Math.PI*2+.5,h=K_(t.dir,t.east,t.north,Math.cos(c)*oi(55),Math.sin(c)*oi(55));xd(n,h,5+l%3*1.6,1.5,.9)}{let l=t.dir.clone().addScaledVector(i.dir,-t.dir.dot(i.dir)).normalize(),c=i.dir.clone().multiplyScalar(Math.cos(.088)).addScaledVector(l,Math.sin(.088)).normalize(),h=new x().crossVectors(i.dir,l).normalize();for(let u of[-1,1]){let d=c.clone().addScaledVector(h,u*.014).normalize(),p=30;xd(n,d,p,3.6,2.2);let g=bt(d,"surface")+p-1.2;e.push({name:u<0?"West Gate Stone":"East Gate Stone",dir:d.clone(),top:d.clone().multiplyScalar(g+.35),quat:Af(d,t.dir),layer:"surface"})}}let o=new Rl(n,s,1700,10467020,1.1,.5,60),a=new Rl(n,i,1500,15265012,1.6,.8,7);return{perches:e,update:(l,c,h)=>{o.update(l,c,h),a.update(l,c,h)}}}function Pf(n){let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d");i.clearRect(0,0,512,512),i.font=`900 ${n.id.length>1?200:300}px system-ui, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.shadowColor="rgba(150, 100, 255, 0.95)",i.shadowBlur=42,i.lineWidth=16,i.strokeStyle="rgba(20, 8, 48, 0.9)",i.strokeText(n.id,512/2,512/2-30),i.fillStyle="rgba(240, 234, 255, 0.97)",i.fillText(n.id,512/2,512/2-30),i.shadowBlur=0,i.font="600 44px system-ui, sans-serif",i.fillStyle="rgba(220, 205, 255, 0.9)",i.fillText(n.name.toUpperCase(),512/2,512/2+150);let s=new Mi(t);s.colorSpace=Si;let r=new zi({map:s,transparent:!0,depthTest:!1,sizeAttenuation:!1,fog:!1}),o=new ts(r);return o.scale.set(.34,.34,1),o.renderOrder=999,o}var Al=class{constructor(){T(this,"surfaceGroup",new Ie);T(this,"underGroup",new Ie);T(this,"visibleLabels",!0);let e=new x;for(let t of Me){let i=Pf(t);Ft(t.dir,"surface",e),i.position.copy(e).addScaledVector(t.dir,300),this.surfaceGroup.add(i)}for(let t of Qt){let i=Pf(t);Ft(t.dir,"under",e),i.position.copy(e).addScaledVector(t.dir,-300),this.underGroup.add(i)}}setLayer(e){this.surfaceGroup.visible=this.visibleLabels&&e==="surface",this.underGroup.visible=this.visibleLabels&&e==="under"}toggle(){return this.visibleLabels=!this.visibleLabels,this.visibleLabels}get visible(){return this.visibleLabels}};var Cl=class{constructor(){T(this,"el",{speed:document.getElementById("hud-speed"),alt:document.getElementById("hud-alt"),zone:document.getElementById("hud-zone"),layer:document.getElementById("hud-layer"),vipers:document.getElementById("hud-vipers"),dreams:document.getElementById("hud-dreams"),hint:document.getElementById("hint"),toast:document.getElementById("toast"),horizon:document.getElementById("horizon")});T(this,"toastTimer",0);T(this,"lastZone","");T(this,"lastHint","")}setDreams(e){this.el.dreams&&(this.el.dreams.textContent=String(e))}hint(e){!this.el.hint||e===this.lastHint||(this.lastHint=e,this.el.hint.textContent=e,this.el.hint.classList.toggle("show",e.length>0))}showToast(e){this.el.toast.textContent=e,this.el.toast.classList.add("show"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.el.toast.classList.remove("show"),3400)}update(e){this.el.speed.textContent=`${e.speed.toFixed(0)} m/s`,this.el.alt.textContent=`${e.altitude.toFixed(0)} m`,this.el.zone.textContent=e.zone,this.el.layer.textContent=e.perched?"PERCHED":e.layer,this.el.vipers.textContent=e.vipers,e.zone!==this.lastZone&&(this.lastZone=e.zone),this.drawHorizon(e.roll,e.pitch)}drawHorizon(e,t){let i=this.el.horizon.getContext("2d");if(!i)return;let s=this.el.horizon.width,r=this.el.horizon.height,o=s/2,a=r/2,l=s/2-4;i.clearRect(0,0,s,r),i.save(),i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.clip(),i.translate(o,a),i.rotate(-e),i.translate(0,t*60),i.fillStyle="#3d2c6b",i.fillRect(-s,-r*2,s*2,r*2),i.fillStyle="#14100c",i.fillRect(-s,0,s*2,r*2),i.fillStyle="rgba(240,234,255,0.85)",i.fillRect(-s,-1,s*2,2),i.restore(),i.save(),i.translate(o,a);let c=-Math.sin(e)*(l-13),h=-Math.cos(e)*(l-13);i.translate(c,h),i.rotate(-e),i.fillStyle="#ffd977",i.beginPath(),i.moveTo(0,-6),i.lineTo(5,4),i.lineTo(-5,4),i.closePath(),i.fill(),i.restore(),i.strokeStyle="#ffd977",i.lineWidth=2.5,i.beginPath(),i.moveTo(o-26,a),i.lineTo(o-8,a),i.lineTo(o,a+6),i.lineTo(o+8,a),i.lineTo(o+26,a),i.stroke(),i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.strokeStyle="rgba(200,180,255,0.5)",i.lineWidth=2,i.stroke()}};var J_=`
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
`,Z_=`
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
`,pn=class{constructor(e){T(this,"object");T(this,"mat");T(this,"targetIntensity",0);T(this,"intensity",0);T(this,"fullCount");let t=e.count;this.fullCount=t;let i=e.kind??"flame",s=new Float32Array(t*4),r=t*131+17,o=()=>(r=r*16807%2147483647,r/2147483647),a=new Float32Array(t*3);for(let h=0;h<t;h++)s[h*4]=o(),s[h*4+1]=Math.sqrt(o()),s[h*4+2]=o(),s[h*4+3]=o();let l=new qe;l.setAttribute("position",new Ue(a,3)),l.setAttribute("aSeed",new Ue(s,4));let c=i==="smoke"?1:i==="ember"?2:0;this.mat=new lt({vertexShader:J_,fragmentShader:Z_,transparent:!0,depthWrite:!1,blending:i==="smoke"?tf:Tt,uniforms:{uTime:{value:0},uLife:{value:e.life??1},uLength:{value:e.length??3},uRadius0:{value:e.radius0??.25},uRadius1:{value:e.radius1??.8},uIntensity:{value:0},uSize:{value:e.size??2.6},uSwirl:{value:i==="flame"?1.4:.4},uMode:{value:c},uOpacity:{value:e.opacity??1},uColHot:{value:new I(16777215)},uColMid:{value:new I(16747306)},uColTip:{value:new I(12729351)}}}),this.object=new Yt(l,this.mat),this.object.frustumCulled=!1,this.object.renderOrder=6}setColours(e,t,i){this.mat.uniforms.uColHot.value.copy(e),this.mat.uniforms.uColMid.value.copy(t),this.mat.uniforms.uColTip.value.copy(i)}setIntensity(e){this.targetIntensity=Math.max(0,Math.min(1,e))}get currentIntensity(){return this.intensity}setQualityFrac(e){let t=Math.max(8,Math.floor(this.fullCount*Math.min(1,Math.max(.1,e))));this.object.geometry.setDrawRange(0,t)}update(e,t){if(this.intensity+=(this.targetIntensity-this.intensity)*(1-Math.exp(-e*5)),this.intensity<.004&&this.targetIntensity===0){this.object.visible=!1;return}this.object.visible=!0,this.mat.uniforms.uTime.value=t,this.mat.uniforms.uIntensity.value=this.intensity}dispose(){this.object.geometry.dispose(),this.mat.dispose()}};var If=new x(0,1,0);function fs(n,e=0){let t=new ye().setFromUnitVectors(If,n);return e&&t.multiply(new ye().setFromAxisAngle(If,e)),t}function Lf(n,e){let t=e.clone().addScaledVector(n,-e.dot(n)).normalize(),i=new x().crossVectors(n,t).normalize(),s=new he().makeBasis(i,n.clone(),t);return new ye().setFromRotationMatrix(s)}function Hf(n,e,t,i,s){return n.clone().addScaledVector(e,Math.tan(i)).addScaledVector(t,Math.tan(s)).normalize()}function Wi(n){let e=n%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,e/2147483647)}var Nn=[{name:"red",hot:16771529,mid:16734758,tip:10358534},{name:"orange",hot:16774096,mid:16747306,tip:12729351},{name:"yellow",hot:16776168,mid:16765502,tip:14258957},{name:"white",hot:16777215,mid:15919830,tip:10521690},{name:"blue",hot:15398655,mid:5089023,tip:1851350},{name:"purple",hot:15983359,mid:10170623,tip:3997808}],Q_=[2,2,3,3,3],$_=4,eT=7,tT=40,bd=2.6,iT=2.4,sT=30,Df=240;function nT(n){let e=["petals","lanterns","stream"];return n>=1&&e.push("ring"),n>=2&&e.push("vortex"),n>=3&&e.push("pillars"),e}var wd=class{constructor(){T(this,"state","peace");T(this,"stage",0);T(this,"strikesInStage",0);T(this,"stateTime",0);T(this,"moveTimer",3);T(this,"lastMove",null);T(this,"moveFlip",!1)}get hostile(){return this.state==="fight"||this.state==="prism"}onStrike(){return this.state==="peace"?(this.state="turning",this.stateTime=0,!0):this.state!=="fight"?!1:(this.strikesInStage++,!0)}update(e,t){let i=[];switch(this.stateTime+=e,this.state){case"peace":t<sT&&(this.state="turning",this.stateTime=0);break;case"turning":this.stateTime>=bd&&(this.state="fight",this.stage=0,this.strikesInStage=0,this.stateTime=0,this.moveTimer=2.2,i.push({type:"turned"}));break;case"fight":{if(t>Df){this.state="calm",this.stateTime=0,i.push({type:"calm"});break}let s=this.stage>=5?$_:Q_[this.stage];if(this.strikesInStage>=s){this.strikesInStage=0,this.stateTime=0,this.stage>=5?(this.state="falling",i.push({type:"fall"})):this.stage===4?(this.state="prism",i.push({type:"prism"})):(this.stage++,i.push({type:"stage",stage:this.stage}));break}if(this.moveTimer-=e,this.moveTimer<=0){let r=nT(this.stage),o=r[Math.floor(Math.random()*r.length)];r.length>1&&o===this.lastMove&&(o=r[(r.indexOf(o)+1)%r.length]),this.lastMove=o,this.moveFlip=!this.moveFlip;let a=this.stage>=4&&this.moveFlip&&Math.random()<.55;i.push({type:"move",move:o,double:a});let l=[5.6,5,4.5,4.1,3.6,3.1][this.stage];this.moveTimer=l*(.85+Math.random()*.4)}break}case"prism":t>Df?(this.state="calm",this.stateTime=0,i.push({type:"calm"})):this.stateTime>=eT&&(this.state="fight",this.stage=5,this.strikesInStage=0,this.stateTime=0,this.moveTimer=1.6,i.push({type:"stage",stage:5}));break;case"falling":this.stateTime>=iT&&(this.state="calm",this.stateTime=0,i.push({type:"calm"}));break;case"calm":this.stateTime>=tT&&(this.state="peace",this.stateTime=0,i.push({type:"peace"}));break}return i}},Nr=new x,mn=new x,rT=new x,Md=new ye;function oT(){let n=document.createElement("canvas");n.width=256,n.height=512;let e=n.getContext("2d");e.clearRect(0,0,256,512),e.strokeStyle="rgba(8,6,16,0.9)",e.lineCap="round";let t=1234,i=()=>(t=t*16807%2147483647,t/2147483647);for(let r=0;r<26;r++){let o=i()*256,a=512;e.lineWidth=1+i()*2.4,e.beginPath(),e.moveTo(o,a);let l=5+Math.floor(i()*5);for(let c=0;c<l;c++)a-=30+i()*60,o+=(i()*2-1)*34,e.lineTo(o,a);e.stroke()}let s=new Mi(n);return s.colorSpace=Si,s}var Pl=class{constructor(){T(this,"kind","princess");T(this,"strikeRadius",6);T(this,"group",new Ie);T(this,"brain",new wd);T(this,"onToast",null);T(this,"dir");T(this,"up");T(this,"groundPos",new x);T(this,"hover",0);T(this,"inkAmount",0);T(this,"yaw",0);T(this,"kimonoVeil");T(this,"veinMat");T(this,"tearL");T(this,"tearR");T(this,"hair");T(this,"armL");T(this,"armR");T(this,"dust");T(this,"light");T(this,"palmL");T(this,"palmR");T(this,"smoke");T(this,"petalJets",[]);T(this,"petalRing");T(this,"streamJet");T(this,"vortexJet");T(this,"pillarJets",[]);T(this,"flareRing");T(this,"flareT",99);T(this,"prismJets",[]);T(this,"prismOrbs",[]);T(this,"moveState",null);T(this,"moveState2",null);T(this,"lanterns",[]);T(this,"streamAim",new x);T(this,"vortexPos",new x);T(this,"pillarSpot",new x);T(this,"pillarTelegraph");T(this,"ringMesh");T(this,"time",0);T(this,"worldJets",[]);let e=Me[1];this.dir=e.dir.clone(),this.up=e.dir.clone(),Ft(this.dir,"surface",this.groundPos),this.buildFigure(),this.buildFire(),this.group.position.copy(this.groundPos),this.group.quaternion.copy(fs(this.up,Math.PI)),this.yaw=Math.PI}get active(){return this.brain.state==="peace"||this.brain.state==="fight"}getStrikePoint(e){e.copy(this.groundPos).addScaledVector(this.up,2.2+this.hover)}onStrike(e){let t=this.brain.state==="peace"||this.brain.state==="calm",i=this.brain.onStrike();return i&&t&&this.beginTurnFx(),i}buildFigure(){let e=new gt({color:16052714,roughness:.62,sheen:.7,sheenColor:new I(14674175),envMapIntensity:.5}),t=[],i=[[.02,0],[.62,.02],[.55,.12],[.34,.55],[.27,.95],[.24,1.25],[.3,1.5],[.2,1.68],[.1,1.78],[.05,1.84]];for(let[y,R]of i)t.push(new se(y,R));let s=new ce(new Di(t,24),e);s.castShadow=!0,this.group.add(s),this.veinMat=new Fe({map:oT(),transparent:!0,opacity:0,roughness:.4,depthWrite:!1,envMapIntensity:.4}),this.kimonoVeil=new ce(new Di(t,24),this.veinMat),this.kimonoVeil.scale.setScalar(1.025),this.group.add(this.kimonoVeil);let r=new Fe({color:13616296,roughness:.7}),o=new ce(new wi(.26,.055,8,20),r);o.rotation.x=Math.PI/2,o.position.y=1.18,this.group.add(o);let a=new Ie;for(let y of[-1,1]){let R=new ce(new _i(.3,.16,.05),r);R.position.set(y*.16,0,0),R.rotation.z=y*.5,a.add(R)}a.position.set(0,1.22,-.3),this.group.add(a);let l=y=>{let R=new Ie;R.position.set(y*.24,1.58,0);let b=new ce(new sn(.085,.62,4,10),e);b.position.set(y*.1,-.42,.05),b.rotation.z=y*.22,b.castShadow=!0;let A=new ce(new Ut(.055,10,8),new Fe({color:15919586,roughness:.55}));return A.position.set(y*.05,-.62,.16),R.add(b,A),R.rotation.x=.5,R.rotation.z=y*-.25,this.group.add(R),R};this.armL=l(-1),this.armR=l(1);let c=new Ie;c.position.y=1.97;let h=new ce(new Ut(.155,20,16),new Fe({color:16116964,roughness:.5}));h.scale.set(.92,1.08,.96),h.castShadow=!0,c.add(h);let u=new Fe({color:657938,roughness:.25});for(let y of[-1,1]){let R=new ce(new Ut(.016,8,8),u);R.position.set(y*.055,.015,.135),c.add(R);let b=new ce(new cs(.028,.3),new Fe({color:328972,transparent:!0,opacity:0,roughness:.3,depthWrite:!1}));b.position.set(y*.055,-.13,.148),c.add(b),y<0?this.tearL=b:this.tearR=b}this.hair=new Ie;let d=new gt({color:16250874,roughness:.42,sheen:.9,sheenColor:new I(13621503),envMapIntensity:.6}),p=new ce(new sn(.17,.95,6,12),d);p.position.set(0,-.42,-.1),p.scale.set(1.05,1,.55),this.hair.add(p);for(let y of[-1,1]){let R=new ce(new sn(.05,.7,4,8),d);R.position.set(y*.15,-.3,.06),this.hair.add(R)}let g=new ce(new Ut(.165,18,12,0,Math.PI*2,0,1.9),d);g.scale.set(.98,1.1,1),this.hair.add(g),this.hair.position.y=.03,c.add(this.hair),this.group.add(c);let v=130,f=new Float32Array(v*3),m=99,E=()=>(m=m*16807%2147483647,m/2147483647);for(let y=0;y<v;y++){let R=E()*Math.PI*2,b=1+E()*5.5;f.set([Math.cos(R)*b,E()*3.4,Math.sin(R)*b],y*3)}let _=new qe;_.setAttribute("position",new Ue(f,3)),this.dust=new Yt(_,new Ti({color:15397631,size:.14,transparent:!0,opacity:.85,blending:Tt,depthWrite:!1,sizeAttenuation:!0})),this.group.add(this.dust),this.light=new Ns(13621503,6,40,1.8),this.light.position.y=2.2,this.group.add(this.light)}buildFire(){let e=i=>new pn(i);this.palmL=e({count:420,life:.95,length:1.5,radius0:.1,radius1:.34,size:1.5}),this.palmR=e({count:420,life:.95,length:1.5,radius0:.1,radius1:.34,size:1.5}),this.palmL.object.position.set(-.3,1.05,.22),this.palmR.object.position.set(.3,1.05,.22),this.group.add(this.palmL.object,this.palmR.object),this.smoke=e({count:520,kind:"smoke",life:2.6,length:7,radius0:.5,radius1:2.6,size:7,opacity:.8}),this.smoke.object.position.y=1.6,this.group.add(this.smoke.object),this.petalRing=new Ie;for(let i=0;i<8;i++){let s=e({count:210,life:.9,length:2.6,radius0:.22,radius1:.6,size:1.9}),r=i/8*Math.PI*2;s.object.position.set(Math.cos(r)*6.4,.2,Math.sin(r)*6.4),s.object.rotation.z=Math.cos(r)*.5,s.object.rotation.x=-Math.sin(r)*.5,this.petalRing.add(s.object),this.petalJets.push(s)}this.group.add(this.petalRing),this.streamJet=e({count:750,life:.8,length:30,radius0:.3,radius1:1.5,size:2.3}),this.scene0add(this.streamJet),this.vortexJet=e({count:950,life:1.1,length:15,radius0:2,radius1:1.1,size:3.2}),this.scene0add(this.vortexJet);for(let i=0;i<3;i++){let s=e({count:520,life:.85,length:21,radius0:2.3,radius1:.9,size:3.4});this.pillarJets.push(s),this.scene0add(s)}let t=new Us(.4,2.6,40);this.pillarTelegraph=new ce(t,new rt({color:16747306,transparent:!0,opacity:0,blending:Tt,depthWrite:!1,side:zt})),this.pillarTelegraph.visible=!1,this.flareRing=new ce(new Us(.92,1,48),new rt({color:16777215,transparent:!0,opacity:0,blending:Tt,depthWrite:!1,side:zt})),this.flareRing.rotation.x=-Math.PI/2,this.flareRing.position.y=.25,this.flareRing.visible=!1,this.group.add(this.flareRing);for(let i=0;i<5;i++){let s=e({count:420,life:.95,length:13,radius0:.3,radius1:1.2,size:2.2}),r=i/5*Math.PI*2;s.object.position.set(Math.cos(r)*1.1,1.2,Math.sin(r)*1.1),s.object.rotation.z=Math.cos(r)*1.05,s.object.rotation.x=-Math.sin(r)*1.05,this.group.add(s.object),this.prismJets.push(s);let o=new Ie,a=new ce(new Ut(.3,12,10),new rt({color:16777215}));o.add(a),o.visible=!1,this.group.add(o),this.prismOrbs.push(o)}this.setStageColours(0)}scene0add(e){this.worldJets.push(e)}attachWorld(e){for(let t of this.worldJets)e.add(t.object);e.add(this.pillarTelegraph)}setStageColours(e){let t=Nn[e],i=new I(t.hot),s=new I(t.mid),r=new I(t.tip);for(let o of[this.palmL,this.palmR,this.streamJet,this.vortexJet,...this.petalJets,...this.pillarJets])o.setColours(i,s,r);this.light.color.copy(s),this.flareRing.material.color.copy(s),this.pillarTelegraph.material.color.copy(s)}beginTurnFx(){}startMove(e,t){let i={move:e,t:0,dur:5};return e==="petals"&&(i.dur=6),e==="lanterns"&&(i.dur=7,this.spawnLanterns()),e==="stream"&&(i.dur=3.6,this.streamAim.copy(t.pos)),e==="ring"&&(i.dur=1.9),e==="vortex"&&(i.dur=6.5,this.getStrikePoint(this.vortexPos)),e==="pillars"&&(i.dur=3.4,this.pillarSpot.copy(t.pos),this.pillarTelegraph.visible=!0),i}spawnLanterns(){this.lanterns.length=0;for(let e=0;e<5;e++){let t=new Ie,i=new ce(new Ut(.34,12,10),new rt({color:new I(Nn[this.brain.stage].mid)})),s=new ts(new zi({color:new I(Nn[this.brain.stage].mid),transparent:!0,opacity:.5,blending:Tt,depthWrite:!1}));s.scale.setScalar(2.6),t.add(i,s),this.group.add(t),this.lanterns.push({mesh:t,state:"gather",t:0,delay:e*.75})}}hitPlayer(e,t,i=17){e.tryHit()&&(mn.copy(e.pos).sub(t),mn.addScaledVector(this.up,-mn.dot(this.up)*.6),mn.lengthSq()<.01&&mn.copy(this.up),mn.normalize().addScaledVector(this.up,.35),e.applyKnockback(mn,i))}update(e,t){this.time+=e;let i=this.time,s=t.pos.distanceTo(this.groundPos),r=this.brain.update(e,s);for(let v of r)v.type==="turned"?(this.onToast?.("THE SNOW PRINCESS TURNS"),this.flareT=0):v.type==="stage"?(this.setStageColours(v.stage),this.flareT=0,this.onToast?.(`HER FIRE CLIMBS \u2014 ${Nn[v.stage].name.toUpperCase()}`)):v.type==="prism"?(this.onToast?.("THE PRISM \u2014 EVERY COLOUR AT ONCE"),this.prismJets.forEach((f,m)=>{let E=Nn[m];f.setColours(new I(E.hot),new I(E.mid),new I(E.tip))}),this.prismOrbs.forEach((f,m)=>{f.children[0].material=new rt({color:new I(Nn[m].mid)}),f.visible=!0}),this.flareT=0):v.type==="fall"?(this.onToast?.("HER FIRE DIES IN STEAM"),this.moveState=null,this.moveState2=null,this.lanterns.forEach(f=>{f.state="done",f.mesh.visible=!1})):v.type==="calm"?(this.moveState=null,this.moveState2=null,this.prismOrbs.forEach(f=>{f.visible=!1})):v.type==="move"&&(this.moveState?v.double&&!this.moveState2?this.moveState2=this.startMove(v.move,t):v.double||(this.moveState=this.startMove(v.move,t)):this.moveState=this.startMove(v.move,t));let o=this.brain.state,a=o==="fight"||o==="prism",l=o==="turning"?Math.min(1,this.brain.stateTime/bd):a?1:0,c=o==="falling"||o==="calm"?.5:1.6;this.inkAmount+=(l-this.inkAmount)*(1-Math.exp(-e*c));let h=a?1.9:o==="turning"?Math.min(1.9,this.brain.stateTime):0;this.hover+=(h-this.hover)*(1-Math.exp(-e*1.8)),this.veinMat.opacity=this.inkAmount*.85,this.tearL.material.opacity=this.inkAmount,this.tearR.material.opacity=this.inkAmount,this.hair.position.y=.03+this.inkAmount*.1,this.hair.rotation.x=-this.inkAmount*.22;let u=a?-.9:.5;if(this.armL.rotation.x+=(u-this.armL.rotation.x)*(1-Math.exp(-e*3)),this.armR.rotation.x+=(u-this.armR.rotation.x)*(1-Math.exp(-e*3)),(s<70||a)&&(Nr.copy(t.pos).sub(this.groundPos),Nr.addScaledVector(this.up,-Nr.dot(this.up)),Nr.lengthSq()>.01)){let f=Math.atan2(Nr.dot(Me[1].east),Nr.dot(Me[1].north))-this.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.yaw+=f*(1-Math.exp(-e*(a?2.2:.8)))}Md.copy(fs(this.up)),Md.multiply(new ye().setFromAxisAngle(new x(0,1,0),this.yaw)),this.group.quaternion.copy(Md),this.group.position.copy(this.groundPos).addScaledVector(this.up,this.hover),o==="prism"&&this.group.quaternion.multiply(new ye().setFromAxisAngle(new x(0,1,0),i*2.4)),this.dust.visible=o==="peace"||o==="calm",this.dust.rotation.y=i*.05;let d=Nn[this.brain.stage];this.light.intensity=a?42+Math.sin(i*23)*7:o==="turning"?18:6,this.light.color.setHex(a||o==="turning"?d.mid:13621503);let p=o==="turning"?Math.min(1,this.brain.stateTime/bd):a?1:0;this.palmL.setIntensity(p),this.palmR.setIntensity(p),this.smoke.setIntensity(o==="falling"?1:a?.35:0);for(let v of[this.palmL,this.palmR,this.smoke,...this.petalJets,this.streamJet,this.vortexJet,...this.pillarJets,...this.prismJets])v.update(e,i);let g=o==="prism";if(this.prismJets.forEach((v,f)=>{v.setIntensity(g?1:0);let m=this.prismOrbs[f];if(g){let E=i*1.7+f/5*Math.PI*2;m.position.set(Math.cos(E)*1.7,2.3+Math.sin(i*2.1+f)*.5,Math.sin(E)*1.7),m.visible=!0}else m.visible=!1}),this.flareT<1.4){this.flareT+=e;let v=this.flareT/1.4;this.flareRing.visible=!0,this.flareRing.scale.setScalar(1+v*30),this.flareRing.material.opacity=(1-v)*.8}else this.flareRing.visible=!1;this.updateMove(this.moveState,e,t,v=>{this.moveState=v}),this.updateMove(this.moveState2,e,t,v=>{this.moveState2=v}),this.updateLanterns(e,t)}updateMove(e,t,i,s){if(!e)return;e.t+=t;let r=e.t,o=rT.copy(this.groundPos).addScaledVector(this.up,this.hover);if(r>=e.dur){e.move==="petals"&&this.petalJets.forEach(a=>a.setIntensity(0)),e.move==="stream"&&this.streamJet.setIntensity(0),e.move==="vortex"&&this.vortexJet.setIntensity(0),e.move==="pillars"&&(this.pillarJets.forEach(a=>a.setIntensity(0)),this.pillarTelegraph.visible=!1),s(null);return}switch(e.move){case"petals":{this.petalJets.forEach(c=>c.setIntensity(1)),this.petalRing.rotation.y=this.time*.45;let a=i.pos.distanceTo(o),l=i.altitude;a>4.2&&a<10.5&&l<5&&this.hitPlayer(i,o);break}case"lanterns":break;case"stream":{this.streamJet.setIntensity(1),this.streamAim.lerp(i.pos,1-Math.exp(-t*1.9));let a=mn.copy(this.groundPos).addScaledVector(this.up,this.hover+2);this.streamJet.object.position.copy(a);let l=this.streamAim.clone().sub(a).normalize();this.streamJet.object.quaternion.copy(new ye().setFromUnitVectors(new x(0,1,0),l));let c=i.pos.clone().sub(a),h=c.dot(l);h>2&&h<31&&c.addScaledVector(l,-h).length()<2.4+h*.03&&this.hitPlayer(i,a);break}case"ring":{let a=r/e.dur,l=2+a*36;this.flareRing.visible=!0,this.flareRing.scale.setScalar(l),this.flareRing.material.opacity=(1-a)*.9;let c=i.pos.distanceTo(o);Math.abs(c-l)<2.6&&i.altitude<5.5&&this.hitPlayer(i,o);break}case"vortex":{this.vortexJet.setIntensity(1);let a=i.pos.clone().sub(this.vortexPos);a.addScaledVector(this.up,-a.dot(this.up));let l=a.length();l>.5&&this.vortexPos.addScaledVector(a.normalize(),Math.min(l,7.5*t));let c=this.vortexPos.clone().normalize(),h=bt(c,"surface");this.vortexJet.object.position.copy(c).multiplyScalar(h),this.vortexJet.object.quaternion.copy(fs(c)),l<3.2&&i.altitude<16&&this.hitPlayer(i,this.vortexPos);break}case"pillars":{let a=this.pillarSpot.clone().normalize(),l=bt(a,"surface"),c=a.clone().multiplyScalar(l);this.pillarTelegraph.position.copy(c).addScaledVector(a,.3),this.pillarTelegraph.quaternion.copy(fs(a));let h=this.pillarTelegraph.material;if(r<.9)h.opacity=.25+.45*(r/.9),this.pillarTelegraph.scale.setScalar(.5+r/.9*.7);else{h.opacity=Math.max(0,.7-(r-.9)*.5);let u=this.pillarJets[0];u.setIntensity(1),u.object.position.copy(c),u.object.quaternion.copy(fs(a));let d=i.pos.clone().sub(c),p=d.dot(a);d.addScaledVector(a,-p).length()<3.6&&p>0&&p<22&&this.hitPlayer(i,c)}break}}}updateLanterns(e,t){for(let i of this.lanterns)if(i.state!=="done")if(i.t+=e,i.state==="gather"){let s=this.lanterns.indexOf(i),r=s/5*Math.PI*2+this.time*.7;i.mesh.position.set(Math.cos(r)*2.3,2.5+Math.sin(this.time*1.4+s)*.3,Math.sin(r)*2.3),i.t>1.3+i.delay&&(i.state="chase",i.t=0)}else{let s=new x;i.mesh.getWorldPosition(s);let r=t.pos.clone().sub(s),o=r.length();if(o<3.4){this.hitPlayer(t,s,15),i.state="done",i.mesh.visible=!1;continue}if(i.t>6){i.state="done",i.mesh.visible=!1;continue}s.addScaledVector(r.normalize(),Math.min(o,27*e)),this.group.worldToLocal(s),i.mesh.position.copy(s)}}setQualityFrac(e){for(let t of[this.palmL,this.palmR,this.smoke,...this.petalJets,this.streamJet,this.vortexJet,...this.pillarJets,...this.prismJets])t.setQualityFrac(e)}};var Uf=["lances","wheels","dragonflies","cage","bird","sword"],Sd=["bird","sword"],aT=6,lT=25,Rd=6,Ff=2.5,cT=26,Ad=class{constructor(e=Math.random){T(this,"strikes",[]);T(this,"downAt",-1/0);T(this,"lastMove",null);T(this,"lastWholeAt",-1/0);T(this,"rng");this.rng=e}phase(e){if(this.downAt===-1/0)return"whole";let t=e-this.downAt;return t<Rd?"down":t<Rd+Ff?"reforming":"whole"}downAtValue(){return this.downAt}recordStrike(e){return this.phase(e)!=="whole"?"ignored":(this.strikes=this.strikes.filter(t=>e-t<lT),this.strikes.push(e),this.strikes.length>=aT?(this.downAt=e,this.strikes=[],"shattered"):"counted")}finishReform(e){return this.downAt!==-1/0&&this.phase(e)==="whole"?(this.downAt=-1/0,!0):!1}pickMove(e){let t=e-this.lastWholeAt>=cT,i=Uf.filter(r=>r!==this.lastMove&&(t||!Sd.includes(r)));i.length===0&&(i=Uf.filter(r=>!Sd.includes(r)));let s=i[Math.floor(this.rng()*i.length)];return this.lastMove=s,Sd.includes(s)&&(this.lastWholeAt=e),s}},Xi=528,hT=112,ht=new x,fn=new x,Il=new x,Ll=new ye,Hl=new he,Dl=new x;function uT(){let n=[0,0,4],e=[-3.3,.1,-1.1],t=[3.3,.1,-1.1],i=[0,0,-4],s=[0,.85,.5],r=[n,e,s,e,i,s,i,t,s,t,n,s],o=new Float32Array(r.flat()),a=new qe;return a.setAttribute("position",new Ue(o,3)),a.computeVertexNormals(),a}var Ul=class{constructor(){T(this,"kind","wyrm");T(this,"strikeRadius",11);T(this,"group",new Ie);T(this,"brain",new Ad(Wi(4242)));T(this,"onToast",null);T(this,"mesh");T(this,"eyeL");T(this,"eyeR");T(this,"headPos",new x);T(this,"headVel",new x);T(this,"trail",[]);T(this,"paneT",new Float32Array(Xi));T(this,"paneAngle",new Float32Array(Xi));T(this,"paneSize",new Float32Array(Xi));T(this,"claimed",new Set);T(this,"move",null);T(this,"nextMoveAt",6);T(this,"time",0);T(this,"rng",Wi(777));T(this,"hunting",!1);T(this,"roamTarget",new x);T(this,"roamPickAt",0);T(this,"fallFrom",[]);T(this,"fallQuat",[]);T(this,"fallQuatTo",[]);T(this,"fallTo",[]);T(this,"wasPhase","whole");T(this,"homePos",[]);T(this,"homeQuat",[]);let e=Me[0],t=e.dir.clone().addScaledVector(e.east,oi(250)).normalize();Ft(t,"surface",this.headPos),this.headPos.addScaledVector(t,55),this.headVel.copy(e.north).multiplyScalar(24);for(let a=0;a<180;a++){let l=this.headPos.clone().addScaledVector(e.north,-a*1.2).addScaledVector(e.east,Math.sin(a*.05)*6),c=l.clone().normalize(),h=bt(c,"surface");l.copy(c).multiplyScalar(h+55-Math.min(20,a*.1)),this.trail.push({pos:l,up:c.clone()})}let i=Wi(90210);for(let a=0;a<Xi;a++)this.paneT[a]=a/(Xi-1),this.paneAngle[a]=a*2.399963,this.paneSize[a]=(.8+i()*.45)*(this.paneT[a]<.03?1.4:1),this.homePos.push(new x),this.homeQuat.push(new ye),this.fallFrom.push(new x),this.fallQuat.push(new ye),this.fallQuatTo.push(new ye),this.fallTo.push(new x);let s=new Fe({metalness:1,roughness:.08,envMapIntensity:1.7,flatShading:!0});this.mesh=new At(uT(),s,Xi),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Hr);let r=[new I(14673650),new I(10325968),new I(12574946),new I(13225694)];for(let a=0;a<Xi;a++)this.mesh.setColorAt(a,r[Math.floor(i()*r.length)]);this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.group.add(this.mesh);let o=new rt({color:11693055});this.eyeL=new ce(new Ut(.55,10,8),o),this.eyeR=new ce(new Ut(.55,10,8),o),this.group.add(this.eyeL,this.eyeR),this.pickRoamTarget()}get active(){return this.brain.phase(this.time)==="whole"}getStrikePoint(e){e.copy(this.headPos)}onStrike(e){let t=this.brain.recordStrike(this.time);return t==="shattered"&&(this.beginShatter(),this.onToast?.("THE MIRROR WYRM SHATTERS")),t!=="ignored"}pickRoamTarget(){let e=Me[0],t=this.rng()*Math.PI*2,i=e.dir.clone().addScaledVector(e.east,Math.cos(t)*oi(375)).addScaledVector(e.north,Math.sin(t)*oi(375)).normalize();Ft(i,"surface",this.roamTarget),this.roamTarget.addScaledVector(i,45+this.rng()*30),this.roamPickAt=this.time+20+this.rng()*15}beginShatter(){let e=new x(0,1,0);for(let t=0;t<Xi;t++){this.fallFrom[t].copy(this.homePos[t]),this.fallQuat[t].copy(this.homeQuat[t]);let i=this.homePos[t].clone().normalize();Ft(i,"surface",this.fallTo[t]),this.fallTo[t].addScaledVector(i,.5),this.fallQuatTo[t].setFromUnitVectors(e,i).multiply(new ye().setFromAxisAngle(e,t*2.399963%(Math.PI*2)))}this.move=null,this.claimed.clear()}radiusAt(e){let t=Math.min(1,.1+e*1.05);return .5+7*Math.pow(Math.sin(Math.PI*t),.75)}computeHomes(){let e=[0];for(let c=1;c<this.trail.length;c++)e.push(e[c-1]+this.trail[c].pos.distanceTo(this.trail[c-1].pos));let t=e[e.length-1],i=0,s=new x,r=new x,o=new x,a=new x,l=new he;for(let c=0;c<Xi;c++){let h=Math.min(this.paneT[c]*hT,t-.01);for(;i<e.length-2&&e[i+1]<h;)i++;let u=Math.max(.001,e[i+1]-e[i]),d=(h-e[i])/u,p=this.trail[i],g=this.trail[Math.min(i+1,this.trail.length-1)];s.lerpVectors(p.pos,g.pos,d),r.subVectors(p.pos,g.pos).normalize();let v=ht.lerpVectors(p.up,g.up,d).normalize().clone();o.crossVectors(v,r).normalize();let f=Math.sin(this.time*1.35-h*.105)*(1.1+this.paneT[c]*3.6);s.addScaledVector(o,f);let m=this.radiusAt(this.paneT[c]),E=this.paneAngle[c]+this.time*.05;a.copy(o).multiplyScalar(Math.cos(E)).addScaledVector(v,Math.sin(E)),this.homePos[c].copy(s).addScaledVector(a,m);let _=r.clone(),y=a.clone(),R=new x().crossVectors(y,_).normalize();y.crossVectors(_,R).normalize(),l.makeBasis(R,y,_),this.homeQuat[c].setFromRotationMatrix(l)}}writeHome(e){Dl.setScalar(this.paneSize[e]),Hl.compose(this.homePos[e],this.homeQuat[e],Dl),this.mesh.setMatrixAt(e,Hl)}writePane(e,t,i,s=1){Dl.setScalar(this.paneSize[e]*s),Hl.compose(t,i,Dl),this.mesh.setMatrixAt(e,Hl)}hitPlayer(e,t,i=18){if(!e.tryHit())return;ht.copy(e.pos).sub(t);let s=fn.copy(e.pos).normalize();ht.addScaledVector(s,-ht.dot(s)*.5),ht.lengthSq()<.01&&ht.copy(s),ht.normalize().addScaledVector(s,.3),e.applyKnockback(ht,i)}update(e,t){this.time+=e;let i=this.time,s=this.brain.phase(i);s==="whole"&&this.wasPhase!=="whole"&&(this.brain.finishReform(i),this.onToast?.("THE GLASS FLIES BACK TOGETHER")),this.wasPhase=s;let r=Me[0].dir.clone().multiplyScalar(bt(Me[0].dir,"surface")+13),o=this.headPos.distanceTo(t.pos),a=t.pos.distanceTo(r);this.hunting=s==="whole"&&o<260&&a>80&&t.layer==="surface";let l,c=26;if(this.hunting){c=35;let p=i*.22,g=ht.copy(t.pos).normalize().clone(),v=fn.crossVectors(g,this.headVel.clone().normalize()).normalize().clone();l=t.pos.clone().addScaledVector(v,Math.cos(p)*78).addScaledVector(g,14+Math.sin(i*.4)*10)}else(i>this.roamPickAt||this.headPos.distanceTo(this.roamTarget)<70)&&this.pickRoamTarget(),l=this.roamTarget;if(s==="whole"){let p=ht.copy(l).sub(this.headPos).normalize().multiplyScalar(c),g=1-Math.exp(-e*(this.hunting?.55:.35));this.headVel.lerp(p,g);let v=fn.copy(this.headPos).normalize(),f=this.headPos.length()-bt(v,"surface");f<26&&this.headVel.addScaledVector(v,(26-f)*e*6),f>140&&this.headVel.addScaledVector(v,-(f-140)*e*4),this.headPos.addScaledVector(this.headVel,e),this.trail[0].pos.distanceTo(this.headPos)>1.2&&(this.trail.unshift({pos:this.headPos.clone(),up:this.headPos.clone().normalize()}),this.trail.length>190&&this.trail.pop())}if(this.computeHomes(),this.hunting&&!this.move&&i>this.nextMoveAt&&s==="whole"){let p=this.brain.pickMove(i);this.startMove(p,t)}if(this.move&&this.updateMove(e,t),s==="down"||s==="reforming"){let p=this.brain.downAtValue(),g=i-p;for(let v=0;v<Xi;v++)if(s==="down"){let f=Math.min(1,Math.max(0,(g-v%12*.05)/.9)),m=1-Math.pow(1-f,3);ht.lerpVectors(this.fallFrom[v],this.fallTo[v],m),Ll.copy(this.fallQuat[v]).slerp(this.fallQuatTo[v],m),this.writePane(v,ht,Ll)}else{let f=Math.min(1,(i-(p+Rd))/Ff),m=f*f*(3-2*f);ht.lerpVectors(this.fallTo[v],this.homePos[v],m),Ll.copy(this.fallQuatTo[v]).slerp(this.homeQuat[v],m),this.writePane(v,ht,Ll)}}else for(let p=0;p<Xi;p++)this.claimed.has(p)||this.writeHome(p);this.mesh.instanceMatrix.needsUpdate=!0;let h=ht.copy(this.headVel).normalize(),u=fn.copy(this.headPos).normalize(),d=Il.crossVectors(u,h).normalize();for(let[p,g]of[[this.eyeL,-1],[this.eyeR,1]])p.position.copy(this.headPos).addScaledVector(h,4.2).addScaledVector(d,g*1.7).addScaledVector(u,1.3),p.visible=s==="whole"}startMove(e,t){let i=[],s=o=>{for(let a=0;a<Xi;a++)o(this.paneT[a],a)&&i.push(a)};e==="lances"&&s(o=>o>.01&&o<.1&&Math.random()<.5),e==="wheels"&&s(o=>o>.78),e==="dragonflies"&&s((o,a)=>o>.3&&o<.6&&a%13===0),e==="cage"&&s((o,a)=>a%7<3),(e==="bird"||e==="sword")&&s(()=>!0);let r={lances:6,wheels:6.5,dragonflies:7,cage:6.2,bird:9,sword:9}[e];this.move={name:e,t:0,dur:r,panes:i.slice(0,e==="lances"?14:e==="wheels"?66:e==="dragonflies"?20:void 0),targets:[],froms:[],hitDone:[],centre:this.headPos.clone(),angle:0};for(let o of this.move.panes)this.claimed.add(o);(e==="bird"||e==="sword")&&this.move.centre.copy(t.pos)}releaseMove(){if(this.move){for(let e of this.move.panes)this.claimed.delete(e);this.move=null,this.nextMoveAt=this.time+3.5+this.rng()*3}}updateMove(e,t){var o;let i=this.move;i.t+=e;let s=i.t;if(s>=i.dur){this.releaseMove();return}let r=ht.copy(t.pos).normalize().clone();if(i.name==="lances"){let a=fn.copy(this.headVel).normalize().clone(),l=Il.copy(this.headPos).normalize().clone(),c=new x().crossVectors(l,a).normalize();i.panes.forEach((h,u)=>{let d=1.1+u*.26;if(s<d){let p=(u/Math.max(1,i.panes.length-1)-.5)*1.9,g=this.headPos.clone().addScaledVector(l,11+Math.sin(u*2.3)*2).addScaledVector(c,Math.sin(p)*13).addScaledVector(a,Math.cos(p)*4-2),v=Math.min(1,s/.9);ht.lerpVectors(this.homePos[h],g,v*v),this.writePane(h,ht,this.homeQuat[h]),i.targets.length<=u&&(i.targets.push(new x),i.hitDone.push(!1))}else if(s<d+.5){if(i.targets[u].lengthSq()===0){let g=t.pos.clone().normalize();Ft(g,"surface",i.targets[u]),i.targets[u].addScaledVector(g,.6),i.froms[u]=this.homePos[h].clone(),i.hitDone[u]=!1,i.targets[u+100]=t.pos.clone()}let p=(s-d)/.5;ht.lerpVectors(i.froms[u],i.targets[u],p*p),this.writePane(h,ht,this.homeQuat[h]),p>=.98&&!i.hitDone[u]&&(i.hitDone[u]=!0,t.pos.distanceTo(i.targets[u+100])<14&&this.hitPlayer(t,i.targets[u],16))}else if(s<d+1.6)this.writePane(h,i.targets[u],this.homeQuat[h]);else{let p=Math.min(1,(s-d-1.6)/.9);ht.lerpVectors(i.targets[u],this.homePos[h],p*p*(3-2*p)),this.writePane(h,ht,this.homeQuat[h])}});return}if(i.name==="wheels"){[0,1,2].map(l=>i.panes.filter((c,h)=>h%3===l)).forEach((l,c)=>{var f;let h=Math.min(1,Math.max(0,(s-c*.5)/5.2)),u=Math.sin(h*Math.PI),d=this.homePos[i.panes[c]]??this.headPos,p=(f=i.targets)[c]??(f[c]=t.pos.clone()),g=d.clone().lerp(p,u).addScaledVector(r,Math.sin(h*Math.PI*2)*3+2);h>.4&&h<.6&&!i.hitDone[c]&&g.distanceTo(t.pos)<10&&(this.hitPlayer(t,g,17),i.hitDone[c]=!0);let v=s*3.2+c*2.1;l.forEach((m,E)=>{let _=E/l.length*Math.PI*2+v,y=new x(Math.cos(_)*8.5,Math.sin(_)*8.5,0),R=new ye().setFromUnitVectors(new x(0,0,1),fn.copy(p).sub(d).normalize());y.applyQuaternion(R),ht.copy(g).add(y);let b=Math.max(0,(s-(i.dur-1.2))/1.2);ht.lerp(this.homePos[m],b*b),this.writePane(m,ht,this.homeQuat[m])})});return}if(i.name==="dragonflies"){i.panes.forEach((a,l)=>{let c=l/i.panes.length*Math.PI*2+s*.9,h=t.pos.clone().addScaledVector(r,3+Math.sin(s*1.7+l*2)*2.5).add(fn.set(Math.cos(c)*8,0,Math.sin(c)*8).applyQuaternion(new ye().setFromUnitVectors(new x(0,1,0),r))),u=1.2+l*.24,d=h;if(s>u&&s<u+.55){let g=Math.sin((s-u)/.55*Math.PI);d=h.clone().lerp(t.pos,g*.82),g>.9&&!i.hitDone[l]&&(i.hitDone[l]=!0,d.distanceTo(t.pos)<4.5&&this.hitPlayer(t,d,15))}let p=Math.max(0,(s-(i.dur-1.1))/1.1);d.lerp(this.homePos[a],p*p),this.writePane(a,d,this.homeQuat[a])});return}if(i.name==="cage"){let a=(o=i.targets)[0]??(o[0]=t.pos.clone()),l=Math.min(1,s/1.4),c=s<2.4?0:Math.min(1,(s-2.4)/1),h=s<4.2?0:Math.min(1,(s-4.2)/.5),u=(10-c*4)*(1+h*1.6);s>=3.4&&s<3.6&&!i.hitDone[0]&&(i.hitDone[0]=!0,t.pos.distanceTo(a)<7.5&&this.hitPlayer(t,a,22));let d=Math.PI*(3-Math.sqrt(5));i.panes.forEach((p,g)=>{let v=1-g/Math.max(1,i.panes.length-1)*2,f=Math.sqrt(Math.max(0,1-v*v)),m=d*g,E=new x(Math.cos(m)*f,v,Math.sin(m)*f).multiplyScalar(u).add(a),_=Math.max(0,(s-(i.dur-1.3))/1.3);ht.lerpVectors(this.homePos[p],E,Math.min(1,l+_*0)),ht.lerp(this.homePos[p],_*_),this.writePane(p,ht,this.homeQuat[p])});return}if(i.name==="bird"||i.name==="sword"){let a=i.name==="bird",l=s*.45,c,h;if(s<4.2){let p=fn.crossVectors(r,new x(1,0,0)).normalize();p.lengthSq()<.1&&p.set(1,0,0),c=t.pos.clone().addScaledVector(p,Math.cos(l)*68).addScaledVector(r,16+Math.sin(s*.8)*6).add(Il.set(Math.sin(l)*68,0,0).applyQuaternion(new ye().setFromUnitVectors(new x(0,1,0),r))),h=new ye().setFromUnitVectors(new x(0,1,0),r)}else if(s<5.6){let p=(s-4.2)/1.4;c=i.centre.clone().lerp(t.pos,p*.35+.15),i.centre.lerp(t.pos,1-Math.exp(-e*1.4)),c.copy(i.centre),h=new ye().setFromUnitVectors(new x(0,1,0),r),!i.hitDone[0]&&c.distanceTo(t.pos)<(a?9:7)&&(i.hitDone[0]=!0,this.hitPlayer(t,c,20))}else c=i.centre.clone().addScaledVector(r,(s-5.6)*12),h=new ye().setFromUnitVectors(new x(0,1,0),r);let u=Math.min(1,s/1.3),d=Math.max(0,(s-(i.dur-1.6))/1.6);i.panes.forEach(p=>{let g=this.paneT[p],v;if(a)if(g<.14)v=new x(0,0,16-g*130);else{let f=(g-.14)/.86,m=p%2===0?1:-1;v=new x(m*(3+f*42),3.5*Math.sin(f*Math.PI*.55)-f*5,8-f*15)}else{let f=g;v=new x(Math.sin(p*12.9898)*.9,Math.cos(p*78.233)*.5,-50+f*100)}if(v.applyQuaternion(h).add(c),ht.lerpVectors(this.homePos[p],v,u),!a&&s>5.6&&s<6.8){let f=ht.clone().normalize(),m=new x;Ft(f,"surface",m),m.addScaledVector(f,.6).addScaledVector(Il.set(Math.sin(p*12.9898),0,Math.cos(p*78.233)),2.5);let E=Math.min(1,(s-5.6)/.55);ht.lerp(m,E*E)}ht.lerp(this.homePos[p],d*d),this.writePane(p,ht,this.homeQuat[p])});return}}};var kn=.016666666666666666,Fl=.05,Nl=class{constructor(e={}){T(this,"n");T(this,"size");T(this,"h");T(this,"v");T(this,"lap");T(this,"keep");T(this,"k");T(this,"acc",0);T(this,"calm",0);T(this,"live",!1);T(this,"emitters",[]);T(this,"seed",20261211);T(this,"version",0);this.n=e.n??128,this.size=e.size??12;let t=this.n,i=this.size/t,s=e.speed??1.4;this.k=(s*kn/i)**2,this.h=new Float32Array(t*t),this.v=new Float32Array(t*t),this.lap=new Float32Array(t*t),this.keep=new Float32Array(t*t);let r=e.damping??.992,o=this.size/2;for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(l+.5)*i-o,h=(a+.5)*i-o,u=Math.hypot(c,h)/o,d=Math.min(1,Math.max(0,(u-.78)/.2));this.keep[a*t+l]=r*(1-.16*d*d)}}get active(){return this.live}disturb(e,t,i,s){let r=this.n,o=this.size/r,a=this.size/2,l=(e+a)/o-.5,c=(t+a)/o-.5,h=Math.max(1,s/o),u=Math.max(1,Math.floor(l-h*2)),d=Math.min(r-2,Math.ceil(l+h*2)),p=Math.max(1,Math.floor(c-h*2)),g=Math.min(r-2,Math.ceil(c+h*2));if(u>d||p>g)return;let v=1/(h*h);for(let f=p;f<=g;f++)for(let m=u;m<=d;m++){let E=((m-l)**2+(f-c)**2)*v;E>4||(this.v[f*r+m]-=i*Math.exp(-E*1.5))}this.live=!0,this.calm=0}drop(e,t,i,s=.14){this.emitters.length>48&&this.emitters.shift(),this.seed=this.seed*16807%2147483647;let r=3.8+this.seed/2147483647*1.4;this.emitters.push({x:e,z:t,amp:i,radius:s,freq:r,age:0,life:3/r,phase:0}),this.live=!0,this.calm=0}step(e){if(!this.live)return this.acc=0,0;this.acc=Math.min(this.acc+e,kn*3);let t=0;for(;this.acc>=kn;)this.acc-=kn,this.tick(),t++;return t&&this.version++,t}tick(){for(let l=this.emitters.length-1;l>=0;l--){let c=this.emitters[l],h=Math.sin(Math.PI*Math.min(1,c.age/c.life)),u=h*h;this.disturb(c.x,c.z,c.amp*u*Math.sin(c.phase),c.radius),c.phase+=Math.PI*2*c.freq*kn,c.age+=kn,c.age>c.life&&this.emitters.splice(l,1)}let e=this.n,t=this.h,i=this.v,s=this.lap,r=this.keep,o=this.k,a=0;for(let l=1;l<e-1;l++){let c=l*e;for(let h=1;h<e-1;h++){let u=c+h,d=t[u-1]+t[u+1]+t[u-e]+t[u+e]-4*t[u];s[u]=d;let p=(i[u]+o*d-.04*t[u])*r[u];i[u]=p;let g=p<0?-p:p;g>a&&(a=g)}}for(let l=1;l<e-1;l++){let c=l*e;for(let h=1;h<e-1;h++){let u=c+h,d=t[u]+i[u]+.004*s[u];d>Fl?d=Fl:d<-Fl&&(d=-Fl),t[u]=d}}a<1e-5&&this.emitters.length===0?(this.calm+=kn,this.calm>1&&(t.fill(0),i.fill(0),this.live=!1)):this.calm=0}peak(){let e=0;for(let t=0;t<this.h.length;t++){let i=Math.abs(this.h[t]);i>e&&(e=i)}return e}},Nf=new Float32Array(1),dT=new Uint32Array(Nf.buffer);function pT(n){Nf[0]=n;let e=dT[0],t=e>>>16&32768,i=(e>>>23&255)-112;return i<=0?t:i>=31?t|31743:t|i<<10|e>>>13&1023}function kf(n,e){for(let t=0;t<n.length;t++)e[t]=pT(n[t])}var mT=["puddle","horse","bird","whale","cat"],fT=`
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,gT=`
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
  uniform sampler2D uRipple;
  uniform vec2 uRipRot;
  uniform float uRipHalf, uRipOn;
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
    float ring = sin(rr * 4.5 - uTime * 1.4) * 0.004 * (1.0 - smoothstep(0.0, uPoolR, rr)) * (1.0 - uRipOn);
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
    // A slow living wobble on the ink \u2014 kept small on the pool, where the
    // real ripples do the moving.
    d += (vnoise(p * 2.2 + vec3(0.0, uTime * 0.6, 0.0)) - 0.5) * 0.022 * mix(0.15, 1.0, smoothstep(0.3, 1.0, p.y));
    // Real ripples (creatures/ripples.ts): the wave field lifts the ink
    // near the ground. It lives in the pool's frame, not the turning one.
    if (uRipOn > 0.5 && p.y < 0.85) {
      vec2 g = vec2(uRipRot.x * p.x + uRipRot.y * p.z, -uRipRot.y * p.x + uRipRot.x * p.z);
      float rip = texture(uRipple, g / (2.0 * uRipHalf) + 0.5).r;
      d -= rip * (1.0 - smoothstep(0.25, 0.8, p.y));
    }
    return d;
  }
  vec3 normalAt(vec3 p) {
    const vec2 k = vec2(1.0, -1.0);
    float e = 0.018;
    return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) + k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e));
  }
  // A field of small stars for the ink to mirror: on a calm pool they sit
  // still; ripples make them shiver and smear, which is how ripples read on
  // dark water at night.
  float starsIn(vec3 dir) {
    if (dir.y < 0.02) return 0.0;
    vec3 q = dir * 90.0;
    vec3 c = floor(q), f = fract(q);
    float h = hash(c);
    if (h < 0.9) return 0.0;
    vec3 sp = 0.2 + 0.6 * vec3(hash(c + 1.37), hash(c + 2.71), hash(c + 5.13));
    float dd = length(f - sp);
    return (1.0 - smoothstep(0.03, 0.11, dd)) * (h - 0.9) * 10.0 * smoothstep(0.02, 0.12, dir.y);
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
    // The sky as a lacquer mirror sees it: dark overhead, a bright band of
    // horizon glow just above the skyline, dark ground below. The band is
    // what makes ripples read: every small tilt swings it in or out.
    float band = exp(-pow((r.y - 0.06) / 0.1, 2.0));
    vec3 env = mix(uSkyTop * 0.55, uSkyHor * 1.7, band);
    env *= mix(0.12, 1.0, smoothstep(-0.12, 0.0, r.y));
    float fres = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
    float rl = max(dot(r, uLight), 0.0);
    float spec = pow(rl, 220.0) * 5.0 + pow(rl, 28.0) * 0.22;
    vec3 col = vec3(0.010, 0.010, 0.016) * (0.3 + ndl);
    col += env * (0.07 + fres * 0.95);
    col += vec3(0.85, 0.8, 1.0) * starsIn(r) * (0.2 + fres) * 0.9;
    // Ripple crests catch a little of the horizon glow and troughs go a shade
    // darker: the waves are simulated; this just lets them read on black ink.
    if (uRipOn > 0.5 && p.y < 0.85) {
      vec2 gq = vec2(uRipRot.x * p.x + uRipRot.y * p.z, -uRipRot.y * p.x + uRipRot.x * p.z);
      float rq = texture(uRipple, gq / (2.0 * uRipHalf) + 0.5).r * (1.0 - smoothstep(0.25, 0.8, p.y));
      col += uSkyHor * (smoothstep(0.0, 0.009, rq) * 1.1 - smoothstep(0.0, 0.009, -rq) * 0.12) * (0.35 + fres);
    }
    col += uLightCol * spec;
    // The faint green sheen of the lacquer, kept off flat-up ink so the pool
    // stays a dark mirror (where ripples show).
    col += vec3(0.13, 0.22, 0.19) * pow(1.0 - nv, 3.0) * 0.3 * (1.0 - 0.8 * smoothstep(0.6, 0.95, n.y));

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
  }`;async function zf(n="models/shapeshifter/ink/ink-sdf.bin.gz"){let e=await fetch(n);if(!e.ok)return null;let t=new Uint8Array(await e.arrayBuffer());if(t[0]===31&&t[1]===139){let l=globalThis.DecompressionStream;if(!l)return null;let c=new Blob([t]).stream().pipeThrough(new l("gzip"));t=new Uint8Array(await new Response(c).arrayBuffer())}if(String.fromCharCode(t[0],t[1],t[2],t[3])!=="INK1")return null;let s=new DataView(t.buffer,t.byteOffset).getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+s))),o=8+s,a=new Map;for(let l of mT){let c=r.forms[l];if(!c)return null;let h=t.slice(o+c.offset,o+c.offset+c.bytes),[u,d,p]=c.dims,g=new mo(h,u,d,p);g.format=cd,g.type=of,g.minFilter=g.magFilter=ld,g.wrapS=g.wrapT=g.wrapR=ad,g.unpackAlignment=1,g.generateMipmaps=!1,g.needsUpdate=!0;let v={name:l,tex:g,data:h,dims:[u,d,p],voxel:c.voxel,range:c.range,top:c.top,ext:Math.max(...[c.bmin[0],c.bmax[0]].flatMap(f=>[c.bmin[2],c.bmax[2]].map(m=>Math.hypot(f,m)))),origin:new x(c.origin[0]-c.voxel/2,c.origin[1]-c.voxel/2,c.origin[2]-c.voxel/2),size:new x(u*c.voxel,d*c.voxel,p*c.voxel),eyes:c.eyes.map(f=>new at(f[0],f[1],f[2],f[3])),drips:[]};v.drips=ET(v,40),a.set(l,v)}return a}function vT(n,e,t,i){let[s,r,o]=n.dims,a=Math.round((e-n.origin.x)/n.voxel-.5),l=Math.round((t-n.origin.y)/n.voxel-.5),c=Math.round((i-n.origin.z)/n.voxel-.5);return a<0||l<0||c<0||a>=s||l>=r||c>=o?n.range:(n.data[(c*r+l)*s+a]/255*2-1)*n.range}function ET(n,e){let t=4242+n.dims[0],i=()=>(t=t*16807%2147483647,t/2147483647),s=[];for(let r=0;r<4e4&&s.length<e;r++){let o=n.origin.x+i()*n.size.x,a=n.origin.y+i()*n.size.y,l=n.origin.z+i()*n.size.z;a<n.top*.35||Math.abs(vT(n,o,a,l))<n.voxel*.8&&s.push(new x(o,a,l))}return s}var zo={gather:.55,melt:1.7,rise:1.9,settle:.9},Of=zo.gather+zo.melt+zo.rise+zo.settle,gn=n=>n<=0?0:n>=1?1:n*n*(3-2*n),kl=class{constructor(e){T(this,"grids",e);T(this,"mesh");T(this,"mat");T(this,"current","puddle");T(this,"next",null);T(this,"t",0);T(this,"time",0);T(this,"drips",[]);T(this,"ripples",new Nl);T(this,"ripTex");T(this,"ripHalf");T(this,"ripVersion",-1);T(this,"settled",!1);T(this,"yawC",1);T(this,"yawS",0);T(this,"rnd",(()=>{let e=9137;return()=>(e=e*16807%2147483647,e/2147483647)})());T(this,"_inv",new he);T(this,"unit");T(this,"_lo",new x);T(this,"_hi",new x);T(this,"_v3",new x);T(this,"onFormReached",null);let t=new _i(1,1,1);this.unit=Float32Array.from(t.getAttribute("position").array);let i=new x(-3,-.5,-3),s=new x(3,1,3),r=e.get("puddle");this.mat=new lt({vertexShader:fT,fragmentShader:gT,side:Lr,uniforms:{uTexA:{value:r.tex},uTexB:{value:r.tex},uOrgA:{value:r.origin.clone()},uSizA:{value:r.size.clone()},uOrgB:{value:r.origin.clone()},uSizB:{value:r.size.clone()},uRngA:{value:r.range},uRngB:{value:r.range},uTopA:{value:r.top},uTopB:{value:r.top},uExtA:{value:r.ext},uExtB:{value:r.ext},uMelt:{value:0},uRise:{value:0},uHasB:{value:0},uBlob:{value:0},uShiver:{value:0},uSettle:{value:0},uTime:{value:0},uThick:{value:.07},uPoolR:{value:2.4},uSway:{value:.012},uDrips:{value:Array.from({length:8},()=>new at(0,0,0,0))},uEyes:{value:Array.from({length:4},()=>new at(0,0,0,0))},uEyeA:{value:1},uEyeB:{value:0},uCam:{value:new x},uPMV:{value:new he},uBoxMin:{value:i.clone()},uBoxMax:{value:s.clone()},uLight:{value:new x(0,1,0)},uLightCol:{value:new I(12890352)},uSkyTop:{value:new I(1709112)},uSkyHor:{value:new I(8021192)},uEyeCol:{value:new I(9067775)},uFogCol:{value:new I(2761040)},uFogDensity:{value:18e-5},uSteps:{value:80},uRipple:{value:null},uRipRot:{value:new se(1,0)},uRipHalf:{value:this.ripples.size/2},uRipOn:{value:0}}});let o=this.ripples.n;this.ripHalf=new Uint16Array(o*o),this.ripTex=new Hn(this.ripHalf,o,o,cd,af),this.ripTex.minFilter=this.ripTex.magFilter=ld,this.ripTex.wrapS=this.ripTex.wrapT=ad,this.ripTex.generateMipmaps=!1,this.ripTex.needsUpdate=!0,this.mat.uniforms.uRipple.value=this.ripTex,this.mesh=new ce(t,this.mat),this.mesh.name="living-ink",this.mesh.onBeforeRender=(a,l,c)=>{let h=this.mat.uniforms;h.uPMV.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(this.mesh.matrixWorld),this._inv.copy(this.mesh.matrixWorld).invert(),h.uCam.value.setFromMatrixPosition(c.matrixWorld).applyMatrix4(this._inv)},this.mesh.renderOrder=1,this.setForm("puddle")}get form(){return this.current}get changing(){return this.next!==null}static get changeSeconds(){return Of}setQuality(e){this.mat.uniforms.uSteps.value=e==="high"?80:e==="medium"?56:44}bind(e,t){let i=this.grids.get(t),s=this.mat.uniforms;s[`uTex${e}`].value=i.tex,s[`uOrg${e}`].value.copy(i.origin),s[`uSiz${e}`].value.copy(i.size),s[`uRng${e}`].value=i.range,s[`uTop${e}`].value=i.top,s[`uExt${e}`].value=i.ext;let r=s.uEyes.value,o=e==="A"?0:2;for(let a=0;a<2;a++){let l=i.eyes[a];l?r[o+a].copy(l):r[o+a].set(0,0,0,0)}}setForm(e){this.current=e,this.next=null,this.bind("A",e);let t=this.mat.uniforms;t.uMelt.value=0,t.uRise.value=0,t.uHasB.value=0,t.uBlob.value=0,t.uShiver.value=0,t.uSettle.value=0,t.uEyeA.value=1,t.uEyeB.value=0,t.uPoolR.value=e==="puddle"?2:2.4;for(let i of this.drips)i.life=0;this.fitBox()}change(e){e!==this.next&&(this.next&&this.setForm(this.next),e!==this.current&&(this.next=e,this.t=0,this.settled=!1,this.bind("B",e),this.fitBox()))}dropLocal(e,t,i,s){this.ripples.drop(this.yawC*e+this.yawS*t,-this.yawS*e+this.yawC*t,i,s)}pushLocal(e,t,i,s){this.ripples.disturb(this.yawC*e+this.yawS*t,-this.yawS*e+this.yawC*t,i,s)}fitBox(){let e=this.grids.get(this.current),t=this.next?this.grids.get(this.next):null,i=this._lo,s=this._hi,r=t?4.4:this.current==="puddle"?2.3:2.7;i.set(-r,-.45,-r),s.set(r,t?3.2:.3,r);let o=t?1.85:1,a=t?.9:0;i.x=Math.min(i.x,e.origin.x*o-a),s.x=Math.max(s.x,(e.origin.x+e.size.x)*o+a),i.z=Math.min(i.z,e.origin.z*o-a),s.z=Math.max(s.z,(e.origin.z+e.size.z)*o+a),i.y=Math.min(i.y,e.origin.y),s.y=Math.max(s.y,e.origin.y+e.size.y),t&&(i.min(t.origin),s.max(this._v3.copy(t.origin).add(t.size))),i.addScalar(-.35),s.addScalar(.35),i.y=Math.max(i.y,-.6);let l=this.mat.uniforms;l.uBoxMin.value.copy(i),l.uBoxMax.value.copy(s);let c=this.mesh.geometry.getAttribute("position"),h=c.array;for(let u=0;u<h.length;u+=3)h[u]=(i.x+s.x)/2+this.unit[u]*(s.x-i.x),h[u+1]=(i.y+s.y)/2+this.unit[u+1]*(s.y-i.y),h[u+2]=(i.z+s.z)/2+this.unit[u+2]*(s.z-i.z);c.needsUpdate=!0,this.mesh.geometry.computeBoundingSphere(),this.mesh.geometry.computeBoundingBox()}spawnDrip(e,t){let i=this.drips.length<8?null:this.drips.find(a=>a.life<=0);if(!i&&this.drips.length>=8)return;let s=e.drips;if(!s.length)return;let r=s[Math.floor(this.rnd()*s.length)],o=i??{pos:new x,vel:new x,r:0,life:0,landed:!1};o.pos.set(r.x,r.y/t,r.z),o.landed=!1,o.vel.set((this.rnd()-.5)*1.2,-.4-this.rnd()*.8,(this.rnd()-.5)*1.2),o.r=.1+this.rnd()*.12,o.life=1,i||this.drips.push(o)}update(e,t,i,s,r={}){this.time+=e;let o=this.mesh.parent?this.mesh.parent.rotation.y:0;this.yawC=Math.cos(o),this.yawS=Math.sin(o);let a=this.mat.uniforms;a.uTime.value=this.time,this.mesh.updateWorldMatrix(!0,!1),this._inv.copy(this.mesh.matrixWorld).invert(),a.uCam.value.copy(t).applyMatrix4(this._inv),a.uLight.value.copy(i).transformDirection(this._inv),a.uSkyTop.value.copy(s.top),a.uSkyHor.value.copy(s.hor),a.uFogCol.value.copy(s.fog),a.uLightCol.value.copy(s.light),a.uFogDensity.value=s.fogDensity;let l=1;if(this.next){this.t+=e;let{gather:p,melt:g,rise:v,settle:f}=zo,m=this.t,E=this.current==="puddle",_=this.next==="puddle";a.uShiver.value=gn(m/p)*(1-gn((m-p)/.4));let y=gn((m-p)/g);a.uMelt.value=E?Math.min(1,y*1.3):y,l=1+y*1.5,a.uEyeA.value=1-gn((m-p)/(g*.35));let R=p+g*.8,b=gn((m-R)/v);a.uHasB.value=m>R-.05?1:0,a.uRise.value=b,a.uEyeB.value=gn((m-R-v*.7)/(v*.3));let A=gn((m-p-g*.35)/(g*.6)),P=gn((m-R)/(v*.85));a.uBlob.value=(_||E?.75:1)*A*(1-P);let w=(E?2:2.4)+((_?2:2.4)-(E?2:2.4))*b;a.uPoolR.value=w+1.5*Math.max(A*(1-P),0);let M=m-R-v;a.uSettle.value=M>0?Math.sin(M*9)*Math.exp(-M*3.5):0,!E&&m>p&&m<p+g*.85&&this.rnd()<e*9&&this.spawnDrip(this.grids.get(this.current),l);let H=Math.min(3.4,this.grids.get(this.current).ext*.45);if(y>.08&&y<.97&&this.rnd()<e*14){let F=this.rnd()*Math.PI*2,z=Math.sqrt(this.rnd())*H;this.dropLocal(Math.cos(F)*z,Math.sin(F)*z,.003+this.rnd()*.003,.12+this.rnd()*.08)}if(a.uBlob.value>.2&&this.rnd()<e*10){let F=this.rnd()*Math.PI*2,z=.6+this.rnd()*1.4;this.dropLocal(Math.cos(F)*z,Math.sin(F)*z,.003,.16)}if(b>.05&&b<.9&&this.rnd()<e*8){let F=this.rnd()*Math.PI*2,z=.5+this.rnd()*2;this.pushLocal(Math.cos(F)*z,Math.sin(F)*z,-.0012,.3)}if(M>0&&!this.settled){this.settled=!0;for(let F=0;F<16;F++){let z=F/16*Math.PI*2;this.dropLocal(Math.cos(z)*1.6,Math.sin(z)*1.6,.002,.2)}}if(m>=Of){let F=this.next;this.setForm(F),this.onFormReached?.(F)}}let c=a.uDrips.value;for(let p=0;p<8;p++){let g=this.drips[p];if(!g||g.life<=0){c[p].w=0;continue}g.vel.y-=6.5*e,g.vel.multiplyScalar(Math.exp(-e*.6)),g.pos.addScaledVector(g.vel,e),g.pos.y<.15&&(g.landed||(g.landed=!0,this.dropLocal(g.pos.x,g.pos.z,.006+g.r*.02,.1+g.r*.5)),g.pos.y=.15,g.life-=e*2.2,g.vel.set(0,0,0)),g.pos.clamp(this._lo,this._hi),c[p].set(g.pos.x,g.pos.y,g.pos.z,g.r*Math.min(1,g.life*1.5))}let h=r.camDist??0,u=a.uPoolR.value;if(h<160&&this.rnd()<e*1.2){let p=this.rnd()*Math.PI*2,g=Math.sqrt(this.rnd())*u*.9;this.ripples.drop(Math.cos(p)*g,Math.sin(p)*g,.0016+this.rnd()*.0024,.12)}let d=r.shion;if(d&&d.y<4&&d.y>-1&&Math.hypot(d.x,d.z)<(this.current==="puddle"&&!this.next?4.3:u+.6)){let g=(1-Math.max(0,d.y)/4)**2,v=Math.min(30,r.shionSpeed??0),f=g*.0012*(.6+v/20)*e*60;d.y<.7&&(f+=.004*e*60),this.ripples.disturb(d.x,d.z,f,.45+.3*g)}h<320&&this.ripples.step(e),this.ripples.version!==this.ripVersion&&(this.ripVersion=this.ripples.version,kf(this.ripples.h,this.ripHalf),this.ripTex.needsUpdate=!0),a.uRipOn.value=this.ripples.active?1:0,a.uRipRot.value.set(this.yawC,this.yawS)}};var Vs=["horse","bird","whale","cat"];function yT(n){return`models/shapeshifter/forms/${n}.glb`}function xT(n,e){return`models/shapeshifter/transitions/${n}_to_${e}.glb`}var Vf=95,Cd=140,Pd=.45,Id=.8,_T={puddle:0,horse:.75,bird:.35,whale:1,cat:1.4},Ld=n=>Math.atan2(Math.sin(n),Math.cos(n)),Vo={uMeltAmt:{value:0},uInkTime:{value:0},uToCreature:{value:new he},uFromCreature:{value:new he}},Bo=new gt({color:526350,roughness:.07,metalness:0,clearcoat:1,clearcoatRoughness:.04,sheen:.5,sheenColor:new I(3758158),envMapIntensity:1.1});Bo.onBeforeCompile=n=>{Object.assign(n.uniforms,Vo),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`)};Bo.customProgramCacheKey=()=>"ink-melt";var TT=new Fe({color:1313316,roughness:.2,emissive:6963156,emissiveIntensity:.7}),Wf=/eye|glint|pupil/i;function Bf(n,e){n.traverse(t=>{let i=t;i.isMesh&&(i.frustumCulled=e,Wf.test(i.name)?i.material=TT:i.material=Bo)})}function Gf(n,e,t){let i=[];if(n.traverse(o=>{o!==n&&e.test(o.name)&&o.parent&&!o.parent.isPivot&&i.push(o)}),!i.length)return null;let s=i[0].parent,r=new Ie;r.isPivot=!0,r.name="pivot:"+e.source,r.position.copy(t),s.add(r);for(let o of i)o.parent&&(o.parent.remove(o),o.position.sub(t),r.add(o));return r}function MT(n,e){let t=e.children[0]??e,i=(c,h,u)=>new x(c,h,u),s=(c,h)=>Gf(t,c,h),r=[],o=[],a=(c,h,u=0)=>c&&o.push(c)&&r.push((d,p,g,v)=>{let f=Math.max(-h,Math.min(h,Math.atan2(-g.z,g.x)))*v;c.rotation.y+=(f-c.rotation.y)*Math.min(1,p*3),c.rotation.z=u*Math.sin(d*.7)*v}),l=(c,h,u,d,p=0)=>c&&o.push(c)&&r.push((g,v,f,m)=>{c.rotation[h]=Math.sin(g*d+p)*u*m});switch(n){case"horse":a(s(/^(Head|Ear-?1|Eye\w*|Muzzle|Nostril-?1)$/,i(2.76,3.42,0)),.45,.05),l(s(/^Tail\d$/,i(-2.1,2.15,0)),"y",.22,1.3),l(s(/^WingL/,i(.97,2.45,-.2)),"x",.07,.8),l(s(/^WingR/,i(.97,2.45,.2)),"x",-.07,.8),l(s(/^Mane\d$/,i(2.2,2.9,0)),"z",.03,1.7);break;case"bird":a(s(/^(Head|BeakUpper|BeakLower|Brow-?1|Eye\w*)$/,i(2.66,3.5,0)),.6,.08),l(s(/^WingL/,i(.2,2.95,-.25)),"x",.09,.7),l(s(/^WingR/,i(.2,2.95,.25)),"x",-.09,.7),l(s(/^TailF\d$/,i(-2.35,2.95,0)),"y",.12,1.1);break;case"whale":l(s(/^Fluke-?1$/,i(-6.7,2.85,0)),"z",.12,.9),l(s(/^PecFin-1$/,i(1.65,1.75,1.53)),"x",.1,.8),l(s(/^PecFin1$/,i(1.65,1.75,-1.53)),"x",-.1,.8),l(s(/^(Jaw|ToothL[-\w]*)$/,i(3.03,2.2,0)),"z",.04,.5);break;case"cat":a(s(/^(Head|Ear-?1|Eye\w*|Muzzle|Nose|Nostril-?1|Fang-?1|TearMark-?1|Whisker[-\w]*)$/,i(2.1,2,0)),.5,.06),l(s(/^(Tail|TailTip)$/,i(-1.92,1.45,0)),"y",.3,1.6);break;case"puddle":{t.updateMatrixWorld(!0);let c=new he().copy(t.matrixWorld).invert(),h=[];t.traverse(d=>{/^(Ripple|Bubble)\d$/.test(d.name)&&h.push(d)});let u=[];for(let d of h){let p=new Hi().setFromObject(d).getCenter(new x).applyMatrix4(c),g=Gf(t,new RegExp(`^${d.name}$`),p);g&&(o.push(g),u.push({o:g,ph:u.length*1.7,kind:d.name.startsWith("Ripple")?"ripple":"bubble"}))}r.push((d,p,g,v)=>{for(let f of u)f.kind==="ripple"?f.o.scale.setScalar(1+Math.sin(d*.9+f.ph)*.035*v):f.o.scale.setScalar(1+Math.sin(d*.7+f.ph)*.15*v)});break}}return{animate:(c,h,u,d)=>{for(let p of r)p(c,h,u,d)},reset:()=>{for(let c of o)c.rotation.set(0,0,0),c.scale.set(1,1,1)}}}function bT(n){let e=n.children[0]??n;e.updateMatrixWorld(!0);let t=new he().copy(e.matrixWorld).invert(),i=[];if(e.traverse(o=>{let a=o;if(!(!a.isMesh||Wf.test(a.name))){for(let l=a.parent;l&&l!==e;l=l.parent)if(l.isPivot)return;i.push(a)}}),i.length<2)return;let s=i.map(o=>{let a=o.geometry.clone();for(let l of Object.keys(a.attributes))l!=="position"&&l!=="normal"&&a.deleteAttribute(l);return a.applyMatrix4(new he().multiplyMatrices(t,o.matrixWorld)),a}),r=new ce(Oo(s),Bo);r.name="still-pieces";for(let o of i)o.parent?.remove(o);e.add(r)}var Ol=class n{constructor(){T(this,"group",new Ie);T(this,"idle",new Ie);T(this,"loader",new is);T(this,"forms",new Map);T(this,"transitions",new Map);T(this,"loading",new Map);T(this,"prefetchChain",Promise.resolve());T(this,"prefetched",new Set);T(this,"current","puddle");T(this,"currentObj",null);T(this,"state","dormant");T(this,"holdTimer",0);T(this,"changeElapsed",0);T(this,"changeDuration",0);T(this,"gatherTimer",0);T(this,"settleTimer",0);T(this,"pendingTo",null);T(this,"rng",Wi(1357));T(this,"time",0);T(this,"enso");T(this,"ensoMat");T(this,"ensoTarget",0);T(this,"drops",[]);T(this,"poolPos",new x);T(this,"ink",null);T(this,"mode","clips");T(this,"quality","high");T(this,"yaw",0);T(this,"side",1);T(this,"rigAmp",0);T(this,"dtFar",1/60);T(this,"dtNear",1/60);T(this,"nearTime",0);T(this,"inkTooSlow",!1);T(this,"costWatch",!0);T(this,"_look",new x);T(this,"_shionG",new x);T(this,"_prevPlayer",new x);T(this,"hasPrev",!1);T(this,"shionSpeed",0);T(this,"_m",new he);T(this,"_sky",{top:new I(1709112),hor:new I(8021192),fog:new I(2761040),fogDensity:18e-5,light:new I(12890352)});let e=Me[4];Ft(e.dir,"surface",this.poolPos),this.group.position.copy(this.poolPos),this.group.quaternion.copy(fs(e.dir,2.1)),this.group.add(this.idle),this.ensoMat=new rt({color:657938,transparent:!0,opacity:0,depthWrite:!1}),this.enso=new ce(new Us(3.6,4.35,48,1,.35,Math.PI*1.72),this.ensoMat),this.enso.rotation.x=-Math.PI/2,this.enso.position.y=.06,this.group.add(this.enso);let t=new Ut(.32,10,8);for(let i=0;i<30;i++){let s=new ce(t,Bo);s.visible=!1,this.idle.add(s),this.drops.push({mesh:s,vel:new x,state:"idle",timer:0})}}static async load(){let e=new n;await e.loadForm("puddle"),e.showForm("puddle");for(let t of Vs)e.loadForm(t);return zf().then(t=>{t&&(e.ink=new kl(t),e.ink.setQuality(e.quality),e.ink.mesh.visible=!1,e.idle.add(e.ink.mesh),e.ink.onFormReached=i=>e.inkReached(i),e.applyMode())}).catch(()=>{}),e}setQuality(e){this.quality=e,this.ink?.setQuality(e),this.applyMode()}applyMode(){let e=this.ink&&this.quality!=="low"&&!this.inkTooSlow?"ink":"clips";if(e===this.mode&&(e==="clips"||this.ink?.mesh.visible))return;let t=this.pendingTo??this.current;for(let i of this.transitions.values())i.scene.visible=!1;for(let i of this.forms.values())i.scene.visible=!1;if(this.pendingTo=null,(this.state==="changing"||this.state==="gathering"||this.state==="waiting")&&this.enterHold(t),this.mode=e,e==="ink"&&this.ink){this.ink.setForm(t),this.ink.mesh.visible=!0,this.currentObj=null;for(let i of this.drops)i.state="idle",i.mesh.visible=!1}else this.ink&&(this.ink.mesh.visible=!1),this.showForm(t),this.prefetchFrom(t);this.current=t}async loadForm(e){if(this.forms.has(e))return;let t=await this.loader.loadAsync(yT(e));Bf(t.scene,!0);let i=MT(e,t.scene);bT(t.scene),t.scene.visible=!1,this.forms.set(e,{scene:t.scene,rig:i}),this.idle.add(t.scene),e===this.current&&this.mode==="clips"&&this.state!=="changing"&&this.showForm(e)}ensureTransition(e,t){let i=`${e}_to_${t}`;return this.transitions.has(i)?Promise.resolve():(this.loading.has(i)||this.loading.set(i,(async()=>{let s=await this.loader.loadAsync(xT(e,t));Bf(s.scene,!0),s.scene.traverse(l=>{let c=l.isMesh?l.geometry:null;c&&(c.boundingSphere||c.computeBoundingSphere(),c.boundingSphere&&(c.boundingSphere.radius+=1))}),s.scene.visible=!1,this.idle.add(s.scene);let r=new hn(s.scene),o=[],a=0;for(let l of s.animations){let c=r.clipAction(l);c.setLoop(Lo,1),c.clampWhenFinished=!0,c.timeScale=.6,a=Math.max(a,l.duration/.6),o.push(c)}this.transitions.set(i,{scene:s.scene,mixer:r,actions:o,duration:a})})()),this.loading.get(i))}prefetchFrom(e){if(this.mode!=="clips"||this.prefetched.has(e))return;this.prefetched.add(e);let t=[...Vs.filter(i=>i!==e),...e!=="puddle"?["puddle"]:[]];for(let i of t)this.prefetchChain=this.prefetchChain.then(()=>this.ensureTransition(e,i)).catch(()=>{})}showForm(e){this.currentObj&&(this.currentObj.visible=!1);let t=this.forms.get(e);t&&this.mode==="clips"&&(t.rig.reset(),this.rigAmp=0,t.scene.visible=!0,this.currentObj=t.scene),this.current=e}enterHold(e){if(this.current=e,this.ensoTarget=.8,this.prefetchFrom(e),e==="puddle"){this.state="dormant";return}this.state="holding",this.holdTimer=11+this.rng()*7}inkReached(e){this.pendingTo=null,this.enterHold(e)}beginChange(e){let t=this.current;if(t!==e){if(this.pendingTo=e,this.mode==="ink"&&this.ink){this.ink.change(e),this.state="changing";return}this.state="gathering",this.gatherTimer=Pd,this.ensureTransition(t,e).catch(()=>{})}}startClip(){let e=this.current,t=this.pendingTo,i=this.transitions.get(`${e}_to_${t}`);if(!i){let s=this.loading.get(`${e}_to_${t}`);this.state="waiting",(s??Promise.reject()).then(()=>{this.state==="waiting"&&this.pendingTo===t&&this.startClip()},()=>{this.state==="waiting"&&this.pendingTo===t&&(this.showForm(t),this.pendingTo=null,this.settleTimer=Id,this.enterHold(t))});return}this.forms.get(e)?.rig.reset(),this.currentObj&&(this.currentObj.visible=!1),i.scene.visible=!0,this.currentObj=i.scene;for(let s of i.actions)s.stop(),s.reset(),s.play();this.changeElapsed=0,this.changeDuration=i.duration,this.state="changing",this.burstDrops()}burstDrops(){for(let e of this.drops){let t=this.rng()*Math.PI*2,i=1+this.rng()*3.4;e.mesh.position.set(Math.cos(t)*i*.4,.4+this.rng()*1.6,Math.sin(t)*i*.4),e.vel.set(Math.cos(t)*(2+this.rng()*3),1+this.rng()*2,Math.sin(t)*(2+this.rng()*3)),e.state="out",e.timer=0,e.mesh.visible=!0,e.mesh.scale.setScalar(.01)}}updateDrops(e){let t=new x(0,1,0);for(let i of this.drops)if(i.state!=="idle")if(i.timer+=e,i.state==="out"){i.vel.y-=7.5*e,i.mesh.position.addScaledVector(i.vel,e);let s=i.vel.length(),r=Math.min(1,i.timer/.15);i.mesh.quaternion.setFromUnitVectors(t,this._look.copy(i.vel).normalize()),i.mesh.scale.set(.8*r,(.7+s*.12)*r,.8*r),i.mesh.position.y<=.1&&(i.mesh.position.y=.1,i.state="splat",i.timer=0,i.mesh.quaternion.identity())}else if(i.state==="splat"){let s=Math.min(1,i.timer/.3);i.mesh.scale.set(.8+s*.9,.7-s*.45,.8+s*.9),s>=1&&(i.state="home",i.timer=0)}else{let s=this._look.set(0,.1,0).sub(i.mesh.position);s.y=0;let r=s.length(),o=Math.min(8.7,Math.max(2.2,r*1.4));r>.001&&i.mesh.position.addScaledVector(s.normalize(),Math.min(r,o*e));let a=Math.min(1,r/1);i.mesh.scale.set(1.7*a,.25*a,1.7*a),r<.05&&(i.state="idle",i.mesh.visible=!1)}}update(e,t,i){this.time+=e;let s=t.distanceTo(this.poolPos);this.mode==="clips"&&this.updateDrops(e),this.ensoTarget>0?(this.ensoMat.opacity=Math.min(this.ensoTarget,this.ensoMat.opacity+e*2.2),this.ensoMat.opacity>=this.ensoTarget&&(this.ensoTarget=0)):this.ensoMat.opacity>0&&(this.ensoMat.opacity=Math.max(0,this.ensoMat.opacity-e*.13)),this.group.updateMatrixWorld(!0),this._m.copy(this.group.matrixWorld).invert(),this._look.copy(t).applyMatrix4(this._m),this._shionG.copy(this._look);let r=this.hasPrev&&e>0?Math.min(60,t.distanceTo(this._prevPlayer)/e):0;if(this.shionSpeed+=(r-this.shionSpeed)*Math.min(1,e*8),this._prevPlayer.copy(t),this.hasPrev=!0,(this.state!=="dormant"||this.current!=="puddle")&&s<Cd*1.5){let c=Math.atan2(-this._look.z,this._look.x),h=_T[this.pendingTo??this.current];Math.abs(Ld(c-h*this.side-this.yaw))+.5<Math.abs(Ld(c+h*this.side-this.yaw))&&(this.side=-this.side);let u=Ld(c+h*this.side-this.yaw);this.yaw+=Math.max(-.25*e,Math.min(.25*e,u*1.6*e))}this.idle.rotation.y=this.yaw,this.idle.position.y=this.mode==="clips"&&this.current!=="puddle"?Math.sin(this.time*.9)*.08:0;let a=1,l=1;if(this.mode==="clips")if(this.state==="gathering"){let c=1-this.gatherTimer/Pd;l=1-.05*c+Math.sin(this.time*38)*.012*c,a=1+.03*c}else if(this.settleTimer>0){this.settleTimer=Math.max(0,this.settleTimer-e);let c=Id-this.settleTimer,h=Math.sin(c*11)*Math.exp(-c*4.5)*.06;l=1+h,a=1-h*.5}else(this.state==="holding"||this.state==="waiting"||this.state==="dormant")&&(l=1+Math.sin(this.time*.8)*.006);if(this.idle.scale.set(a,l,a),this.mode==="clips"&&this.state!=="changing"){let c=this.state==="gathering"||this.state==="waiting";this.rigAmp=c?Math.max(0,this.rigAmp-e/Pd):Math.min(1,this.rigAmp+e/1.2);let h=this._look.clone().applyAxisAngle(new x(0,1,0),-this.yaw);this.forms.get(this.current)?.rig.animate(this.time,e,h,this.rigAmp)}if(Vo.uInkTime.value=this.time,Vo.uToCreature.value.copy(this._m),Vo.uFromCreature.value.copy(this.group.matrixWorld),Vo.uMeltAmt.value=this.mode==="clips"&&this.state==="changing"&&this.changeDuration>0?Math.pow(Math.sin(Math.PI*Math.min(1,this.changeElapsed/this.changeDuration)),.8)*.85:0,this.mode==="ink"&&this.ink&&i){i.sky&&Object.assign(this._sky,i.sky);let c=i.camera.position.distanceTo(this.poolPos);this.ink.update(e,i.camera.position,i.lightDir,this._sky,{shion:this._shionG,shionSpeed:this.shionSpeed,camDist:c}),this.watchCost(e,c)}switch(this.state){case"dormant":if(s<Vf){let c=Vs[Math.floor(this.rng()*Vs.length)];this.beginChange(c)}else s<Vf*5&&this.prefetchFrom("puddle");break;case"gathering":this.gatherTimer-=e,this.gatherTimer<=0&&this.startClip();break;case"waiting":break;case"changing":{if(this.mode==="ink")break;this.changeElapsed+=e;let c=`${this.current}_to_${this.pendingTo}`,h=this.transitions.get(c);if(h&&h.mixer.update(e),this.changeElapsed>=this.changeDuration&&this.pendingTo){let u=this.pendingTo;h&&(h.scene.visible=!1),this.showForm(u),this.pendingTo=null,this.settleTimer=Id,this.enterHold(u)}break}case"holding":{if(this.holdTimer-=e,s>Cd&&this.current!=="puddle"&&(this.holdTimer=Math.min(this.holdTimer,2.5)),this.holdTimer<=0)if(s>Cd||this.current==="puddle")this.current!=="puddle"?this.beginChange("puddle"):this.state="dormant";else{let c=Vs[Math.floor(this.rng()*Vs.length)];c===this.current&&(c=Vs[(Vs.indexOf(c)+1)%Vs.length]),this.beginChange(c)}break}}}watchCost(e,t){this.inkTooSlow||!this.costWatch||(t>160?(this.dtFar+=(e-this.dtFar)*Math.min(1,e/2),this.nearTime=0):t<45&&(this.dtNear+=(e-this.dtNear)*Math.min(1,e/1.5),this.nearTime+=e,this.nearTime>4&&this.dtNear>1/40&&this.dtNear>this.dtFar*1.4&&(this.inkTooSlow=!0,this.applyMode())))}get status(){return{mode:this.mode,state:this.state,form:this.current,to:this.pendingTo}}};var wT=.5,zl=class n{constructor(){T(this,"group",new Ie);T(this,"mixer",null);T(this,"centreDir");T(this,"angle",0);T(this,"orbitRadius",135);T(this,"orbitHeight",17);T(this,"speed",9);T(this,"time",0);let e=Me[2],t=gl[1];this.centreDir=Hf(e.dir,e.east,e.north,t.u,t.v)}static async load(){let e=new n,t=await new is().loadAsync("models/pink-smoke-fish.glb"),i=t.scene;if(i.traverse(s=>{let r=s;if(!r.isMesh)return;r.frustumCulled=!1;let o=Array.isArray(r.material)?r.material:[r.material];for(let a of o){let l=a;l.transparent=!0,l.opacity=(l.opacity??1)*wT,l.depthWrite=!1,"envMapIntensity"in l&&(l.envMapIntensity*=.7)}}),i.scale.setScalar(2.2),e.group.add(i),t.animations.length){e.mixer=new hn(i);let s=e.mixer.clipAction(t.animations[0]);s.setLoop(ul,1/0),s.play()}return e}posAt(e,t){let i=this.centreDir,s=Math.abs(i.y)>.9?new x(1,0,0):new x(0,1,0),r=new x().crossVectors(i,s).normalize(),o=new x().crossVectors(i,r).normalize(),a=this.orbitRadius/Le;return t.copy(i).multiplyScalar(Math.cos(a)).addScaledVector(r,Math.sin(a)*Math.cos(e)).addScaledVector(o,Math.sin(a)*Math.sin(e)).normalize().multiplyScalar(Le+this.orbitHeight+Math.sin(this.time*.45)*1.6),t}update(e){this.time+=e,this.angle+=this.speed/this.orbitRadius*e;let t=this.posAt(this.angle,new x),i=this.posAt(this.angle+.02,new x),s=t.clone().normalize(),r=i.sub(t).normalize();this.group.position.copy(t),this.group.quaternion.copy(Lf(s,r)),this.mixer?.update(e)}};var Et=100,Hd=3.2,ST=8.5,Xf=2.6,Wo=(n,e,t)=>new x(n,e,t);function On(n,e,t){return[n,t-12,-e]}function zn(n,e,t){return[n,t,-e]}function RT(n,e,t){let i=new Float32Array(Et*3),s=new Float32Array(Et*3),r=o=>{let a=o(),l=o(),c=2*Math.PI*a,h=Math.acos(2*l-1),u=11*Math.cbrt(o()),d=[u*Math.sin(h)*Math.cos(c)*1.25,u*Math.sin(h)*Math.sin(c)*.75,12+u*Math.cos(h)*.48],p=Wo(o()*2-1,o()*2-1,o()*1.2-.6).normalize();return{p:d,d:[p.x,p.y,p.z]}};for(let o=0;o<Et;o++){let a=r(n),l=r(e),c=a.p[0]+(l.p[0]-a.p[0])*t,h=a.p[1]+(l.p[1]-a.p[1])*t,u=a.p[2]+(l.p[2]-a.p[2])*t,[d,p,g]=On(c,h,u);i.set([d,p,g],o*3);let v=Wo(a.d[0]+(l.d[0]-a.d[0])*t,a.d[1]+(l.d[1]-a.d[1])*t,a.d[2]+(l.d[2]-a.d[2])*t).normalize(),[f,m,E]=zn(v.x,v.y,v.z);s.set([f,m,E],o*3)}return{pos:i,dir:s}}function AT(){let n=new Float32Array(Et*3),e=new Float32Array(Et*3),t=Math.PI*(3-Math.sqrt(5));for(let i=0;i<Et;i++){let s=1-i/Math.max(1,Et-1)*2,r=Math.sqrt(Math.max(0,1-s*s)),o=t*i,a=[Math.cos(o)*r,Math.sin(o)*r,s],[l,c,h]=On(a[0]*7,a[1]*7,12+a[2]*7);n.set([l,c,h],i*3);let[u,d,p]=zn(a[0],a[1],a[2]);e.set([u,d,p],i*3)}return{pos:n,dir:e}}function CT(){let n=new Float32Array(Et*3),e=new Float32Array(Et*3),t=0,i=Math.floor(Et/2),s=10,r=5;for(let o of[-1,1])for(let a=0;a<i;a++,t++){let l=a%s,c=Math.floor(a/s),h=l/(s-1),u=Wi(500+o*100+a),d=(u()*2-1)*.35,p=(u()*2-1)*.35,g=(u()*2-1)*.35,v=o*(1.6+h*16.5)+d,f=12+2.8*Math.sin(h*Math.PI*.55)-c*(.85+h*1.55)+g,m=c*.55+h*1.2+p,[E,_,y]=On(v,m,f);n.set([E,_,y],t*3);let R=Wo(o*(.75+.35*h),.12,-.55-.12*c).normalize(),[b,A,P]=zn(R.x,R.y,R.z);e.set([b,A,P],t*3)}for(;t<Et;){let[o,a,l]=On(0,0,11);n.set([o,a,l],t*3);let[c,h,u]=zn(0,0,-1);e.set([c,h,u],t*3),t++}return{pos:n,dir:e}}function PT(){let n=new Float32Array(Et*3),e=new Float32Array(Et*3),t=Wi(23*7919);for(let i=0;i<Et;i++){let s=(i+.5)/Et,r=-11+26*s,o=4.8*(1-s)+.15,a=12+(t()*2-1)*o,l=(t()*2-1)*.8*(1-s*.4),[c,h,u]=On(r,l,a);n.set([c,h,u],i*3);let[d,p,g]=zn(1,0,0);e.set([d,p,g],i*3)}return{pos:n,dir:e}}function IT(n){let e=new Float32Array(Et*3),t=new Float32Array(Et*3);for(let i=0;i<Et;i++){let s=i/Et,r=n+s*2*2*Math.PI,o=3.5+5.5*s,a=Math.cos(r)*o,l=Math.sin(r)*1.6,c=12+Math.sin(r)*o,[h,u,d]=On(a,l,c);e.set([h,u,d],i*3);let p=Wo(-Math.sin(r),.25,Math.cos(r)).normalize(),[g,v,f]=zn(p.x,p.y,p.z);t.set([g,v,f],i*3)}return{pos:e,dir:t}}function LT(){let n=new Float32Array(Et*3),e=new Float32Array(Et*3),t=Math.PI*(3-Math.sqrt(5)),i=8.5,s=-25*Math.PI/180;for(let r=0;r<Et;r++){let o=i*Math.sqrt((r+.5)/Et),a=t*r,l=Math.cos(a)*o,c=12+Math.sin(a)*o*.92,u=-(2.4*(1-(o/i)**2)),d=u,p=c-12;u=d*Math.cos(s)-p*Math.sin(s),c=12+d*Math.sin(s)+p*Math.cos(s);let[g,v,f]=On(l,u,c);n.set([g,v,f],r*3);let m=Wo(l*.014,-1,(c-12)*.014).normalize(),[E,_,y]=zn(m.x,m.y,m.z);e.set([E,_,y],r*3)}return{pos:n,dir:e}}var Dd=["cloud","sphere","wing","spear","vortex","shield"];function jf(n,e,t){switch(n){case"cloud":return RT(Wi(11*7919),Wi(1011*7919),t);case"sphere":return AT();case"wing":return CT();case"spear":return PT();case"vortex":return IT(e);case"shield":return LT()}}function HT(n){n.updateMatrixWorld(!0);let e=null;if(n.traverse(f=>{!e&&f.isMesh&&(e=f)}),!e)throw new Error("shard-single.glb has no mesh");let t=e,i=t.geometry.clone().applyMatrix4(t.matrixWorld);i.computeBoundingBox();let s=i.boundingBox,r=new x;s.getSize(r);let o=r.y>=r.x&&r.y>=r.z?"y":r.x>=r.z?"x":"z",a=i.getAttribute("position"),l=s.min[o],c=s.max[o],h=(f,m)=>{let E=0,_=0;for(let y=0;y<a.count;y++){let R=a.getComponent(y,o==="x"?0:o==="y"?1:2);if(R>=f&&R<=m){let b=new x().fromBufferAttribute(a,y),A=o==="x"?[b.y,b.z]:o==="y"?[b.x,b.z]:[b.x,b.y];E+=Math.hypot(A[0],A[1]),_++}}return _?E/_:0},u=c-l,d=h(c-u*.12,c)<=h(l,l+u*.12),p=new x(o==="x"?1:0,o==="y"?1:0,o==="z"?1:0);d||p.negate();let g=new ye().setFromUnitVectors(p,new x(0,1,0));i.applyQuaternion(g),i.computeBoundingBox();let v=new x;return i.boundingBox.getCenter(v),i.translate(-v.x,-v.y,-v.z),i}var qf=new x,Go=new x,Yf=new ye,Kf=new he,Jf=new x,DT=new x(0,1,0),Vl=class n{constructor(){T(this,"group",new Ie);T(this,"mesh");T(this,"curPos",[]);T(this,"curQuat",[]);T(this,"sizes",new Float32Array(Et));T(this,"formIdx",0);T(this,"cycleT",0);T(this,"spin",0);T(this,"time",0);let e=Me[3],t=new x;Ft(e.dir,"surface",t),this.group.position.copy(t).addScaledVector(e.dir,52),this.group.quaternion.copy(fs(e.dir,.6));let i=jf("cloud",0,0),s=Wi(60606);for(let r=0;r<Et;r++)this.curPos.push(new x(i.pos[r*3],i.pos[r*3+1],i.pos[r*3+2]).multiplyScalar(Hd)),this.curQuat.push(new ye),this.sizes[r]=.8+s()*.5}static async load(){let e=new n,t=await new is().loadAsync("models/shard-single.glb"),i=HT(t.scene),s=new gt({color:657934,metalness:.85,roughness:.07,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3});return e.mesh=new At(i,s,Et),e.mesh.frustumCulled=!1,e.mesh.instanceMatrix.setUsage(Hr),e.group.add(e.mesh),e}get formationName(){return Dd[this.formIdx]}update(e,t){this.time+=e,this.cycleT+=e,this.cycleT>ST+Xf&&(this.formIdx=(this.formIdx+1)%Dd.length,this.cycleT=0);let i=Dd[this.formIdx];i==="vortex"&&(this.spin+=e*.55);let s=.5+.5*Math.sin(this.time*.11),r=jf(i,this.spin,s),o=t.distanceTo(this.group.position)>2600;if(this.group.visible=!o,o)return;let a=this.cycleT<Xf,l=1-Math.exp(-e*(a?1.6:3.2)),c=1-Math.exp(-e*(a?1.9:3.6));for(let h=0;h<Et;h++){qf.set(r.pos[h*3],r.pos[h*3+1],r.pos[h*3+2]).multiplyScalar(Hd),this.curPos[h].lerp(qf,l),Go.set(r.dir[h*3],r.dir[h*3+1],r.dir[h*3+2]),Go.lengthSq()<.01&&Go.set(0,1,0),Go.normalize(),Yf.setFromUnitVectors(DT,Go),this.curQuat[h].slerp(Yf,c);let u=Hd*this.sizes[h];Jf.set(u,u,u),Kf.compose(this.curPos[h],this.curQuat[h],Jf),this.mesh.setMatrixAt(h,Kf)}this.mesh.instanceMatrix.needsUpdate=!0}};var Xo=4,UT=5,FT=75,jo=14,NT=.85,Ud=47,Zf=new x,kT=new x,Qf=new ye,Fd=new he,$f=new x,OT=new x(0,0,1),Bl=class{constructor(e){T(this,"vipers",[]);T(this,"lastCastAt",-1/0);T(this,"mesh",null);T(this,"burst",null);if(e){let t=new di(.5,0);t.scale(.62,.62,1.7);let i=new Fe({roughness:.35,metalness:.1,envMapIntensity:.9});this.mesh=new At(t,i,Xo*jo),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Hr);let s=new I(11542056),r=new I(2755858),o=new I;for(let u=0;u<Xo;u++)for(let d=0;d<jo;d++)o.copy(d%3===2?r:s),this.mesh.setColorAt(u*jo+d,o);this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),e.add(this.mesh);let a=48,l=new Float32Array(a*3).fill(99999),c=new qe;c.setAttribute("position",new Ue(l,3));let h=new Yt(c,new Ti({color:16730684,size:1.5,transparent:!0,opacity:.95,blending:Tt,depthWrite:!1,sizeAttenuation:!0}));h.frustumCulled=!1,e.add(h),this.burst={points:h,vel:new Float32Array(a*3),life:0}}}cooldownRemaining(e){return Math.max(0,UT-(e-this.lastCastAt))}cast(e,t,i,s){if(this.cooldownRemaining(e)>0)return!1;this.lastCastAt=e,this.vipers.length=0;let r=Zf.crossVectors(s,i).normalize().clone();for(let o=0;o<Xo;o++){let a=(o-(Xo-1)/2)*2.1,l=t.clone().addScaledVector(i,-3.5).addScaledVector(r,a).addScaledVector(s,o%2*1.2-.6),c=i.clone().multiplyScalar(Ud*.8).addScaledVector(r,a*1.5);this.vipers.push({pos:l,vel:c,trail:[l.clone()],trailAcc:0,age:0,alive:!0,seed:o*1.7+.6})}return!0}clear(){this.vipers.length=0}update(e,t,i,s,r,o){let a=null,l=240,c=new x;for(let h of o){if(!h.active)continue;h.getStrikePoint(c);let u=c.distanceTo(i);u<l&&(l=u,a=h)}for(let h of this.vipers){if(!h.alive)continue;if(h.age+=e,h.age>FT){h.alive=!1;continue}let u,d=!1;if(a)a.getStrikePoint(c),u=c,d=!0;else{let E=Zf.crossVectors(r,s).normalize();u=kT.copy(i).addScaledVector(s,-7-h.seed*2.2).addScaledVector(E,Math.sin(h.seed*3.1)*4.5).addScaledVector(r,Math.cos(h.seed*2.3)*1.8+.8).clone()}let p=u.clone().sub(h.pos),g=p.length();p.normalize().multiplyScalar(Ud);let v=Math.sin(h.age*9+h.seed*7)*6,f=new x().crossVectors(h.vel,r).normalize();p.addScaledVector(f,v);let m=1-Math.exp(-e*2.6);if(h.vel.lerp(p,m),h.vel.setLength(Ud),h.pos.addScaledVector(h.vel,e),d&&a&&g<a.strikeRadius){a.onStrike(h.pos)&&this.spawnBurst(h.pos),h.alive=!1;continue}h.trailAcc+=h.vel.length()*e,h.trailAcc>.4&&(h.trailAcc=0,h.trail.unshift(h.pos.clone()),h.trail.length>42&&h.trail.pop())}for(let h=this.vipers.length-1;h>=0;h--)this.vipers[h].alive||this.vipers.splice(h,1);this.syncRender(e)}spawnBurst(e){if(!this.burst)return;let t=this.burst.points.geometry.getAttribute("position"),i=t.array,s=Math.floor(e.x*100)+7,r=()=>(s=s*16807%2147483647,s/2147483647);for(let o=0;o<i.length/3;o++)i[o*3]=e.x,i[o*3+1]=e.y,i[o*3+2]=e.z,this.burst.vel[o*3]=(r()*2-1)*9,this.burst.vel[o*3+1]=(r()*2-1)*9,this.burst.vel[o*3+2]=(r()*2-1)*9;t.needsUpdate=!0,this.burst.life=.55,this.burst.points.visible=!0}syncRender(e){if(this.burst)if(this.burst.life>0){this.burst.life-=e;let s=this.burst.points.geometry.getAttribute("position"),r=s.array;for(let o=0;o<r.length;o++)r[o]+=this.burst.vel[o]*e;s.needsUpdate=!0,this.burst.points.material.opacity=Math.max(0,this.burst.life/.55)*.95,this.burst.life<=0&&(this.burst.points.visible=!1)}else this.burst.points.visible=!1;if(!this.mesh)return;let t=Fd.makeScale(0,0,0),i=0;for(let s=0;s<Xo;s++){let r=this.vipers[s];for(let o=0;o<jo;o++,i++){if(!r){this.mesh.setMatrixAt(i,t);continue}let a=o*NT,l=r.pos,c=r.vel,h=0;for(let p=0;p+1<r.trail.length;p++){let g=r.trail[p],v=r.trail[p+1],f=g.distanceTo(v);if(h+f>=a){let m=f>0?(a-h)/f:0;l=g.clone().lerp(v,m),c=g.clone().sub(v);break}h+=f,l=v,c=g.clone().sub(v)}o===0&&(l=r.pos,c=r.vel);let u=c.clone().normalize();Qf.setFromUnitVectors(OT,u);let d=o===0?1.3:Math.max(.25,1-o/jo*.8);$f.set(d,d,d),Fd.compose(l,Qf,$f),this.mesh.setMatrixAt(i,Fd)}}this.mesh.instanceMatrix.needsUpdate=!0}};var Gl=class{constructor(e,t,i){T(this,"stickPointer",null);T(this,"knob");T(this,"base");T(this,"landBtn",null);T(this,"perchedShown",null);t.innerHTML=`
      <div id="stick"><div id="stick-knob"></div></div>
      <div id="touch-buttons">
        <button class="tbtn small" id="tb-roll-l" type="button">ROLL \u25C0</button>
        <button class="tbtn small" id="tb-roll-r" type="button">ROLL \u25B6</button>
        <button class="tbtn" id="tb-boost" type="button">BOOST</button>
        <button class="tbtn" id="tb-dive" type="button">DIVE</button>
        <button class="tbtn" id="tb-land" type="button">LAND</button>
        <button class="tbtn" id="tb-viper" type="button">VIPERS</button>
        <button class="tbtn big" id="tb-flap" type="button">FLAP</button>
      </div>`,this.base=t.querySelector("#stick"),this.knob=t.querySelector("#stick-knob");let s=window.matchMedia?.("(pointer: coarse)").matches??!1,r=new URLSearchParams(window.location.search).has("touch");(s||r||"ontouchstart"in window)&&t.classList.add("on"),window.addEventListener("touchstart",()=>t.classList.add("on"),{once:!0,passive:!0});let o=document.getElementById("app");o.addEventListener("contextmenu",p=>p.preventDefault()),t.addEventListener("contextmenu",p=>p.preventDefault()),document.addEventListener("gesturestart",p=>p.preventDefault());let a=0;o.addEventListener("touchend",p=>{let g=performance.now();g-a<320&&p.preventDefault(),a=g},{passive:!1}),o.addEventListener("touchmove",p=>p.preventDefault(),{passive:!1});let l=(p,g)=>{this.knob.style.transform=`translate(calc(-50% + ${p}px), calc(-50% + ${g}px))`},c=p=>{let g=this.base.getBoundingClientRect(),v=p.clientX-(g.left+g.width/2),f=p.clientY-(g.top+g.height/2),m=Math.hypot(v,f);m>46&&(v=v/m*46,f=f/m*46),l(v,f),e.touch.yaw=-(v/46),e.touch.pitch=-(f/46)};this.base.addEventListener("pointerdown",p=>{p.preventDefault(),this.stickPointer=p.pointerId,this.base.setPointerCapture(p.pointerId),c(p)}),this.base.addEventListener("pointermove",p=>{p.pointerId===this.stickPointer&&(p.preventDefault(),c(p))});let h=p=>{p.pointerId===this.stickPointer&&(p.preventDefault(),this.stickPointer=null,e.touch.yaw=0,e.touch.pitch=0,l(0,0))};this.base.addEventListener("pointerup",h),this.base.addEventListener("pointercancel",h);let u=(p,g,v)=>{let f=t.querySelector(p);f.addEventListener("pointerdown",E=>{E.preventDefault(),f.setPointerCapture(E.pointerId),f.classList.add("held"),g()});let m=E=>{E.preventDefault(),f.classList.remove("held"),v()};f.addEventListener("pointerup",m),f.addEventListener("pointercancel",m)},d=(p,g)=>{let v=t.querySelector(p);v.addEventListener("pointerdown",m=>{m.preventDefault(),v.classList.add("held"),g()});let f=m=>{m.preventDefault(),v.classList.remove("held")};v.addEventListener("pointerup",f),v.addEventListener("pointercancel",f)};u("#tb-flap",()=>{e.perched&&e.takeoff(),e.touch.flap=!0},()=>{e.touch.flap=!1}),u("#tb-dive",()=>{e.touch.dive=!0},()=>{e.touch.dive=!1}),u("#tb-boost",()=>{e.touch.boost=!0},()=>{e.touch.boost=!1}),u("#tb-roll-l",()=>{e.touch.roll=-1},()=>{e.touch.roll<0&&(e.touch.roll=0)}),u("#tb-roll-r",()=>{e.touch.roll=1},()=>{e.touch.roll>0&&(e.touch.roll=0)}),d("#tb-land",()=>{e.perched?e.hop():e.tryLand()}),d("#tb-viper",()=>i()),this.landBtn=t.querySelector("#tb-land")}setPerched(e){e===this.perchedShown||!this.landBtn||(this.perchedShown=e,this.landBtn.textContent=e?"HOP":"LAND")}};function e0(n,e){let t=Math.hypot(n,e);if(t<.16)return[0,0];let i=Math.min(1,(t-.16)/(1-.16))/t,s=.55+.45*Math.min(1,t);return[n*i*s,e*i*s]}var t0={xbox:{flap:"A",hop:"B",brake:"X",vipers:"Y",boost:"RT",dive:"LT",rollL:"LB",rollR:"RB",labels:"View",menu:"Menu"},playstation:{flap:"\u2715",hop:"\u25CB",brake:"\u25A1",vipers:"\u25B3",boost:"R2",dive:"L2",rollL:"L1",rollR:"R1",labels:"Share",menu:"Options"},nintendo:{flap:"B",hop:"A",brake:"Y",vipers:"X",boost:"ZR",dive:"ZL",rollL:"L",rollR:"R",labels:"\u2212",menu:"+"}};function zT(n){return/xbox|045e|xinput/i.test(n)?"xbox":/054c|playstation|dualsense|dualshock|^\s*wireless controller/i.test(n)?"playstation":/057e|nintendo|pro controller|joy-con/i.test(n)?"nintendo":"xbox"}function i0(n){return`
  <div><b>Left stick / D-pad</b> pitch &amp; turn \xB7 <b>${n.flap}</b> take off / flap</div>
  <div><b>${n.boost}</b> boost \xB7 <b>${n.dive}</b> dive \xB7 <b>${n.brake}</b> brake \xB7 <b>${n.rollL} / ${n.rollR}</b> or <b>right stick</b> roll</div>
  <div><b>${n.hop}</b> land on a stone (slow, close) \xB7 on a stone: hop to the one you face</div>
  <div><b>${n.vipers}</b> cast vipers \xB7 <b>${n.labels}</b> zone labels \xB7 <b>${n.menu}</b> this panel</div>`}var Wl=class{constructor(e,t){T(this,"flight",e);T(this,"actions",t);T(this,"usedAt",-1e9);T(this,"style","xbox");T(this,"labels",t0.xbox);T(this,"index",null);T(this,"announced",new Set);T(this,"prev",[]);T(this,"lastShake",0);window.addEventListener("gamepadconnected",i=>{let s=i.gamepad;s&&this.announce(s)}),window.addEventListener("gamepaddisconnected",i=>{let s=i.gamepad;s&&(this.announced.delete(s.index),this.index===s.index&&(this.index=null,this.release(),this.actions.onToast("CONTROLLER DISCONNECTED")))})}get connected(){return this.index!==null}announce(e){this.announced.has(e.index)||(this.announced.add(e.index),this.actions.onToast("CONTROLLER CONNECTED"))}release(){let e=this.flight.pad;e.pitch=0,e.yaw=0,e.roll=0,e.dive=0,e.flap=!1,e.boost=!1,e.brake=!1,this.prev=[]}pick(){let e=[];try{e=navigator.getGamepads?navigator.getGamepads():[]}catch{return null}if(this.index!==null){let i=e[this.index];if(i&&i.connected)return i}let t=null;for(let i of e)if(!(!i||!i.connected)){if(i.mapping==="standard"){t=i;break}t=t??i}return t?(this.index!==t.index&&(this.index=t.index,this.style=zT(t.id),this.labels=t0[this.style],this.prev=[],this.announce(t)),t):(this.index!==null&&(this.index=null,this.release()),null)}poll(){let e=this.pick();if(!e)return;let t=m=>!!e.buttons[m]?.pressed,i=m=>e.buttons[m]?.value??(t(m)?1:0),s=m=>t(m)&&!this.prev[m],r=m=>e.axes[m]??0,[o,a]=e0(r(0),r(1)),[l]=e0(r(2),r(3)),c=(t(15)?1:0)-(t(14)?1:0),h=(t(13)?1:0)-(t(12)?1:0),u=Math.max(-1,Math.min(1,o+c)),d=Math.max(-1,Math.min(1,a+h)),p=this.flight.pad;p.yaw=-u,p.pitch=this.flight.invertY?d:-d,p.roll=Math.max(-1,Math.min(1,l+(t(5)?1:0)-(t(4)?1:0))),p.flap=t(0),p.boost=i(7)>.3;let g=i(6);p.dive=g>.08?Math.min(1,(g-.08)/.8):0,p.brake=t(2),s(0)&&this.flight.perched&&this.flight.takeoff(),s(1)&&(this.flight.perched?this.flight.hop():this.flight.tryLand()),s(3)&&this.flight.onSummon?.(),s(8)&&this.actions.onLabels(),s(9)&&this.actions.onHelp();let v=u!==0||d!==0||p.roll!==0||p.dive>0;for(let m=0;m<e.buttons.length;m++){let E=t(m);E&&(v=!0),this.prev[m]=E}v&&(this.usedAt=performance.now());let f=this.flight.shake;f>this.lastShake+.08&&this.rumble(e,Math.min(1,(f-this.lastShake)*2.2),220),this.lastShake=f}rumble(e,t,i){let s=e.vibrationActuator;try{s?.playEffect?.("dual-rumble",{startDelay:0,duration:i,strongMagnitude:t,weakMagnitude:Math.min(1,t*.6)})?.catch(()=>{})}catch{}}};var o0=new x(0,1,0),VT=new x,BT=`
  varying float vY;
  varying float vFacing;
  void main() {
    vY = position.y;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(mat3(modelMatrix) * normal);
    vec3 v = normalize(cameraPosition - wp.xyz);
    vFacing = abs(dot(n, v));
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,GT=`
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
  }`;function ji(n,e,t,i,s,r=0,o=!1){let a=e==="surface"?Le:Vt,l=n.dir.clone().addScaledVector(n.east,Math.tan(t/a)).addScaledVector(n.north,Math.tan(i/a)).normalize(),c=e==="surface"?l.clone():l.clone().negate(),h=o?e==="surface"?Le:Vt:bt(l,e),u=l.clone().multiplyScalar(h).addScaledVector(c,-r),d=new Ie;d.position.copy(u);let p=(s?s.clone():n.dir.clone().sub(l)).addScaledVector(c,-(s?s.dot(c):n.dir.clone().sub(l).dot(c)));p.lengthSq()<1e-10&&p.copy(n.north),p.addScaledVector(c,-p.dot(c)).normalize();let g=new x().crossVectors(c,p).normalize();return d.quaternion.setFromRotationMatrix(new he().makeBasis(g,c,p)),d.updateMatrixWorld(!0),{group:d,dir:l,up:c,base:u}}function qi(n,e,t,i,s=0){e.updateMatrixWorld(!0);let r=e.localToWorld(t.clone()),o=e.quaternion.clone().multiply(new ye().setFromAxisAngle(o0,s)),a=r.clone().normalize();return{name:n,dir:a,top:r,quat:o,layer:i}}var kr=(n,e,t)=>new rt({color:new I(n,e,t)});function a0(n){return Me[0].dir.clone().sub(n.dir)}function WT(){let n=Me[0],e=Gi.clone().addScaledVector(n.dir,-Gi.dot(n.dir)).normalize(),t=e.dot(n.east)*1200,i=e.dot(n.north)*1200,s=ji(n,"surface",t,i,n.dir.clone().sub(Gi)),r=s.group,o=new Fe({color:4078164,roughness:.85,flatShading:!0,emissive:1708080}),a=kr(1.5,.9,3.2),l=[];[[13,6,10],[12,5.5,28],[11,5,44],[10,5,58],[9,4.5,71],[7.5,4,82],[6.5,3.6,92]].forEach(([v,f,m],E)=>{let _=new Ie,y=new ce(new bi(1,0),o);y.scale.set(v,f,v*(.85+E%3*.08)),y.castShadow=!0;let R=new ce(new wi(v*.93,.32,6,48),a);R.rotation.x=Math.PI/2,_.add(y,R),_.position.y=m,r.add(_),l.push({m:_,y:m,spin:(E%2?-1:1)*(.03+E*.006),bob:E===3?0:1.4})});let h=new pn({count:320,kind:"flame",life:1.15,length:40,radius0:3.2,radius1:8,size:20,opacity:.32});h.setColours(new I(14206207),new I(9067760),new I(4858040)),h.setIntensity(1),h.object.position.y=95,r.add(h.object);let u=new Ie,d=new ce(new bi(1,0),o);d.scale.set(7,3,7),d.castShadow=!0;let p=new ce(new wi(6.4,.28,6,40),a);p.rotation.x=Math.PI/2,u.add(d,p),u.position.set(34,40,0),r.add(u);let g=qi("the Violet Flame \xB7 pilgrim stone",r,new x(34,43+.35,0),"surface",-Math.PI/2);return{name:"The Violet Flame",zone:n,layer:"surface",group:r,perch:g,base:s.base,up:s.up,lightAt:new x(0,110,0),lightColor:10185983,lightPower:26e3,update:(v,f)=>{for(let m of l)m.m.rotation.y+=m.spin*v,m.m.position.y=m.y+Math.sin(f*.4+m.y)*m.bob;h.update(v,f)}}}function XT(){let n=Me[1],e=a0(n).negate(),t=ji(n,"surface",e.dot(n.east)>0?520:-520,e.dot(n.north)>0?480:-480),i=t.group,s=36,r=new Fe({color:14348031,emissive:4880568,emissiveIntensity:.9,roughness:.12,metalness:.1,transparent:!0,opacity:.93,flatShading:!0}),o=new At(new _i(20,2,8),r,s),a=new he,l=new ye,c=new ri,h=0,u=0;for(let g=0;g<s;g++){let v=g*.42,f=10+g*7.8;c.set(0,-v,.08*Math.sin(g)),l.setFromEuler(c),a.compose(new x(Math.cos(v)*26,f,Math.sin(v)*26),l,new x(1,1,1)),o.setMatrixAt(g,a),h=v,u=f}o.castShadow=!0,i.add(o);let d=new ce(new di(7,0),kr(1.8,2.4,3.4));d.scale.y=1.6,d.position.y=u+30,i.add(d);let p=qi("the Frozen Stair \xB7 top step",i,new x(Math.cos(h)*26,u+1.35,Math.sin(h)*26),"surface");return{name:"The Frozen Stair",zone:n,layer:"surface",group:i,perch:p,base:t.base,up:t.up,lightAt:new x(0,u+30,0),lightColor:12113151,lightPower:22e3,update:(g,v)=>{d.rotation.y+=g*.5,r.emissiveIntensity=.8+.25*Math.sin(v*.7)}}}var jT=`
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
  }`,Nd=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;function s0(n){let e=n==="surface"?Me[2]:Qt[0],t=ji(e,n,450,-450,a0(e),0,!0),i=t.group,s=new ce(new wi(130,5.5,16,140),new Fe({color:n==="surface"?14212336:15659263,metalness:.85,roughness:.22,emissive:n==="surface"?4864666:9079496,emissiveIntensity:.75}));s.castShadow=!0;let r=new lt({vertexShader:Nd,fragmentShader:jT,uniforms:{uTime:{value:0},uCol:{value:new I(n==="surface"?12101887:15265023)}},transparent:!0,depthWrite:!1,blending:Tt,side:zt}),o=new ce(new nn(126,64),r);i.add(s,o);let a=qi(n==="surface"?"the Moon Gate \xB7 apex":"the Moon Gate\u2019s reflection",i,new x(0,135.85,0),n);return{name:n==="surface"?"The Moon Gate":"The Gate Reflected",zone:e,layer:n,group:i,perch:a,base:t.base,up:t.up,lightAt:new x(0,60,0),lightColor:11577599,lightPower:7e3,update:(l,c)=>{r.uniforms.uTime.value=c}}}function qT(){let n=Me[3],e=Me[7].dir.clone().sub(n.dir),t=e.dot(n.east),i=e.dot(n.north),s=Math.hypot(t,i)||1,r=ji(n,"surface",t/s*1100,i/s*1100),o=r.group,a=new Ie;a.position.y=190;let l=new Fe({color:1185830,metalness:.6,roughness:.14,emissive:2001584,emissiveIntensity:.9,flatShading:!0}),c=[];for(let g=0;g<9;g++){let v=g/9*Math.PI*2,f=new ce(new di(1,0),l);f.scale.set(6.5,48+g*37%45,6.5),f.position.set(Math.cos(v)*95,g*13%30-10,Math.sin(v)*95),f.rotation.set(Math.sin(v)*.35,0,-Math.cos(v)*.35),f.castShadow=!0,a.add(f),c.push(f)}let h=new ce(new di(14,0),new Fe({color:10481919,emissive:3721456,emissiveIntensity:1.6,roughness:.05,metalness:.3,flatShading:!0}));h.scale.y=1.5;let u=[];for(let g=0;g<3;g++){let v=new ce(new wi(34+g*9,.7,6,64),kr(.8,2.2,2.8));v.rotation.set(g*1.1,g*.7,0),u.push(v)}let d=new Ie;d.position.y=190,d.add(h,...u),o.add(a,d);let p=qi("the Broken Crown \xB7 the gem",o,new x(0,190+21.35,0),"surface");return{name:"The Broken Crown",zone:n,layer:"surface",group:o,perch:p,base:r.base,up:r.up,lightAt:new x(0,190,0),lightColor:8054527,lightPower:3e4,update:(g,v)=>{a.rotation.y+=g*.035;for(let f=0;f<c.length;f++)c[f].rotation.y+=g*(.1+f*.01);h.rotation.y+=g*.25,u.forEach((f,m)=>{f.rotation.x+=g*(.12+m*.05),f.rotation.z+=g*.07*(m-1)})}}}function n0(n){let e=n==="surface"?Me[4]:Qt[3],t=ji(e,n,-650,620),i=t.group,s=5.5,r=110,o=9,a=new wi(r,o,14,160,s),l=a.getAttribute("position");for(let _=0;_<l.count;_++){let y=l.getX(_),R=l.getY(_),b=l.getZ(_),A=Math.atan2(R,y);A<0&&(A+=Math.PI*2);let P=Math.min(1,A/s),w=Math.cos(A)*r,M=Math.sin(A)*r,H=(.32+.95*Math.pow(1-P,.55))*(.88+.12*Math.sin(A*9+1.3));l.setXYZ(_,w+(y-w)*H,M+(R-M)*H,b*H*(.7+.3*(1-P)))}a.computeVertexNormals();let c=new gt({color:460557,roughness:.08,clearcoat:1,clearcoatRoughness:.05,emissive:n==="surface"?2757712:4860544,emissiveIntensity:.7}),h=new ce(a,c);h.position.y=135,h.rotation.z=2.2,h.castShadow=!0,i.add(h);let u=10,d=new At(new Ut(1.7,8,6),c,u),p=Array.from({length:u},(_,y)=>({th:3.3+y*.22,ph:y*.37,per:3.2+y%4*.6}));i.add(d);let g=new he,v=new ye,f=new x,m=new x,E=qi(n==="surface"?"the Ens\u014D \xB7 brush crest":"the Ens\u014D below",i,new x(Math.cos(Math.PI/2+2.2)*r,135+Math.sin(Math.PI/2+2.2)*r+o+.35,0),n);return{name:n==="surface"?"The Ens\u014D":"The Ens\u014D Below",zone:e,layer:n,group:i,perch:E,base:t.base,up:t.up,lightAt:new x(0,120,30),lightColor:9067775,lightPower:14e3,update:(_,y)=>{for(let R=0;R<u;R++){let b=p[R],A=b.th+2.2,P=(y+b.ph*b.per)%b.per/b.per,w=135+Math.sin(A)*r-o*.4;m.set(Math.cos(A)*r,w-P*P*w,0),f.set(1-P*.3,1+P*1.6,1-P*.3).multiplyScalar(P>.97?.01:1),g.compose(m,v,f),d.setMatrixAt(R,g)}d.instanceMatrix.needsUpdate=!0}}}function YT(){let n=Me[5],e=ji(n,"surface",120,80),t=e.group,i=new ce(new Di([[15,0],[10,8],[7.5,30],[6.5,62],[7.5,84],[11,96],[4,104]].map(([_,y])=>new se(_,y)),14),new Fe({color:2896452,roughness:.9,flatShading:!0}));i.castShadow=!0,t.add(i);let s=new Fe({color:2046540,emissive:797252,roughness:.85,flatShading:!0});for(let _=0;_<7;_++){let y=_/7*Math.PI*2,R=new ce(new bi(1,0),s);R.scale.set(24+_%3*5,10+_%2*4,22+_%3*4),R.position.set(Math.cos(y)*22,104+_%3*6,Math.sin(y)*22),R.rotation.y=y,t.add(R)}let r=new ce(new bi(1,0),s);r.scale.set(26,12,26),r.position.y=116,t.add(r);let o=190,a=new _t(.24,.1,1,4,1,!0).translate(0,-.5,0),l=new At(a,kr(.45,.85,1.4),o),c=[],h=4321,u=()=>(h=h*16807%2147483647,h/2147483647);for(let _=0;_<o;_++)c.push({a:u()*Math.PI*2,r:18+u()*30,y:98+u()*14,len:24+u()*52,ph:u()*6.28});t.add(l);let d=new he,p=new ye,g=new ri,v=new x,f=new x,m=_=>{for(let y=0;y<o;y++){let R=c[y];v.set(Math.cos(R.a)*R.r,R.y,Math.sin(R.a)*R.r),g.set(Math.sin(_*.6+R.ph)*.05,0,Math.cos(_*.5+R.ph)*.05),p.setFromEuler(g),f.set(1,R.len,1),d.compose(v,p,f),l.setMatrixAt(y,d)}l.instanceMatrix.needsUpdate=!0};m(0);let E=qi("the Weeping Tree \xB7 crown",t,new x(0,128.35,0),"surface");return{name:"The Weeping Tree",zone:n,layer:"surface",group:t,perch:E,base:e.base,up:e.up,lightAt:new x(0,80,0),lightColor:8040703,lightPower:16e3,update:(_,y)=>m(y)}}function KT(){let n=Me[6],e=ji(n,"surface",60,-40),t=e.group,i=new Ie,s=new Fe({color:2758672,roughness:.9,flatShading:!0,emissive:16734744,emissiveIntensity:1.35}),r=64,o=new At(new bi(1,0),s,r),a=new he,l=new ye,c=new ri;for(let g=0;g<r;g++){let v=g/(r-1),f=v*14+g%2*Math.PI,m=22*(1-v*.5)+4,E=10.5-v*5.5;c.set(g*.7,g*1.3,g*.4),l.setFromEuler(c),a.compose(new x(Math.cos(f)*m,14+v*205,Math.sin(f)*m),l,new x(E,E*.8,E)),o.setMatrixAt(g,a)}o.castShadow=!0,i.add(o),t.add(i);let h=new ce(new bi(1,0),s);h.scale.set(11,4.5,11),h.position.set(44,62,0),t.add(h);let u=new pn({count:300,kind:"flame",life:1.2,length:38,radius0:5,radius1:10,size:20,opacity:.3});u.setColours(new I(16767392),new I(15759912),new I(11548678)),u.setIntensity(1),u.object.position.y=222;let d=new pn({count:220,kind:"ember",life:4.5,length:260,radius0:16,radius1:42,size:5,opacity:.6});d.setColours(new I(16769184),new I(16751168),new I(16732176)),d.setIntensity(1),t.add(u.object,d.object);let p=qi("the Ember Spire \xB7 the cool coal",t,new x(44,62+4.5+.35,0),"surface",-Math.PI/2);return{name:"The Ember Spire",zone:n,layer:"surface",group:t,perch:p,base:e.base,up:e.up,lightAt:new x(0,120,0),lightColor:16742960,lightPower:4e4,update:(g,v)=>{i.rotation.y+=g*.08,u.update(g,v),d.update(g,v)}}}function JT(){let n=Me[7],e=ji(n,"surface",300,160,void 0,16),t=e.group,i=new Ie;i.rotation.z=.12,t.add(i);let s=[[2,0],[40,6],[55,30],[52,60],[30,80],[6,92],[4,95],[6,98],[30,110],[52,130],[55,160],[40,184],[2,190]],r=new ce(new Di(s.map(([v,f])=>new se(v,f+6)),48),new gt({color:13169904,roughness:.04,metalness:0,transparent:!0,opacity:.24,side:zt,depthWrite:!1,envMapIntensity:1.7,emissive:670264,clearcoat:1}));r.renderOrder=3;let o=new Fe({color:10416352,emissive:2402456,emissiveIntensity:1,roughness:.9}),a=new ce(new Di([[0,10],[46,12],[44,24],[26,40],[0,48]].map(([v,f])=>new se(v,f)),32),o),l=new ce(new Di([[0,100],[8,104],[34,124],[50,140],[0,140]].map(([v,f])=>new se(v,f)),32),o),c=new ce(new _t(.9,.9,54,8,1,!0),kr(.8,2.6,2.3));c.position.y=74;let h=new Fe({color:3813412,metalness:.6,roughness:.45}),u=new ce(new _t(62,62,6,40),h);u.position.y=199;let d=new ce(new _t(62,62,6,40),h);d.position.y=3,i.add(r,a,l,c,u,d);for(let v=0;v<3;v++){let f=v/3*Math.PI*2,m=new ce(new _t(2.4,2.4,196,8),h);m.position.set(Math.cos(f)*59,101,Math.sin(f)*59),i.add(m)}u.castShadow=!0,t.updateMatrixWorld(!0);let p=i.localToWorld(new x(0,202.35,0)),g=qi("the Hourglass \xB7 the lid",t,t.worldToLocal(p),"surface");return{name:"The Hourglass",zone:n,layer:"surface",group:t,perch:g,base:e.base,up:e.up,lightAt:new x(0,60,0),lightColor:7336152,lightPower:18e3,update:(v,f)=>{c.material.color.setRGB(.7+.15*Math.sin(f*3),2.4+.3*Math.sin(f*2.1),2.2)}}}function ZT(){let n=Me[8],e=ji(n,"surface",-180,120),t=e.group,i=new Fe({color:16769712,emissive:16751168,emissiveIntensity:1.35,roughness:.8,side:zt,transparent:!0,opacity:.94}),s=new Fe({color:2759186,roughness:.7}),r=new Di([[2,0],[7,1],[10,4],[11,9],[10,14],[7,17],[2,18]].map(([c,h])=>new se(c,h)),20),o=[];[[0,70,0,1.6],[90,120,60,1.3],[-110,160,40,1.9],[40,210,-120,1.2],[-60,95,-90,1.4],[150,240,-30,2],[-170,260,130,1.5]].forEach(([c,h,u,d],p)=>{let g=new Ie,v=new ce(r,i),f=new ce(new _t(3,3,1.4,14),s);f.position.y=18.4;let m=new ce(new _t(3,3,1.4,14),s);g.add(v,f,m),g.scale.setScalar(d),g.position.set(c,h,u),t.add(g),o.push({grp:g,ax:c,az:u,y:h,r:10+p*2,per:60+p*9,ph:p*1.7,fixed:p===0})});let l=qi("the Lantern Drift \xB7 anchor lantern",t,new x(0,70+19.1*1.6+.35,0),"surface");return{name:"The Lantern Drift",zone:n,layer:"surface",group:t,perch:l,base:e.base,up:e.up,lightAt:new x(0,90,0),lightColor:16754784,lightPower:2e4,update:(c,h)=>{for(let u of o){if(u.fixed){u.grp.rotation.y=Math.sin(h*.2)*.1;continue}let d=h/u.per*Math.PI*2+u.ph;u.grp.position.set(u.ax+Math.cos(d)*u.r,u.y+Math.sin(h*.3+u.ph)*4,u.az+Math.sin(d)*u.r),u.grp.rotation.y=d*.3}}}}var QT=`
  uniform float uTime; uniform vec3 uCol;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float edge = smoothstep(1.0, 0.7, abs(p.x)) * smoothstep(1.0, 0.85, abs(p.y));
    float breathe = 0.8 + 0.2 * sin(uTime * 0.6);
    float swirl = 0.5 + 0.5 * sin(p.y * 6.0 + sin(p.x * 4.0 + uTime * 0.4) * 2.0 - uTime * 0.3);
    float a = edge * (0.55 + 0.25 * swirl) * breathe;
    gl_FragColor = vec4(uCol * (1.2 + 0.4 * swirl), a);
  }`;function r0(n){let e=n==="surface"?Me[9]:Qt[4],t=ji(e,n,0,0,Me[6].dir.clone().sub(e.dir)),i=t.group,s=new Fe({color:15920610,roughness:.95,emissive:n==="surface"?2893856:3814440}),r=new ce(new _i(9,150,9),s);r.position.set(-36,75,0);let o=r.clone();o.position.x=36;let a=new ce(new _i(86,10,11),s);a.position.y=155;let l=new ce(new _i(86,3,14),s);l.position.y=1.5;for(let d of[r,o,a])d.castShadow=!0;let c=new lt({vertexShader:Nd,fragmentShader:QT,uniforms:{uTime:{value:0},uCol:{value:new I(n==="surface"?16773848:15260927)}},transparent:!0,depthWrite:!1,blending:Tt,side:zt}),h=new ce(new cs(63,148),c);h.position.y=76,i.add(r,o,a,l,h);let u=qi(n==="surface"?"the Door \xB7 lintel":"the back of the Door",i,new x(0,160.35,0),n);return{name:n==="surface"?"The Door":"The Back of the Door",zone:e,layer:n,group:i,perch:u,base:t.base,up:t.up,lightAt:new x(0,70,20),lightColor:16773328,lightPower:16e3,update:(d,p)=>{c.uniforms.uTime.value=p}}}function $T(){let n=Qt[1],e=ji(n,"under",0,0),t=e.group,i=new Fe({color:9071150,metalness:.85,roughness:.35,emissive:2759174,side:zt}),s=[[.5,30],[6,29],[9,24],[10,14],[12,6],[16,1],[17,0]].map(([l,c])=>new se(l,c)),r=new Di(s,28),o=[];[[0,120,0,3.2],[-90,80,50,2.2],[80,160,-60,2.6],[40,70,110,2],[-70,200,-90,2.4]].forEach(([l,c,h,u],d)=>{let p=new ce(r,i);p.scale.setScalar(u),p.position.set(l,c,h),t.add(p),o.push({m:p,ph:d*1.3})});let a=qi("the Drowned Bells \xB7 great bell",t,new x(0,120+30*3.2+.35,0),"under");return{name:"The Drowned Bells",zone:n,layer:"under",group:t,perch:a,base:e.base,up:e.up,lightAt:new x(0,100,0),lightColor:14198880,lightPower:12e3,update:(l,c)=>{for(let h of o)h.ph!==0&&(h.m.rotation.z=Math.sin(c*.4+h.ph)*.12)}}}var eM=`
  uniform float uTime; uniform vec3 uCol;
  varying vec2 vUv;
  void main() {
    float streak = 0.5 + 0.5 * sin(vUv.x * 160.0 + sin(vUv.x * 23.0) * 3.0);
    float flow = 0.5 + 0.5 * sin(vUv.y * 40.0 - uTime * 3.0 + vUv.x * 30.0);
    float fade = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.7, 1.0, vUv.y));
    float a = fade * (0.12 + 0.25 * streak * flow);
    gl_FragColor = vec4(uCol, a);
  }`;function tM(){let n=Qt[2],e=ji(n,"under",0,0),t=e.group,i=new lt({vertexShader:Nd,fragmentShader:eM,uniforms:{uTime:{value:0},uCol:{value:new I(15267071)}},transparent:!0,depthWrite:!1,blending:Tt,side:zt}),s=new ce(new _t(30,34,320,40,1,!0).translate(0,160,0),i),r=new ce(new Us(26,60,48).rotateX(-Math.PI/2),kr(.6,.75,.9));r.position.y=1,t.add(s,r);let o=new ce(new _t(6,8,14,7),new Fe({color:13156528,roughness:.9,flatShading:!0}));o.position.set(70,7,0),t.add(o);let a=qi("the Upward Fall \xB7 wash stone",t,new x(70,14.35,0),"under",-Math.PI/2);return{name:"The Upward Fall",zone:n,layer:"under",group:t,perch:a,base:e.base,up:e.up,lightAt:new x(0,60,0),lightColor:14740735,lightPower:12e3,update:(l,c)=>{i.uniforms.uTime.value=c}}}var Xl=class{constructor(){T(this,"surfaceGroup",new Ie);T(this,"underGroup",new Ie);T(this,"list");T(this,"light",new Ns(16777215,0,900,2));T(this,"beacons",[]);T(this,"time",0);T(this,"current",null);T(this,"lightLevel",0);this.list=[WT(),XT(),s0("surface"),qT(),n0("surface"),YT(),KT(),JT(),ZT(),r0("surface"),s0("under"),$T(),tM(),n0("under"),r0("under")];let e=new _t(1,1,1,20,1,!0).translate(0,.5,0),t=0;for(let i of this.list){(i.layer==="surface"?this.surfaceGroup:this.underGroup).add(i.group);let s=new lt({vertexShader:BT,fragmentShader:GT,uniforms:{uCol:{value:new I(i.zone.tint).multiplyScalar(1.7)},uTime:{value:0},uNear:{value:1},uPhase:{value:t+=1.7}},transparent:!0,depthWrite:!1,blending:Tt,side:zt}),r=new ce(e,s);r.position.copy(i.base),r.quaternion.setFromUnitVectors(o0,i.up),r.scale.set(34,i.layer==="surface"?5200:3800,34),r.frustumCulled=!1,r.renderOrder=6,(i.layer==="surface"?this.surfaceGroup:this.underGroup).add(r),this.beacons.push({mesh:r,mat:s,lm:i})}this.light.castShadow=!1,this.surfaceGroup.add(this.light)}get perches(){return this.list.map(e=>e.perch).filter(e=>!!e)}setLayer(e){this.surfaceGroup.visible=e==="surface",this.underGroup.visible=e==="under",(e==="surface"?this.surfaceGroup:this.underGroup).add(this.light),this.current=null}update(e,t,i){this.time+=e;let s=null,r=1/0;for(let a of this.beacons){if(a.lm.layer!==i)continue;let l=t.distanceTo(a.lm.base);a.mat.uniforms.uTime.value=this.time,a.mat.uniforms.uNear.value=Math.min(1,Math.max(0,(l-600)/1800)),l<r&&(r=l,s=a.lm);let c=l<11e3;a.lm.group.visible=c,c&&l<6e3&&a.lm.update?.(e,this.time)}let o=r<1600?s:null;o!==this.current&&(this.lightLevel=0,this.current=o,o&&(this.light.color.setHex(o.lightColor),o.group.updateMatrixWorld(!0),this.light.position.copy(o.group.localToWorld(VT.copy(o.lightAt))))),this.lightLevel+=((this.current?1:0)-this.lightLevel)*(1-Math.exp(-e*1.5)),this.light.intensity=this.current?this.current.lightPower*this.lightLevel*(.92+.08*Math.sin(this.time*2.3)):0,this.light.visible=this.light.intensity>1}nearest(e,t){let i=null,s=1/0;for(let r of this.list){if(r.layer!==t)continue;let o=Math.acos(Math.min(1,r.base.clone().normalize().dot(e)))*(t==="surface"?Le:Vt);o<s&&(s=o,i=r)}return i?{lm:i,distM:s}:null}};var jl=[{axis:new x(1,0,0),right:new x(0,0,-1),up:new x(0,1,0)},{axis:new x(-1,0,0),right:new x(0,0,1),up:new x(0,1,0)},{axis:new x(0,1,0),right:new x(1,0,0),up:new x(0,0,-1)},{axis:new x(0,-1,0),right:new x(1,0,0),up:new x(0,0,1)},{axis:new x(0,0,1),right:new x(1,0,0),up:new x(0,1,0)},{axis:new x(0,0,-1),right:new x(-1,0,0),up:new x(0,1,0)}],l0=Math.PI/2*Le,c0=new x,vn=class{constructor(e){T(this,"n");T(this,"cellM");this.n=Math.max(1,Math.round(l0/e)),this.cellM=l0/this.n}point(e,t,i,s,r,o){let a=(t+s)/this.n*2-1,l=(i+r)/this.n*2-1,c=jl[e];return o.copy(c.axis).addScaledVector(c.right,Math.tan(a*Math.PI/4)).addScaledVector(c.up,Math.tan(l*Math.PI/4)).normalize()}key(e,t,i){return(e*this.n+i)*this.n+t}unkey(e){let t=e%this.n,i=(e-t)/this.n,s=i%this.n;return[(i-s)/this.n,t,s]}cellOf(e){let t=0,i=-1/0;for(let c=0;c<6;c++){let h=e.dot(jl[c].axis);h>i&&(i=h,t=c)}let s=jl[t],r=Math.atan(e.dot(s.right)/i)*4/Math.PI,o=Math.atan(e.dot(s.up)/i)*4/Math.PI,a=Math.min(this.n-1,Math.max(0,Math.floor((r+1)/2*this.n))),l=Math.min(this.n-1,Math.max(0,Math.floor((o+1)/2*this.n)));return this.key(t,a,l)}near(e,t,i){i.length=0;let s=(t+this.cellM*.75)/Le,r=Math.cos(Math.min(Math.PI,s)),o=Math.ceil(t/this.cellM*1.4)+1;for(let a=0;a<6;a++){let l=jl[a],c=e.dot(l.axis);if(c<.25)continue;let h=Math.atan(e.dot(l.right)/c)*4/Math.PI,u=Math.atan(e.dot(l.up)/c)*4/Math.PI,d=Math.floor((h+1)/2*this.n),p=Math.floor((u+1)/2*this.n),g=Math.max(0,d-o),v=Math.min(this.n-1,d+o),f=Math.max(0,p-o),m=Math.min(this.n-1,p+o);for(let E=f;E<=m;E++)for(let _=g;_<=v;_++)this.point(a,_,E,.5,.5,c0),c0.dot(e)>=r&&i.push(this.key(a,_,E))}return i}};function ql(n,e){let t=(Math.imul(n^2654435769,2246822507)^Math.imul(e+1663821227,3266489909))>>>0;return t=(t^t>>>15)>>>0,t===0&&(t=19088743),()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var iM=[{a:0,b:1,name:"the Frost Road",seed:3},{a:0,b:2,name:"the Moon Run",seed:7},{a:0,b:3,name:"the Glass Way",seed:11},{a:0,b:4,name:"the Ink Thread",seed:13},{a:4,b:5,name:"the Rain Path",seed:17},{a:2,b:8,name:"the Lantern Way",seed:19},{a:3,b:7,name:"the Sand Stair",seed:23},{a:1,b:6,name:"the Ash Road",seed:29},{a:6,b:9,name:"the Long White",seed:31},{a:7,b:2,name:"the Tide Line",seed:37}],h0=12,sM=11,nM=4,u0=16,Yl=20,rM=130,Kl=45;var gi=new x,ei=new x,Ui=new x,Bs=new x;function d0(n,e,t,i,s,r,o){let a=new x().crossVectors(n.dir,e.dir).normalize(),l=Math.acos(Math.min(1,n.dir.dot(e.dir))),c=n.radius*t,h=l-e.radius*t,u=(h-c)*Le,d=Math.max(2,Math.ceil(u/o)),p=new x().crossVectors(a,n.dir),g=[];for(let v=0;v<=d;v++){let f=v/d,m=c+(h-c)*f,E=f*u,_=gi.copy(n.dir).multiplyScalar(Math.cos(m)).addScaledVector(p,Math.sin(m)),y=Math.pow(Math.sin(Math.PI*f),.6),R=ds(E/s,r,.5)+.45*ds(E/s*2.3,r+5,1.5);g.push(_.clone().addScaledVector(a,Math.tan(y*i*R/Le)).normalize())}return g}function p0(n,e,t){let i=new Float32Array(n.length);for(let s=0;s<t;s++){for(let r=0;r<n.length;r++){let o=0,a=0;for(let l=-e;l<=e;l++){let c=r+l;c>=0&&c<n.length&&(o+=n[c],a++)}i[r]=o/a}n.set(i)}}var m0=`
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
  }`,oM=`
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
  }`,aM=`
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
  }`,lM=`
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
  }`,cM=`
  varying float vA;
  varying vec3 vCol;
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float a = (1.0 - r * r) * vA;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vCol * 1.6, a);
  }`,Jl=class{constructor(){T(this,"group",new Ie);T(this,"perches",[]);T(this,"riverMat");T(this,"curtainMat");T(this,"windMat");T(this,"windPos");T(this,"windSegStart",[]);T(this,"grid",new vn(400));T(this,"cellSegs",new Map);T(this,"streaks");T(this,"streakPos");T(this,"streakSeed");T(this,"streakAmt",0);T(this,"time",0);T(this,"perchMeshes",[]);T(this,"riverLines",[]);T(this,"windRanges",[]);T(this,"_q",new x);T(this,"_best",new x);let e=(ue=1)=>({uTime:{value:0},uIntensity:{value:ue},uFogDensity:{value:18e-5}});this.riverMat=new lt({vertexShader:m0,fragmentShader:oM,uniforms:e(.55),transparent:!0,depthWrite:!1,blending:Tt,side:zt}),this.curtainMat=new lt({vertexShader:m0,fragmentShader:aM,uniforms:e(.8),transparent:!0,depthWrite:!1,blending:Tt,side:zt}),this.windMat=new lt({vertexShader:lM,fragmentShader:cM,uniforms:{...e(),uPx:{value:600}},transparent:!0,depthWrite:!1,blending:Tt});let t=[],i=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[],u=[],d=[],p=[],g=[],v=[],f=9001,m=()=>(f=f*16807%2147483647,f/2147483647),E=new I,_=new I,y=new I;for(let ue of iM){let Ge=Me[ue.a],Y=Me[ue.b];E.setHex(Ge.tint),_.setHex(Y.tint);let te=d0(Ge,Y,.42,650,2600,ue.seed,h0),Ee=te.length,ae=new Float32Array(Ee);for(let D=0;D<Ee;D++)ae[D]=Math.max(0,ps(te[D]));let ke=new Float32Array(ae);p0(ke,4,2);let De=[];for(let D=0;D<Ee;D++)De.push(te[D].clone().multiplyScalar(Le+Math.max(ke[D],ae[D]+1.2)+nM));let Ye=new Float32Array(Ee*3);De.forEach((D,K)=>Ye.set([D.x,D.y,D.z],K*3)),this.riverLines.push(Ye);let ft=t.length/3,We=o.length/3,ot=0;for(let D=0;D<Ee;D++){D>0&&(ot+=De[D].distanceTo(De[D-1]));let K=te[D];Ui.copy(De[Math.min(Ee-1,D+1)]).sub(De[Math.max(0,D-1)]).normalize(),Bs.crossVectors(Ui,K).normalize(),y.copy(E).lerp(_,D/(Ee-1)).multiplyScalar(1.15);for(let Q of[-1,1])gi.copy(De[D]).addScaledVector(Bs,Q*sM/2),t.push(gi.x,gi.y,gi.z),i.push(y.r,y.g,y.b),s.push(ot,Q<0?0:1);for(let Q of[0,u0])gi.copy(De[D]).addScaledVector(K,Q),o.push(gi.x,gi.y,gi.z),a.push(y.r,y.g,y.b),l.push(ot,Q/u0);if(D>0){let Q=ft+(D-1)*2,Z=ft+D*2;r.push(Q,Q+1,Z+1,Q,Z+1,Z);let Te=We+(D-1)*2,de=We+D*2;c.push(Te,Te+1,de+1,Te,de+1,de)}}let k=1700,Pt=650,Ze=1,tt=1;ot=0;for(let D=1;D<Ee;D++)if(ot+=De[D].distanceTo(De[D-1]),ot>=Pt&&ot<(Ee-1)*h0-500){let K=te[D];Ui.copy(De[Math.min(Ee-1,D+1)]).sub(De[D-1]).normalize();let Q=new x().crossVectors(Ui,K).normalize(),Z=ei.copy(De[D]).addScaledVector(Q,Ze*38).normalize().clone(),Te=Math.max(0,ps(Z));v.push({dir:Z,r:Le+Te+11,name:`${ue.name} \xB7 stone ${tt}`,side:Ui.clone()}),Ze=-Ze,tt++,Pt+=k}let He=d0(Ge,Y,.25,320,5200,ue.seed+100,Yl),Xe=He.length,Ce=new Float32Array(Xe);for(let D=0;D<Xe;D++)Ce[D]=Math.max(0,ps(He[D]));let L=new Float32Array(Xe);for(let D=0;D<Xe;D++){let K=0;for(let Q=Math.max(0,D-20);Q<=Math.min(Xe-1,D+20);Q++)K=Math.max(K,Ce[Q]);L[D]=K}p0(L,10,2);let S=g.length/3;this.windRanges.push([S,Xe]),ot=0;for(let D=0;D<Xe;D++){let K=gi.copy(He[D]).multiplyScalar(Le+Math.max(L[D],Ce[D]+40)+rM);g.push(K.x,K.y,K.z),D>0&&(ei.set(g[(S+D-1)*3],g[(S+D-1)*3+1],g[(S+D-1)*3+2]),ot+=K.distanceTo(ei),this.windSegStart.push(S+D-1));let Q=He[D],Z=D<Xe-1?He[D+1]:He[D];Ui.copy(Z).sub(He[Math.max(0,D-1)]).normalize(),Bs.crossVectors(Ui,Q).normalize(),y.copy(E).lerp(_,D/(Xe-1)).lerp(new I(1,1,1),.45);for(let Te=0;Te<3;Te++){let de=m()*Math.PI*2,_e=Math.sqrt(m())*Kl*.8;ei.copy(K).addScaledVector(Bs,Math.cos(de)*_e).addScaledVector(Q,Math.sin(de)*_e).addScaledVector(Ui,(m()-.5)*Yl),h.push(ei.x,ei.y,ei.z),u.push(ot+(m()-.5)*Yl),d.push(m()),p.push(y.r,y.g,y.b)}}}let R=(ue,Ge,Y,te,Ee)=>{let ae=new qe;ae.setAttribute("position",new Ue(new Float32Array(ue),3)),ae.setAttribute("aCol",new Ue(new Float32Array(Ge),3)),ae.setAttribute("aUV",new Ue(new Float32Array(Y),2)),ae.setIndex(new Ue(new Uint32Array(te),1)),ae.computeBoundingSphere();let ke=new ce(ae,Ee);return ke.frustumCulled=!1,ke.renderOrder=4,ke};this.group.add(R(t,i,s,r,this.riverMat),R(o,a,l,c,this.curtainMat));let b=new qe;b.setAttribute("position",new Ue(new Float32Array(h),3)),b.setAttribute("aS",new Ue(new Float32Array(u),1)),b.setAttribute("aSeed",new Ue(new Float32Array(d),1)),b.setAttribute("aCol",new Ue(new Float32Array(p),3));let A=new Yt(b,this.windMat);A.frustumCulled=!1,A.renderOrder=5,this.group.add(A),this.windPos=new Float32Array(g);let P=new x,w=[];for(let ue=0;ue<this.windSegStart.length;ue++){let Ge=this.windSegStart[ue];P.set((this.windPos[Ge*3]+this.windPos[Ge*3+3])/2,(this.windPos[Ge*3+1]+this.windPos[Ge*3+4])/2,(this.windPos[Ge*3+2]+this.windPos[Ge*3+5])/2).normalize(),this.grid.near(P,Kl+Yl,w);for(let Y of w){let te=this.cellSegs.get(Y);te||(te=[],this.cellSegs.set(Y,te)),te.push(ue)}}let M=new _t(1.6,2.3,9,7,3);{let ue=M.getAttribute("position"),Ge=77,Y=()=>(Ge=Ge*16807%2147483647,Ge/2147483647);for(let te=0;te<ue.count;te++)Math.abs(ue.getY(te))<4.49&&(ue.setX(te,ue.getX(te)+(Y()-.5)*.5),ue.setZ(te,ue.getZ(te)+(Y()-.5)*.5));M.computeVertexNormals()}let H=new wi(3.1,.22,4,20).rotateX(Math.PI/2),F=new Fe({color:6446712,roughness:.9,flatShading:!0,emissive:1182754}),z=new rt({color:new I(1.6,1.1,2.6)}),V=new At(M,F,v.length),j=new At(H,z,v.length),q=new he,$=new ye,W=new x(0,1,0),ne=new x(1,1,1);v.forEach((ue,Ge)=>{$.setFromUnitVectors(W,ue.dir);let Y=ue.dir.clone().multiplyScalar(ue.r-4.5);q.compose(Y,$,ne),V.setMatrixAt(Ge,q),q.compose(ue.dir.clone().multiplyScalar(ue.r-5.5),$,ne),j.setMatrixAt(Ge,q);let te=ue.side.clone().addScaledVector(ue.dir,-ue.side.dot(ue.dir)).normalize(),Ee=new x().crossVectors(ue.dir,te).normalize(),ae=new ye().setFromRotationMatrix(new he().makeBasis(Ee,ue.dir.clone(),te));this.perches.push({name:ue.name,dir:ue.dir.clone(),top:ue.dir.clone().multiplyScalar(ue.r+.35),quat:ae})}),V.castShadow=!0,V.frustumCulled=!1,j.frustumCulled=!1,this.perchMeshes.push(V,j),this.group.add(V,j);let fe=70;this.streakPos=new Float32Array(fe*6),this.streakSeed=new Float32Array(fe*4);for(let ue=0;ue<fe;ue++)this.streakSeed[ue*4]=m()*Math.PI*2,this.streakSeed[ue*4+1]=3+m()*16,this.streakSeed[ue*4+2]=m(),this.streakSeed[ue*4+3]=3+m()*7;let Ae=new qe;Ae.setAttribute("position",new Ue(this.streakPos,3)),this.streaks=new xo(Ae,new Cr({color:14208255,transparent:!0,opacity:0,depthWrite:!1,blending:Tt})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=7,this.group.add(this.streaks)}windAt(e,t,i){i.strength=0;let s=this.cellSegs.get(this.grid.cellOf(this._q.copy(e).normalize()));if(!s)return 0;let r=Kl,o=-1,a=this.windPos;for(let c of s){let h=this.windSegStart[c]*3;gi.set(a[h],a[h+1],a[h+2]),ei.set(a[h+3],a[h+4],a[h+5]),Ui.copy(ei).sub(gi);let u=Ui.lengthSq(),d=Math.max(0,Math.min(1,Bs.copy(e).sub(gi).dot(Ui)/u));Bs.copy(gi).addScaledVector(Ui,d);let p=Bs.distanceTo(e);p<r&&(r=p,o=c,this._best.copy(Bs),i.tangent.copy(Ui).normalize())}if(o<0)return 0;i.tangent.dot(t)<0&&i.tangent.negate(),i.axisPoint.copy(this._best);let l=r/Kl;return i.strength=1-l*l*(3-2*l),i.strength}along(e,t,i,s,r){let o,a,l;e==="river"?(o=this.riverLines[t],a=0,l=o.length/3):(o=this.windPos,[a,l]=this.windRanges[t]);let c=a+Math.min(l-2,Math.max(0,Math.floor(i*(l-1))));s.set(o[c*3],o[c*3+1],o[c*3+2]),r.set(o[c*3+3],o[c*3+4],o[c*3+5]).sub(s).normalize()}setFogDensity(e){this.riverMat.uniforms.uFogDensity.value=e,this.curtainMat.uniforms.uFogDensity.value=e,this.windMat.uniforms.uFogDensity.value=e}setViewport(e,t){this.windMat.uniforms.uPx.value=e/(2*Math.tan(t*Math.PI/360))}update(e,t,i,s,r){this.time+=e,this.riverMat.uniforms.uTime.value=this.time,this.curtainMat.uniforms.uTime.value=this.time,this.windMat.uniforms.uTime.value=this.time,this.streakAmt+=(s-this.streakAmt)*(1-Math.exp(-e*4));let o=this.streaks.material;if(o.opacity=this.streakAmt*.55,this.streaks.visible=this.streakAmt>.02,!this.streaks.visible)return;let a=Bs.crossVectors(i,r).normalize(),l=gi.crossVectors(a,i).normalize(),c=this.streakSeed.length/4;for(let h=0;h<c;h++){let u=this.streakSeed[h*4],d=this.streakSeed[h*4+1],g=((this.streakSeed[h*4+2]-this.time*2.2)%1+1)%1*90-45,v=this.streakSeed[h*4+3]*(.5+this.streakAmt);ei.copy(t).addScaledVector(a,Math.cos(u)*d).addScaledVector(l,Math.sin(u)*d).addScaledVector(i,g),this.streakPos.set([ei.x,ei.y,ei.z],h*6),ei.addScaledVector(i,-v),this.streakPos.set([ei.x,ei.y,ei.z],h*6+3)}this.streaks.geometry.getAttribute("position").needsUpdate=!0}};var f0=125,hM=90,E0=new x(0,1,0),g0=Me[0],uM=Me[1],dM=Me[2],pM=Me[3],mM=Me[4],fM=Me[5],gM=Me[6],vM=Me[7],EM=Me[8],Bn=new ye,kd=new ye,Vn=new x,Zl=new x,Ql=new ri,v0=new x;function vi(n,e,t,i,s,r=0,o=1,a=1,l=1){Bn.setFromUnitVectors(E0,n.dir),Ql.set((e()-.5)*s,e()*Math.PI*2,(e()-.5)*s),kd.setFromEuler(Ql),Bn.multiply(kd),Vn.copy(n.dir).multiplyScalar(Le+n.h+r),Zl.set(i*o,i*a,i*l),t.compose(Vn,Bn,Zl)}var qo=(n,e,t,i)=>{let s=t(),r=0;for(;r<4&&(s-=n[r],!(s<=0));r++);i.setHex(e[r]);let o=.85+t()*.3;return i.multiplyScalar(o)};function gs(n,e,t){let i=Le/e;return ds(n.x*i+t,n.y*i-t*.7,n.z*i+t*1.3)}var $l=class{constructor(){T(this,"group",new Ie);T(this,"grid",new vn(f0));T(this,"kinds",[]);T(this,"cells",new Map);T(this,"wanted",[]);T(this,"lastCentre",new x(1e9,0,0));T(this,"dirty",!0);T(this,"maxRadius",1e3);T(this,"radiusScale",1);T(this,"hab",{dir:new x,h:0,b:new Float32Array(5),wild:1,z:new Float32Array(Me.length)});this.buildKinds();for(let e of this.kinds)for(let t of e.parts)t.frustumCulled=!1,t.count=0,t.visible=!1,this.group.add(t)}setQuality(e){this.radiusScale=e==="high"?1:e==="medium"?.75:.55;for(let t of this.kinds)for(let i of t.parts){let s=i.material.userData.growUniform;s&&(s.value=t.radius*this.radiusScale)}this.dirty=!0}kind(e,t,i,s,r,o,a){let l=s.map(([c,h])=>{Sf(h,t);let u=new At(c,h,i);return u.name="scatter:"+e,u});for(let c of l)c.setColorAt(0,new I(1,1,1));this.kinds.push({name:e,parts:l,radius:t,max:i,chance:r,place:o,needsFlat:a,count:0})}buildKinds(){{let e=new _t(.05,.09,2.4,4,1,!0).translate(0,1.2,0),t=new di(.34,0).scale(1,1.3,1).translate(0,2.6,0),i=new Fe({color:2893372,roughness:.9}),s=new rt({color:new I(2.4,2.4,2.4)}),r=[16765562,11111423,9434588,16751812,14083327];this.kind("lantern-flower",480,2600,[[e,i],[t,s]],o=>{let l=(o.b[0]*.35+o.b[1]*1+o.b[2]*.3+o.b[3]*.7+o.b[4]*.25)*o.wild+o.z[0]*.6;return l<.01?0:.2*l*ge(-.15,.55,gs(o.dir,70,11))},(o,a,l,c)=>(vi(o,a,l,.7+a()*1,.3,-.1),o.z[0]>.3?c.setHex(11898111).multiplyScalar(.9+a()*.3):qo(o.b,r,a,c),!0))}{let e=new _t(.18,.36,5,5,1,!0).translate(0,2.5,0),t=new di(1,0).scale(2.2,3.4,2.2).translate(0,6.8,0),i=new Fe({color:2235696,roughness:.85}),s=new Fe({color:12120298,emissive:2059888,emissiveIntensity:1,roughness:.12,metalness:.25,flatShading:!0}),r=[10479832,11837695,9434592,16756944,14215423];this.kind("crystal-tree",1e3,900,[[e,i],[t,s]],o=>o.wild<.01?0:.03*(o.b[0]*.15+o.b[1]*.35+o.b[2]*1+o.b[3]*.15+o.b[4]*.5)*o.wild*ge(-.3,.4,gs(o.dir,160,23)),(o,a,l,c)=>(vi(o,a,l,.8+a()*1.4,.12,-.4),qo(o.b,r,a,c),!0),.35)}{let e=new bi(1,0).scale(1.4,.8,1.1),t=new Fe({color:9210024,emissive:1840692,roughness:.8,flatShading:!0});this.kind("float-stone",800,500,[[e,t]],i=>.022*(i.b[0]*.35+i.b[1]*.3+i.b[2]*.2+i.b[3]*.2+i.b[4]*1)*i.wild,(i,s,r,o)=>{let a=.8+s()*2.6;return Bn.setFromEuler(Ql.set(s()*6.3,s()*6.3,s()*6.3)),Vn.copy(i.dir).multiplyScalar(Le+i.h+2.2+s()*8*a),r.compose(Vn,Bn,Zl.set(a,a,a)),o.setRGB(1,1,1).multiplyScalar(.85+s()*.3),!0})}{let e=new Ds(.22,6,5,8).translate(0,3,0),t=e.getAttribute("position");for(let r=0;r<t.count;r++){let o=t.getY(r),a=o*.55,l=t.getX(r),c=t.getZ(r);t.setXYZ(r,l*Math.cos(a)-c*Math.sin(a)+Math.sin(o*.5)*.35,o,l*Math.sin(a)+c*Math.cos(a))}e.computeVertexNormals(),Rf(e,0,6,new I(.05,.02,.05),new I(1.6,.7,1.1),2.2);let i=new rt({vertexColors:!0}),s=[16763040,13672703,10551272,16754896,14739711];this.kind("spiral-reed",520,1800,[[e,i]],r=>r.wild<.01?0:.09*(r.b[3]*1+r.b[1]*.35+r.b[2]*.15)*r.wild*ge(-.1,.5,gs(r.dir,55,31)),(r,o,a,l)=>(vi(r,o,a,.6+o()*.9,.35,-.2),qo(r.b,s,o,l),!0))}{let e=new bi(1,0).translate(0,.55,0),t=new bi(.75,0).translate(.9,.35,.3),i=Oo([e,t]),s=new Fe({color:3819104,roughness:.95,flatShading:!0}),r=[5929556,6969996,4885124,9067120,6977686];this.kind("puff-bush",700,1500,[[i,s]],o=>o.wild<.01?0:.055*(o.b[0]*1+o.b[1]*.4+o.b[2]*.6+o.b[3]*.5+o.b[4]*.2)*o.wild*ge(-.2,.5,gs(o.dir,90,41)),(o,a,l,c)=>(vi(o,a,l,.9+a()*1.7,.3,-.35,1,.8,1),qo(o.b,r,a,c),!0),.45)}{let e=new nn(1.3,10).rotateX(-Math.PI/2),t=new rt({color:new I(1.5,1.5,1.5),side:zt,transparent:!0,opacity:.72,depthWrite:!1}),i=[16773320,14207231,13172720,16765156,15266047];this.kind("moon-petal",520,900,[[e,t]],s=>s.wild<.01?0:.03*(s.b[3]*.8+s.b[2]*.8+s.b[4]*.5+s.b[1]*.4)*s.wild*ge(0,.6,gs(s.dir,80,53)),(s,r,o,a)=>{let l=.7+r()*1.1;return Bn.setFromUnitVectors(E0,s.dir).multiply(kd.setFromEuler(Ql.set((r()-.5)*.5,r()*6.3,(r()-.5)*.5))),Vn.copy(s.dir).multiplyScalar(Le+s.h+1+r()*3.5),o.compose(Vn,Bn,Zl.set(l,l,l)),qo(s.b,i,r,a),!0})}{let e=new _t(.75,1.3,1,6,1).translate(0,.5,0),t=new Fe({color:6185584,roughness:.95,flatShading:!0,emissive:789014});this.kind("menhir",900,220,[[e,t]],i=>.005*(i.b[0]*1+i.b[1]*.6+i.b[4]*.4)*i.wild,(i,s,r,o)=>(vi(i,s,r,1+s()*1.1,.2,-1.2,1,4+s()*5,1),o.setRGB(1,1,1),!0),.3)}{let e=new _t(.09,.14,8.5,5).translate(0,4.25,0),t=new Ds(1.7,3.6,6).translate(0,9.6,0);this.kind("bamboo",620,3400,[[e,new Fe({color:5602374,roughness:.8})],[t,new Fe({color:3034410,roughness:.9})]],i=>.55*ge(.15,.6,i.z[8]),(i,s,r,o)=>(vi(i,s,r,.7+s()*.8,.08,-.3),o.setRGB(1,1,1).multiplyScalar(.85+s()*.3),!0))}{let e=new Ds(.55,9,5).translate(0,4.5,0),t=new Fe({color:723985,roughness:.22,metalness:.45,envMapIntensity:1.1});this.kind("glass-needle",1e3,1200,[[e,t]],i=>.075*ge(.1,.5,i.z[3]),(i,s,r,o)=>{let a=.6+s()*1.5;return vi(i,s,r,a,.7,-1.5,1,.8+s()*.9,1),o.setRGB(1,1,1),!0})}{let e=new bi(1,0),t=new Fe({color:3024418,roughness:.95,flatShading:!0});this.kind("ember-rock",800,900,[[e,t]],r=>.085*ge(.1,.5,r.z[6]),(r,o,a,l)=>{let c=.5+o()*2.2;return vi(r,o,a,c,.6,-c*.4,1,.7,1),l.setRGB(1,1,1),!0});let i=new di(.35,0),s=new rt({color:new I(3.2,1.1,.3)});this.kind("ember",450,900,[[i,s]],r=>r.z[6]<.2?0:.14*ge(.2,.6,r.z[6])*ge(0,.6,gs(r.dir,40,61)),(r,o,a,l)=>(vi(r,o,a,.6+o()*1.2,2,.05),l.setRGB(1,.6+o()*.4,.5+o()*.5),!0))}{let e=new Ds(.6,7,5).translate(0,3.5,0),t=new Fe({color:11070692,emissive:1727064,emissiveIntensity:1,roughness:.05,metalness:.3,transparent:!0,opacity:.78,flatShading:!0});this.kind("glass-spire",1e3,500,[[e,t]],i=>i.z[7]<.15?0:.02*ge(.15,.6,i.z[7])*ge(-.1,.5,gs(i.dir,120,71)),(i,s,r,o)=>(vi(i,s,r,.7+s()*1.8,.3,-.5,1,.7+s(),1),o.setRGB(1,1,1),!0))}{let e=new _t(.28,.5,6,5,1,!0).translate(0,3,0),t=new Ds(3.4,7.5,8,1,!0).rotateX(Math.PI).translate(0,5.2,0);this.kind("weeping-tree",900,700,[[e,new Fe({color:1975856,roughness:.9})],[t,new Fe({color:2772062,emissive:797246,roughness:.8,side:zt,flatShading:!0})]],i=>i.z[5]<.15?0:.05*ge(.15,.55,i.z[5])*ge(-.3,.4,gs(i.dir,110,83)),(i,s,r,o)=>(vi(i,s,r,.8+s()*1.1,.12,-.3),o.setRGB(1,1,1).multiplyScalar(.8+s()*.4),!0),.35)}{let e=new di(1,0).scale(.8,2.6,.8).translate(0,1.6,0),t=new Fe({color:14873343,emissive:3034234,emissiveIntensity:1,roughness:.08,metalness:.15,transparent:!0,opacity:.86,flatShading:!0});this.kind("ice-crystal",700,700,[[e,t]],i=>i.z[1]<.15||i.h<24?0:.06*ge(.15,.5,i.z[1])*ge(24,34,i.h)*ge(-.2,.5,gs(i.dir,60,97)),(i,s,r,o)=>(vi(i,s,r,.6+s()*1.8,.6,-.6),o.setRGB(1,1,1),!0))}{let e=new Ds(.75,1.3,5).translate(0,.55,0),t=new Fe({color:6965884,roughness:.95,flatShading:!0});this.kind("heather",460,2200,[[e,t]],i=>{let s=i.z[0]*.9+i.b[1]*i.wild*.45;return s<.01?0:.16*s*ge(-.1,.5,gs(i.dir,45,101))},(i,s,r,o)=>(vi(i,s,r,.7+s()*1.1,.3,-.1,1,.7+s()*.6,1),o.setRGB(.8+s()*.4,.75+s()*.3,.9+s()*.3),!0))}{let e=Oo([0,1,2,3].map(i=>new _t(.03,.06,2.6+i*.3,3).translate(Math.cos(i*1.7)*.4,1.3+i*.15,Math.sin(i*1.7)*.4))),t=new Fe({color:6057036,roughness:.9});this.kind("shore-reed",460,1400,[[e,t]],i=>.45*ge(.1,.4,i.z[2])*ge(.4,.9,i.h)*ge(3.5,2.2,i.h),(i,s,r,o)=>(vi(i,s,r,.8+s()*.7,.3,-.2),o.setRGB(1,1,1),!0))}{let e=new sn(.5,2.4,3,6).translate(0,1.2,0),t=new gt({color:526350,roughness:.07,clearcoat:1,clearcoatRoughness:.04});this.kind("ink-drip",700,500,[[e,t]],i=>{if(i.z[4]<=0)return 0;let s=Math.acos(Math.min(1,i.dir.dot(mM.dir)));return .05*ge(.02,.04,s)*ge(.1,.07,s)},(i,s,r,o)=>(vi(i,s,r,.6+s()*1.4,.4,-.8,1,.6+s()*1.4,1),o.setRGB(1,1,1),!0))}for(let e of this.kinds)this.maxRadius=Math.max(this.maxRadius,e.radius)}generate(e){let[t,i,s]=this.grid.unkey(e),r=ql(e,7),o=this.grid.point(t,i,s,.5,.5,new x),a=this.kinds.map(()=>({m:[],c:[],n:0})),l=this.hab,c=new he,h=new I,u=Math.acos(Math.min(1,o.dot(g0.dir)));for(let d=0;d<hM;d++){this.grid.point(t,i,s,r(),r(),l.dir);let p=r();if(u<oi(400)&&Math.acos(Math.min(1,l.dir.dot(g0.dir)))<oi(110)||(l.h=ps(l.dir),l.h<.5))continue;vd(l.dir,l.b);let g=0;for(let f=0;f<Me.length;f++){let m=Ur(Me[f],l.dir);l.z[f]=m,m>g&&(g=m)}if(l.wild=1-g,l.z[9]>.05)continue;let v=0;for(let f=0;f<this.kinds.length;f++){let m=this.kinds[f];if(v+=m.chance(l),!(p>=v)){if(m.needsFlat!==void 0&&(vl(l.dir,"surface",v0),1-v0.dot(l.dir)>m.needsFlat))break;if(m.place(l,r,c,h)){let E=a[f];for(let _=0;_<16;_++)E.m.push(c.elements[_]);E.c.push(h.r,h.g,h.b),E.n++}break}}}return{key:e,centre:o,per:a.map(d=>({m:new Float32Array(d.m),c:new Float32Array(d.c),n:d.n}))}}update(e,t,i=2.5){let s=Vn.copy(t).normalize();if(t.length()-Le>2500)this.cells.size&&(this.cells.clear(),this.dirty=!0);else if(s.distanceTo(this.lastCentre)*Le>30||this.dirty){this.lastCentre.copy(s),this.grid.near(s,this.maxRadius*this.radiusScale+60,this.wanted);let o=new Set(this.wanted);for(let c of this.cells.keys())o.has(c)||(this.cells.delete(c),this.dirty=!0);let a=new x,l=this.wanted.filter(c=>!this.cells.has(c)).map(c=>{let[h,u,d]=this.grid.unkey(c);return{k:c,d:this.grid.point(h,u,d,.5,.5,a).dot(s)}});if(l.length){l.sort((h,u)=>u.d-h.d);let c=performance.now();for(let{k:h}of l)if(this.cells.set(h,this.generate(h)),this.dirty=!0,performance.now()-c>i)break;this.cells.size<this.wanted.length&&this.lastCentre.set(1e9,0,0)}}this.dirty&&(this.repack(s),this.dirty=!1)}repack(e){let t=[...this.cells.values()].map(i=>({c:i,d:Math.acos(Math.min(1,i.centre.dot(e)))*Le}));t.sort((i,s)=>i.d-s.d);for(let i=0;i<this.kinds.length;i++){let s=this.kinds[i],r=s.radius*this.radiusScale+f0,o=0,a=s.parts[0],l=a.instanceMatrix.array,c=a.instanceColor.array;for(let{c:h,d:u}of t){if(u>r)break;let d=h.per[i];if(!d.n)continue;let p=Math.min(d.n,s.max-o);if(l.set(d.m.subarray(0,p*16),o*16),c.set(d.c.subarray(0,p*3),o*3),o+=p,o>=s.max)break}s.count=o;for(let h=0;h<s.parts.length;h++){let u=s.parts[h];h>0&&(u.instanceMatrix.array.set(l.subarray(0,o*16)),u.instanceColor.array.set(c.subarray(0,o*3))),u.count=o,u.visible=o>0,u.instanceMatrix.clearUpdateRanges(),u.instanceMatrix.addUpdateRange(0,Math.max(16,o*16)),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.clearUpdateRanges(),u.instanceColor.addUpdateRange(0,Math.max(3,o*3)),u.instanceColor.needsUpdate=!0)}}}counts(){let e={};for(let t of this.kinds)e[t.name]=t.count;return e}};var yM=280,y0=1600,x0="violet-flame-planet:dreams:v1",xM=60,_0=["A DOOR YOU REMEMBER FROM SOMEWHERE","THE SKY HERE KNOWS YOUR NAME","EVERY STONE IS DREAMING OF FLIGHT","THE MOON LEFT THIS HERE FOR YOU","SOMEONE IS HUMMING UNDER THE HILLS","THE RIVERS RUN BOTH WAYS AT NIGHT","YOU HAVE FLOWN HERE BEFORE","THE WIND IS MADE OF OLD SONGS","A LANTERN WAITS IN THE BAMBOO","THE PAGE TURNS WHEN YOU SLEEP","FEATHERS FALL UPWARD HERE","THE LAKE REMEMBERS THE SKY","THE STARS ARE CLOSER THAN THEY LOOK","SOMEWHERE A BELL IS RINGING UNDERWATER"],T0=[11832575,16765562,9434588,16751812,14083327],_M=`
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
  }`,TM=`
  uniform vec3 uCol;
  varying float vA;
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float a = (1.0 - r) * vA;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uCol * 1.8, a);
  }`;function MM(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d");e.clearRect(0,0,64,256);let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(255,255,255,0.95)"),t.addColorStop(1,"rgba(220,200,255,0.75)"),e.fillStyle=t,e.beginPath(),e.moveTo(32,6),e.bezierCurveTo(58,60,54,170,34,232),e.lineTo(30,232),e.bezierCurveTo(10,170,6,60,32,6),e.fill(),e.strokeStyle="rgba(0,0,0,0.55)",e.lineWidth=1;for(let s=24;s<225;s+=7)e.beginPath(),e.moveTo(32,s),e.lineTo(8+s%3,s-9),e.stroke(),e.beginPath(),e.moveTo(32,s),e.lineTo(56-s%3,s-9),e.stroke();e.strokeStyle="rgba(255,255,255,1)",e.lineWidth=2.5,e.beginPath(),e.moveTo(32,4),e.lineTo(32,252),e.stroke();let i=new Mi(n);return i.colorSpace=Si,i}var Od=class{constructor(){T(this,"points");T(this,"mat");T(this,"t",1);let t=new Float32Array(138);for(let s=0;s<46;s++){let r=new x(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(.4+Math.random()*.6);t.set([r.x,r.y,r.z],s*3)}let i=new qe;i.setAttribute("position",new Ue(new Float32Array(138),3)),i.setAttribute("aDir",new Ue(t,3)),this.mat=new lt({vertexShader:_M,fragmentShader:TM,uniforms:{uT:{value:1},uPx:{value:600},uCol:{value:new I}},transparent:!0,depthWrite:!1,blending:Tt}),this.points=new Yt(i,this.mat),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=8}fire(e,t,i){this.points.position.copy(e),this.mat.uniforms.uCol.value.copy(t),this.mat.uniforms.uPx.value=i,this.t=0,this.points.visible=!0}update(e){this.t>=1||(this.t=Math.min(1,this.t+e/1.3),this.mat.uniforms.uT.value=this.t,this.t>=1&&(this.points.visible=!1))}},ec=class{constructor(e){T(this,"events",e);T(this,"group",new Ie);T(this,"grid",new vn(yM));T(this,"cells",new Map);T(this,"found",new Set);T(this,"featherTaken",new Map);T(this,"keys",[]);T(this,"lastDir",new x(1e9,0,0));T(this,"motes");T(this,"halos");T(this,"haloPos");T(this,"haloCol");T(this,"feathers");T(this,"rings");T(this,"gems");T(this,"bursts",[]);T(this,"time",0);T(this,"px",600);T(this,"active",[]);T(this,"_m",new he);T(this,"_q",new ye);T(this,"_q2",new ye);T(this,"_p",new x);T(this,"_s",new x);T(this,"_d",new x);try{let o=localStorage.getItem(x0);if(o)for(let a of JSON.parse(o))this.found.add(a)}catch{}let t=160,i=40,s=16;this.motes=new At(new Ut(.85,8,6),new rt({color:new I(2.6,2.6,2.6)}),t),this.motes.setColorAt(0,new I(1,1,1)),this.haloPos=new Float32Array(t*3),this.haloCol=new Float32Array(t*3);let r=new qe;r.setAttribute("position",new Ue(this.haloPos,3)),r.setAttribute("color",new Ue(this.haloCol,3)),this.halos=new Yt(r,new Ti({size:11,sizeAttenuation:!0,map:Fr(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Tt})),this.feathers=new At(new cs(.9,3.2),new rt({map:MM(),color:new I(1.9,1.4,2.8),side:zt,alphaTest:.35,transparent:!0}),i),this.rings=new At(new wi(3.4,.24,8,40),new rt({color:new I(2.8,2.2,1.1)}),s),this.gems=new At(new di(.9,0),new rt({color:new I(3,2.6,1.6)}),s);for(let o of[this.motes,this.feathers,this.rings,this.gems])o.frustumCulled=!1,o.count=0;this.halos.frustumCulled=!1,this.group.add(this.motes,this.halos,this.feathers,this.rings,this.gems);for(let o=0;o<6;o++){let a=new Od;this.bursts.push(a),this.group.add(a.points)}}get dreamsFound(){let e=0;for(let t of this.found)t.endsWith(":mote")&&e++;return e}setViewport(e,t){this.px=e/(2*Math.tan(t*Math.PI/360))}save(){try{localStorage.setItem(x0,JSON.stringify([...this.found]))}catch{}}generate(e){let[t,i,s]=this.grid.unkey(e),r=ql(e,99),o=[],a=(h,u)=>{let d=this.grid.point(t,i,s,.1+r()*.8,.1+r()*.8,new x),p=Math.max(0,ps(d));return{dir:d,pos:d.clone().multiplyScalar(Le+p+h+r()*u)}},l=this.grid.point(t,i,s,.5,.5,new x),c=Ur(Me[9],l)>.2;if(r()<(c?.2:.62)){let{dir:h,pos:u}=a(5,9);o.push({id:`${e}:mote`,kind:"mote",pos:u,up:h,phase:r()*6.28,color:new I(T0[Math.floor(r()*T0.length)]),line:""})}if(!c&&r()<.13){let{dir:h,pos:u}=a(7,14);o.push({id:`${e}:feather`,kind:"feather",pos:u,up:h,phase:r()*6.28,color:new I(13150463),line:""})}if(!c&&r()<.045){let{dir:h,pos:u}=a(14,16);o.push({id:`${e}:echo`,kind:"echo",pos:u,up:h,phase:r()*6.28,color:new I(16767120),line:_0[Math.floor(r()*_0.length)]})}return o}update(e,t,i,s){this.time+=e;for(let u of this.bursts)u.update(e);if(this.group.visible=s,!s)return;let r=this._d.copy(i).normalize();if(r.distanceTo(this.lastDir)*Le>60){this.lastDir.copy(r),this.grid.near(r,y0,this.keys);let u=new Set(this.keys);for(let d of this.cells.keys())u.has(d)||this.cells.delete(d);for(let d of this.keys)this.cells.has(d)||this.cells.set(d,this.generate(d));this.active=[];for(let d of this.cells.values())for(let p of d)this.active.push(p)}let o=0,a=0,l=0,c=this.time;for(let u of this.active){if(u.kind!=="feather"&&this.found.has(u.id))continue;if(u.kind==="feather"){let v=this.featherTaken.get(u.id);if(v!==void 0&&c-v<xM)continue}let d=Math.sin(c*.9+u.phase)*1.2;this._p.copy(u.pos).addScaledVector(u.up,d);let p=this._p.distanceTo(t),g=u.kind==="mote"?7.5:u.kind==="feather"?8:6;if(p<g){this.collect(u,this._p);continue}if(!(p>y0))if(u.kind==="mote"&&o<160){let v=1+.15*Math.sin(c*3+u.phase);this._m.compose(this._p,this._q.identity(),this._s.set(v,v,v)),this.motes.setMatrixAt(o,this._m),this.motes.setColorAt(o,u.color),this.haloPos.set([this._p.x,this._p.y,this._p.z],o*3),this.haloCol.set([u.color.r*.9,u.color.g*.9,u.color.b*.9],o*3),o++}else u.kind==="feather"&&a<40?(this._q.setFromUnitVectors(Yo,u.up),this._q2.setFromAxisAngle(Yo,c*.8+u.phase),this._q.multiply(this._q2),this._q2.setFromAxisAngle(bM,.5+Math.sin(c*.7+u.phase)*.35),this._q.multiply(this._q2),this._m.compose(this._p,this._q,this._s.set(1,1,1)),this.feathers.setMatrixAt(a++,this._m)):u.kind==="echo"&&l<16&&(this._q.setFromUnitVectors(Yo,u.up),this._q2.setFromAxisAngle(Yo,c*.25+u.phase),this._q.multiply(this._q2),this._m.compose(this._p,this._q,this._s.set(1,1,1)),this.rings.setMatrixAt(l,this._m),this._q2.setFromAxisAngle(Yo,c*1.4),this._q.multiply(this._q2),this._m.compose(this._p,this._q,this._s.set(1,1.5,1)),this.gems.setMatrixAt(l,this._m),l++)}this.motes.count=o,this.feathers.count=a,this.rings.count=l,this.gems.count=l;for(let u of[this.motes,this.feathers,this.rings,this.gems])u.visible=u.count>0,u.instanceMatrix.needsUpdate=!0;this.motes.instanceColor&&(this.motes.instanceColor.needsUpdate=!0);let h=this.halos.geometry;h.setDrawRange(0,o),h.getAttribute("position").needsUpdate=!0,h.getAttribute("color").needsUpdate=!0,this.halos.visible=o>0}collect(e,t){if((this.bursts.find(s=>s.t>=1)??this.bursts[0]).fire(t,e.color,this.px),e.kind==="feather"){this.featherTaken.set(e.id,this.time),this.events.onFeather();return}this.found.add(e.id),this.save(),e.kind==="mote"?this.events.onMote(this.dreamsFound):this.events.onEcho(e.line)}get loaded(){return this.active.length}},Yo=new x(0,1,0),bM=new x(0,0,1);var wM=document.getElementById("loading-status"),SM=Math.cos(6e3/Le),Or=n=>{wM.textContent=n},tc=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function RM(){let n=document.getElementById("app"),e=new ja({antialias:!0,powerPreference:"high-performance"});e.setSize(window.innerWidth,window.innerHeight),e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.toneMapping=rf,e.toneMappingExposure=1.3,e.outputColorSpace=Si,e.shadowMap.enabled=!0,e.shadowMap.type=nf,e.domElement.classList.add("webgl"),n.appendChild(e.domElement);let t=new qa,i=18e-5;t.fog=new tn(2761040,i);let s=new jt(62,window.innerWidth/window.innerHeight,.5,8e4);s.position.copy(Me[0].dir).multiplyScalar(Le+100);let r=new Tl(t),o=Tf();Or("RAISING THE MOOR\u2026"),await tc();let a=_f(),l=new ko("surface",a,o.surface);t.add(l.group),l.prewarm(Me[0].dir,30),Or("PAINTING THE BACK OF THE PAGE\u2026"),await tc();let c=new ko("under",a,o.under);c.group.visible=!1,t.add(c.group);let h=Cf(t),u=new Al;t.add(u.surfaceGroup,u.underGroup),u.setLayer("surface"),Or("LIGHTING THE DREAM ROADS\u2026"),await tc();let d=new Jl;t.add(d.group);let p=new Xl;t.add(p.surfaceGroup,p.underGroup),p.setLayer("surface"),Or("GROWING THE WILDS\u2026"),await tc();let g=new $l;t.add(g.group),g.update(0,s.position,400),Or("CALLING SHION\u2026");let[v]=await Promise.all([Ml.load("models/raven_game_photoreal.glb"),r.loadEnvironment(e,t).catch(()=>{})]),f=new Cl,m=new Sl(v),E=[...h.perches,...p.perches,...d.perches];m.setPerches(E),t.add(m.object),m.attachInput(e.domElement),m.wind=(J,ie,me)=>m.layer==="surface"?d.windAt(J,ie,me):0,m.onHopFail=()=>f.showToast("NO STONE THAT WAY \u2014 TURN WITH A / D"),e.domElement.addEventListener("click",()=>{if(document.pointerLockElement!==e.domElement){let J=e.domElement.requestPointerLock();J&&typeof J.catch=="function"&&J.catch(()=>{})}});let _=new ec({onMote:J=>f.setDreams(J),onFeather:()=>{m.addTailwind(5),f.showToast("TAILWIND")},onEcho:J=>f.showToast(J)});t.add(_.group),f.setDreams(_.dreamsFound);let y=new ts(new zi({map:Fr("rgba(255,236,190,1)","rgba(200,160,255,0.4)"),color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1,opacity:.9}));y.scale.set(.045,.045,1),y.renderOrder=998,y.visible=!1,t.add(y);let R=new Ao(e);R.addPass(new Co(t,s));let b=new Un(new se(window.innerWidth,window.innerHeight),.6,.55,.8);R.addPass(b),R.addPass(new Po);let A=!0,P="high",w=J=>{P=J,V?.setQuality(J),l.setQuality(J),c.setQuality(J),g.setQuality(J),J==="high"?(e.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.moonLight.castShadow=!0,A=!0,H.setQualityFrac(1)):J==="medium"?(e.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),r.moonLight.castShadow=!1,A=!0,H.setQualityFrac(.65)):(e.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),r.moonLight.castShadow=!1,A=!1,H.setQualityFrac(.35)),He()},M=new Ie;t.add(M);let H=new Pl;H.onToast=J=>f.showToast(J),H.attachWorld(t),M.add(H.group);let F=new Ul;F.onToast=J=>f.showToast(J),M.add(F.group);let z=[H,F],V=null,j=null,q={camera:s,lightDir:Gi,sky:{top:new I,hor:new I,fog:new I,fogDensity:0,light:new I}},$=null,W=null;Ol.load().then(J=>{V=J,J.setQuality(P),M.add(J.group)}).catch(()=>{}),zl.load().then(J=>{$=J,M.add(J.group)}).catch(()=>{}),Vl.load().then(J=>{W=J,M.add(J.group)}).catch(()=>{});let ne=new Ie;t.add(ne);let fe=new Bl(ne),Ae=()=>{if(m.layer!=="surface"){f.showToast("NO VIPERS IN THE REFLECTION");return}let J=new x;m.forward(J);let ie=new x;m.upAt(m.pos,ie),fe.cast(m.time,m.pos,J,ie)||f.showToast(`VIPERS RETURN IN ${Math.ceil(fe.cooldownRemaining(m.time))}s`)};m.onSummon=Ae;let ue=document.getElementById("touch-ui"),Ge=new Gl(m,ue,Ae),Y=l;m.onLayerChange=J=>{r.setLayer(J,t),l.group.visible=J==="surface",c.group.visible=J==="under",M.visible=J==="surface",ne.visible=J==="surface",g.group.visible=J==="surface",d.group.visible=J==="surface",d.setFogDensity(J==="surface"?i:85e-5),p.setLayer(J),fe.clear(),u.setLayer(J),Y=J==="surface"?l:c;let ie=m.pos.clone().normalize();Y.prewarm(ie,40),f.showToast(J==="under"?"THE REFLECTION WORLD":"THE SURFACE")};let te=document.getElementById("btn-labels"),Ee=()=>{te.textContent=u.visible?"On":"Off"},ae=()=>{u.toggle(),u.setLayer(m.layer),Ee()};te.addEventListener("click",ae);let ke=document.getElementById("btn-invert");ke.addEventListener("click",()=>{m.invertY=!m.invertY,ke.textContent=m.invertY?"On":"Off"}),window.addEventListener("keydown",J=>{J.code==="KeyT"&&ae()});let De=document.getElementById("hud-controls"),Ye=document.getElementById("pad-lines"),ft=()=>{let J=getComputedStyle(De).display!=="none";De.classList.toggle("force-show",!J),De.classList.toggle("force-hide",J)},We=new Wl(m,{onLabels:ae,onHelp:ft,onToast:J=>f.showToast(J)}),ot=-1e9,k=-1e9;window.addEventListener("touchstart",()=>{ot=performance.now()},{passive:!0,capture:!0}),window.addEventListener("keydown",()=>{k=performance.now()}),window.addEventListener("mousedown",()=>{k=performance.now()});let Pt=!1,Ze="",tt=()=>{Pt=We.connected&&We.usedAt>Math.max(ot,k),ue.classList.toggle("pad",Pt),document.body.classList.toggle("pad-on",Pt),We.connected&&We.style!==Ze&&(Ze=We.style,Ye.innerHTML=i0(We.labels))};document.getElementById("sel-quality").addEventListener("change",J=>{w(J.target.value)});function He(){s.aspect=window.innerWidth/window.innerHeight,s.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight),R.setSize(window.innerWidth,window.innerHeight);let J=window.innerHeight*e.getPixelRatio();d.setViewport(J,s.fov),_.setViewport(J,s.fov)}window.addEventListener("resize",He),He();let Xe=new I,Ce=new I,L=(J,ie)=>{let me=ie==="surface"?Me:Qt;Xe.setRGB(0,0,0);let be=0;for(let le of me){let Se=Math.acos(Math.min(1,J.dot(le.dir))),Re=ge(le.radius*1.3,le.radius*.6,Se);Re<=0||(Ce.setHex(le.tint),Xe.r+=Ce.r*Re,Xe.g+=Ce.g*Re,Xe.b+=Ce.b*Re,be+=Re)}let Pe=Math.max(0,1-be);return Ce.setHex(ie==="surface"?lf:cf),Xe.r+=Ce.r*Pe,Xe.g+=Ce.g*Pe,Xe.b+=Ce.b*Pe,Xe.multiplyScalar(1/(be+Pe))},S=null;new URLSearchParams(window.location.search).has("debug")&&(S={flight:m,camera:s,scene:t,renderer:e,surfaceTerrain:l,underTerrain:c,scatter:g,finds:_,paths:d,landmarks:p,sky:r,perches:E,get pad(){return We},get shapeshifter(){return V},view(J,ie){j=J&&ie?{pos:J.clone(),target:ie.clone()}:null},showShion(J){v.group.visible=J},teleport(J,ie,me=60,be=0,Pe=35){let le=pl(J,ie),Se=le.clone(),Re=new x(0,1,0).addScaledVector(Se,-Se.y).normalize(),$e=new x().crossVectors(Re,Se).normalize(),U=be*Math.PI/180,oe=Re.clone().multiplyScalar(Math.cos(U)).addScaledVector($e,Math.sin(U)).normalize(),X=new x().crossVectors(Se,oe).normalize(),ee=m;ee.perched=!1,ee.currentPerch=null,ee.hopState=null,m.pos.copy(le).multiplyScalar(bt(le,"surface")+me),m.quat.setFromRotationMatrix(new he().makeBasis(X,Se,oe)),m.speed=Pe,ee.camInit=!1,l.prewarm(le,me)},hud:()=>({zone:document.getElementById("hud-zone")?.textContent,speed:m.speed,alt:m.altitude,wind:m.windStrength}),onRoad(J,ie,me,be=0,Pe=35){let le=new x,Se=new x;d.along(J,ie,me,le,Se);let Re=le.clone().normalize();le.addScaledVector(Re,be);let $e=Se.addScaledVector(Re,-Se.dot(Re)).normalize(),U=new x().crossVectors(Re,$e).normalize(),oe=m;oe.perched=!1,oe.currentPerch=null,oe.hopState=null,oe.camInit=!1,m.pos.copy(le),m.quat.setFromRotationMatrix(new he().makeBasis(U,Re,$e)),m.speed=Pe,l.prewarm(Re,Math.max(20,m.pos.length()-bt(Re,"surface")))},viewLandmark(J,ie=700,me=80,be=0){let Pe=p.list[J],le=Pe.base.clone().normalize(),Se=Pe.layer,Re=Me[0].dir,$e=Re.clone().addScaledVector(le,-Re.dot(le));$e.lengthSq()<1e-6&&($e=new x(0,1,0).addScaledVector(le,-le.y)),$e.normalize(),be&&$e.applyAxisAngle(le,be);let U=Se==="surface"?Le:Le-700,oe=le.clone().multiplyScalar(Math.cos(ie/U)).addScaledVector($e,Math.sin(ie/U)).normalize(),X=Se==="surface"?oe.clone():oe.clone().negate();m.layer!==Se&&(m.layer=Se,m.onLayerChange?.(Se));let ee=bt(oe,Se);m.pos.copy(oe).multiplyScalar(Se==="surface"?ee+me:ee-me);let pe=Pe.base.clone().addScaledVector(Pe.up,me).sub(m.pos);pe.addScaledVector(X,-pe.dot(X)).normalize();let st=new x().crossVectors(X,pe).normalize();m.quat.setFromRotationMatrix(new he().makeBasis(st,X,pe));let vt=m;return vt.perched=!1,vt.currentPerch=null,vt.hopState=null,vt.camInit=!1,m.speed=20,(Se==="surface"?l:c).prewarm(oe,me),Pe.name}},window.__vf=S);let D=new So,K=new x,Q=new x,Z=new x,Te="1",de=!0;w("high"),document.getElementById("loading").classList.add("done"),f.showToast("ZONE 1 \u2014 HOME MOOR");let _e=J=>{We.poll(),tt(),m.update(J),m.updateCamera(s,J),j&&(s.position.copy(j.pos),s.up.copy(j.pos).normalize(),s.lookAt(j.target)),Y.update(J,s.position),m.upAt(m.pos,Q),h.update(J,m.pos,Q),K.copy(m.pos).normalize(),r.setTint(L(K,m.layer)),r.update(J,s,m.pos,t),p.update(J,s.position,m.layer),m.forward(Z);let ie=m.windStrength>.01?m.windProbe.tangent:Z;if(d.update(J,m.pos,ie,m.layer==="surface"?m.windStrength:0,Q),m.layer==="surface"&&g.update(J,s.position),_.update(J,m.pos,s.position,m.layer==="surface"),m.layer==="surface"){let Se=ee=>K.dot(Me[ee].dir)>SM,Re=Se(1),$e=Se(0),U=Se(4),oe=Se(2),X=Se(3);H.group.visible=Re,F.group.visible=$e,Re&&H.update(J,m),$e&&F.update(J,m),V&&(V.group.visible=U,U&&(r.reflectColors(q.sky),q.sky.fog.copy(t.fog.color),q.sky.fogDensity=t.fog.density,V.update(J,m.pos,q))),$&&($.group.visible=oe,oe&&$.update(J)),W&&(W.group.visible=X,X&&W.update(J,m.pos)),fe.update(J,m.time,m.pos,Z,Q,z)}let me=ue.classList.contains("on")&&!Pt;if(m.perched&&m.hopTarget){y.visible=!0,y.position.copy(m.hopTarget.top).addScaledVector(Q,4);let Se=m.pos.distanceTo(m.hopTarget.top)/1e3,Re=Pt?`${We.labels.hop} \xB7 HOP`:me?"HOP":"F \xB7 HOP";f.hint(`${Re} TO ${m.hopTarget.name.toUpperCase()} \xB7 ${Se.toFixed(1)} KM`)}else y.visible=!1,m.perched?f.hint(me||Pt?"STICK \xB7 TURN TO FIND A STONE":"A / D \xB7 TURN TO FIND A STONE"):de&&f.hint("");de=m.perched,Ge.setPerched(m.perched);let be=pf(K,m.layer);be&&be.id!==Te&&(Te=be.id,f.showToast(`ZONE ${be.id} \u2014 ${be.name.toUpperCase()}`));let Pe=fe.cooldownRemaining(m.time),le=fe.vipers.filter(Se=>Se.alive).length;f.update({speed:m.speed,altitude:m.altitude,zone:be?be.name:m.layer==="surface"?"The Wilds":"Uncharted Dark",layer:m.hopping?"HOPPING":m.windStrength>.15?"WIND STREAM":m.layer==="surface"?"SURFACE":"REFLECTION",roll:m.rollRelative(),pitch:m.pitchRelative(),perched:m.perched,vipers:m.layer!=="surface"?"\u2014":le>0?`HUNTING \xB7 ${le}`:Pe>0?`READY IN ${Math.ceil(Pe)}s`:"READY"}),A?R.render():e.render(t,s)};e.setAnimationLoop(()=>_e(Math.min(D.getDelta(),.05))),S&&(S.pause=()=>e.setAnimationLoop(null),S.resume=()=>{D.getDelta(),e.setAnimationLoop(()=>_e(Math.min(D.getDelta(),.05)))},S.step=J=>_e(J))}RM().catch(n=>{console.error(n),Or(`SOMETHING WENT WRONG \u2014 ${n instanceof Error?n.message:String(n)}`)});
