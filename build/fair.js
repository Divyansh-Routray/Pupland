(()=>{var tm=Object.defineProperty;var zs=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var em=(i,t)=>{for(var e in t)tm(i,e,{get:t[e],enumerable:!0})};function pm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=Qr("canvas");return i.style.display="block",i}function su(...i){let t="THREE."+i.shift();sr?sr("log",t,...i):console.log(t,...i)}function Kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Kf(i);let t="THREE."+i.shift();if(sr)sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=Kf(i);let t="THREE."+i.shift();if(sr)sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wr(...i){let t=i.join(" ");t in Sd||(Sd[t]=!0,Ut(...i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function as(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function ru(i,t){return(i%t+t)%t}function gm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _m(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function xm(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function ym(i,t=1){return t-Math.abs(ru(i,t*2)-t)}function vm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Mm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Sm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bm(i,t){return i+Math.random()*(t-i)}function Em(i){return i*(.5-Math.random())}function wm(i){i!==void 0&&(bd=i);let t=bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tm(i){return i*Xr}function Am(i){return i*rr}function Rm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qf(i,t){if(t.constructor===Float32Array)return i;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jf(i,t){if(t.constructor===Float32Array)return i;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Im(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}function eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function ch(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Ym(i,t,e,n,s,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===rs,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=Ym(i,t,e,n,Ia,La,Da,Od);if(h){let u=new D;Ki.getBarycoord(Od,Ia,La,Da,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,l,c,u,new it)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,l,c,u,new it)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Ki.getNormal(Ia,La,Da,f.normal),h.face=f,h.barycoord=u}return h}function Ha(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ul.fromBufferAttribute(a,s),dl.fromBufferAttribute(a,r),e.distanceSqToSegment(ul,dl,_h,Yd)>n)return;_h.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_h);if(!(c<t.near||c>t.far))return{distance:c,point:Yd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function $d(i,t,e,n,s,r,o){let a=Ah.distanceSqToPoint(i);if(a<e){let l=new D;Ah.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function lu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function tf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Qm(i,t){let e=1-i;return e*e*t}function jm(i,t){return 2*(1-i)*i*t}function tg(i,t){return i*i*t}function Yr(i,t,e,n){return Qm(i,t)+jm(i,e)+tg(i,n)}function eg(i,t){let e=1-i;return e*e*e*t}function ng(i,t){let e=1-i;return 3*e*e*i*t}function ig(i,t){return 3*(1-i)*i*i*t}function sg(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return eg(i,t)+ng(i,e)+ig(i,n)+sg(i,s)}function rg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ep(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xo(r,o,e,a,l,c,0),o}function ep(i,t,e,n,s){let r;if(s===Mg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ef(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ef(o/n|0,i[o],i[o+1],r);return r&&mr(r,r.next)&&(vo(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||Be(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ag(i,n,s,r):og(i)){t.push(l.i,i.i,c.i),vo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lg(ys(i),t),xo(i,t,e,n,s,r,2)):o===2&&cg(i,t,e,n,s,r):xo(ys(i),t,e,n,s,r,1);break}}}function og(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Vr(s,a,r,l,o,c,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ag(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),_=Math.max(a,l,c),p=Math.max(h,u,f),g=Rh(d,m,t,e,n),y=Rh(_,p,t,e,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=g&&v&&v.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=p&&x!==s&&x!==o&&Vr(a,h,l,u,c,f,x.x,x.y)&&Be(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Vr(a,h,l,u,c,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=p&&x!==s&&x!==o&&Vr(a,h,l,u,c,f,x.x,x.y)&&Be(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Vr(a,h,l,u,c,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mr(n,s)&&ip(n,e,e.next,s)&&yo(n,s)&&yo(s,n)&&(t.push(n.i,e.i,s.i),vo(e),vo(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function cg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xg(o,a)){let l=sp(o,a);o=ys(o,o.next),l=ys(l,l.next),xo(o,t,e,n,s,r,0),xo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ep(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_g(c))}s.sort(ug);for(let r=0;r<s.length;r++)e=dg(s[r],e);return e}function ug(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dg(i,t){let e=fg(i,t);if(!e)return t;let n=sp(e,i);return ys(n,n.next),ys(e,e.next)}function fg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(mr(i,e))return e;do{if(mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&np(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);yo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&pg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function pg(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function mg(i,t,e,n){let s=i;do s.z===0&&(s.z=Rh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gg(s)}function gg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Rh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function np(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&np(i,t,e,n,s,r,o,a)}function xg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yg(i,t)&&(yo(i,t)&&yo(t,i)&&vg(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||mr(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function ip(i,t,e,n){let s=Xa(Be(i,t,e)),r=Xa(Be(i,t,n)),o=Xa(Be(e,n,i)),a=Xa(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&Wa(i,e,t)||r===0&&Wa(i,n,t)||o===0&&Wa(e,i,n)||a===0&&Wa(e,t,n))}function Wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xa(i){return i>0?1:i<0?-1:0}function yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ip(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function vg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sp(i,t){let e=Ch(i.i,i.x,i.y),n=Ch(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ef(i,t,e,n){let s=Ch(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ch(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function nf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Eg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(rf(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(rf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function op(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Rg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=op(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Rg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function ff(i,t){return i.distance-t.distance}function Dh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Dh(r[o],t,e,!0)}}function du(i,t,e,n){let s=Bg(n);switch(e){case Qh:return i*t;case kl:return i*t/s.components*s.byteLength;case Hl:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case jh:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Vl:return i*t*4/s.components*s.byteLength;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case Zl:case Kl:case $l:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jl:case Bo:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bg(i){switch(i){case In:case Zh:return{byteLength:1,components:1};case vr:case Kh:case li:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case ai:case Ol:case Gn:return{byteLength:4,components:1};case Jh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var pf,Uh,mf,Ss,gf,_r,rs,bn,Le,bs,xr,Es,Fh,Oh,_f,ws,xf,yf,vf,Mf,Sf,bf,Ef,wf,Bh,zh,Tf,Af,Rf,Cf,Pf,If,Lf,Df,Nf,$a,Qa,ja,er,tl,el,nl,il,Lo,Uf,Ff,_i,kh,Hh,Gh,Vh,Wh,Xh,qh,Sh,Of,Yh,Ts,yr,Nl,Ul,nr,pi,sl,nn,Bf,Do,vn,Fl,Di,In,Zh,Kh,vr,Ol,ai,Gn,li,Bl,zl,As,Jh,$h,Qh,jh,Kn,Ii,Ni,kl,Hl,os,Gl,Vl,No,Uo,Fo,Oo,Wl,Xl,ql,Yl,Zl,Kl,Jl,$l,Ql,Bo,jl,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,uc,dc,fc,pc,mc,gc,_c,xc,zo,yc,Kr,rl,Ka,bh,Eh,wh,Th,zf,ko,kf,Ui,en,Jr,$r,_e,Ja,Hf,Gf,Vf,Wf,tu,Xf,qf,eu,nu,Yf,iu,Xn,ir,Sd,sr,$f,gi,un,bd,Xr,rr,Ho,it,qn,D,Jc,Ed,Yt,$c,wd,Td,le,ks,ol,Lm,or,Dm,jc,Mn,ye,al,On,jr,ll,Vt,Hs,ei,Nm,Um,Wi,Ma,Un,Ad,Rd,An,ar,Fm,Cd,Gs,wi,Sa,Ur,Om,Bm,Pd,Id,Ld,Dd,zm,Vs,th,Ae,Ge,km,lr,tp,Xi,ba,Dt,dn,to,eo,ni,Ti,nh,Ai,Ws,Xs,Nd,ih,sh,rh,oh,ah,lh,Ki,ri,Ri,ii,Ea,qs,Ys,Zs,qi,Yi,fs,Fr,wa,Ta,ps,Xe,Aa,Hm,Ne,no,io,qt,Gm,Or,hh,Yn,Vm,Wn,uh,Ks,Fn,Br,tn,Ee,dh,Wm,Xm,si,qm,oi,Ci,fh,Ra,Ca,Ji,fn,Ud,ms,Pa,Fd,Ia,La,Da,ph,Na,Od,Ua,de,zr,Bd,zd,Zm,kd,Oa,mh,Hd,gh,so,cl,cr,Gd,Km,ro,hr,Js,Vd,Ba,Wd,Jm,kr,Hr,Bn,gs,$m,za,$i,Xd,hl,ur,ul,dl,qd,Gr,ka,_h,Yd,fl,Zd,Kd,oo,dr,Jd,Ah,Ga,Va,_s,ao,xs,Li,lo,co,Zn,Rn,Qi,ji,ho,zn,fr,pl,Qd,jd,xh,yh,vh,pr,uo,ml,fo,gl,po,mo,go,_l,xl,_o,Sn,Ph,mi,kn,Sg,Mo,So,bo,Cn,vs,ts,es,Eo,rp,Tg,Ag,Pn,yl,Ms,on,vl,Ml,ns,Sl,bl,El,wl,Hn,is,Tl,Al,Rl,wo,ss,Cl,Pl,ap,Il,To,Ao,Mh,lf,cf,Ll,Ya,Za,fi,Ro,Zi,hf,uf,yn,Co,Ih,Po,Qs,js,gr,Dl,hu,Pg,uu,Ig,Lg,Dg,Ng,Ug,Fg,Og,Lh,Ie,LM,df,Io,Nh,fu=zs(()=>{pf=0,Uh=1,mf=2,Ss=1,gf=2,_r=3,rs=0,bn=1,Le=2,bs=0,xr=1,Es=2,Fh=3,Oh=4,_f=5,ws=100,xf=101,yf=102,vf=103,Mf=104,Sf=200,bf=201,Ef=202,wf=203,Bh=204,zh=205,Tf=206,Af=207,Rf=208,Cf=209,Pf=210,If=211,Lf=212,Df=213,Nf=214,$a=0,Qa=1,ja=2,er=3,tl=4,el=5,nl=6,il=7,Lo=0,Uf=1,Ff=2,_i=0,kh=1,Hh=2,Gh=3,Vh=4,Wh=5,Xh=6,qh=7,Sh="attached",Of="detached",Yh=300,Ts=301,yr=302,Nl=303,Ul=304,nr=1e3,pi=1001,sl=1002,nn=1003,Bf=1004,Do=1005,vn=1006,Fl=1007,Di=1008,In=1009,Zh=1010,Kh=1011,vr=1012,Ol=1013,ai=1014,Gn=1015,li=1016,Bl=1017,zl=1018,As=1020,Jh=35902,$h=35899,Qh=1021,jh=1022,Kn=1023,Ii=1026,Ni=1027,kl=1028,Hl=1029,os=1030,Gl=1031,Vl=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Kl=37492,Jl=37496,$l=37488,Ql=37489,Bo=37490,jl=37491,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,_c=36283,xc=36284,zo=36285,yc=36286,Kr=2300,rl=2301,Ka=2302,bh=2303,Eh=2400,wh=2401,Th=2402,zf=3200,ko=0,kf=1,Ui="",en="srgb",Jr="srgb-linear",$r="linear",_e="srgb",Ja=7680,Hf=519,Gf=512,Vf=513,Wf=514,tu=515,Xf=516,qf=517,eu=518,nu=519,Yf=35044,iu="300 es",Xn=2e3,ir=2001;Sd={},sr=null;$f={[$a]:$a,[ja]:nl,[tl]:tl,[er]:el,[Qa]:Qa,[nl]:ja,[il]:il,[el]:er},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,Xr=Math.PI/180,rr=180/Math.PI;Ho={DEG2RAD:Xr,RAD2DEG:rr,generateUUID:as,clamp:ee,euclideanModulo:ru,mapLinear:gm,inverseLerp:_m,lerp:qr,damp:xm,pingpong:ym,smoothstep:vm,smootherstep:Mm,randInt:Sm,randFloat:bm,randFloatSpread:Em,seededRandom:wm,degToRad:Tm,radToDeg:Am,isPowerOfTwo:Rm,ceilPowerOfTwo:Cm,floorPowerOfTwo:ou,setQuaternionFromProperEuler:Pm,normalize:jf,denormalize:Qf},it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),x=Math.sin(y);g=Math.sin(g*y)/x,a=Math.sin(a*y)/x,l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+_*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jc.copy(this).projectOnVector(t),this.sub(Jc)}reflect(t){return this.sub(Jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new D,Ed=new qn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],p=s[3],g=s[6],y=s[1],x=s[4],v=s[7],T=s[2],b=s[5],M=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*p+a*x+l*b,r[6]=o*g+a*v+l*M,r[1]=c*_+h*y+u*T,r[4]=c*p+h*x+u*b,r[7]=c*g+h*v+u*M,r[2]=f*_+d*y+m*T,r[5]=f*p+d*x+m*b,r[8]=f*g+d*v+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(t,e)),this}rotate(t){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-t)),this}translate(t,e){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$c=new Yt,wd=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le=Im();ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=Qr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lm=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qc(s[o].image)):r.push(Qc(s[o]))}else r=Qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Dm=0,jc=new D,Mn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=vn,o=Di,a=Kn,l=In,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=as(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Yh;Mn.DEFAULT_ANISOTROPY=1;ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(d+1)/2,T=(g+1)/2,b=(h+f)/4,M=(u+_)/4,E=(m+p)/4;return x>v&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=M/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=M/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ll=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Vt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,_,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nm,t,Um)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Wi.crossVectors(n,Un),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Wi.crossVectors(n,Un)),Wi.normalize(),Ma.crossVectors(Un,Wi),s[0]=Wi.x,s[4]=Ma.x,s[8]=Un.x,s[1]=Wi.y,s[5]=Ma.y,s[9]=Un.y,s[2]=Wi.z,s[6]=Ma.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],y=n[3],x=n[7],v=n[11],T=n[15],b=s[0],M=s[4],E=s[8],R=s[12],C=s[1],I=s[5],O=s[9],V=s[13],N=s[2],H=s[6],q=s[10],G=s[14],st=s[3],X=s[7],j=s[11],nt=s[15];return r[0]=o*b+a*C+l*N+c*st,r[4]=o*M+a*I+l*H+c*X,r[8]=o*E+a*O+l*q+c*j,r[12]=o*R+a*V+l*G+c*nt,r[1]=h*b+u*C+f*N+d*st,r[5]=h*M+u*I+f*H+d*X,r[9]=h*E+u*O+f*q+d*j,r[13]=h*R+u*V+f*G+d*nt,r[2]=m*b+_*C+p*N+g*st,r[6]=m*M+_*I+p*H+g*X,r[10]=m*E+_*O+p*q+g*j,r[14]=m*R+_*V+p*G+g*nt,r[3]=y*b+x*C+v*N+T*st,r[7]=y*M+x*I+v*H+T*X,r[11]=y*E+x*O+v*q+T*j,r[15]=y*R+x*V+v*G+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],y=l*d-c*f,x=a*d-c*u,v=a*f-l*u,T=o*d-c*h,b=o*f-l*h,M=o*u-a*h;return e*(_*y-p*x+g*v)-n*(m*y-p*T+g*b)+s*(m*x-_*T+g*M)-r*(m*v-_*b+p*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],y=e*a-n*o,x=e*l-s*o,v=e*c-r*o,T=n*l-s*a,b=n*c-r*a,M=s*c-r*l,E=h*_-u*m,R=h*p-f*m,C=h*g-d*m,I=u*p-f*_,O=u*g-d*_,V=f*g-d*p,N=y*V-x*O+v*I+T*C-b*R+M*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(a*V-l*O+c*I)*H,t[1]=(s*O-n*V-r*I)*H,t[2]=(_*M-p*b+g*T)*H,t[3]=(f*b-u*M-d*T)*H,t[4]=(l*C-o*V-c*R)*H,t[5]=(e*V-s*C+r*R)*H,t[6]=(p*v-m*M-g*x)*H,t[7]=(h*M-f*v+d*x)*H,t[8]=(o*O-a*C+c*E)*H,t[9]=(n*C-e*O-r*E)*H,t[10]=(m*b-_*v+g*y)*H,t[11]=(u*v-h*b-d*y)*H,t[12]=(a*R-o*I-l*E)*H,t[13]=(e*I-n*R+s*E)*H,t[14]=(_*x-m*T-p*y)*H,t[15]=(h*T-u*x+f*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,_=o*h,p=o*u,g=a*u,y=l*c,x=l*h,v=l*u,T=n.x,b=n.y,M=n.z;return s[0]=(1-(_+g))*T,s[1]=(d+v)*T,s[2]=(m-x)*T,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+g))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(m+x)*M,s[9]=(p-y)*M,s[10]=(1-(f+_))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let c=1/o,h=1/a,u=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ir)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Xn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ir)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new D,ei=new Vt,Nm=new D(0,0,0),Um=new D(1,1,1),Wi=new D,Ma=new D,Un=new D,Ad=new Vt,Rd=new qn,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fm=0,Cd=new D,Gs=new qn,wi=new Vt,Sa=new D,Ur=new D,Om=new D,Bm=new qn,Pd=new D(1,0,0),Id=new D(0,1,0),Ld=new D(0,0,1),Dd={type:"added"},zm={type:"removed"},Vs={type:"childadded",child:null},th={type:"childremoved",child:null},Ae=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new An,n=new qn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Yt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Ld,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ur,Sa,this.up):wi.lookAt(Sa,Ur,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(wi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dd),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zm),th.child=t,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dd),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ae.DEFAULT_UP=new D(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ge=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},ba={h:0,s:0,l:0};Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=ru(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eh(o,r,t+1/3),this.g=eh(o,r,t),this.b=eh(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=tp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return le.workingToColorSpace(dn.copy(this),t),Math.round(ee(dn.r*255,0,255))*65536+Math.round(ee(dn.g*255,0,255))*256+Math.round(ee(dn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=en){le.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(ba);let n=qr(Xi.h,ba.h,e),s=qr(Xi.s,ba.s,e),r=qr(Xi.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Dt;Dt.NAMES=tp;to=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},eo=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new D,Ti=new D,nh=new D,Ai=new D,Ws=new D,Xs=new D,Nd=new D,ih=new D,sh=new D,rh=new D,oh=new ye,ah=new ye,lh=new ye,Ki=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Ti.subVectors(n,e),nh.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Ti),l=ni.dot(nh),c=Ti.dot(Ti),h=Ti.dot(nh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oh.setScalar(0),ah.setScalar(0),lh.setScalar(0),oh.fromBufferAttribute(t,e),ah.fromBufferAttribute(t,n),lh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oh,r.x),o.addScaledVector(ah,r.y),o.addScaledVector(lh,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Ti.subVectors(t,e),ni.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ni.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ws.subVectors(s,n),Xs.subVectors(r,n),ih.subVectors(t,n);let l=Ws.dot(ih),c=Xs.dot(ih);if(l<=0&&c<=0)return e.copy(n);sh.subVectors(t,s);let h=Ws.dot(sh),u=Xs.dot(sh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ws,o);rh.subVectors(t,r);let d=Ws.dot(rh),m=Xs.dot(rh);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Xs,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Nd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Nd,a);let g=1/(p+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),wa.subVectors(this.max,Fr),qs.subVectors(t.a,Fr),Ys.subVectors(t.b,Fr),Zs.subVectors(t.c,Fr),qi.subVectors(Ys,qs),Yi.subVectors(Zs,Ys),fs.subVectors(qs,Zs);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return!ch(e,qs,Ys,Zs,wa)||(e=[1,0,0,0,1,0,0,0,1],!ch(e,qs,Ys,Zs,wa))?!1:(Ta.crossVectors(qi,Yi),e=[Ta.x,Ta.y,Ta.z],ch(e,qs,Ys,Zs,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new D,new D,new D,new D,new D,new D,new D,new D],ii=new D,Ea=new ri,qs=new D,Ys=new D,Zs=new D,qi=new D,Yi=new D,fs=new D,Fr=new D,wa=new D,Ta=new D,ps=new D;Xe=new D,Aa=new it,Hm=0,Ne=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yf,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.array)}},no=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}},io=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}},qt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gm=new ri,Or=new D,hh=new D,Yn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(hh)),this.expandByPoint(Or.copy(t.center).sub(hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vm=0,Wn=new Vt,uh=new Ae,Ks=new D,Fn=new ri,Br=new ri,tn=new D,Ee=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?io:no)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return uh.lookAt(t),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Fn.min,Br.min),Fn.expandByPoint(tn),tn.addVectors(Fn.max,Br.max),Fn.expandByPoint(tn)):(Fn.expandByPoint(Br.min),Fn.expandByPoint(Br.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(t,c),tn.add(Ks)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let h=new D,u=new D,f=new D,d=new it,m=new it,_=new it,p=new D,g=new D;function y(R,C,I){c[R]=c[C]=c[I]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),u.sub(h),f.sub(h),m.sub(d),_.sub(d);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(O),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(O),a[R].add(p),a[C].add(p),a[I].add(p),l[R].add(g),l[C].add(g),l[I].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,C=x.length;R<C;++R){let I=x[R],O=I.start,V=I.count;for(let N=O,H=O+V;N<H;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new D,T=new D,b=new D,M=new D;function E(R){b.fromBufferAttribute(s,R),M.copy(b);let C=a[R];v.copy(C),v.sub(b.multiplyScalar(b.dot(C))).normalize(),T.crossVectors(M,C);let O=T.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,O)}for(let R=0,C=n.count;R<C;++R)c[R]&&E(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new Ne(f,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new D,Wm=new D,Xm=new Yt,si=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dh.subVectors(n,e).cross(Wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xm.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qm=0,oi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=as(),this.name="",this.type="Material",this.blending=xr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=zh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ci=new D,fh=new D,Ra=new D,Ca=new D,Ji=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fh.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(fh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fh).addScaledVector(Ra,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,x=n.z-o.z,v=Math.abs(l),T=Math.abs(c),b=Math.abs(h),M,E,R,C,I,O,V,N,H,q,G,st;if(v>=T&&v>=b?(R=l,O=u,H=m,st=g,l>=0?(M=c,E=h,C=f,I=d,V=_,N=p,q=y,G=x):(M=h,E=c,C=d,I=f,V=p,N=_,q=x,G=y)):T>=b?(R=c,O=f,H=_,st=y,c>=0?(M=h,E=l,C=d,I=u,V=p,N=m,q=x,G=g):(M=l,E=h,C=u,I=d,V=m,N=p,q=g,G=x)):(R=h,O=d,H=p,st=x,h>=0?(M=l,E=c,C=u,I=f,V=m,N=_,q=g,G=y):(M=c,E=l,C=f,I=u,V=_,N=m,q=y,G=g)),R===0)return null;let X=M/R,j=E/R,nt=1/R,Tt=C-X*O,Ht=I-j*O,Z=V-X*H,vt=N-j*H,At=q-X*st,Bt=G-j*st,Mt=At*vt-Bt*Z,zt=Tt*Bt-Ht*At,Pe=Z*Ht-vt*Tt;if(s){if(Mt<0||zt<0||Pe<0)return null}else if((Mt<0||zt<0||Pe<0)&&(Mt>0||zt>0||Pe>0))return null;let Gt=Mt+zt+Pe;if(Gt===0)return null;let te=nt*(Mt*O+zt*H+Pe*st);return(Gt>0?te<0:te>0)?null:this.at(te/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ud=new Vt,ms=new Ji,Pa=new Yn,Fd=new D,Ia=new D,La=new D,Da=new D,ph=new D,Na=new D,Od=new D,Ua=new D,de=class extends Ae{constructor(t=new Ee,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ph.fromBufferAttribute(u,t),o?Na.addScaledVector(ph,h):Na.addScaledVector(ph.sub(e),h))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Pa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Pa,Fd)===null||ms.origin.distanceToSquared(Fd)>(t.far-t.near)**2))&&(Ud.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,T=x;v<T;v+=3){let b=a.getX(v),M=a.getX(v+1),E=a.getX(v+2);s=Fa(this,g,t,n,c,h,u,b,M,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let y=a.getX(p),x=a.getX(p+1),v=a.getX(p+2);s=Fa(this,o,t,n,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,T=x;v<T;v+=3){let b=v,M=v+1,E=v+2;s=Fa(this,g,t,n,c,h,u,b,M,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let y=p,x=p+1,v=p+2;s=Fa(this,o,t,n,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};zr=new ye,Bd=new ye,zd=new ye,Zm=new ye,kd=new Vt,Oa=new D,mh=new Yn,Hd=new Vt,gh=new Ji,so=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sh,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oa),this.boundingBox.expandByPoint(Oa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oa),this.boundingSphere.expandByPoint(Oa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(s),t.ray.intersectsSphere(mh)!==!1&&(Hd.copy(s).invert(),gh.copy(t.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Of?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Bd.fromBufferAttribute(s.attributes.skinIndex,t),zd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(zr.copy(e),e.set(0,0,0,0)):(zr.set(e.x,e.y,e.z,1),e.set(0,0,0)),zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=zd.getComponent(r);if(o!==0){let a=Bd.getComponent(r);kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Zm.copy(zr).applyMatrix4(kd),o)}}return e.isVector4&&(e.w=zr.w),e.applyMatrix4(this.bindMatrixInverse)}},cl=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},cr=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,h=nn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gd=new Vt,Km=new Vt,ro=class i{constructor(t=[],e=[]){this.uuid=as(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Km;Gd.multiplyMatrices(a,e[r]),Gd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new cr(e,t,t,Kn,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Ut("Skeleton: No bone found with UUID:",r),o=new cl),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},hr=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new Vt,Vd=new Vt,Ba=[],Wd=new ri,Jm=new Vt,kr=new de,Hr=new Yn,Bn=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Wd.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Hr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Vd.multiplyMatrices(n,Js),kr.matrixWorld=Vd,kr.raycast(t,Ba);for(let o=0,a=Ba.length;o<a;o++){let l=Ba[o];l.instanceId=r,l.object=this,e.push(l)}Ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(s*this.count),s,this.count,kl,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new Yn,$m=new it(.5,.5),za=new D,$i=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],y=r[12],x=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,g-m,T-y).normalize(),s[1].setComponents(c+o,d+h,g+m,T+y).normalize(),s[2].setComponents(c+a,d+u,g+_,T+x).normalize(),s[3].setComponents(c-a,d-u,g-_,T-x).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,g-p,T-v).normalize();else if(s[4].setComponents(c-l,d-f,g-p,T-v).normalize(),e===Xn)s[5].setComponents(c+l,d+f,g+p,T+v).normalize();else if(e===ir)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=$m.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new Vt,hl=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},ur=class extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ul=new D,dl=new D,qd=new Vt,Gr=new Ji,ka=new Yn,_h=new D,Yd=new D,fl=class extends Ae{constructor(t=new Ee,e=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ul.fromBufferAttribute(e,s-1),dl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ul.distanceTo(dl);t.setAttribute("lineDistance",new qt(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;qd.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=h.getX(_),y=h.getX(_+1),x=Ha(this,t,Gr,l,g,y,_);x&&e.push(x)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(d),g=Ha(this,t,Gr,l,_,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=Ha(this,t,Gr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Ha(this,t,Gr,l,m-1,d,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Zd=new D,Kd=new D,oo=class extends fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zd.fromBufferAttribute(e,s),Kd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zd.distanceTo(Kd);t.setAttribute("lineDistance",new qt(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dr=class extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jd=new Vt,Ah=new Ji,Ga=new Yn,Va=new D,_s=class extends Ae{constructor(t=new Ee,e=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;Jd.copy(s).invert(),Ah.copy(t.ray).applyMatrix4(Jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let p=c.getX(m);Va.fromBufferAttribute(u,p),$d(Va,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Va.fromBufferAttribute(u,m),$d(Va,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ao=class extends Mn{constructor(t=[],e=Ts,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xs=class extends Mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Li=class extends Mn{constructor(t,e,n=ai,s,r,o,a=nn,l=nn,c,h=Ii,u=1){if(h!==Ii&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends Li{constructor(t,e=ai,n=Ts,s,r,o=nn,a=nn,l,c=Ii){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zn=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function m(_,p,g,y,x,v,T,b,M,E,R){let C=v/M,I=T/E,O=v/2,V=T/2,N=b/2,H=M+1,q=E+1,G=0,st=0,X=new D;for(let j=0;j<q;j++){let nt=j*I-V;for(let Tt=0;Tt<H;Tt++){let Ht=Tt*C-O;X[_]=Ht*y,X[p]=nt*x,X[g]=N,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[g]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(Tt/M),u.push(1-j/E),G+=1}}for(let j=0;j<E;j++)for(let nt=0;nt<M;nt++){let Tt=f+nt+H*j,Ht=f+nt+H*(j+1),Z=f+(nt+1)+H*(j+1),vt=f+(nt+1)+H*j;l.push(Tt,Ht,vt),l.push(Ht,Z,vt),st+=6}a.addGroup(d,st,R),d+=st,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Rn=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qi=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],p=n/2,g=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function y(){let v=new D,T=new D,b=0,M=(e-t)/n;for(let E=0;E<=r;E++){let R=[],C=E/r,I=C*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,N=V*l+a,H=Math.sin(N),q=Math.cos(N);T.x=I*H,T.y=-C*n+p,T.z=I*q,u.push(T.x,T.y,T.z),v.set(H,M,q).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-C),R.push(m++)}_.push(R)}for(let E=0;E<s;E++)for(let R=0;R<r;R++){let C=_[R][E],I=_[R+1][E],O=_[R+1][E+1],V=_[R][E+1];(t>0||R!==0)&&(h.push(C,I,V),b+=3),(e>0||R!==r-1)&&(h.push(I,O,V),b+=3)}c.addGroup(g,b,0),g+=b}function x(v){let T=m,b=new it,M=new D,E=0,R=v===!0?t:e,C=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),m++;let I=m;for(let O=0;O<=s;O++){let N=O/s*l+a,H=Math.cos(N),q=Math.sin(N);M.x=R*q,M.y=p*C,M.z=R*H,u.push(M.x,M.y,M.z),f.push(0,C,0),b.x=H*.5+.5,b.y=q*.5*C+.5,d.push(b.x,b.y),m++}for(let O=0;O<s;O++){let V=T+O,N=I+O;v===!0?h.push(N,N+1,V):h.push(N+1,N,V),E+=3}c.addGroup(g,E,v===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ji=class i extends Qi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ho=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new D,v=new D,T=new D;for(let b=0;b<e.length;b+=3)d(e[b+0],x),d(e[b+1],v),d(e[b+2],T),l(x,v,T,y)}function l(y,x,v,T){let b=T+1,M=[];for(let E=0;E<=b;E++){M[E]=[];let R=y.clone().lerp(v,E/b),C=x.clone().lerp(v,E/b),I=b-E;for(let O=0;O<=I;O++)O===0&&E===b?M[E][O]=R:M[E][O]=R.clone().lerp(C,O/I)}for(let E=0;E<b;E++)for(let R=0;R<2*(b-E)-1;R++){let C=Math.floor(R/2);R%2===0?(f(M[E][C+1]),f(M[E+1][C]),f(M[E][C])):(f(M[E][C+1]),f(M[E+1][C+1]),f(M[E+1][C]))}}function c(y){let x=new D;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let y=new D;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let v=p(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;o.push(v,1-T)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],v=o[y+2],T=o[y+4],b=Math.max(x,v,T),M=Math.min(x,v,T);b>.9&&M<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){let v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function m(){let y=new D,x=new D,v=new D,T=new D,b=new it,M=new it,E=new it;for(let R=0,C=0;R<r.length;R+=9,C+=6){y.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),b.set(o[C+0],o[C+1]),M.set(o[C+2],o[C+3]),E.set(o[C+4],o[C+5]),T.copy(y).add(x).add(v).divideScalar(3);let I=p(T);_(b,C+0,y,I),_(M,C+2,x,I),_(E,C+4,v,I)}}function _(y,x,v,T){T<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Vt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pl=class extends fr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Qd=new D,jd=new D,xh=new lu,yh=new lu,vh=new lu,pr=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),c=jd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),xh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,p),yh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,p),vh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),yh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),vh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(xh.calc(l),yh.calc(l),vh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};uo=class extends zn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends zn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y),Zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends zn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends zn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends zn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends zn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(tf(a,l.x,c.x,h.x,u.x),tf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},_l=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:pr,CubicBezierCurve:uo,CubicBezierCurve3:ml,EllipseCurve:fr,LineCurve:fo,LineCurve3:gl,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),xl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_o=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fo(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new po(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uo(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new fr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sn=class extends _o{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _o().fromJSON(s))}return this}};Ph=class{static triangulate(t,e,n=2){return rg(t,e,n)}},mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nf(t),sf(n,t);let o=t.length;e.forEach(nf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,sf(n,e[l]);let a=Ph.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};kn=class i extends Ee{constructor(t=new Sn([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Sg,x,v=!1,T,b,M,E;if(g){x=g.getSpacedPoints(h),v=!0,f=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,tt),b=new D,M=new D,E=new D}f||(p=0,d=0,m=0,_=0);let R=a.extractPoints(c),C=R.shape,I=R.holes;if(!mi.isClockWise(C)){C=C.reverse();for(let tt=0,ut=I.length;tt<ut;tt++){let lt=I[tt];mi.isClockWise(lt)&&(I[tt]=lt.reverse())}}function V(tt){let lt=10000000000000001e-36,wt=tt[0];for(let xt=1;xt<=tt.length;xt++){let Kt=xt%tt.length,Lt=tt[Kt],se=Lt.x-wt.x,re=Lt.y-wt.y,fe=se*se+re*re,F=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(wt.x),Math.abs(wt.y)),Ve=lt*F*F;if(fe<=Ve){tt.splice(Kt,1),xt--;continue}wt=Lt}}V(C),I.forEach(V);let N=I.length,H=C;for(let tt=0;tt<N;tt++){let ut=I[tt];C=C.concat(ut)}function q(tt,ut,lt){return ut||Wt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,lt)}let G=C.length;function st(tt,ut,lt){let wt,xt,Kt,Lt=tt.x-ut.x,se=tt.y-ut.y,re=lt.x-tt.x,fe=lt.y-tt.y,F=Lt*Lt+se*se,Ve=Lt*fe-se*re;if(Math.abs(Ve)>Number.EPSILON){let ne=Math.sqrt(F),Se=Math.sqrt(re*re+fe*fe),mt=ut.x-se/ne,ke=ut.y+Lt/ne,kt=lt.x-fe/Se,Xt=lt.y+re/Se,P=((kt-mt)*fe-(Xt-ke)*re)/(Lt*fe-se*re);wt=mt+Lt*P-tt.x,xt=ke+se*P-tt.y;let S=wt*wt+xt*xt;if(S<=2)return new it(wt,xt);Kt=Math.sqrt(S/2)}else{let ne=!1;Lt>Number.EPSILON?re>Number.EPSILON&&(ne=!0):Lt<-Number.EPSILON?re<-Number.EPSILON&&(ne=!0):Math.sign(se)===Math.sign(fe)&&(ne=!0),ne?(wt=-se,xt=Lt,Kt=Math.sqrt(F)):(wt=Lt,xt=se,Kt=Math.sqrt(F/2))}return new it(wt/Kt,xt/Kt)}let X=[];for(let tt=0,ut=H.length,lt=ut-1,wt=tt+1;tt<ut;tt++,lt++,wt++)lt===ut&&(lt=0),wt===ut&&(wt=0),X[tt]=st(H[tt],H[lt],H[wt]);let j=[],nt,Tt=X.concat();for(let tt=0,ut=N;tt<ut;tt++){let lt=I[tt];nt=[];for(let wt=0,xt=lt.length,Kt=xt-1,Lt=wt+1;wt<xt;wt++,Kt++,Lt++)Kt===xt&&(Kt=0),Lt===xt&&(Lt=0),nt[wt]=st(lt[wt],lt[Kt],lt[Lt]);j.push(nt),Tt=Tt.concat(nt)}let Ht;if(p===0)Ht=mi.triangulateShape(H,I);else{let tt=[],ut=[];for(let lt=0;lt<p;lt++){let wt=lt/p,xt=d*Math.cos(wt*Math.PI/2),Kt=m*Math.sin(wt*Math.PI/2)+_;for(let Lt=0,se=H.length;Lt<se;Lt++){let re=q(H[Lt],X[Lt],Kt);zt(re.x,re.y,-xt),wt===0&&tt.push(re)}for(let Lt=0,se=N;Lt<se;Lt++){let re=I[Lt];nt=j[Lt];let fe=[];for(let F=0,Ve=re.length;F<Ve;F++){let ne=q(re[F],nt[F],Kt);zt(ne.x,ne.y,-xt),wt===0&&fe.push(ne)}wt===0&&ut.push(fe)}}Ht=mi.triangulateShape(tt,ut)}let Z=Ht.length,vt=m+_;for(let tt=0;tt<G;tt++){let ut=f?q(C[tt],Tt[tt],vt):C[tt];v?(M.copy(T.normals[0]).multiplyScalar(ut.x),b.copy(T.binormals[0]).multiplyScalar(ut.y),E.copy(x[0]).add(M).add(b),zt(E.x,E.y,E.z)):zt(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<G;ut++){let lt=f?q(C[ut],Tt[ut],vt):C[ut];v?(M.copy(T.normals[tt]).multiplyScalar(lt.x),b.copy(T.binormals[tt]).multiplyScalar(lt.y),E.copy(x[tt]).add(M).add(b),zt(E.x,E.y,E.z)):zt(lt.x,lt.y,u/h*tt)}for(let tt=p-1;tt>=0;tt--){let ut=tt/p,lt=d*Math.cos(ut*Math.PI/2),wt=m*Math.sin(ut*Math.PI/2)+_;for(let xt=0,Kt=H.length;xt<Kt;xt++){let Lt=q(H[xt],X[xt],wt);zt(Lt.x,Lt.y,u+lt)}for(let xt=0,Kt=I.length;xt<Kt;xt++){let Lt=I[xt];nt=j[xt];for(let se=0,re=Lt.length;se<re;se++){let fe=q(Lt[se],nt[se],wt);v?zt(fe.x,fe.y+x[h-1].y,x[h-1].x+lt):zt(fe.x,fe.y,u+lt)}}}At(),Bt();function At(){let tt=s.length/3;if(f){let ut=0,lt=G*ut;for(let wt=0;wt<Z;wt++){let xt=Ht[wt];Pe(xt[2]+lt,xt[1]+lt,xt[0]+lt)}ut=h+p*2,lt=G*ut;for(let wt=0;wt<Z;wt++){let xt=Ht[wt];Pe(xt[0]+lt,xt[1]+lt,xt[2]+lt)}}else{for(let ut=0;ut<Z;ut++){let lt=Ht[ut];Pe(lt[2],lt[1],lt[0])}for(let ut=0;ut<Z;ut++){let lt=Ht[ut];Pe(lt[0]+G*h,lt[1]+G*h,lt[2]+G*h)}}n.addGroup(tt,s.length/3-tt,0)}function Bt(){let tt=s.length/3,ut=0;Mt(H,ut),ut+=H.length;for(let lt=0,wt=I.length;lt<wt;lt++){let xt=I[lt];Mt(xt,ut),ut+=xt.length}n.addGroup(tt,s.length/3-tt,1)}function Mt(tt,ut){let lt=tt.length;for(;--lt>=0;){let wt=lt,xt=lt-1;xt<0&&(xt=tt.length-1);for(let Kt=0,Lt=h+p*2;Kt<Lt;Kt++){let se=G*Kt,re=G*(Kt+1),fe=ut+wt+se,F=ut+xt+se,Ve=ut+xt+re,ne=ut+wt+re;Gt(fe,F,Ve,ne)}}}function zt(tt,ut,lt){l.push(tt),l.push(ut),l.push(lt)}function Pe(tt,ut,lt){te(tt),te(ut),te(lt);let wt=s.length/3,xt=y.generateTopUV(n,s,wt-3,wt-2,wt-1);ie(xt[0]),ie(xt[1]),ie(xt[2])}function Gt(tt,ut,lt,wt){te(tt),te(ut),te(wt),te(ut),te(lt),te(wt);let xt=s.length/3,Kt=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);ie(Kt[0]),ie(Kt[1]),ie(Kt[3]),ie(Kt[1]),ie(Kt[2]),ie(Kt[3])}function te(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ie(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _l[s.type]().fromJSON(s)),new i(n,t.options)}},Sg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(f,1-m),new it(_,1-g)]:[new it(a,1-l),new it(h,1-u),new it(d,1-m),new it(p,1-g)]}};Mo=class i extends ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},So=class i extends Ee{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,f=new it,d=new D,m=new D,_=new D,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let y=0;y<=e;y++){let x=n+y*h*s,v=Math.sin(x),T=Math.cos(x);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*T,o.push(u.x,u.y,u.z),f.x=y/e,f.y=b/(t.length-1),a.push(f.x,f.y);let M=l[3*b+0]*v,E=l[3*b+1],R=l[3*b+0]*T;c.push(M,E,R)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let v=x+y*t.length,T=v,b=v+t.length,M=v+t.length+1,E=v+1;r.push(T,b,E),r.push(M,E,b)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},bo=class i extends ho{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Cn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let y=g*f-o;for(let x=0;x<c;x++){let v=x*u-r;m.push(v,-y,0),_.push(0,0,1),p.push(x/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let x=y+c*g,v=y+c*(g+1),T=y+1+c*(g+1),b=y+1+c*g;d.push(x,v,b),d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},vs=class i extends Ee{constructor(t=new Sn([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;mi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];mi.isClockWise(y)===!0&&(m[p]=y.reverse())}let _=mi.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];d=d.concat(y)}for(let p=0,g=d.length;p<g;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=_.length;p<g;p++){let y=_[p],x=y[0]+u,v=y[1]+u,T=y[2]+u;n.push(x,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Eg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};ts=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let y=[],x=g/n,v=o+x*a,T=t*Math.cos(v),b=Math.sqrt(t*t-T*T),M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let R=E/e,C=s+R*r;u.x=-b*Math.cos(C),u.y=T,u.z=b*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(R+M,1-x),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let x=h[g][y+1],v=h[g][y],T=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&d.push(x,v,b),(g!==n-1||l<Math.PI)&&d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},es=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,m=new D;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,x=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(g,y,v),l.push(y,x,v)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Eo=class i extends Ee{constructor(t=new mo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new it,h=new D,u=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function _(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),y(),g()}function p(x){h=t.getPointAt(x/e,h);let v=o.normals[x],T=o.binormals[x];for(let b=0;b<=s;b++){let M=b/s*Math.PI*2,E=Math.sin(M),R=-Math.cos(M);l.x=R*v.x+E*T.x,l.y=R*v.y+E*T.y,l.z=R*v.z+E*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){let T=(s+1)*(x-1)+(v-1),b=(s+1)*x+(v-1),M=(s+1)*x+v,E=(s+1)*(x-1)+v;m.push(T,b,E),m.push(b,M,E)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)c.x=x/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _l[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};rp={clone:Rs,merge:pn},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=Ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yl=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ms=class extends oi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},on=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:r=t,a=2*e-n;break;case Th:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:o=t,l=2*n-e;break;case Th:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,x=(-1-d)*p+(1.5+d)*_+.5*m,v=d*p-d*_;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+y*o[c+T]+x*o[l+T]+v*o[u+T];return r}},bl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},El=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=d*f+m*2,y=u[g],x=u[g+1],v=t*f+m*2,T=h[v],b=h[v+1],M=Cg(n,e,y,T,s);r[m]=op(M,_,x,b,p)}return r}};Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qa(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qa(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qa(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&mm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=rl;is=class extends Hn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Kr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;Tl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="color";Al=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Al.prototype.ValueTypeName="number";Rl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},wo=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;ss=class extends Hn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Kr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;Cl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="vector";Pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new Pl,Il=class{constructor(t){this.manager=t!==void 0?t:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";To=class extends Ae{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ao=class extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mh=new Vt,lf=new D,cf=new D,Ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lf.setFromMatrixPosition(t.matrixWorld),e.position.copy(lf),cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ya=new D,Za=new qn,fi=new D,Ro=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ya,Za,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ya,Za,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new D,hf=new it,uf=new it,yn=class extends Ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,hf,uf),e.subVectors(uf,hf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Co=class extends Ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends Ll{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Qs=-90,js=1,gr=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Qs,js,t,e);s.layers=this.layers,this.add(s);let r=new yn(Qs,js,t,e);r.layers=this.layers,this.add(r);let o=new yn(Qs,js,t,e);o.layers=this.layers,this.add(o);let a=new yn(Qs,js,t,e);a.layers=this.layers,this.add(a);let l=new yn(Qs,js,t,e);l.layers=this.layers,this.add(l);let c=new yn(Qs,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Dl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},hu="\\[\\]\\.:\\/",Pg=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",Ig="[^"+hu.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",uu),Dg=/(WCOD+)?/.source.replace("WCOD",Ig),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Fg=new RegExp("^"+Lg+Dg+Ng+Ug+"$"),Og=["material","materials","bones","map"],Lh=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Lh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];LM=new Float32Array(1),df=new Vt,Io=class{constructor(t,e,n=0,s=1/0){this.ray=new Ji(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return df.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(t,e=!0,n=[]){return Dh(t,this,n,e),n.sort(ff),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dh(t[s],this,n,e);return n.sort(ff),n}};Nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Cp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Ty(i,t,e,n,s,r){let o=new Dt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let x=y.isScene===!0?y.background:null;if(x&&x.isTexture){let v=y.backgroundBlurriness>0;x=t.get(x,v)}return x}function m(y){let x=!1,v=d(y);v===null?p(o,a):v&&v.isColor&&(p(v,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,x){let v=d(x);v&&v.isCubeTexture?(c===void 0&&(c=new de(new Zn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Rs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pp),c.material.toneMapped=le.getTransfer(v.colorSpace)!==_e,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new de(new Cn(2,2),new Pn({name:"BackgroundMaterial",uniforms:Rs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(vc,cu(i)),e.buffers.color.setClear(vc.r,vc.g,vc.b,x,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),a=x,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:_,dispose:g}}function Ay(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,O,V,N,H){let q=!1,G=u(I,N,V,O);r!==G&&(r=G,c(r.object)),q=d(I,N,V,H),q&&m(I,N,V,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(I,O,V,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,O,V,N){let H=N.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let G=I.isInstancedMesh===!0?I.id:0,st=q[G];st===void 0&&(st={},q[G]=st);let X=st[V.id];X===void 0&&(X={},st[V.id]=X);let j=X[H];return j===void 0&&(j=f(l()),X[H]=j),j}function f(I){let O=[],V=[],N=[];for(let H=0;H<e;H++)O[H]=0,V[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:N,object:I,attributes:{},index:null}}function d(I,O,V,N){let H=r.attributes,q=O.attributes,G=0,st=V.getAttributes();for(let X in st)if(st[X].location>=0){let nt=H[X],Tt=q[X];if(Tt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Tt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Tt=I.instanceColor)),nt===void 0||nt.attribute!==Tt||Tt&&nt.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function m(I,O,V,N){let H={},q=O.attributes,G=0,st=V.getAttributes();for(let X in st)if(st[X].location>=0){let nt=q[X];nt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor));let Tt={};Tt.attribute=nt,nt&&nt.data&&(Tt.data=nt.data),H[X]=Tt,G++}r.attributes=H,r.attributesNum=G,r.index=N}function _(){let I=r.newAttributes;for(let O=0,V=I.length;O<V;O++)I[O]=0}function p(I){g(I,0)}function g(I,O){let V=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;V[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),H[I]!==O&&(i.vertexAttribDivisor(I,O),H[I]=O)}function y(){let I=r.newAttributes,O=r.enabledAttributes;for(let V=0,N=O.length;V<N;V++)O[V]!==I[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function x(I,O,V,N,H,q,G){G===!0?i.vertexAttribIPointer(I,O,V,H,q):i.vertexAttribPointer(I,O,V,N,H,q)}function v(I,O,V,N){_();let H=N.attributes,q=V.getAttributes(),G=O.defaultAttributeValues;for(let st in q){let X=q[st];if(X.location>=0){let j=H[st];if(j===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let nt=j.normalized,Tt=j.itemSize,Ht=t.get(j);if(Ht===void 0)continue;let Z=Ht.buffer,vt=Ht.type,At=Ht.bytesPerElement,Bt=vt===i.INT||vt===i.UNSIGNED_INT||j.gpuType===Ol;if(j.isInterleavedBufferAttribute){let Mt=j.data,zt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Pe=j.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Gt=0;Gt<X.locationSize;Gt++)g(X.location+Gt,Mt.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)p(X.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Gt=0;Gt<X.locationSize;Gt++)x(X.location+Gt,Tt/X.locationSize,vt,nt,zt*At,(Pe+Tt/X.locationSize*Gt)*At,Bt)}else{if(j.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)g(X.location+Mt,j.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)p(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Mt=0;Mt<X.locationSize;Mt++)x(X.location+Mt,Tt/X.locationSize,vt,nt,Tt*At,Tt/X.locationSize*Mt*At,Bt)}}else if(G!==void 0){let nt=G[st];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(X.location,nt);break;case 3:i.vertexAttrib3fv(X.location,nt);break;case 4:i.vertexAttrib4fv(X.location,nt);break;default:i.vertexAttrib1fv(X.location,nt)}}}}y()}function T(){R();for(let I in n){let O=n[I];for(let V in O){let N=O[V];for(let H in N){let q=N[H];for(let G in q)h(q[G].object),delete q[G];delete N[H]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let V in O){let N=O[V];for(let H in N){let q=N[H];for(let G in q)h(q[G].object),delete q[G];delete N[H]}}delete n[I.id]}function M(I){for(let O in n){let V=n[O];for(let N in V){let H=V[N];if(H[I.id]===void 0)continue;let q=H[I.id];for(let G in q)h(q[G].object),delete q[G];delete H[I.id]}}}function E(I){for(let O in n){let V=n[O],N=I.isInstancedMesh===!0?I.id:0,H=V[N];if(H!==void 0){for(let q in H){let G=H[q];for(let st in G)h(G[st].object),delete G[st];delete H[q]}delete V[N],Object.keys(V).length===0&&delete n[O]}}}function R(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Ry(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Kn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let E=M===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==In&&M!==Gn&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,maxSamples:T,samples:b}}function Py(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,x=y*4,v=g.clippingState||null;l.value=v,v=h(m,f,x,d);for(let T=0;T!==x;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function cp(i,t,e){return new Wo(i,{minFilter:Di,generateMipmaps:t,type:li,colorSpace:Jr,depthBuffer:e})}function Xo(i,t,e){return new Pn({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:bn,blending:bs,depthTest:!1,depthWrite:!1})}function Fy(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Oy(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function By(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ly}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hp(){return Xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function up(){return Xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Nl||d===Ul)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Wo(m.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Nl||d===Ul,_=d===Ts||d===yr;if(m||_){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Sc(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Sc(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Nl?f.mapping=Ts:d===Ul&&(f.mapping=yr),f}function l(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ky(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("WebGLRenderer: "+n+" extension not supported."),s}}}function Hy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,x=p.count>=65535?io:no,v=new x(Math.ceil(y/3)*6,1),T=v.array;if(_!==null){let M=_.array;g=_.version;for(let E=0,R=0;E<y;E+=3){let C=M[E+0],I=M[E+1],O=M[E+2];T[R++]=C,T[R++]=I,T[R++]=I,T[R++]=O,T[R++]=O,T[R++]=C}}else{g=p.version;for(let M=0,E=0;M<y;M+=3){let R=M+0,C=M+1,I=M+2;T[E++]=R,T[E++]=C,T[E++]=C,T[E++]=I,T[E++]=I,T[E++]=R}}v.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,v)}function f(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Gy(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wy(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*T*4*u),M=new jr(b,v,T,u);M.type=Gn,M.needsUpdate=!0;let E=x*4;for(let C=0;C<u;C++){let I=p[C],O=g[C],V=y[C],N=v*T*4*C;for(let H=0;H<I.count;H++){let q=H*E;d===!0&&(s.fromBufferAttribute(I,H),b[N+q+0]=s.x,b[N+q+1]=s.y,b[N+q+2]=s.z,b[N+q+3]=0),m===!0&&(s.fromBufferAttribute(O,H),b[N+q+4]=s.x,b[N+q+5]=s.y,b[N+q+6]=s.z,b[N+q+7]=0),_===!0&&(s.fromBufferAttribute(V,H),b[N+q+8]=s.x,b[N+q+9]=s.y,b[N+q+10]=s.z,b[N+q+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new it(v,T)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Xy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function Yy(i,t,e,n,s,r){let o=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ee;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new de(h,u),d=new Co(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,y=null,x=[],v=!1;this.setSize=function(T,b){o.setSize(T,b),a!==null&&a.setSize(T,b),l!==null&&l.setSize(T,b);for(let M=0;M<x.length;M++){let E=x[M];E.setSize&&E.setSize(T,b)}},this.setEffects=function(T){x=T,v=x.length>0&&x[0].isRenderPass===!0;let b=o.width,M=o.height;x.length>0&&a===null&&(a=new On(b,M,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new On(b,M,{type:li,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&x.some(R=>R.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Li(b,M),r===!0&&(c.format=Ni,c.type=As)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let R=0;R<x.length;R++){let C=x[R];C.setSize&&C.setSize(b,M),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,b){if(p||T.toneMapping===_i&&x.length===0)return!1;if(y=b,b!==null){let M=b.width,E=b.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return v===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=_i,!0},this.hasRenderPass=function(){return v},this.end=function(T,b){T.toneMapping=g,p=!0;let M=o,E=a;for(let R=0;R<x.length;R++){let C=x[R];C.enabled!==!1&&(C.render(T,E,M,b),C.needsSwap!==!1&&(M=E,E=E===a?l:a))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,u.defines={},le.getTransfer(m)===_e&&(u.defines.SRGB_TRANSFER="");let R=qy[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,T.setRenderTarget(y),T.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=fp[t];e===void 0&&(e=new Int32Array(t),fp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Qy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;gp.set(n),i.uniformMatrix2fv(this.addr,!1,gp),Ke(e,n)}}function jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;mp.set(n),i.uniformMatrix3fv(this.addr,!1,mp),Ke(e,n)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;pp.set(n),i.uniformMatrix4fv(this.addr,!1,pp),Ke(e,n)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function wc(i){return i.version===0&&(i.compareFunction=nu,i.needsUpdate=!0),i}function cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wc(Np):r=Dp,e.setTexture2D(t||r,s)}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Op,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wc(Up):r=Bp,e.setTextureCube(t||r,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fp,s)}function fv(i){switch(i){case 5126:return Zy;case 35664:return Ky;case 35665:return Jy;case 35666:return $y;case 35674:return Qy;case 35675:return jy;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return ov;case 36295:return av;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}function pv(i,t){i.uniform1fv(this.addr,t)}function mv(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function gv(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function _v(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function xv(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yv(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vv(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mv(i,t){i.uniform1iv(this.addr,t)}function Sv(i,t){i.uniform2iv(this.addr,t)}function bv(i,t){i.uniform3iv(this.addr,t)}function Ev(i,t){i.uniform4iv(this.addr,t)}function wv(i,t){i.uniform1uiv(this.addr,t)}function Tv(i,t){i.uniform2uiv(this.addr,t)}function Av(i,t){i.uniform3uiv(this.addr,t)}function Rv(i,t){i.uniform4uiv(this.addr,t)}function Cv(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=wc(Np):o=Dp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Pv(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Op,r[o])}function Iv(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=wc(Up):o=Bp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Lv(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fp,r[o])}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return _v;case 35674:return xv;case 35675:return yv;case 35676:return vv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return bv;case 35669:case 35673:return Ev;case 5125:return wv;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}function _p(i,t){i.seq.push(t),i.map[t.id]=t}function Nv(i,t,e){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),o=pu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_p(e,c===void 0?new gu(a,i,t):new _u(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new xu(a),_p(e,u)),e=u}}}function xp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Ov(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Bv(i){le._getMatrix(yp,le.workingColorSpace,i);let t=`mat3( ${yp.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ov(i.getShaderSource(t),a)}else return r}function zv(i,t){let e=Bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Hv(i,t){let e=kv[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Gv(){le.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function Wv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vo(i){return i!==""}function Mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function yu(i){return i.replace(qv,Yv)}function Yv(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}function bp(i){return i.replace(Zv,Kv)}function Kv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ep(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $v(i){return Jv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function jv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function e1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t1[i.combine]||"ENVMAP_BLENDING_NONE"}function n1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$v(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jv(e),u=e1(e),f=Vv(e),d=Wv(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vo).join(`
`),p.length>0&&(p+=`
`)):(_=[Ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),p=[Ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?jt.tonemapping_pars_fragment:"",e.toneMapping!==_i?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,zv("linearToOutputTexel",e.outputColorSpace),Gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vo).join(`
`)),o=yu(o),o=Mp(o,e),o=Sp(o,e),a=yu(a),a=Mp(a,e),a=Sp(a,e),o=bp(o),a=bp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+o,x=g+p+a,v=xp(s,s.VERTEX_SHADER,y),T=xp(s,s.FRAGMENT_SHADER,x);s.attachShader(m,v),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(v)||"",V=s.getShaderInfoLog(T)||"",N=I.trim(),H=O.trim(),q=V.trim(),G=!0,st=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,T);else{let X=vp(s,v,"vertex"),j=vp(s,T,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+X+`
`+j)}else N!==""?Ut("WebGLProgram: Program Info Log:",N):(H===""||q==="")&&(st=!1);st&&(C.diagnostics={runnable:G,programLog:N,vertexShader:{log:H,prefix:_},fragmentShader:{log:q,prefix:p}})}s.deleteShader(v),s.deleteShader(T),M=new Mr(s,m),E=Xv(s,m)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,Uv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=T,this}function s1(i){return i===os||i===Bo||i===zo}function r1(i,t,e,n,s,r){let o=new ar,a=new vu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,E,R,C,I,O){let V=C.fog,N=I.geometry,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=t.get(M.envMap||H,q),st=f[M.type],X=n.precision;M.precision!==null&&(X=n.getMaxPrecision(M.precision),X!==M.precision&&Ut("WebGLProgram.getParameters:",M.precision,"not supported, using",X,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=j!==void 0?j.length:0,Tt=0;N.morphAttributes.position!==void 0&&(Tt=1),N.morphAttributes.normal!==void 0&&(Tt=2),N.morphAttributes.color!==void 0&&(Tt=3);let Ht,Z,vt,At;if(st){let St=yi[st];Ht=St.vertexShader,Z=St.fragmentShader}else{Ht=M.vertexShader,Z=M.fragmentShader;let St=a.getVertexShaderStage(M),xe=a.getFragmentShaderStage(M);a.update(M,St,xe),vt=St.id,At=xe.id}let Bt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),zt=I.isInstancedMesh===!0,Pe=I.isBatchedMesh===!0,Gt=!!M.map,te=!!M.matcap,ie=!!G,tt=ie&&G.isPMREMTexture===!0,ut=!!M.aoMap,lt=!!M.lightMap,wt=!!M.bumpMap&&M.wireframe===!1,xt=!!M.normalMap,Kt=!!M.displacementMap,Lt=!!M.emissiveMap,se=!!M.metalnessMap,re=!!M.roughnessMap,fe=M.anisotropy>0,F=M.clearcoat>0,Ve=M.diffuseRoughness>0,ne=M.dispersion>0,Se=M.retroreflectivity>0,mt=M.iridescence>0,ke=M.sheen>0,kt=M.transmission>0,Xt=fe&&!!M.anisotropyMap,P=F&&!!M.clearcoatMap,S=F&&!!M.clearcoatNormalMap,z=F&&!!M.clearcoatRoughnessMap,rt=Ve&&!!M.diffuseRoughnessMap,Q=mt&&!!M.iridescenceMap,ct=mt&&!!M.iridescenceThicknessMap,gt=ke&&!!M.sheenColorMap,K=ke&&!!M.sheenRoughnessMap,J=!!M.specularMap,dt=!!M.specularColorMap,L=!!M.specularIntensityMap,$=kt&&!!M.transmissionMap,Y=kt&&!!M.thicknessMap,ft=!!M.gradientMap,at=!!M.alphaMap,ht=M.alphaTest>0,Nt=!!M.alphaHash,Qt=!!M.extensions,ot=_i;M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ot=tt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,$t={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:Ht,fragmentShader:Z,defines:M.defines,customVertexShaderID:vt,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&I._colorsTexture!==null,instancing:zt,instancingColor:zt&&I.instanceColor!==null,instancingMorph:zt&&I.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Gt,matcap:te,envMap:ie,envMapMode:ie&&G.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ot.length-1:null,envMapSize:tt?Ot[0].width:null,aoMap:ut,lightMap:lt,bumpMap:wt,normalMap:xt,displacementMap:Kt,emissiveMap:Lt,normalMapObjectSpace:xt&&M.normalMapType===kf,normalMapTangentSpace:xt&&M.normalMapType===ko,packedNormalMap:xt&&M.normalMapType===ko&&s1(M.normalMap.format),metalnessMap:se,roughnessMap:re,anisotropy:fe,anisotropyMap:Xt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Ve,diffuseRoughnessMap:rt,dispersion:ne,retroreflection:Se,iridescence:mt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:ke,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:J,specularColorMap:dt,specularIntensityMap:L,transmission:kt,transmissionMap:$,thicknessMap:Y,gradientMap:ft,opaque:M.transparent===!1&&M.blending===xr&&M.alphaToCoverage===!1,alphaMap:at,alphaTest:ht,alphaHash:Nt,combine:M.combine,mapUv:Gt&&d(M.map.channel),aoMapUv:ut&&d(M.aoMap.channel),lightMapUv:lt&&d(M.lightMap.channel),bumpMapUv:wt&&d(M.bumpMap.channel),normalMapUv:xt&&d(M.normalMap.channel),displacementMapUv:Kt&&d(M.displacementMap.channel),emissiveMapUv:Lt&&d(M.emissiveMap.channel),metalnessMapUv:se&&d(M.metalnessMap.channel),roughnessMapUv:re&&d(M.roughnessMap.channel),anisotropyMapUv:Xt&&d(M.anisotropyMap.channel),clearcoatMapUv:P&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(M.sheenRoughnessMap.channel),specularMapUv:J&&d(M.specularMap.channel),specularColorMapUv:dt&&d(M.specularColorMap.channel),specularIntensityMapUv:L&&d(M.specularIntensityMap.channel),transmissionMapUv:$&&d(M.transmissionMap.channel),thicknessMapUv:Y&&d(M.thicknessMap.channel),alphaMapUv:at&&d(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xt||fe),vertexNormals:!!N.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Gt||at),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||N.attributes.normal===void 0&&xt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Tt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Gt&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===_e,decodeVideoTextureEmissive:Lt&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===_e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Le,flipSided:M.side===bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Qt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&M.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function _(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)E.push(R),E.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(p(E,M),g(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function p(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function g(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let E=f[M.type],R;if(E){let C=yi[E];R=rp.clone(C.uniforms)}else R=M.uniforms;return R}function x(M,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new n1(i,E,M,s),c.push(R),h.set(E,R)),R}function v(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function T(M){a.remove(M)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:x,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:b}}function o1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,p,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=g),t++,y}function l(f,d,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);let x=a(f,d,m,_,p,g);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):e.push(x)}function c(f,d,m,_,p,g){let y=a(f,d,m,_,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||a1),n.length>1&&n.sort(d||wp),s.length>1&&s.sort(d||wp)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function l1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tp,i.set(n,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function c1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Dt};break;case"SpotLight":e={position:new D,direction:new D,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function h1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function d1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f1(i){let t=new c1,e=h1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Vt,o=new Vt;function a(c){let h=0,u=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,y=0,x=0,v=0,T=0,b=0,M=0,E=0,R=0,C=0;c.sort(d1);for(let O=0,V=c.length;O<V;O++){let N=c[O],H=N.color,q=N.intensity,G=N.distance,st=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===os?st=N.shadow.map.texture:st=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*q,u+=H.g*q,f+=H.b*q;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],q);C++}else if(N.isSunLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,nt=e.get(N);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=nt,n.sunShadowMap[m]=st;let Tt=j.getViewportCount();for(let Ht=0;Ht<Tt;Ht++)n.sunShadowMatrix[_+Ht]=j.getMatrix(Ht),n.sunShadowCascade[_+Ht]=j._cascadeData[Ht];_+=Tt,m++}n.sun[d]=X,d++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,nt=e.get(N);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=N.shadow.matrix,T++}n.directional[p]=X,p++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(H).multiplyScalar(q),X.distance=G,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[y]=X;let j=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,j.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[y]=j.matrix,N.castShadow){let nt=e.get(N);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=st,M++}y++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(H).multiplyScalar(q),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[x]=X,x++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let j=N.shadow,nt=e.get(N);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,nt.shadowCameraNear=j.camera.near,nt.shadowCameraFar=j.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=X,g++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(q),X.groundColor.copy(N.groundColor).multiplyScalar(q),n.hemi[v]=X,v++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==x||I.hemiLength!==v||I.numSunShadows!==m||I.numDirectionalShadows!==T||I.numPointShadows!==b||I.numSpotShadows!==M||I.numSpotMaps!==E||I.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=x,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=x,I.hemiLength=v,I.numSunShadows=m,I.numDirectionalShadows=T,I.numPointShadows=b,I.numSpotShadows=M,I.numSpotMaps=E,I.numLightProbes=C,n.version=u1++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){let v=c[y];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(v.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Ap(i){let t=new f1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function p1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ap(i),t.set(s,[a])):r>=o.length?(a=new Ap(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function y1(i,t,e){let n=new $i,s=new it,r=new it,o=new ye,a=new vl,l=new Ml,c={},h=e.maxTextureSize,u={[rs]:bn,[bn]:rs,[Le]:Le},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:m1,fragmentShader:g1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let g=this.type;this.render=function(b,M,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===gf&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(bs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=g!==this.type;V&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=b.length;N<H;N++){let q=b[N],G=q.shadow;if(G===void 0){Ut("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let st=G.getFrameExtents();s.multiply(st),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===_r){if(q.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new On(s.x,s.y,{format:os,type:li,minFilter:vn,magFilter:vn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Li(s.x,s.y,Gn),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=Ii,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=nn,G.map.depthTexture.magFilter=nn}else q.isPointLight?(G.map=new Wo(s.x),G.map.depthTexture=new lo(s.x,ai)):(G.map=new On(s.x,s.y),G.map.depthTexture=new Li(s.x,s.y,ai)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=Ii,this.type===Ss?(G.map.depthTexture.compareFunction=X?eu:tu,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=nn,G.map.depthTexture.magFilter=nn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,E);let nt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let Tt=0;Tt<j;Tt++){let Ht=G.getCamera(Tt);if(q.isPointLight){let Z=G.camera,vt=G.matrix,At=q.distance||Z.far;At!==Z.far&&(Z.far=At,Z.updateProjectionMatrix()),Go.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Go),mu.copy(Z.position),mu.add(_1[Tt]),Z.up.copy(x1[Tt]),Z.lookAt(mu),Z.updateMatrixWorld(),vt.makeTranslation(-Go.x,-Go.y,-Go.z),Rp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Rp,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(Tt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(o)}n=G.getFrustum(Tt),v(M,E,Ht,q,nt,this.type)}G.isPointLightShadow!==!0&&this.type===_r&&y(G,E),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,C,I)};function y(b,M){let E=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new On(s.x,s.y,{format:os,type:li}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,E,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,E,d,_,null)}function x(b,M,E,R){let C=null,I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)C=I;else if(C=E.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let O=C.uuid,V=M.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let H=N[V];H===void 0&&(H=C.clone(),N[V]=H,M.addEventListener("dispose",T)),C=H}if(C.visible=M.visible,C.wireframe=M.wireframe,R===_r?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:u[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=E}return C}function v(b,M,E,R,C,I){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===_r)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=t.update(b),H=b.material;if(Array.isArray(H)){let q=N.groups;for(let G=0,st=q.length;G<st;G++){let X=q[G],j=H[X.materialIndex];if(j&&j.visible){let nt=x(b,j,R,I);b.onBeforeShadow(i,b,M,E,N,nt,X),i.renderBufferDirect(E,null,N,nt,b,X),b.onAfterShadow(i,b,M,E,N,nt,X)}}}else if(H.visible){let q=x(b,H,R,I);b.onBeforeShadow(i,b,M,E,N,q,null),i.renderBufferDirect(E,null,N,q,b,null),b.onAfterShadow(i,b,M,E,N,q,null)}}let V=b.children;for(let N=0,H=V.length;N<H;N++)v(V[N],M,E,R,C,I)}function T(b){b.target.removeEventListener("dispose",T);for(let E in c){let R=c[E],C=b.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function v1(i,t){function e(){let L=!1,$=new ye,Y=null,ft=new ye(0,0,0,0);return{setMask:function(at){Y!==at&&!L&&(i.colorMask(at,at,at,at),Y=at)},setLocked:function(at){L=at},setClear:function(at,ht,Nt,Qt,ot){ot===!0&&(at*=Qt,ht*=Qt,Nt*=Qt),$.set(at,ht,Nt,Qt),ft.equals($)===!1&&(i.clearColor(at,ht,Nt,Qt),ft.copy($))},reset:function(){L=!1,Y=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,Y=null,ft=null,at=null;return{setReversed:function(ht){if($!==ht){let Nt=t.get("EXT_clip_control");ht?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),$=ht;let Qt=at;at=null,this.setClear(Qt)}},getReversed:function(){return $},setTest:function(ht){ht?Mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!L&&(i.depthMask(ht),Y=ht)},setFunc:function(ht){if($&&(ht=$f[ht]),ft!==ht){switch(ht){case $a:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=ht}},setLocked:function(ht){L=ht},setClear:function(ht){at!==ht&&(at=ht,$&&(ht=1-ht),i.clearDepth(ht))},reset:function(){L=!1,Y=null,ft=null,at=null,$=!1}}}function s(){let L=!1,$=null,Y=null,ft=null,at=null,ht=null,Nt=null,Qt=null,ot=null;return{setTest:function(Ot){L||(Ot?Mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Ot){$!==Ot&&!L&&(i.stencilMask(Ot),$=Ot)},setFunc:function(Ot,$t,St){(Y!==Ot||ft!==$t||at!==St)&&(i.stencilFunc(Ot,$t,St),Y=Ot,ft=$t,at=St)},setOp:function(Ot,$t,St){(ht!==Ot||Nt!==$t||Qt!==St)&&(i.stencilOp(Ot,$t,St),ht=Ot,Nt=$t,Qt=St)},setLocked:function(Ot){L=Ot},setClear:function(Ot){ot!==Ot&&(i.clearStencil(Ot),ot=Ot)},reset:function(){L=!1,$=null,Y=null,ft=null,at=null,ht=null,Nt=null,Qt=null,ot=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,y=null,x=null,v=null,T=null,b=null,M=null,E=new Dt(0,0,0),R=0,C=!1,I=null,O=null,V=null,N=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,st=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=st>=1):X.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=st>=2);let j=null,nt={},Tt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),Z=new ye().fromArray(Tt),vt=new ye().fromArray(Ht);function At(L,$,Y,ft){let at=new Uint8Array(4),ht=i.createTexture();i.bindTexture(L,ht),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<Y;Nt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D($+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ht}let Bt={};Bt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(er),wt(!1),xt(Uh),Mt(i.CULL_FACE),ut(bs);function Mt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function zt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Pe(L,$){return f[L]!==$?(i.bindFramebuffer(L,$),f[L]=$,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Gt(L,$){let Y=m,ft=!1;if(L){Y=d.get($),Y===void 0&&(Y=[],d.set($,Y));let at=L.textures;if(Y.length!==at.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Nt=at.length;ht<Nt;ht++)Y[ht]=i.COLOR_ATTACHMENT0+ht;Y.length=at.length,ft=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ft=!0);ft&&i.drawBuffers(Y)}function te(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let ie={[ws]:i.FUNC_ADD,[xf]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};ie[vf]=i.MIN,ie[Mf]=i.MAX;let tt={[Sf]:i.ZERO,[bf]:i.ONE,[Ef]:i.SRC_COLOR,[Bh]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[zh]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(L,$,Y,ft,at,ht,Nt,Qt,ot,Ot){if(L===bs){p===!0&&(zt(i.BLEND),p=!1);return}if(p===!1&&(Mt(i.BLEND),p=!0),L!==_f){if(L!==g||Ot!==C){if((y!==ws||T!==ws)&&(i.blendEquation(i.FUNC_ADD),y=ws,T=ws),Ot)switch(L){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}x=null,v=null,b=null,M=null,E.set(0,0,0),R=0,g=L,C=Ot}return}at=at||$,ht=ht||Y,Nt=Nt||ft,($!==y||at!==T)&&(i.blendEquationSeparate(ie[$],ie[at]),y=$,T=at),(Y!==x||ft!==v||ht!==b||Nt!==M)&&(i.blendFuncSeparate(tt[Y],tt[ft],tt[ht],tt[Nt]),x=Y,v=ft,b=ht,M=Nt),(Qt.equals(E)===!1||ot!==R)&&(i.blendColor(Qt.r,Qt.g,Qt.b,ot),E.copy(Qt),R=ot),g=L,C=!1}function lt(L,$){L.side===Le?zt(i.CULL_FACE):Mt(i.CULL_FACE);let Y=L.side===bn;$&&(Y=!Y),wt(Y),L.blending===xr&&L.transparent===!1?ut(bs):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ft=L.stencilWrite;a.setTest(ft),ft&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Lt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function xt(L){L!==pf?(Mt(i.CULL_FACE),L!==O&&(L===Uh?i.cullFace(i.BACK):L===mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),O=L}function Kt(L){L!==V&&(G&&i.lineWidth(L),V=L)}function Lt(L,$,Y){L?(Mt(i.POLYGON_OFFSET_FILL),(N!==$||H!==Y)&&(N=$,H=Y,o.getReversed()&&($=-$,Y=-Y),i.polygonOffset($,Y))):zt(i.POLYGON_OFFSET_FILL)}function se(L){L?Mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function re(L){L===void 0&&(L=i.TEXTURE0+q-1),j!==L&&(i.activeTexture(L),j=L)}function fe(L,$,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+q-1:Y=j);let ft=nt[Y];ft===void 0&&(ft={type:void 0,texture:void 0},nt[Y]=ft),(ft.type!==L||ft.texture!==$)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(L,$||Bt[L]),ft.type=L,ft.texture=$)}function F(){let L=nt[j];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Se(){try{i.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function mt(){try{i.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Xt(){try{i.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function P(){try{i.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function z(){try{i.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function rt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function Q(L,$){u[L]!==$&&(i.pixelStorei(L,$),u[L]=$)}function ct(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function gt(L){vt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),vt.copy(L))}function K(L,$){let Y=c.get($);Y===void 0&&(Y=new WeakMap,c.set($,Y));let ft=Y.get(L);ft===void 0&&(ft=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,ft,ft),Y.set(L,ft))}function J(L,$,Y){let at=c.get($).get(L);l[at]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,Y),l[at]=Y)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,nt={},f={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,y=null,x=null,v=null,T=null,b=null,M=null,E=new Dt(0,0,0),R=0,C=!1,I=null,O=null,V=null,N=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:zt,bindFramebuffer:Pe,drawBuffers:Gt,useProgram:te,setBlending:ut,setMaterial:lt,setFlipSided:wt,setCullFace:xt,setLineWidth:Kt,setPolygonOffset:Lt,setScissorTest:se,activeTexture:re,bindTexture:fe,unbindTexture:F,compressedTexImage2D:Ve,compressedTexImage3D:ne,texImage2D:S,texImage3D:z,pixelStorei:Q,getParameter:rt,updateUBOMapping:K,uniformBlockBinding:J,texStorage2D:Xt,texStorage3D:P,texSubImage2D:Se,texSubImage3D:mt,compressedTexSubImage2D:ke,compressedTexSubImage3D:kt,scissor:ct,viewport:gt,reset:dt}}function M1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):Qr("canvas")}function y(P,S,z){let rt=1,Q=Xt(P);if((Q.width>z||Q.height>z)&&(rt=z/Math.max(Q.width,Q.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(rt*Q.width),gt=Math.floor(rt*Q.height);f===void 0&&(f=g(ct,gt));let K=S?g(ct,gt):f;return K.width=ct,K.height=gt,K.getContext("2d").drawImage(P,0,0,ct,gt),Ut("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+gt+")."),K}else return"data"in P&&Ut("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function x(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,S,z,rt,Q,ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let gt;rt&&(gt=t.get("EXT_texture_norm16"),gt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),z===i.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),S===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),z===i.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),z===i.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let J=ct?$r:le.getTransfer(Q);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=J===_e?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),z===i.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(P,S){let z;return P?S===null||S===ai||S===As?z=i.DEPTH24_STENCIL8:S===Gn?z=i.DEPTH32F_STENCIL8:S===vr&&(z=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ai||S===As?z=i.DEPTH_COMPONENT24:S===Gn?z=i.DEPTH_COMPONENT32F:S===vr&&(z=i.DEPTH_COMPONENT16),z}function E(P,S){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==vn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){let S=new WeakRef(P);n.get(P).__ref=S,m.add(S),_.register(P,S,S)}function C(P){let S=n.get(P).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function I(P){V(P.target)}function O(P){N(P.target)}function V(P){P.removeEventListener("dispose",I),C(P),q(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",O),C(P),st(P)}function H(){for(let P of m){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):V(S))}m.clear(),u.clear()}function q(P){let S=n.get(P);if(S.__webglInit===void 0)return;let z=P.source,rt=d.get(z);if(rt){let Q=rt[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(P),Object.keys(rt).length===0&&d.delete(z)}n.remove(P)}function G(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let z=P.source,rt=d.get(z);delete rt[S.__cacheKey],o.memory.textures--}function st(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=P.depthTexture;if(z&&z.renderTarget===P&&V(z),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ct=0;ct<S.__webglFramebuffer[Q].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=P.textures;for(let Q=0,ct=rt.length;Q<ct;Q++){let gt=n.get(rt[Q]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(rt[Q])}n.remove(P)}let X=0;function j(){X=0}function nt(){return X}function Tt(P){X=P}function Ht(){let P=X;return P>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function Z(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function vt(P,S){let z=n.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let rt=P.image;if(rt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(z,P,S);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function At(P,S){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){lt(z,P,S);return}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Bt(P,S){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){lt(z,P,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function Mt(P,S){let z=n.get(P);if(P.version>0&&z.__version!==P.version){wt(z,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let zt={[nr]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},Pe={[nn]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[Do]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Gt={[Gf]:i.NEVER,[nu]:i.ALWAYS,[Vf]:i.LESS,[tu]:i.LEQUAL,[Wf]:i.EQUAL,[eu]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function te(P,S){if(S.type===Gn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===vn||S.magFilter===Fl||S.magFilter===Do||S.magFilter===Di||S.minFilter===vn||S.minFilter===Fl||S.minFilter===Do||S.minFilter===Di)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,zt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,zt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,zt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Pe[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Pe[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==Do&&S.minFilter!==Di||S.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(P,S){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",I),R(S));let rt=S.source,Q=d.get(rt);Q===void 0&&(Q={},d.set(rt,Q));let ct=Z(S);if(ct!==P.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[ct].usedTimes++;let gt=Q[P.__cacheKey];gt!==void 0&&(Q[P.__cacheKey].usedTimes--,gt.usedTimes===0&&G(S)),P.__cacheKey=ct,P.__webglTexture=Q[ct].texture}return z}function tt(P,S,z){return Math.floor(Math.floor(P/z)/S)}function ut(P,S,z,rt){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,rt,S.data);else{ct.sort((L,$)=>L.start-$.start);let gt=0;for(let L=1;L<ct.length;L++){let $=ct[gt],Y=ct[L],ft=$.start+$.count,at=tt(Y.start,S.width,4),ht=tt($.start,S.width,4);Y.start<=ft+1&&at===ht&&tt(Y.start+Y.count-1,S.width,4)===at?$.count=Math.max($.count,Y.start+Y.count-$.start):(++gt,ct[gt]=Y)}ct.length=gt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,$=ct.length;L<$;L++){let Y=ct[L],ft=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),ht=ft%S.width,Nt=Math.floor(ft/S.width),Qt=at,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,ht,Nt,Qt,ot,z,rt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function lt(P,S,z){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);let Q=ie(P,S),ct=S.source;e.bindTexture(rt,P.__webglTexture,i.TEXTURE0+z);let gt=n.get(ct);if(ct.version!==gt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ot=le.getPrimaries(le.workingColorSpace),Ot=S.colorSpace===Ui?null:le.getPrimaries(S.colorSpace),$t=S.colorSpace===Ui||ot===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let J=y(S.image,!1,s.maxTextureSize);J=kt(S,J);let dt=r.convert(S.format,S.colorSpace),L=r.convert(S.type),$=b(S.internalFormat,dt,L,S.normalized,S.colorSpace,S.isVideoTexture);te(rt,S);let Y,ft=S.mipmaps,at=S.isVideoTexture!==!0,ht=gt.__version===void 0||Q===!0,Nt=ct.dataReady,Qt=E(S,J);if(S.isDepthTexture)$=M(S.format===Ni,S.type),ht&&(at?e.texStorage2D(i.TEXTURE_2D,1,$,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,dt,L,null));else if(S.isDataTexture)if(ft.length>0){at&&ht&&e.texStorage2D(i.TEXTURE_2D,Qt,$,ft[0].width,ft[0].height);for(let ot=0,Ot=ft.length;ot<Ot;ot++)Y=ft[ot],at?Nt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,dt,L,Y.data):e.texImage2D(i.TEXTURE_2D,ot,$,Y.width,Y.height,0,dt,L,Y.data);S.generateMipmaps=!1}else at?(ht&&e.texStorage2D(i.TEXTURE_2D,Qt,$,J.width,J.height),Nt&&ut(S,J,dt,L)):e.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,dt,L,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){at&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,$,ft[0].width,ft[0].height,J.depth);for(let ot=0,Ot=ft.length;ot<Ot;ot++)if(Y=ft[ot],S.format!==Kn)if(dt!==null)if(at){if(Nt)if(S.layerUpdates.size>0){let $t=du(Y.width,Y.height,S.format,S.type);for(let St of S.layerUpdates){let xe=Y.data.subarray(St*$t/Y.data.BYTES_PER_ELEMENT,(St+1)*$t/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,St,Y.width,Y.height,1,dt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,J.depth,dt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,$,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,J.depth,dt,L,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,$,Y.width,Y.height,J.depth,0,dt,L,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{at&&ht&&e.texStorage2D(i.TEXTURE_2D,Qt,$,ft[0].width,ft[0].height);for(let ot=0,Ot=ft.length;ot<Ot;ot++)Y=ft[ot],S.format!==Kn?dt!==null?at?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,dt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,$,Y.width,Y.height,0,Y.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Nt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,dt,L,Y.data):e.texImage2D(i.TEXTURE_2D,ot,$,Y.width,Y.height,0,dt,L,Y.data)}else if(S.isDataArrayTexture)if(at){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,$,J.width,J.height,J.depth),Nt)if(S.layerUpdates.size>0){let ot=du(J.width,J.height,S.format,S.type);for(let Ot of S.layerUpdates){let $t=J.data.subarray(Ot*ot/J.data.BYTES_PER_ELEMENT,(Ot+1)*ot/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,J.width,J.height,1,dt,L,$t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,L,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,dt,L,J.data);else if(S.isData3DTexture)at?(ht&&e.texStorage3D(i.TEXTURE_3D,Qt,$,J.width,J.height,J.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,L,J.data)):e.texImage3D(i.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,dt,L,J.data);else if(S.isFramebufferTexture){if(ht)if(at)e.texStorage2D(i.TEXTURE_2D,Qt,$,J.width,J.height);else{let ot=J.width,Ot=J.height;for(let $t=0;$t<Qt;$t++)e.texImage2D(i.TEXTURE_2D,$t,$,ot,Ot,0,dt,L,null),ot>>=1,Ot>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),J.parentNode!==ot){ot.appendChild(J),u.add(S),ot.onpaint=Ot=>{let $t=Ot.changedElements;for(let St of u)$t.includes(St.image)&&(St.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let $t=i.RGBA,St=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$t,St,xe,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(at&&ht){let ot=Xt(ft[0]);e.texStorage2D(i.TEXTURE_2D,Qt,$,ot.width,ot.height)}for(let ot=0,Ot=ft.length;ot<Ot;ot++)Y=ft[ot],at?Nt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,dt,L,Y):e.texImage2D(i.TEXTURE_2D,ot,$,dt,L,Y);S.generateMipmaps=!1}else if(at){if(ht){let ot=Xt(J);e.texStorage2D(i.TEXTURE_2D,Qt,$,ot.width,ot.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,L,J)}else e.texImage2D(i.TEXTURE_2D,0,$,dt,L,J);x(S)&&S.mipmapsAutoUpdate===!0&&v(rt),gt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function wt(P,S,z){if(S.image.length!==6)return;let rt=ie(P,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);let ct=n.get(Q);if(Q.version!==ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+z);let gt=le.getPrimaries(le.workingColorSpace),K=S.colorSpace===Ui?null:le.getPrimaries(S.colorSpace),J=S.colorSpace===Ui||gt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let dt=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,$=[];for(let St=0;St<6;St++)!dt&&!L?$[St]=y(S.image[St],!0,s.maxCubemapSize):$[St]=L?S.image[St].image:S.image[St],$[St]=kt(S,$[St]);let Y=$[0],ft=r.convert(S.format,S.colorSpace),at=r.convert(S.type),ht=b(S.internalFormat,ft,at,S.normalized,S.colorSpace),Nt=S.isVideoTexture!==!0,Qt=ct.__version===void 0||rt===!0,ot=Q.dataReady,Ot=E(S,Y);te(i.TEXTURE_CUBE_MAP,S);let $t;if(S.isDepthTexture){if(ht=M(S.format===Ni,S.type),Qt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,Y.width,Y.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,Y.width,Y.height,0,ft,at,null)}else if(dt){Nt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ht,Y.width,Y.height);for(let St=0;St<6;St++){$t=$[St].mipmaps;for(let xe=0;xe<$t.length;xe++){let Qe=$t[xe];S.format!==Kn?ft!==null?Nt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Qe.width,Qe.height,ft,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,Qe.width,Qe.height,0,Qe.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Qe.width,Qe.height,ft,at,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,Qe.width,Qe.height,0,ft,at,Qe.data)}}}else{if($t=S.mipmaps,Nt&&Qt){$t.length>0&&Ot++;let St=Xt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ht,St.width,St.height)}for(let St=0;St<6;St++)if(L){Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,$[St].width,$[St].height,ft,at,$[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,$[St].width,$[St].height,0,ft,at,$[St].data);for(let xe=0;xe<$t.length;xe++){let Hi=$t[xe].image[St].image;Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,Hi.width,Hi.height,ft,at,Hi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,Hi.width,Hi.height,0,ft,at,Hi.data)}}else{Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ft,at,$[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,ft,at,$[St]);for(let xe=0;xe<$t.length;xe++){let Qe=$t[xe];Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,ft,at,Qe.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,ft,at,Qe.image[St])}}}x(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ct.__version=Q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function xt(P,S,z,rt,Q,ct){let gt=r.convert(z.format,z.colorSpace),K=r.convert(z.type),J=b(z.internalFormat,gt,K,z.normalized,z.colorSpace),dt=n.get(S),L=n.get(z);if(L.__renderTarget=S,!dt.__hasExternalTextures){let $=Math.max(1,S.width>>ct),Y=Math.max(1,S.height>>ct);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,J,$,Y,S.depth,0,gt,K,null):e.texImage2D(Q,ct,J,$,Y,0,gt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),mt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Q,L.__webglTexture,0,Se(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,Q,L.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(P,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let rt=S.depthTexture,Q=rt&&rt.isDepthTexture?rt.type:null,ct=M(S.stencilBuffer,Q),gt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(S),ct,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(S),ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,P)}else{let rt=S.textures;for(let Q=0;Q<rt.length;Q++){let ct=rt[Q],gt=r.convert(ct.format,ct.colorSpace),K=r.convert(ct.type),J=b(ct.internalFormat,gt,K,ct.normalized,ct.colorSpace);mt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(S),J,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(S),J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(P,S,z){let rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let ct=rt?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),rt?Mt(S.depthTexture,0):vt(S.depthTexture,0);let gt=Q.__webglTexture,K=Se(S),J=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,dt=S.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ii)mt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,gt,0);else if(S.depthTexture.format===Ni)mt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(P){let S=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",Q)};rt.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=rt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let rt=0;rt<6;rt++)Lt(S.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?Lt(S.__webglFramebuffer[0],P,0):Lt(S.__webglFramebuffer,P,0);else if(z){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),Kt(S.__webglDepthbuffer[rt],P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Kt(S.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(P,S,z){let rt=n.get(P);S!==void 0&&xt(rt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&se(P)}function fe(P){let S=P.texture,z=n.get(P),rt=n.get(S);P.addEventListener("dispose",O),R(P);let Q=P.textures,ct=P.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,o.memory.textures++),ct){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let J=0;J<S.mipmaps.length;J++)z.__webglFramebuffer[K][J]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(gt)for(let K=0,J=Q.length;K<J;K++){let dt=n.get(Q[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&mt(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let J=Q[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let dt=r.convert(J.format,J.colorSpace),L=r.convert(J.type),$=b(J.internalFormat,dt,L,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),Y=Se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,$,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),te(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)xt(z.__webglFramebuffer[K][J],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else xt(z.__webglFramebuffer[K],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);x(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,J=Q.length;K<J;K++){let dt=Q[K],L=n.get(dt),$=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,L.__webglTexture),te($,dt),xt(z.__webglFramebuffer,P,dt,i.COLOR_ATTACHMENT0+K,$,0),x(dt)&&v($)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,rt.__webglTexture),te(K,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)xt(z.__webglFramebuffer[J],P,S,i.COLOR_ATTACHMENT0,K,J);else xt(z.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,K,0);x(S)?v(K):S.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&se(P)}function F(P){let S=P.textures;for(let z=0,rt=S.length;z<rt;z++){let Q=S[z];if(x(Q)&&Q.mipmapsAutoUpdate===!0){let ct=T(P),gt=n.get(Q).__webglTexture;e.bindTexture(ct,gt),v(ct),e.unbindTexture()}}}let Ve=[];function ne(P){if(P.samples>0){if(mt(P)===!1){let S=P.textures,z=P.width,rt=P.height,Q=i.COLOR_BUFFER_BIT,ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(P),K=S.length>1;if(K)for(let dt=0;dt<S.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<S.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let L=n.get(S[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,z,rt,0,0,z,rt,Q,i.NEAREST),l===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ve.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<S.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let L=n.get(S[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Se(P){return Math.min(s.maxSamples,P.samples)}function mt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ke(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function kt(P,S){let z=P.colorSpace,rt=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Jr&&z!==Ui&&(le.getTransfer(z)===_e?(rt!==Kn||Q!==In)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",z)),S}function Xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=j,this.getTextureUnits=nt,this.setTextureUnits=Tt,this.setTexture2D=vt,this.setTexture2DArray=At,this.setTexture3D=Bt,this.setTextureCube=Mt,this.rebindTextures=re,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=mt,this.dispose=H}function S1(i,t){function e(n,s=Ui){let r,o=le.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===jh)return i.RGB;if(n===Kn)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===os)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===No||n===Uo||n===Fo||n===Oo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Kl||n===Jl||n===$l||n===Ql||n===Bo||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zl||n===Kl)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===xc||n===zo||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function T1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,cu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,x,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,x):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===bn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===bn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),x=y.envMap,v=y.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(v)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=x*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A1(i,t,e,n){let s={},r={};function o(y,x){let v=x.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,x){let v=s[y.id];v===void 0&&(m(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let T=x.program;n.updateUBOMapping(y,T);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let x=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(y){let x=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,M=v.length;b<M;b++){let E=v[b];if(Array.isArray(E))for(let R=0,C=E.length;R<C;R++)h(E[R],b,R,T);else h(E,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,x,v,T){if(f(y,x,v,T)===!0){let b=y.__offset,M=y.value;if(Array.isArray(M)){let E=0;for(let R=0;R<M.length;R++){let C=M[R],I=_(C,!0);u(C,y.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,x,v){typeof y=="number"||typeof y=="boolean"?x[v]=y:y.isMatrix3?(x[v]=y.elements[0],x[v+1]=y.elements[1],x[v+2]=y.elements[2],x[v+3]=0,x[v+4]=y.elements[3],x[v+5]=y.elements[4],x[v+6]=y.elements[5],x[v+7]=0,x[v+8]=y.elements[6],x[v+9]=y.elements[7],x[v+10]=y.elements[8],x[v+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-v),v):y.toArray(x,v)}function f(y,x,v,T){let b=y.value,M=x+"_"+v;if(Array.isArray(b)){T[M]===void 0&&(T[M]=[]);let E=T[M],R=!1;for(let C=0;C<b.length;C++)d(b[C],E,C)===!0&&(R=!0);return R}return d(b,T,M)}function d(y,x,v){if(x[v]===void 0)return typeof y=="number"||typeof y=="boolean"?x[v]=y:ArrayBuffer.isView(y)?x[v]=y.slice():x[v]=y.clone(),!0;{let T=x[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return x[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let x=y.uniforms,v=0,T=16;for(let M=0,E=x.length;M<E;M++){let R=Array.isArray(x[M])?x[M]:[x[M]];for(let C=0,I=R.length;C<I;C++){let O=R[C],V=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(x[M])||Array.isArray(O.value),H=v;for(let G=0,st=V.length;G<st;G++){let X=V[G],j=_(X,N),nt=v%T,Tt=nt%j.boundary,Ht=nt+Tt;v+=Tt,Ht!==0&&T-Ht<j.storage&&(v+=T-Ht),G===0&&(H=v),v+=j.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((v-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let b=v%T;return b>0&&(v+=T-b),y.__size=v,y.__cache={},this}function _(y,x){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let x=y.target;x.removeEventListener("dispose",p),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}function C1(){return xi===null&&(xi=new cr(R1,16,16,os,li),xi.name="DFG_LUT",xi.minFilter=vn,xi.magFilter=vn,xi.wrapS=pi,xi.wrapT=pi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var qg,Yg,Zg,Kg,Jg,$g,Qg,jg,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,d_,f_,p_,m_,g_,__,x_,y_,v_,M_,S_,b_,E_,w_,T_,A_,R_,C_,P_,I_,L_,D_,N_,U_,F_,O_,B_,z_,k_,H_,G_,V_,W_,X_,q_,Y_,Z_,K_,J_,$_,Q_,j_,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,_x,xx,yx,vx,Mx,Sx,bx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Hx,Gx,Vx,Wx,Xx,qx,Yx,Zx,Kx,Jx,$x,Qx,jx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,_y,xy,yy,vy,My,Sy,by,Ey,jt,bt,yi,vc,wy,Pp,Wo,lp,Iy,Ly,Ip,Lp,Dy,Ny,Uy,Sc,qy,Dp,Np,Up,Fp,Op,Bp,dp,fp,pp,mp,gp,gu,_u,xu,pu,Mr,Uv,Fv,yp,kv,Mc,qv,Zv,Jv,Qv,t1,i1,vu,Mu,u1,m1,g1,_1,x1,Rp,Go,mu,b1,E1,Su,bu,w1,zp,R1,xi,bc,ls=zs(()=>{fu();fu();qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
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
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,e_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r_=`#ifdef USE_IRIDESCENCE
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
#endif`,o_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,m_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,g_=`vec3 transformedNormal = objectNormal;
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
#endif`,__=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",S_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,R_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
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
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,O_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,V_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W_=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Px=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jx=`#define DISTANCE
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
}`,ty=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`uniform float scale;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#define LAMBERT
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
}`,ly=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,cy=`#define MATCAP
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
}`,hy=`#define MATCAP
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
}`,uy=`#define NORMAL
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
}`,dy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fy=`#define PHONG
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
}`,py=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,my=`#define STANDARD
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
}`,gy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,_y=`#define TOON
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
}`,xy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,yy=`uniform float size;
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
}`,vy=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,Sy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,by=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:Kg,alphatest_fragment:Jg,alphatest_pars_fragment:$g,aomap_fragment:Qg,aomap_pars_fragment:jg,batching_pars_vertex:t_,batching_vertex:e_,begin_vertex:n_,beginnormal_vertex:i_,bsdfs:s_,iridescence_fragment:r_,bumpmap_pars_fragment:o_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:l_,clipping_planes_pars_vertex:c_,clipping_planes_vertex:h_,color_fragment:u_,color_pars_fragment:d_,color_pars_vertex:f_,color_vertex:p_,common:m_,defaultnormal_vertex:g_,displacementmap_pars_vertex:__,displacementmap_vertex:x_,emissivemap_fragment:y_,emissivemap_pars_fragment:v_,colorspace_fragment:M_,colorspace_pars_fragment:S_,envmap_fragment:b_,envmap_common_pars_fragment:E_,envmap_pars_fragment:w_,envmap_pars_vertex:T_,envmap_physical_pars_fragment:O_,envmap_vertex:A_,fog_vertex:R_,fog_pars_vertex:C_,fog_fragment:P_,fog_pars_fragment:I_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:D_,lights_lambert_fragment:N_,lights_lambert_pars_fragment:U_,lights_pars_begin:F_,lights_toon_fragment:B_,lights_toon_pars_fragment:z_,lights_phong_fragment:k_,lights_phong_pars_fragment:H_,lights_physical_fragment:G_,lights_physical_pars_fragment:V_,lights_fragment_begin:W_,lights_fragment_maps:X_,lights_fragment_end:q_,lightprobes_pars_fragment:Y_,logdepthbuf_fragment:Z_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:$_,map_fragment:Q_,map_pars_fragment:j_,map_particle_fragment:tx,map_particle_pars_fragment:ex,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ox,morphtarget_pars_vertex:ax,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:hx,normal_pars_fragment:ux,normal_pars_vertex:dx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:_x,iridescence_pars_fragment:xx,opaque_fragment:yx,packing:vx,premultiplied_alpha_fragment:Mx,project_vertex:Sx,dithering_fragment:bx,dithering_pars_fragment:Ex,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Px,skinbase_vertex:Ix,skinning_pars_vertex:Lx,skinning_vertex:Dx,skinnormal_vertex:Nx,specularmap_fragment:Ux,specularmap_pars_fragment:Fx,tonemapping_fragment:Ox,tonemapping_pars_fragment:Bx,transmission_fragment:zx,transmission_pars_fragment:kx,uv_pars_fragment:Hx,uv_pars_vertex:Gx,uv_vertex:Vx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:Zx,cube_vert:Kx,cube_frag:Jx,depth_vert:$x,depth_frag:Qx,distance_vert:jx,distance_frag:ty,equirect_vert:ey,equirect_frag:ny,linedashed_vert:iy,linedashed_frag:sy,meshbasic_vert:ry,meshbasic_frag:oy,meshlambert_vert:ay,meshlambert_frag:ly,meshmatcap_vert:cy,meshmatcap_frag:hy,meshnormal_vert:uy,meshnormal_frag:dy,meshphong_vert:fy,meshphong_frag:py,meshphysical_vert:my,meshphysical_frag:gy,meshtoon_vert:_y,meshtoon_frag:xy,points_vert:yy,points_frag:vy,shadow_vert:My,shadow_frag:Sy,sprite_vert:by,sprite_frag:Ey},bt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},yi={basic:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:pn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:pn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:pn([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:pn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:pn([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:pn([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:pn([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:pn([bt.lights,bt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};yi.physical={uniforms:pn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};vc={r:0,b:0,g:0},wy=new Vt,Pp=new Yt;Pp.set(-1,0,0,0,1,0,0,0,1);Wo=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:bs});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=vn),new gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},lp=256,Iy=3,Ly=20,Ip=256,Lp=16,Dy=3,Ny=new D,Uy=new Dt,Sc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gr(1,10,null),this._boxMesh=new de(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ny}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Uy));let p=new gr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lp,ou(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===yr?this._setSize(t.image.length===0?lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=cp(t,!1,!1),n=Math.log2(t)-Iy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ts||t.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fy(),this._integrationMaterial=Oy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Dy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=By());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};qy={[kh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};Dp=new Mn,Np=new Li(1,1),Up=new lo(1),Fp=new jr,Op=new ll,Bp=new ao,dp=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fv(e.type)}},_u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;Mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Nv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};Uv=37297,Fv=0;yp=new Yt;kv={[kh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[Vh]:"ACESFilmic",[Xh]:"AgX",[qh]:"Neutral",[Wh]:"Custom"};Mc=new D;qv=/^[ \t]*#include +<([\w\d./]+)>/gm;Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Jv={[Ss]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};Qv={[yr]:"ENVMAP_MODE_REFRACTION"};t1={[Lo]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Ff]:"ENVMAP_BLENDING_ADD"};i1=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mu(t),e.set(t,n)),n}},Mu=class{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}};u1=0;m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],x1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Rp=new Vt,Go=new D,mu=new D;b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:b1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Su,g={},y=e.getContextAttributes(),x=null,v=null,T=[],b=[],M=new it,E=null,R=null,C=new yn;C.viewport=new ye;let I=new yn;I.viewport=new ye;let O=[C,I],V=new Dl,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let vt=T[Z];return vt===void 0&&(vt=new lr,T[Z]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Z){let vt=T[Z];return vt===void 0&&(vt=new lr,T[Z]=vt),vt.getGripSpace()},this.getHand=function(Z){let vt=T[Z];return vt===void 0&&(vt=new lr,T[Z]=vt),vt.getHandSpace()};function q(Z){let vt=b.indexOf(Z.inputSource);if(vt===-1)return;let At=T[vt];At!==void 0&&(At.update(Z.inputSource,Z.frame,c||o),At.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",st);for(let Z=0;Z<T.length;Z++){let vt=b[Z];vt!==null&&(b[Z]=null,T[Z].disconnect(vt))}N=null,H=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(x),d=null,f=null,u=null,s=null,v=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Bt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?Ni:Ii,Bt=y.stencil?As:ai);let zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new On(f.textureWidth,f.textureHeight,{format:Kn,type:In,depthTexture:new Li(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new On(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function st(Z){for(let vt=0;vt<Z.removed.length;vt++){let At=Z.removed[vt],Bt=b.indexOf(At);Bt>=0&&(b[Bt]=null,T[Bt].disconnect(At))}for(let vt=0;vt<Z.added.length;vt++){let At=Z.added[vt],Bt=b.indexOf(At);if(Bt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=b.length){b.push(At),Bt=zt;break}else if(b[zt]===null){b[zt]=At,Bt=zt;break}if(Bt===-1)break}let Mt=T[Bt];Mt&&Mt.connect(At)}}function X(Z,vt){vt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(vt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let vt=Z.near,At=Z.far;p.texture!==null&&(p.depthNear>0&&(vt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),V.near=I.near=C.near=vt,V.far=I.far=C.far=At,(N!==V.near||H!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,H=V.far),V.layers.mask=Z.layers.mask|6,C.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;let Bt=Z.parent,Mt=V.cameras;X(V,Bt);for(let zt=0;zt<Mt.length;zt++)X(Mt[zt],Bt);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,V,Bt)};function j(Z,vt,At){At===null?Z.matrix.copy(vt.matrixWorld):(Z.matrix.copy(At.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(vt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(vt.projectionMatrix),Z.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=rr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(Z){return g[Z]};let nt=null;function Tt(Z,vt){if(h=vt.getViewerPose(c||o),m=vt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Bt=!1;At.length!==V.cameras.length&&(V.cameras.length=0,Bt=!0);for(let Gt=0;Gt<At.length;Gt++){let te=At[Gt],ie=null;if(d!==null)ie=d.getViewport(te);else{let ut=u.getViewSubImage(f,te);ie=ut.viewport,Gt===0&&(t.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(v))}let tt=O[Gt];tt===void 0&&(tt=new yn,tt.layers.enable(Gt),tt.viewport=new ye,O[Gt]=tt),tt.matrix.fromArray(te.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(te.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ie.x,ie.y,ie.width,ie.height),Gt===0&&(V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Bt===!0&&V.cameras.push(tt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Gt=u.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<At.length;Gt++){let te=At[Gt].camera;if(te){let ie=g[te];ie||(ie=new co,g[te]=ie);let tt=u.getCameraImage(te);ie.sourceTexture=tt}}}}for(let At=0;At<T.length;At++){let Bt=b[At],Mt=T[At];Bt!==null&&Mt!==void 0&&Mt.update(Bt,vt,c||o)}nt&&nt(Z,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),m=null}let Ht=new Cp;Ht.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},w1=new Vt,zp=new Yt;zp.set(-1,0,0,0,1,0,0,0,1);R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;bc=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=In}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,p=new Set([Vl,Gl,Hl]),g=new Set([In,ai,vr,As,Bl,zl]),y=new Uint32Array(4),x=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,b=null,M=[],E=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,O=null,V=null,N=null,H=null;this._outputColorSpace=en;let q=0,G=0,st=null,X=-1,j=null,nt=new ye,Tt=new ye,Ht=null,Z=new Dt(0),vt=0,At=e.width,Bt=e.height,Mt=1,zt=null,Pe=null,Gt=new ye(0,0,At,Bt),te=new ye(0,0,At,Bt),ie=!1,tt=new $i,ut=new hl,lt=!1,wt=!1,xt=new Vt,Kt=new D,Lt=new ye,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function fe(){return st===null?Mt:1}let F=n;function Ve(w,U){return e.getContext(w,U)}let ne,Se,mt,ke,kt,Xt,P,S,z,rt,Q,ct,gt,K,J,dt,L,$,Y,ft,at,ht,Nt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",St,!1),F===null){let U="webgl2";if(F=Ve(U,w),F===null)throw Ve(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(w){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt("WebGLRenderer: "+w.message),w}function Qt(){ne=new ky(F),ne.init(),at=new S1(F,ne),Se=new Cy(F,ne,t,at),mt=new v1(F,ne),Se.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),V=F.createFramebuffer(),N=F.createFramebuffer(),H=F.createFramebuffer(),ke=new Vy(F),kt=new o1,Xt=new M1(F,ne,mt,kt,Se,at,ke),P=new zy(C),S=new Xg(F),ht=new Ay(F,S),z=new Hy(F,S,ke,ht),rt=new Xy(F,z,S,ht,ke),$=new Wy(F,Se,Xt),J=new Py(kt),Q=new r1(C,P,ne,Se,ht,J),ct=new T1(C,kt),gt=new l1,K=new p1(ne),L=new Ty(C,P,mt,rt,m,l),dt=new y1(C,rt,Se),Nt=new A1(F,ke,Se,mt),Y=new Ry(F,ne,ke),ft=new Gy(F,ne,ke),ke.programs=Q.programs,C.capabilities=Se,C.extensions=ne,C.properties=kt,C.renderLists=gt,C.shadowMap=dt,C.state=mt,C.info=ke}_!==In&&(R=new Yy(_,e.width,e.height,a,s,r));let ot=new bu(C,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w!==void 0&&(Mt=w,this.setSize(At,Bt,!1))},this.getSize=function(w){return w.set(At,Bt)},this.setSize=function(w,U,W=!0){if(ot.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}At=w,Bt=U,e.width=Math.floor(w*Mt),e.height=Math.floor(U*Mt),W===!0&&(e.style.width=w+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(At*Mt,Bt*Mt).floor()},this.setDrawingBufferSize=function(w,U,W){At=w,Bt=U,Mt=W,e.width=Math.floor(w*W),e.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(_===In){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(nt)},this.getViewport=function(w){return w.copy(Gt)},this.setViewport=function(w,U,W,B){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,U,W,B),mt.viewport(nt.copy(Gt).multiplyScalar(fe()).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,U,W,B){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,U,W,B),mt.scissor(Tt.copy(te).multiplyScalar(fe()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){mt.setScissorTest(ie=w)},this.setOpaqueSort=function(w){zt=w},this.setTransparentSort=function(w){Pe=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let B=0;if(w){let k=!1;if(st!==null){let _t=st.texture.format;k=p.has(_t)}if(k){let _t=st.texture.type,Rt=g.has(_t),pt=L.getClearColor(),Et=L.getClearAlpha(),It=pt.r,Zt=pt.g,oe=pt.b;Rt?(y[0]=It,y[1]=Zt,y[2]=oe,y[3]=Et,F.clearBufferuiv(F.COLOR,0,y)):(x[0]=It,x[1]=Zt,x[2]=oe,x[3]=Et,F.clearBufferiv(F.COLOR,0,x))}else B|=F.COLOR_BUFFER_BIT}U&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L.dispose(),gt.dispose(),K.dispose(),Xt.dispose(),kt.dispose(),P.dispose(),rt.dispose(),z.dispose(),ht.dispose(),Nt.dispose(),Q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",id),ot.removeEventListener("sessionend",sd),hs.stop()};function Ot(w){w.preventDefault(),su("WebGLRenderer: Context Lost."),I=!0}function $t(){su("WebGLRenderer: Context Restored."),I=!1;let w=ke.autoReset,U=dt.enabled,W=dt.autoUpdate,B=dt.needsUpdate,k=dt.type;Qt(),ke.autoReset=w,dt.enabled=U,dt.autoUpdate=W,dt.needsUpdate=B,dt.type=k}function St(w){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xe(w){let U=w.target;U.removeEventListener("dispose",xe),Qe(U)}function Qe(w){Hi(w),kt.remove(w)}function Hi(w){let U=kt.get(w).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,B,k,_t){U===null&&(U=se);let Rt=k.isMesh&&k.matrixWorld.determinantAffine()<0,pt=$0(w,U,W,B,k);mt.setMaterial(B,Rt);let Et=W.index,It=1;if(B.wireframe===!0){if(Et=z.getWireframeAttribute(W),Et===void 0)return;It=2}let Zt=W.drawRange,oe=W.attributes.position,Ct=Zt.start*It,ae=(Zt.start+Zt.count)*It;_t!==null&&(Ct=Math.max(Ct,_t.start*It),ae=Math.min(ae,(_t.start+_t.count)*It)),Et!==null?(Ct=Math.max(Ct,0),ae=Math.min(ae,Et.count)):oe!=null&&(Ct=Math.max(Ct,0),ae=Math.min(ae,oe.count));let We=ae-Ct;if(We<0||We===1/0)return;ht.setup(k,B,pt,W,Et);let Te,be=Y;if(Et!==null&&(Te=S.get(Et),be=ft,be.setIndex(Te)),k.isMesh)B.wireframe===!0?(mt.setLineWidth(B.wireframeLinewidth*fe()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(k.isLine){let cn=B.linewidth;cn===void 0&&(cn=1),mt.setLineWidth(cn*fe()),k.isLineSegments?be.setMode(F.LINES):k.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else k.isPoints?be.setMode(F.POINTS):k.isSprite&&be.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))be.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let cn=k._multiDrawStarts,Pt=k._multiDrawCounts,xn=k._multiDrawCount,ge=Et?S.get(Et).bytesPerElement:1,us=kt.get(B).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)us.setValue(F,"_gl_DrawID",hn),be.render(cn[hn]/ge,Pt[hn])}else if(k.isInstancedMesh)be.renderInstances(Ct,We,k.count);else if(W.isInstancedBufferGeometry){let cn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pt=Math.min(W.instanceCount,cn);be.renderInstances(Ct,We,Pt)}else be.render(Ct,We)};function nd(w,U,W,B){O!==null&&w.isNodeMaterial&&O.setObject(B,w),lt===!0&&J.setState(w,W,!1),w.transparent===!0&&w.side===Le&&w.forceSinglePass===!1?(w.side=bn,w.needsUpdate=!0,Dr(w,U,B),w.side=rs,w.needsUpdate=!0,Dr(w,U,B),w.side=Le):Dr(w,U,B)}this.compile=function(w,U,W=null){W===null&&(W=w),O!==null&&O.renderStart(w,U,W),b=K.get(W),b.init(U),E.push(b),W.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),w!==W&&w.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),wt=this.localClippingEnabled,lt=J.init(this.clippingPlanes,wt),lt===!0&&J.setGlobalState(this.clippingPlanes,U),O!==null&&dt.render(b.state.shadowsArray,W,U);let B=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let _t=k.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let pt=_t[Rt];nd(pt,W,U,k),B.add(pt)}else nd(_t,W,U,k),B.add(_t)}),b=E.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(w,U,W=null){let B=this.compile(w,U,W);return new Promise(k=>{function _t(){if(B.forEach(function(Rt){let Et=kt.get(Rt).currentProgram;(Et===void 0||Et.isReady())&&B.delete(Rt)}),B.size===0){k(w);return}setTimeout(_t,10)}ne.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Zc=null;function K0(w){Zc&&Zc(w)}function id(){hs.stop()}function sd(){hs.start()}let hs=new Cp;hs.setAnimationLoop(K0),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(w){Zc=w,ot.setAnimationLoop(w),w===null?hs.stop():hs.start()},ot.addEventListener("sessionstart",id),ot.addEventListener("sessionend",sd),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(w,U);let W=ot.enabled===!0&&ot.isPresenting===!0,B=R!==null&&(st===null||W)&&R.begin(C,st);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,U,st),b=K.get(w,E.length),b.init(U),b.state.textureUnits=Xt.getTextureUnits(),E.push(b),xt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ut.setFromArrayCamera(U):tt.setFromProjectionMatrix(xt,Xn,U.reversedDepth),wt=this.localClippingEnabled,lt=J.init(this.clippingPlanes,wt),T=gt.get(w,M.length),T.init(),M.push(T),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Rt=C.xr.getDepthSensingMesh();Rt!==null&&Kc(Rt,U,-1/0,C.sortObjects)}Kc(w,U,0,C.sortObjects),T.finish(),O!==null&&O.updateLights(b.state.lightsArray),C.sortObjects===!0&&T.sort(zt,Pe),re=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,re&&L.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&J.beginShadows();let k=b.state.shadowsArray;if(dt.render(k,w,U),lt===!0&&J.endShadows(),(B&&R.hasRenderPass())===!1){let Rt=T.opaque,pt=T.transmissive;if(b.setupLights(),U.isArrayCamera){let Et=U.cameras;if(pt.length>0)for(let It=0,Zt=Et.length;It<Zt;It++){let oe=Et[It];od(Rt,pt,w,oe)}re&&L.render(w);for(let It=0,Zt=Et.length;It<Zt;It++){let oe=Et[It];rd(T,w,oe,oe.viewport)}}else pt.length>0&&od(Rt,pt,w,U),re&&L.render(w),rd(T,w,U)}st!==null&&G===0&&(Xt.updateMultisampleRenderTarget(st),Xt.updateRenderTargetMipmap(st)),B&&R.end(C),w.isScene===!0&&w.onAfterRender(C,w,U),ht.resetDefaultState(),X=-1,j=null,E.pop(),E.length>0?(b=E[E.length-1],Xt.setTextureUnits(b.state.textureUnits),lt===!0&&J.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?T=M[M.length-1]:T=null,O!==null&&O.renderEnd()};function Kc(w,U,W,B){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Rt=U.isArrayCamera?ut:tt;if(!w.frustumCulled||w.intersectsFrustum(Rt)){B&&Lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let pt=rt.update(w),Et=w.material;Et.visible&&T.push(w,pt,Et,W,Lt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Rt=U.isArrayCamera?ut:tt;if(!w.frustumCulled||w.intersectsFrustum(Rt)){let pt=rt.update(w),Et=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Lt.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Lt.copy(pt.boundingSphere.center)),Lt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(Et)){let It=pt.groups;for(let Zt=0,oe=It.length;Zt<oe;Zt++){let Ct=It[Zt],ae=Et[Ct.materialIndex];ae&&ae.visible&&T.push(w,pt,ae,W,Lt.z,Ct,U)}}else Et.visible&&T.push(w,pt,Et,W,Lt.z,null,U)}}}let _t=w.children;for(let Rt=0,pt=_t.length;Rt<pt;Rt++)Kc(_t[Rt],U,W,B)}function rd(w,U,W,B){let{opaque:k,transmissive:_t,transparent:Rt}=w;b.setupLightsView(W),lt===!0&&J.setGlobalState(C.clippingPlanes,W),B&&mt.viewport(nt.copy(B)),k.length>0&&ya(k,U,W),_t.length>0&&ya(_t,U,W),Rt.length>0&&ya(Rt,U,W),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function od(w,U,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let Ct=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new On(1,1,{generateMipmaps:!0,type:Ct?li:In,minFilter:Di,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let _t=b.state.transmissionRenderTarget[B.id],Rt=B.viewport||nt;_t.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),Et=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(Z),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),re&&L.render(W);let Zt=C.toneMapping;C.toneMapping=_i;let oe=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),lt===!0&&J.setGlobalState(C.clippingPlanes,B),ya(w,W,B),Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ae=0,We=U.length;ae<We;ae++){let Te=U[ae],{object:be,geometry:cn,material:Pt,group:xn}=Te;if(Pt.side===Le&&be.layers.test(B.layers)){let ge=Pt.side;Pt.side=bn,Pt.needsUpdate=!0,ad(be,W,B,cn,Pt,xn),Pt.side=ge,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t))}C.setRenderTarget(pt,Et,It),C.setClearColor(Z,vt),oe!==void 0&&(B.viewport=oe),C.toneMapping=Zt}function ya(w,U,W){let B=U.isScene===!0?U.overrideMaterial:null;for(let k=0,_t=w.length;k<_t;k++){let Rt=w[k],{object:pt,geometry:Et,group:It}=Rt,Zt=Rt.material;Zt.allowOverride===!0&&B!==null&&(Zt=B),pt.layers.test(W.layers)&&ad(pt,U,W,Et,Zt,It)}}function ad(w,U,W,B,k,_t){O!==null&&k.isNodeMaterial&&O.setObject(w,k),w.onBeforeRender(C,U,W,B,k,_t),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(C,U,W,B,w,_t),k.transparent===!0&&k.side===Le&&k.forceSinglePass===!1?(k.side=bn,k.needsUpdate=!0,C.renderBufferDirect(W,U,B,k,w,_t),k.side=rs,k.needsUpdate=!0,C.renderBufferDirect(W,U,B,k,w,_t),k.side=Le):C.renderBufferDirect(W,U,B,k,w,_t),w.onAfterRender(C,U,W,B,k,_t)}function ld(w){let U=0;for(let W of w)W.texture!==null&&U++;return U}function Dr(w,U,W){U.isScene!==!0&&(U=se);let B=kt.get(w),k=b.state.lights,_t=b.state.shadowsArray,Rt=k.state.version,pt=Q.getParameters(w,k.state,_t,U,W,b.state.lightProbeGridArray),Et=Q.getProgramCacheKey(pt),It=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;let Zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=P.get(w.envMap||B.environment,Zt),B.envMapRotation=B.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",xe),It=new Map,B.programs=It,B.programVariants=new Map);let oe=It.get(Et);if(oe!==void 0){if(B.currentProgram===oe&&B.lightsStateVersion===Rt)return hd(w,pt),oe}else pt.uniforms=Q.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,W,pt),w.onBeforeCompile(pt,C),oe=Q.acquireProgram(pt,Et),It.set(Et,oe),B.uniforms=pt.uniforms;let Ct=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=J.uniform),hd(w,pt),B.needsLights=j0(w),B.lightsStateVersion=Rt,B.needsLights&&(Ct.ambientLightColor.value=k.state.ambient,Ct.lightProbe.value=k.state.probe,Ct.sunLights.value=k.state.sun,Ct.sunLightShadows.value=k.state.sunShadow,Ct.directionalLights.value=k.state.directional,Ct.directionalLightShadows.value=k.state.directionalShadow,Ct.spotLights.value=k.state.spot,Ct.spotLightShadows.value=k.state.spotShadow,Ct.rectAreaLights.value=k.state.rectArea,Ct.ltc_1.value=k.state.rectAreaLTC1,Ct.ltc_2.value=k.state.rectAreaLTC2,Ct.pointLights.value=k.state.point,Ct.pointLightShadows.value=k.state.pointShadow,Ct.hemisphereLights.value=k.state.hemi,Ct.sunShadowMatrix.value=k.state.sunShadowMatrix,Ct.sunShadowCascade.value=k.state.sunShadowCascade,Ct.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ct.spotLightMatrix.value=k.state.spotLightMatrix,Ct.spotLightMap.value=k.state.spotLightMap,Ct.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=ld(b.state.lightProbeGridArray),B.currentProgram=oe,B.uniformsList=null,oe}function J0(w,U,W,B,k){let _t=kt.get(w),Rt=_t.currentProgram.id+","+B+","+k,pt=_t.programVariants.get(Rt);return pt===void 0?(pt=Dr(w,U,W),_t.programVariants.set(Rt,pt)):(_t.currentProgram=pt,_t.uniformsList=null,_t.outputColorSpace=B,_t.toneMapping=k),pt}function cd(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Mr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function hd(w,U){let W=kt.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function $0(w,U,W,B,k){U.isScene!==!0&&(U=se),Xt.resetTextureUnits();let _t=U.fog,Rt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,pt=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:le.workingColorSpace,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,It=P.get(B.envMap||Rt,Et),Zt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,oe=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ct=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,We=!!W.morphAttributes.color,Te=_i;B.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Te=C.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,cn=be!==void 0?be.length:0,Pt=kt.get(B),xn=b.state.lights;if(lt===!0&&(wt===!0||w!==j)){let Oe=w===j&&B.id===X;J.setState(B,w,Oe)}let ge=!1,us=!1;B.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==xn.state.version||k.isBatchedMesh&&Pt.batching===!1||!k.isBatchedMesh&&Pt.batching===!0||k.isBatchedMesh&&Pt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Pt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Pt.instancing===!1||!k.isInstancedMesh&&Pt.instancing===!0||k.isSkinnedMesh&&Pt.skinning===!1||!k.isSkinnedMesh&&Pt.skinning===!0||k.isInstancedMesh&&Pt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pt.instancingMorph===!1&&k.morphTexture!==null||Pt.envMap!==It||B.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==J.numPlanes||Pt.numIntersection!==J.numIntersection)||Pt.vertexAlphas!==Zt||Pt.vertexTangents!==oe||Pt.morphTargets!==Ct||Pt.morphNormals!==ae||Pt.morphColors!==We||Pt.morphTargetsCount!==cn||Pt.numLightProbeGrids!==ld(b.state.lightProbeGridArray)?ge=!0:(Pt.outputColorSpace!==pt||Pt.toneMapping!==Te)&&(us=!0):(ge=!0,Pt.__version=B.version);let hn=Pt.currentProgram;(ge===!0||us===!0)&&(hn=us===!0?J0(B,U,k,pt,Te):Dr(B,U,k),O&&B.isNodeMaterial&&O.onUpdateProgram(B,hn,Pt));let va=!1,Gi=!1,ds=!1,ue=hn.getUniforms(),rn=Pt.uniforms;if(mt.useProgram(hn.program)&&(va=!0,Gi=!0,ds=!0),B.id!==X&&(X=B.id,Gi=!0),va||j!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ue.setValue(F,"projectionMatrix",w.projectionMatrix),ue.setValue(F,"viewMatrix",w.matrixWorldInverse);let je=ue.map.cameraPosition;je!==void 0&&je.setValue(F,Kt.setFromMatrixPosition(w.matrixWorld)),Se.logarithmicDepthBuffer&&ue.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ue.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,Gi=!0,ds=!0)}if(Pt.needsLights&&(xn.state.sunShadowMap.length>0&&ue.setValue(F,"sunShadowMap",xn.state.sunShadowMap,Xt),xn.state.directionalShadowMap.length>0&&ue.setValue(F,"directionalShadowMap",xn.state.directionalShadowMap,Xt),xn.state.spotShadowMap.length>0&&ue.setValue(F,"spotShadowMap",xn.state.spotShadowMap,Xt),xn.state.pointShadowMap.length>0&&ue.setValue(F,"pointShadowMap",xn.state.pointShadowMap,Xt)),k.isSkinnedMesh){ue.setOptional(F,k,"bindMatrix"),ue.setOptional(F,k,"bindMatrixInverse");let Oe=k.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ue.setValue(F,"boneTexture",Oe.boneTexture,Xt))}k.isBatchedMesh&&(ue.setOptional(F,k,"batchingTexture"),ue.setValue(F,"batchingTexture",k._matricesTexture,Xt),ue.setOptional(F,k,"batchingIdTexture"),ue.setValue(F,"batchingIdTexture",k._indirectTexture,Xt),ue.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&ue.setValue(F,"batchingColorTexture",k._colorsTexture,Xt));let ti=W.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&$.update(k,W,hn),(Gi||Pt.receiveShadow!==k.receiveShadow)&&(Pt.receiveShadow=k.receiveShadow,ue.setValue(F,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=C1()),Gi){if(ue.setValue(F,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&Q0(rn,ds),_t&&B.fog===!0&&ct.refreshFogUniforms(rn,_t),ct.refreshMaterialUniforms(rn,B,Mt,Bt,b.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Oe=v,je=0;for(let Ei of b.state.lightProbeGridArray)Ei.texture!==null&&(Oe.textures[je]=Ei.texture,Oe.min[je]=Ei.boundingBox.min,Oe.max[je]=Ei.boundingBox.max,Oe.resolution[je]=Ei.resolution,je++);for(let Ei in Oe)Oe[Ei].length=je;rn.probesSH.value=Oe.textures,rn.probesMin.value=Oe.min,rn.probesMax.value=Oe.max,rn.probesResolution.value=Oe.resolution}Mr.upload(F,cd(Pt),rn,Xt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Mr.upload(F,cd(Pt),rn,Xt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ue.setValue(F,"center",k.center),ue.setValue(F,"modelViewMatrix",k.modelViewMatrix),ue.setValue(F,"normalMatrix",k.normalMatrix),ue.setValue(F,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let Oe=B.uniformsGroups;for(let je=0,Ei=Oe.length;je<Ei;je++){let dd=Oe[je];Nt.update(dd,hn),Nt.bind(dd,hn)}}return hn}function Q0(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function j0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(w,U,W){let B=kt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),kt.get(w.texture).__webglTexture=U,kt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let W=kt.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){st=w,q=U,G=W;let B=null,k=!1,_t=!1;if(w){let pt=kt.get(w);if(pt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(F.FRAMEBUFFER,pt.__webglFramebuffer),nt.copy(w.viewport),Tt.copy(w.scissor),Ht=w.scissorTest,mt.viewport(nt),mt.scissor(Tt),mt.setScissorTest(Ht),X=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(w);else if(pt.__hasExternalTextures)Xt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Zt=w.depthTexture;if(pt.__boundDepthTexture!==Zt){if(Zt!==null&&kt.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(w)}}let Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(_t=!0);let It=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[U])?B=It[U][W]:B=It[U],k=!0):w.samples>0&&Xt.useMultisampledRTT(w)===!1?B=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?B=It[W]:B=It,nt.copy(w.viewport),Tt.copy(w.scissor),Ht=w.scissorTest}else nt.copy(Gt).multiplyScalar(Mt).floor(),Tt.copy(te).multiplyScalar(Mt).floor(),Ht=ie;if(W!==0&&(B=V),mt.bindFramebuffer(F.FRAMEBUFFER,B)&&mt.drawBuffers(w,B),mt.viewport(nt),mt.scissor(Tt),mt.setScissorTest(Ht),k){let pt=kt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,W)}else if(_t){let pt=U;for(let Et=0;Et<w.textures.length;Et++){let It=kt.get(w.textures[Et]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Et,It.__webglTexture,W,pt)}}else if(w!==null&&W!==0){let pt=kt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,W)}X=-1};function ud(w){let U=kt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Se.textureFormatReadable(w.format),U.__typeReadable=Se.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,B,k,_t,Rt,pt=0){if(!(w&&w.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et){mt.bindFramebuffer(F.FRAMEBUFFER,Et);try{let It=w.textures[pt],Zt=It.format,oe=It.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let Ct=ud(It);if(Ct.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-B&&W>=0&&W<=w.height-k&&F.readPixels(U,W,B,k,at.convert(Zt),at.convert(oe),_t)}finally{let It=st!==null?kt.get(st).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,B,k,_t,Rt,pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et)if(U>=0&&U<=w.width-B&&W>=0&&W<=w.height-k){mt.bindFramebuffer(F.FRAMEBUFFER,Et);let It=w.textures[pt],Zt=It.format,oe=It.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let Ct=ud(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(U,W,B,k,at.convert(Zt),at.convert(oe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let We=st!==null?kt.get(st).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,We);let Te=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Jf(F,Te,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ae),F.deleteSync(Te),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){let B=Math.pow(2,-W),k=Math.floor(w.image.width*B),_t=Math.floor(w.image.height*B),Rt=U!==null?U.x:0,pt=U!==null?U.y:0;Xt.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Rt,pt,k,_t),mt.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,B=null,k=0,_t=0){let Rt,pt,Et,It,Zt,oe,Ct,ae,We,Te=w.isCompressedTexture?w.mipmaps[_t]:w.image;if(W!==null)Rt=W.max.x-W.min.x,pt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Zt=W.min.y,oe=W.isBox3?W.min.z:0;else{let ue=Math.pow(2,-k);Rt=Math.floor(Te.width*ue),pt=Math.floor(Te.height*ue),w.isDataArrayTexture?Et=Te.depth:w.isData3DTexture?Et=Math.floor(Te.depth*ue):Et=1,It=0,Zt=0,oe=0}B!==null?(Ct=B.x,ae=B.y,We=B.z):(Ct=0,ae=0,We=0);let be=at.convert(U.format),cn=at.convert(U.type),Pt;U.isData3DTexture?(Xt.setTexture3D(U,0),Pt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xt.setTexture2DArray(U,0),Pt=F.TEXTURE_2D_ARRAY):(Xt.setTexture2D(U,0),Pt=F.TEXTURE_2D),mt.activeTexture(F.TEXTURE0),mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),mt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let xn=mt.getParameter(F.UNPACK_ROW_LENGTH),ge=mt.getParameter(F.UNPACK_IMAGE_HEIGHT),us=mt.getParameter(F.UNPACK_SKIP_PIXELS),hn=mt.getParameter(F.UNPACK_SKIP_ROWS),va=mt.getParameter(F.UNPACK_SKIP_IMAGES);mt.pixelStorei(F.UNPACK_ROW_LENGTH,Te.width),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te.height),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Zt),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,oe);let Gi=w.isDataArrayTexture||w.isData3DTexture,ds=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let ue=kt.get(w),rn=kt.get(U),ti=kt.get(ue.__renderTarget),Oe=kt.get(rn.__renderTarget);mt.bindFramebuffer(F.READ_FRAMEBUFFER,ti.__webglFramebuffer),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let je=0;je<Et;je++)Gi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,k,oe+je),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(U).__webglTexture,_t,We+je)),F.blitFramebuffer(It,Zt,It+Rt,Zt+pt,Ct,ae,Ct+Rt,ae+pt,F.DEPTH_BUFFER_BIT,F.NEAREST);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||kt.has(w)){let ue=kt.get(w),rn=kt.get(U);mt.bindFramebuffer(F.READ_FRAMEBUFFER,N),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let ti=0;ti<Et;ti++)Gi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.__webglTexture,k,oe+ti):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,k),ds?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,_t,We+ti):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,_t),k!==0?F.blitFramebuffer(It,Zt,It+Rt,Zt+pt,Ct,ae,Ct+Rt,ae+pt,F.COLOR_BUFFER_BIT,F.NEAREST):ds?F.copyTexSubImage3D(Pt,_t,Ct,ae,We+ti,It,Zt,Rt,pt):F.copyTexSubImage2D(Pt,_t,Ct,ae,It,Zt,Rt,pt);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ds?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Pt,_t,Ct,ae,We,Rt,pt,Et,be,cn,Te.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Pt,_t,Ct,ae,We,Rt,pt,Et,be,Te.data):F.texSubImage3D(Pt,_t,Ct,ae,We,Rt,pt,Et,be,cn,Te):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,Ct,ae,Rt,pt,be,cn,Te.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Ct,ae,Te.width,Te.height,be,Te.data):F.texSubImage2D(F.TEXTURE_2D,_t,Ct,ae,Rt,pt,be,cn,Te);mt.pixelStorei(F.UNPACK_ROW_LENGTH,xn),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,us),mt.pixelStorei(F.UNPACK_SKIP_ROWS,hn),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,va),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Pt),mt.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&Xt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xt.setTextureCube(w,0):w.isData3DTexture?Xt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xt.setTexture2DArray(w,0):Xt.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){q=0,G=0,st=null,mt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}});function Jn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Yo.copy(t),Yo[n]=0,Yo.normalize();let c=.5*o/(o+a),h=1-Yo.angleTo(i)/l;return Math.sign(Yo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Yo,Tc,kp=zs(()=>{ls();Yo=new D;Tc=class i extends Zn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,_=new D,p=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),d[y+0]=Jn(_,c,"z","y",r,n),d[y+1]=1-Jn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[y+0]=1-Jn(_,c,"z","y",r,n),d[y+1]=1-Jn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[y+0]=1-Jn(_,c,"x","z",r,t),d[y+1]=Jn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[y+0]=1-Jn(_,c,"x","z",r,t),d[y+1]=1-Jn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[y+0]=1-Jn(_,c,"x","y",r,t),d[y+1]=1-Jn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[y+0]=Jn(_,c,"x","y",r,t),d[y+1]=1-Jn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function Zo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Hp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let m=Hp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Hp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ne(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Gp=zs(()=>{ls()});function Vn(i,t=0,e=0,n=0,s,r){return Wp.setFromEuler(I1.set(...s||[0,0,0])),i.applyMatrix4(P1.compose(L1.set(t,e,n),Wp,typeof r=="number"?Eu.setScalar(r):r?Eu.set(...r):Eu.set(1,1,1)))}function Er(i,t){let e=i.attributes.position,n=e.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)Ac.set(typeof t=="function"?t(e.getX(r),e.getY(r),e.getZ(r)):t),s[r*3]=Ac.r,s[r*3+1]=Ac.g,s[r*3+2]=Ac.b;return i.setAttribute("color",new Ne(s,3)),i}function Xp(){Ko.forEach(({mat:i,cast:t,list:e})=>{let n=Zo(e);e.forEach(r=>r.dispose());let s=new de(n,i);s.castShadow=t,s.receiveShadow=!i.isMeshBasicMaterial,s.matrixAutoUpdate=!1,ce.add(s)}),Ko.clear()}function Iu(i,t){let e=new Ee,n=i.length,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n),a=new Float32Array(n);i.forEach((c,h)=>{c.p.toArray(s,h*3),r.set([c.c.r,c.c.g,c.c.b],h*3),o[h]=c.ph??Jt(h+1)*yt,a[h]=.55*(c.size||1)}),e.setAttribute("position",new Ne(s,3)),e.setAttribute("col",new Ne(r,3)),e.setAttribute("ph",new Ne(o,1)),e.setAttribute("size",new Ne(a,1));let l=O1(t);return Pu.push(l),new _s(e,l)}function Yp(){let i=new Vt,t=new Bn(new ts(1,8,6),new fn,Rc.length);Rc.forEach((l,c)=>{i.makeScale(l.r,l.r,l.r).setPosition(l.p),t.setMatrixAt(c,i),t.setColorAt(c,l.c.clone().lerp(new Dt("#fff"),.35))});let e=new Ee;e.setAttribute("position",new qt([-.18,0,0,.18,0,0,0,-.38,0],3));let n=new Bn(e,new fn({side:Le}),wu.length),s=new Ae;wu.forEach((l,c)=>{s.position.copy(l.p),s.lookAt(l.p.clone().add(l.nrm)),s.updateMatrix(),n.setMatrixAt(c,s.matrix),n.setColorAt(c,l.c.clone().multiplyScalar(.86))});let r=new Ee;r.setAttribute("position",new qt(qp,3));let o=new oo(r,new ur({color:3813446})),a=Iu(Rc);[t,n,o,a].forEach(l=>{l.frustumCulled=!1,l.matrixAutoUpdate=!1}),ce.add(t,n,o,a)}var He,Ft,ve,Ue,yt,Dn,qe,et,$n,Qn,vi,Cs,an,Nn,Mi,Fe,Si,Tu,Oi,bi,ce,pe,Jo,ci,he,$o,Ln,Cc,Au,me,Jt,jn,cs,Bi,Ps,Is,Qo,hi,Vp,Je,De,A,Ac,P1,Wp,I1,L1,Eu,br,Ko,D1,Fi,mn,Rc,wu,qp,N1,U1,Me,jo,Ru,F1,Cu,O1,Pu,ta=zs(()=>{ls();kp();Gp();He=i=>document.querySelector(i),Ft=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ve=(i,t,e)=>i+(t-i)*e,Ue=i=>i*i*(3-2*i),yt=Math.PI*2,Dn=matchMedia("(prefers-reduced-motion: reduce)").matches,qe=(i,t,e)=>new D(i,t,e),et={cyan:"#81d8d0",cyanD:"#3fa89f",cyanDD:"#236b66",pink:"#ff5c9f",pinkD:"#c9206b",pinkDD:"#8a1a4e",cream:"#f3edef",bone:"#d9cfd6",ink:"#0d0a11",coal:"#1b1621",plaza:"#4a3f55",grass:"#27504a",wood:"#6b4438",woodD:"#46293a",gold:"#ffd08a",steel:"#b9b2c2"},$n=[{id:"arcade",at:0},{id:"balloon",at:.5},{id:"range",at:1},{id:"floss",at:1.5},{id:"quotes",at:2},{id:"looks",at:2.5},{id:"stats",at:3},{id:"pets",at:3.5},{id:"cinema",at:4},{id:"wrapped"}],Qn=i=>$n.find(t=>t.id===i),vi=$n.slice(0,-1),Cs=15,an=13.2,Nn=4.2,Mi=i=>-Math.PI/2+i*(yt/5),Fe=i=>new D(Math.cos(i),0,Math.sin(i)),Si=Mi(4)+yt/10,Tu=27.8,Oi=He("#fair"),bi=new bc({canvas:Oi,antialias:!0,powerPreference:"high-performance"});bi.outputColorSpace=en;bi.shadowMap.enabled=!0;bi.shadowMap.type=Ss;ce=new eo;ce.fog=new to(854545,60,220);pe=new yn(40,1,.3,700),Jo=new Ao(15986159,16735391,2);ce.add(Jo);ci=new Po(16777215,1.5);ci.position.set(-16,40,30);ci.castShadow=!0;ci.shadow.mapSize.set(1536,1536);Object.assign(ci.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:10,far:90});ci.shadow.radius=5;ci.shadow.bias=-3e-4;ci.shadow.normalBias=.05;ce.add(ci);he={T:0,room:null,look:0,lookY:0,hand:0},$o={value:0},Ln='"Grenze Gotisch", Georgia, serif',Cc="Barlow, sans-serif",Au=[],me=(i,t,e,{words:n=!1,wrap:s=!1}={})=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new xs(r);return o.colorSpace=en,o.anisotropy=4,s&&(o.wrapS=o.wrapT=nr),o.userData.repaint=()=>{let a=r.getContext("2d");a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i,t),e(a,i,t),o.needsUpdate=!0},n&&Au.push(o),o},Jt=i=>{let t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},jn=(i,t)=>{let e=new Dt(i);return t<0?e.multiplyScalar(1+t):e.lerp(new Dt("#ffffff"),t),"#"+e.getHexString()},cs=(i,t=6,{upright:e=!0,size:n=256}={})=>me(n,n,(s,r,o)=>{e||(s.translate(0,o),s.rotate(-Math.PI/2));for(let a=0;a<t;a++){let l=a*r/t,c=r/t;s.fillStyle=jn(i,(Jt(a*3.7+t)-.5)*.16),s.fillRect(l,0,c+1,o);for(let u=0;u<8;u++){s.strokeStyle=Jt(a*31+u)>.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.09)",s.lineWidth=1+Jt(u*7+a)*2.5;let f=l+Jt(a*17+u*3)*c,d=(Jt(u+a*5)-.5)*6;s.beginPath(),s.moveTo(f,0),s.bezierCurveTo(f+d,o*.3,f-d,o*.7,f,o),s.stroke()}let h=s.createLinearGradient(l,0,l+c,0);h.addColorStop(0,"rgba(0,0,0,.42)"),h.addColorStop(.05,"rgba(255,255,255,.13)"),h.addColorStop(.14,"rgba(255,255,255,0)"),h.addColorStop(.9,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,.34)"),s.fillStyle=h,s.fillRect(l,0,c,o)}},{wrap:!0}),Bi=(i,t,{folds:e=!0}={})=>me(1024,16,(n,s,r)=>{let o=s/t;for(let a=0;a<t;a++)n.fillStyle=i[a%i.length],n.fillRect(a*o,0,o+1,r);if(e)for(let a=0;a<t;a++){let l=n.createLinearGradient(a*o,0,(a+1)*o,0);l.addColorStop(0,"rgba(20,8,24,.3)"),l.addColorStop(.3,"rgba(255,255,255,.1)"),l.addColorStop(.6,"rgba(255,255,255,.03)"),l.addColorStop(1,"rgba(20,8,24,.3)"),n.fillStyle=l,n.fillRect(a*o,0,o+1,r)}},{wrap:!0}),Ps=(i,t,e)=>me(256,160,(n,s,r)=>{n.scale(.5,.5),s=512,r=320,n.fillStyle=t,n.fillRect(0,0,s,r);let o=n.createRadialGradient(s/2,r*.3,0,s/2,r*.42,s*.62);o.addColorStop(0,i),o.addColorStop(1,t),n.fillStyle=o,n.fillRect(0,0,s,r),e?.(n,s,r)}),Is=(i,{w:t=1024,h:e=256,bg:n=et.ink,fg:s=et.cream,edge:r=et.cyan,size:o=150,weight:a=800,sub:l,art:c}={})=>me(t,e,h=>{let u=h.createLinearGradient(0,0,0,e);u.addColorStop(0,jn(n,.035)),u.addColorStop(1,n),h.fillStyle=u,h.fillRect(0,0,t,e),h.lineWidth=7,h.strokeStyle=r,h.beginPath(),h.roundRect(17,17,t-34,e-34,20),h.stroke(),h.lineWidth=2,h.globalAlpha=.55,h.beginPath(),h.roundRect(30,30,t-60,e-60,12),h.stroke(),h.globalAlpha=1,h.textAlign="center",h.textBaseline="middle",h.font=`${a} ${o}px ${Ln}`;let f=l?e*.42:e/2+4;h.shadowColor="rgba(0,0,0,.55)",h.shadowOffsetY=5,h.fillStyle=s,h.fillText(i,t/2,f,t-(c?290:90)),h.shadowColor="transparent",l&&(h.font=`600 ${Math.round(o*.32)}px ${Ln}`,h.fillStyle=r,h.fillText(l,t/2,e*.77,t-90)),c?.(h,t,e)},{words:!0}),Qo=new on({vertexColors:!0,side:Le}),hi=new Ms({vertexColors:!0,shininess:70,specular:5591132}),Vp=new fn({vertexColors:!0}),Je=(i,t={})=>new on({map:i,...t}),De=(i,t={})=>new fn({map:i,...t}),A={box:(i,t,e,n=.05)=>n?new Tc(i,t,e,1,Math.min(n,i*.45,t*.45,e*.45)):new Zn(i,t,e),cyl:(i,t,e,n=20)=>new Qi(i,t,e,n),ball:(i,t=16)=>new ts(i,t,Math.max(6,Math.round(t*.7))),cone:(i,t,e=20)=>new ji(i,t,e),tor:(i,t,e=32,n=yt)=>new es(i,t,6,e,n),plane:(i,t,e=1,n=1)=>new Cn(i,t,e,n),disc:(i,t=32)=>new Rn(i,t),tube:(i,t,e=20,n=8)=>new Eo(new pr(i.map(s=>qe(...s))),e,t,n),lathe:(i,t=28)=>new So(i.map(([e,n])=>new it(e,n)),t),heart:(i,t=0)=>{let e=new Sn;return e.moveTo(0,-.95*i),e.bezierCurveTo(-1.5*i,.1*i,-.85*i,1.05*i,0,.42*i),e.bezierCurveTo(.85*i,1.05*i,1.5*i,.1*i,0,-.95*i),t?new kn(e,{depth:t,bevelEnabled:!0,bevelSize:t*.6,bevelThickness:t*.6,bevelSegments:4,curveSegments:14}):new vs(e,10)},sheet:(i,t,e)=>{let n=new Cn(1,1,t,e),s=n.attributes.position,r=n.attributes.uv;for(let o=0;o<s.count;o++)s.setXYZ(o,...i(r.getX(o),r.getY(o)));return n.computeVertexNormals(),n}},Ac=new Dt,P1=new Vt,Wp=new qn,I1=new An,L1=new D,Eu=new D;br=i=>{if(!i.index){let t=i.attributes.position.count,e=t>65535?new Uint32Array(t):new Uint16Array(t);for(let n=0;n<t;n++)e[n]=n;i.setIndex(new Ne(e,1))}return i};Ko=new Map,D1=(i,t,e)=>{let n=i.uuid+(e?1:0);Ko.has(n)||Ko.set(n,{mat:i,cast:e,list:[]}),Ko.get(n).list.push(br(t))},Fi=class{constructor(t){t.updateWorldMatrix(!0,!1),this.m=t.matrixWorld}#t(t,e,n,s,r){if(n&&(e.deleteAttribute("uv"),Er(e,n)),Vn(e,...s),e.applyMatrix4(this.m),n){let o=e.attributes.position,a=e.attributes.color;if(t!==Vp)for(let l=0;l<o.count;l++){let c=.62+.38*Ue(Ft(o.getY(l)/.9));a.setXYZ(l,a.getX(l)*c,a.getY(l)*c,a.getZ(l)*c)}}return D1(t,e,r),this}matte(t,e,...n){return this.#t(Qo,t,e,n,!0)}gloss(t,e,...n){return this.#t(hi,t,e,n,!0)}glow(t,e,...n){return this.#t(Vp,t,e,n,!1)}skin(t,e,...n){return this.#t(t,e,null,n,!t.isMeshBasicMaterial&&!t.transparent)}};mn=(i,t=Qo)=>new de(Zo(i.map(([e,n,...s])=>(e.deleteAttribute("uv"),Er(e,n),br(Vn(e,...s))))),t),Rc=[],wu=[],qp=[],N1=["#ff5c9f","#81d8d0","#ffd08a","#f3edef","#b89be6"].map(i=>new Dt(i)),U1=[et.gold,"#ffb27a",et.pink,et.cyan].map(i=>new Dt(i)),Me=(i,t=0,e=1,n=.075)=>Rc.push({p:i.clone(),c:typeof t=="number"?U1[t%4]:new Dt(t),size:e,r:n}),jo=(...i)=>{for(let t=1;t<i.length;t++)qp.push(i[t-1].x,i[t-1].y,i[t-1].z,i[t].x,i[t].y,i[t].z)},Ru=(i,t,e,n,s=0)=>{let r=t.clone().sub(i).setY(0).normalize(),o=qe(-r.z,0,r.x),a=[i];for(let l=1;l<e;l++){let c=l/e,h=i.clone().lerp(t,c);h.y-=Math.sin(c*Math.PI)*n,a.push(h),wu.push({p:h,nrm:o,c:N1[(s+l)%5]})}jo(...a,t)},F1=me(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=12;e++){let n=e/12;t.addColorStop(n,`rgba(255,255,255,${(.8*Math.pow(1-n,3)).toFixed(3)})`)}i.fillStyle=t,i.fillRect(0,0,64,64)}),Cu={value:1},O1=(i=!1)=>new Pn({transparent:!0,depthWrite:!1,blending:Es,uniforms:{T:$o,L:Cu,H:{value:800},map:{value:F1}},vertexShader:`attribute vec3 col;attribute float ph,size;uniform float T,H,L;varying vec3 c;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;float k=${i?".3+.7*pow(.5+.5*sin(ph-T*1.5),2.)":".78+.22*sin(T*1.3+ph)"};c=col*k*mix(.25,1.,L);gl_PointSize=min(H*projectionMatrix[1][1]*size/gl_Position.w,190.);}`,fragmentShader:`uniform sampler2D map;varying vec3 c;void main(){gl_FragColor=vec4(c*texture2D(map,gl_PointCoord).a,1.);
#include <colorspace_fragment>
}`}),Pu=[]});var v0={};em(v0,{petHits:()=>f0,pets:()=>Rr,stepPets:()=>sM,yardAt:()=>zu});function m0(i){i.updateMatrixWorld(!0);let t=[],e=r=>{let o=t.indexOf(r);return o<0&&(o=t.push(r)-1),o},n=Zo(aa.map(({geo:r,lum:o,bones:a,at:l,w:c})=>{let h=r.attributes.position,u=h.count,f=new Uint16Array(u*4),d=new Float32Array(u*4),m=new Float32Array(u).fill(o),_=a.map(e);for(let p=0;p<u;p++)(c?c(h.getY(p)):[[0,1]]).forEach(([y,x],v)=>{f[p*4+v]=_[y],d[p*4+v]=x});return r.applyMatrix4(l.matrixWorld),r.setAttribute("skinIndex",new Ne(f,4)),r.setAttribute("skinWeight",new Ne(d,4)),r.setAttribute("lum",new Ne(m,1)),r})),s=new so(n,p0);return s.frustumCulled=!1,s.castShadow=!1,s.receiveShadow=!0,i.add(s),s.updateMatrixWorld(!0),s.bind(new ro(t,t.map(r=>r.matrixWorld.clone().invert())),s.matrixWorld),aa=[],s}function g0(i,t,e,n,s,r,o,a,l,c=1.1){let h=we(i,t,e,n),u=we(h),f=we(u),d=we(h);return h.rotation.y=a,new Ce().solid(A.ball(s,24),r,0,0,0,[0,0,0],[1,1.12,.45]).into(u),new Ce().solid(A.ball(s*.72,18),"#0b080d",0,0,s*.27,[0,0,0],[o,c,.4]).into(f),new Ce().glow(A.ball(s*.25,10),"#ffffff",s*.24,s*.38,s*.5).glow(A.ball(s*.12,8),"#ffffff",-s*.24,-s*.3,s*.52).into(f),new Ce().glow(A.tube([[-s*1.05,-s*.35,s*.3],[-s*.5,s*.35,s*.5],[0,s*.55,s*.55],[s*.5,s*.35,s*.5],[s*1.05,-s*.35,s*.3]],s*.17,16),l).into(d),{open:u,look:f,arc:d,r:s}}function _0(i,t,e,n,s,r,o,a,l,c,h=.5){let u=Math.sign(t),f=-u*.07,d=we(i,t,e,n),m=we(d,0,-r,0),_=r+o,p=30,g=-_+o*h,y=A.lathe(Array.from({length:p+1},(v,T)=>{let b=T/p,M=-_+b*(_+s*1.1);return[b===1?1e-4:s*(.94+.12*Math.sin(b*Math.PI*1.2)+.34*Ue(Ft((b-.5)/.4)))*(b>.9?Math.sqrt(Math.max(0,1-Math.pow((b-.9)/.1,2))):1),M]}),20);y.deleteAttribute("uv"),Er(y,(v,T)=>T<g?l:a),aa.push({geo:br(y),lum:0,bones:[d,m],at:d,w:v=>{let T=Ue(Ft((-v-r+s*.95)/(s*1.9)));return[[0,1-T],[1,T]]}});let x=new Ce().solid(A.ball(c,20),l,0,-o,c*.42,[0,0,0],[1,.72,1.3]);return[-1,0,1].forEach(v=>x.solid(A.ball(c*.37,12),l,v*c*.52,-o-c*.1,c*1.4)),x.into(m),d.rotation.z=f,{sh:d,el:m,x:t,tilt:f}}function x0(i,t,e,n,s,r,o,a,l){let c=[],h=we(i,t,e,n);c.push(h);for(let m=1;m<s;m++)h=we(h,0,r,0),c.push(h);let u=s*4,f=s*r,d=A.lathe(Array.from({length:u+6},(m,_)=>{let p=Math.min(1,_/u),g=_>u?(_-u)/5:0,y=ve(o,a,p);return[_===u+5?1e-4:y*Math.sqrt(1-g*g),p*f+g*a]}),14);return d.deleteAttribute("uv"),Er(d,l),aa.push({geo:br(d),lum:0,bones:c,at:c[0],w:m=>{let _=Ft(m/r-.5,0,s-1),p=Math.min(s-2,Math.floor(_)),g=Ue(_-p);return[[p,1-g],[p+1,g]]}}),c}function sM(i){let t=he.room==="pets",e=ra[0];i=Ft(i,0,.05),Object.values(Rr).forEach(n=>{n.love=Math.max(0,n.love-i*.3),n.chew=Math.max(0,n.chew-i),n.twitch=Math.max(0,(n.twitch||0)-i*2.6);let s=Math.min(1,n.love),r=he.T-n.touch<.9,o=e&&e.p===n,a=(R,C,I=90,O=13)=>iM(n,R,C,I,O,i),l={yaw:0,pitch:0,roll:0,lean:0,bow:0,stretch:0,breath:0,jaw:0,tongue:0,happy:0,shut:0,half:0,ear:0,brow:0,nose:1,wag:0,gx:0,gy:0,leg:[0,0],elbow:[0,0]};if(Dn||(l.yaw+=Math.sin(he.T*.37+n.ph)*.09+Math.sin(he.T*.83+n.ph*2)*.04,l.roll+=Math.sin(he.T*.51+n.ph*1.7)*.045,l.pitch+=Math.sin(he.T*.67+n.ph)*.03,l.lean+=Math.sin(he.T*.43+n.ph)*.018,l.breath+=Math.sin(he.T*(n.dog?2.3:1.8)+n.ph)*.014),t){let R=Ft(he.look-(n.dog?-.35:.35),-1,1);l.yaw+=R*.5,l.gx+=R*.9,l.pitch-=he.lookY*.22,l.gy+=he.lookY*.7}if(e){e.g.getWorldPosition(Ar),n.head.getWorldPosition(sa),la.worldToLocal(Ar),la.worldToLocal(sa);let R=Ar.x-sa.x,C=Ar.y-sa.y-.4,I=Math.max(.5,Ar.z-sa.z),O=o?1:.8;l.yaw=Math.atan2(R,I)*.75*O,l.pitch=-Math.atan2(C,I)*.6*O,l.gx=Ft(R,-1,1),l.gy=Ft(C,-1,1),l.ear+=.3,n.act=null,n.next=1.5,o&&e.t>.3&&!e.h&&(l.stretch-=.15,l.bow+=.1)}else r&&(l.roll+=n.side*.24,l.yaw+=n.side*.12,l.lean-=n.side*.07,l.pitch-=n.dog?.16:.02,l.happy+=1,l.stretch+=.03);if(!n.act&&!Dn&&!e&&!r&&n.chew<=0&&(n.next-=i)<=0){let R=nM[n.k],C;do C=R[Math.floor(Math.random()*R.length)];while(C===n.was);n.was=C,n.act={n:C,t:0,s:Math.random()<.5?-1:1}}if(n.act){let[R,C]=eM[n.act.n];n.act.t+=i;let I=n.act.t/R;I>=1?(n.act=null,n.next=.8+Math.random()*3):C(l,I,Ue(Ft(Math.min(I,1-I)*4.5)),n.act.t,n.act,n)}if(n.chew>0){let R=Math.sin(he.T*17);n.dog?l.jaw+=.45+R*.4:l.nose=1+R*.05,l.pitch+=.07+R*.05,l.roll+=Math.sin(he.T*5)*.07,l.happy+=n.chew<1.1?1:0,n.dog&&n.chew<.5&&(l.tongue+=1)}if(n.dog)l.tongue+=s*.75,l.jaw+=s*.55;else if(s>.4&&!e){let R=Math.sin(he.T*5.5);l.leg[0]+=Math.max(0,R)*.32*s,l.leg[1]+=Math.max(0,-R)*.32*s,l.half=Math.max(l.half,.5)}(n.y>0||n.vy>0)&&(n.vy-=13*i,n.y+=n.vy*i,l.stretch+=Ft(n.vy*.045,-.1,.16),l.leg[0]+=.7,l.leg[1]+=.7,l.elbow[0]+=.5,l.elbow[1]+=.5,n.y<=0&&(n.y=0,n.vy=0,n.S.st&&(n.S.st.v-=2.6),n.S.bow&&(n.S.bow.v+=1.6))),(n.blink-=i)<=0&&(n.lids=1,n.blink=Math.random()<.18?.25:1.8+Math.random()*3.4),n.lids=Math.max(0,n.lids-i*7),(n.dart=(n.dart||0)-i)<=0&&(n.dart=.7+Math.random()*1.8,n.dx=(Math.random()-.5)*.5,n.dy=(Math.random()-.5)*.3);let c=a("gx",Ft(l.gx+n.dx,-1,1),320,30),h=a("gy",Ft(l.gy+n.dy,-1,1),320,30),u=l.happy>.5,f=Ft(1-Math.max(l.shut>.5?1:0,Math.sin(Math.min(1,n.lids)*Math.PI),l.half*.72),.06,1),d=a("lid",f,420,36);n.eyes.forEach(R=>{let C=!u&&d<.2,I=!u&&!C?1:0;R.open.scale.set(I,I*Ft(d,.06,1.1),I),R.arc.scale.set(1-I,(1-I)*(u?1:-.55),1-I),R.look.position.set(c*R.r*.3,h*R.r*.26,0)});let m=a("st",l.stretch,150,13),_=a("lean",l.lean,55,10),p=a("bow",l.bow,60,11),g=a("yaw",l.yaw,75,12.5),y=a("pitch",l.pitch,95,14),x=a("roll",l.roll,80,12),v=l.breath;n.g.position.y=n.base.y+n.y,n.torso.scale.set(1-m*.5+v,1+m+v*.5,1-m*.4+v*1.6),n.torso.rotation.set(p,g*.16,-_+x*.08),n.head.rotation.set(y-p*.7,g*.9,-x),n.head.scale.set(1/n.torso.scale.x,1/n.torso.scale.y,1/n.torso.scale.z),n.head.position.z=(n.dog?.14:.1)+Ft(y,-.3,.5)*.12,n.legs.forEach((R,C)=>{let I=a("leg"+C,l.leg[C],120,15),O=a("elb"+C,l.elbow[C],130,15);R.sh.rotation.set(-I,0,R.tilt*(1-Ft(I))),R.el.rotation.x=-O,R.sh.position.x=R.x+_*.12});let T=a("nose",l.nose,400,24);n.nose.scale.setScalar(T);let b=n.S.roll.v*.09+n.S.yaw.v*.05,M=n.vy*.09-n.S.pitch.v*.05;if(n.ears.forEach((R,C)=>{let I=C?1:-1,O=n.twitch>0&&(C?1:0)==(n.side>0?1:0)?Math.sin(n.twitch*22)*.24*n.twitch:0;if(n.dog){let V=a("ea"+C,I*(.2+l.ear*.5-M+s*.1)+b+x*.55,70,6.5);R.e.rotation.set(-.05,0,V+O),R.lo.rotation.z=a("eb"+C,(V-I*.2)*.7+b*1.4,55,5)-I*.1}else R.e.rotation.set(a("ex"+C,-.05+l.ear*.35-(r?.35:0),160,14),a("ey"+C,Ft(c*.25,-.3,.3),90,12),a("ea"+C,-I*(.28-l.ear*.15+(r?.22:0))+b*.4,170,13)+O)}),n.tag.rotation.z=a("tag",-_*2-n.S.yaw.v*.12,60,4),n.dog){let R=a("jaw",l.jaw,200,20),C=a("tng",l.tongue,120,13);n.jaw.rotation.x=Ft(R,0,1.6)*.34,n.jaw.position.y=.2-Ft(R,0,1.6)*.035;{let I=C>.06?1:0;n.tongue.scale.set(I,I*Ft(C,.05,1.25),I)}n.tongue.rotation.x=.2+Math.sin(he.T*15)*.07*C,n.tongue.rotation.z=-x*.6,n.blush.scale.setScalar(1),n.brows.forEach((I,O)=>{I.position.y=.69+a("brow",l.brow*.05+(u?.035:0)+(o?.045:0),120,14),I.rotation.z=(O?-1:1)*.12})}else n.muzzle.scale.set(1+(T-1)*.6,2-T,1),n.whisk.forEach((R,C)=>{R.rotation.z=(C?1:-1)*(Math.sin(he.T*1.3+C)*.03+(u?.12:0)+n.twitch*Math.sin(he.T*40)*.05)});let E=Ft(s*1.1+(e?.9:0)+l.wag*.5+(t?.3:.1),0,1.7);if(n.wag+=i*(n.dog?5+E*8:1.3+E*.9),n.dog){let R=a("wg",.16+E*.22,30,9);n.tail.forEach((C,I)=>{C.rotation.set(I?.2:-.75,0,Math.sin(n.wag-I*.55)*R*(I?.75:1.5))}),n.torso.rotation.y+=Math.sin(n.wag)*R*.12,n.g.rotation.z=Math.sin(n.wag)*R*.035}else{let R=Math.max(0,Math.sin(he.T*.9+1))**14;n.tail.forEach((C,I)=>{C.rotation.set(I?.05:-.25,0,(I?-.1+I*.045:-1.15)+Math.sin(n.wag-I*.5)*(.05+I*.012)+(I>5?Math.sin(he.T*14-I)*R*.35:0)+(r&&I?.05:0))})}});for(let n=oa.length-1;n>=0;n--){let s=oa[n];s.l-=i,s.m.position.y+=s.v*i,s.m.quaternion.copy(pe.quaternion),s.m.scale.setScalar(Math.max(0,Math.min(1,s.l*1.8))),s.l<=0&&(ce.remove(s.m),oa.splice(n,1))}for(let n=ra.length-1;n>=0;n--){let s=ra[n];s.t+=i*1.05;let r=Math.min(1,s.t);if(s.p.mouth.getWorldPosition(d0),s.g.position.lerpVectors(s.from,d0,r),s.g.position.y+=Math.sin(r*Math.PI)*1.25,s.g.rotation.set(he.T*6,he.T*4,0),r>.68&&!s.h&&(s.h=1,Dn||(s.p.vy=3.6,s.p.y=.001)),r>=1){ce.remove(s.g),ra.splice(n,1),s.p.chew=1.9,s.p.love=1.2;for(let o=0;o<4;o++)setTimeout(()=>y0(s.p),350+o*180);window.pupSound?.("pop",1.3)}}}var Rr,f0,$1,we,aa,Ce,p0,Us,la,oa,ra,d0,zu,Q1,j1,y0,Ar,sa,tM,eM,nM,iM,M0=zs(()=>{ls();ta();Rr={},f0=[],$1=new fn({transparent:!0,depthWrite:!1,map:me(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(12,4,12,.6)"),t.addColorStop(.6,"rgba(12,4,12,.32)"),t.addColorStop(1,"rgba(12,4,12,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)})}),we=(i,t=0,e=0,n=0)=>{let s=new Ge;return s.position.set(t,e,n),i.add(s),s},aa=[],Ce=class{constructor(){this.l=[]}add(t,e,n,s=0,r=0,o=0,a=[0,0,0],l=[1,1,1]){return Vn(e,s,r,o,a,l),e.deleteAttribute("uv"),this.l.push({geo:br(Er(e,n)),lum:t}),this}solid(...t){return this.add(0,...t)}glow(...t){return this.add(1,...t)}into(t){return this.l.forEach(e=>aa.push({...e,bones:[t],at:t})),t}},p0=new on({vertexColors:!0});p0.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float lum;varying float vLum;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLum=lum;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vLum;`).replace("#include <opaque_fragment>",`float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);outgoingLight+=rim*mix(vec3(.2,.08,.15),vec3(.08,.18,.19),smoothstep(-.6,.6,normal.x))*(1.-vLum);outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLum);
#include <opaque_fragment>`)};Us=i=>i;{let i=new Ge,t=new Ce,e="#2a2326",n="#6d5140",s="#c08a52",r="#dcb98c",o="#f8f3ec",a=we(i,0,.3,-.12),l=new Ce;t.solid(A.ball(.5,22),e,0,.42,-.24,[0,0,0],[1.08,.88,1.12]).solid(A.ball(.3,16),r,0,.3,.1,[0,0,0],[1.1,.8,.7]),[-1,1].forEach(R=>t.solid(A.ball(.36,18),e,R*.46,.38,-.1,[0,0,0],[.72,1.02,1.2]).solid(A.ball(.18,14),s,R*.54,.1,.34,[0,0,0],[.88,.6,1.5])),t.into(i),l.solid(A.ball(.54,26),e,0,.5,0,[.14,0,0],[1,1.3,.98]).solid(A.ball(.36,22),o,0,.56,.34,[-.1,0,0],[.86,1.4,.68]).solid(A.cyl(.3,.42,.5,20),e,0,1.02,.08,[.12,0,0]).solid(A.ball(.17,16),o,0,1,.34,[0,0,0],[.85,1.6,.62]),[-1,1].forEach(R=>l.solid(A.ball(.24,16),n,R*.29,.9,.14,[0,0,R*.35],[.7,1.05,.95]).solid(A.cone(.13,.3,7),n,R*.38,.72,.24,[Math.PI,0,-R*.3],[1,1,.7]).solid(A.cone(.1,.24,7),n,R*.27,.66,.37,[Math.PI,0,-R*.2],[1,1,.6])),l.solid(A.tor(.36,.055,32),"#2f9a9c",0,1,.1,[Math.PI/2+.2,0,0]).into(a);let c=we(a,0,.92,.55),h=new Ce;[["#ff7a5c",1.22,0],["#1f7fb8",1,.03]].forEach(([R,C,I])=>{h.solid(A.box(.1*C,.15,.03),R,0,-.16,I),[-1,1].forEach(O=>[-1,1].forEach(V=>h.solid(A.ball(.058*(C*1.3-.3),12),R,O*.052,-.16+V*.085,I,[0,0,0],[1,1,.45])))}),h.solid(A.tor(.035,.01,14),"#e9e2ea",0,-.02,.02).into(c),Us(c),c.scale.setScalar(.78);let u=we(a,0,1.06,.14),f=new Ce,d=.44,m=.12;f.solid(A.ball(.52,28),e,0,d,m,[0,0,0],[1.02,.94,.96]).solid(A.ball(.27,22),e,0,d-.13,m+.5,[.1,0,0],[.98,.8,1.35]),[-1,1].forEach(R=>f.solid(A.ball(.2,16),n,R*.27,d-.2,m+.18,[0,0,0],[.86,1,1]).solid(A.ball(.2,18),s,R*.15,d-.2,m+.44,[.1,R*.12,0],[.72,.6,1.3]).solid(A.ball(.15,14),n,R*.21,d+.05,m+.375,[0,R*.35,0],[1.15,1.05,.6]).solid(A.cone(.1,.24,7),n,R*.34,d-.36,m+.1,[Math.PI,0,-R*.5],[1,1,.7])),f.glow(A.tube([[-.19,-.2,.68],[-.09,-.27,.77],[0,-.21,.835],[.09,-.27,.77],[.19,-.2,.68]].map(([R,C,I])=>[R,d+C,m+I]),.013,18),"#0d090c").into(u);let _=we(u);[-1,1].forEach(R=>new Ce().solid(A.ball(.05,10),r,R*.405,d-.12,m+.3,[0,R*.9,R*.25],[.75,1.5,.5]).into(_)),Us(_);let p=we(u,0,d-.24,m+.3);new Ce().solid(A.ball(.17,16),e,0,-.03,.17,[0,0,0],[1.05,.5,1.35]).solid(A.ball(.1,14),o,0,-.045,.34,[0,0,0],[1.05,.62,.8]).solid(A.ball(.13,14),"#5a1b2c",0,.02,.23,[0,0,0],[1.05,.4,1.2]).into(p);let g=we(p,0,.03,.36);new Ce().solid(A.ball(.09,14),"#ff7f9f",0,-.07,.03,[.35,0,0],[.95,1.45,.32]).into(g),Us(p);let y=we(u,0,d-.03,m+.83);new Ce().solid(A.ball(.1,16),"#0e0a0d",0,0,0,[0,0,0],[1.25,.88,.8]).glow(A.ball(.024,8),"#ffffff",.035,.045,.06).into(y),Us(y);let x=[-1,1].map(R=>g0(u,R*.215,d+.085,m+.445,.108,"#d98f34",.8,R*.32,"#f0bd78",.85)),v=[-1,1].map(R=>{let C=we(u,R*.2,d+.25,m+.44);return new Ce().solid(A.ball(.07,10),s,0,0,0,[0,0,0],[1.25,.5,.5]).into(C),Us(C)}),T=[-1,1].map(R=>{let C=we(u,R*.33,d+.32,m-.04),I=we(C,R*.27,.06,.02);return new Ce().solid(A.ball(.19,18),e,R*.12,.04,0,[0,0,R*.25],[1.15,.72,.62]).into(C),new Ce().solid(A.ball(.13,16),e,0,-.02,.01,[0,0,0],[.95,.9,.7]).solid(A.ball(.13,20),e,R*.02,-.14,.02,[0,0,R*.12],[.86,1.5,.6]).into(I),{e:C,lo:I}}),b=[-1,1].map(R=>_0(i,R*.31,.94,.25,.135,.42,.42,e,s,.165,.72)),M=x0(i,0,.4,-.66,7,.16,.12,.15,e),E=we(u,0,d-.2,m+.82);Rr.gatsby={g:i,torso:a,head:u,jaw:p,tongue:g,nose:y,eyes:x,brows:v,ears:T,legs:b,tail:M,mouth:E,blush:_,tag:c,dog:!0,base:qe(-1.15,.2,1.1)},m0(i)}{let i=new Ge,t=new Ce,e="#1b1925",n="#f8f4f5",s=we(i,0,.26,-.14),r=new Ce;t.solid(A.ball(.46,22),e,0,.38,-.18,[0,0,0],[1.08,.85,1.1]),[-1,1].forEach(v=>t.solid(A.ball(.33,18),e,v*.38,.33,-.1,[0,0,0],[.75,.95,1.2]).solid(A.ball(.15,14),n,v*.46,.08,.27,[0,0,0],[.9,.6,1.4])),t.into(i),r.solid(A.ball(.47,26),e,0,.42,.04,[.12,0,0],[.94,1.22,.96]).solid(A.ball(.34,24),n,0,.5,.37,[-.12,0,0],[.86,1.25,.62]).solid(A.ball(.29,18),e,0,.8,.08).solid(A.tor(.28,.05,28),et.pink,0,.86,.16,[Math.PI/2-.12,0,0]).into(s);let o=we(s,0,.8,.6);new Ce().solid(A.heart(.09,.02),et.gold,0,-.08,0).into(o);let a=we(s,0,.88,.1),l=new Ce,c=.38,h=.12;l.solid(A.ball(.54,30),e,0,c,h,[0,0,0],[1.12,.92,.94]),[-1,1].forEach(v=>l.solid(A.cone(.13,.26,6),e,v*.55,c-.12,h+.05,[0,0,-v*2],[1,1,.6]).solid(A.cone(.1,.2,6),e,v*.5,c-.26,h+.08,[0,0,-v*2.3],[1,1,.6])),l.into(a);let u=we(a,0,c-.19,h+.42),f=new Ce;[-1,1].forEach(v=>f.solid(A.ball(.17,18),n,v*.1,0,0,[0,0,0],[1.05,.78,.72])),f.into(u);let d=[-1,1].map(v=>{let T=we(u,v*.18,0,.08),b=new Ce;return[.02,-.05,-.12].forEach(M=>b.glow(A.tube([[0,M*.4,0],[v*.32,.03+M*1.4,-.04],[v*.6,M*2.4,-.16]],.007,8),"#ffffff")),b.into(T),Us(T)}),m=we(a,0,c-.1,h+.565);new Ce().solid(A.ball(.05,12),"#ff8fb5",0,0,0,[0,0,0],[1.25,.8,.7]).into(m),Us(m);let _=[-1,1].map(v=>g0(a,v*.235,c+.05,h+.42,.14,"#bfe36a",.42,v*.34,"#bfe36a")),p=[-1,1].map(v=>{let T=we(a,v*.33,c+.32,h-.03);return new Ce().solid(new ji(.24,.46,18),e,0,.18,0,[0,0,0],[1,1,.55]).solid(new ji(.14,.29,16),"#ff9fc0",0,.14,.1,[0,0,0],[1,1,.3]).into(T),{e:T}}),g=[-1,1].map(v=>_0(i,v*.25,.74,.21,.112,.34,.31,e,n,.135)),y=x0(i,.14,.2,-.5,9,.135,.09,.075,e),x=we(a,0,c-.2,h+.6);Rr.tony={g:i,torso:s,head:a,muzzle:u,whisk:d,nose:m,eyes:_,ears:p,legs:g,tail:y,mouth:x,tag:o,dog:!1,base:qe(1.2,.2,1.05)},m0(i)}la=Qn("pets").group.userData.yard,oa=[],ra=[],d0=new D,zu=(i,t,e,n=new D)=>la.localToWorld(n.set(i,t,e));Object.entries(Rr).forEach(([i,t],e)=>{t.g.position.copy(t.base),t.g.rotation.y=e?-.14:.14,t.g.scale.setScalar(1.12),la.add(t.g),Object.assign(t,{k:i,love:0,chew:0,ph:e*2.3,y:0,vy:0,side:1,touch:-9,act:null,next:1.5+e,blink:1+e,lids:0,wag:e*2,dx:0,dy:0,S:{}}),[[t.torso,0,.45,0,t.dog?.72:.6],[t.head,0,.42,.2,t.dog?.7:.66]].forEach(([s,r,o,a,l])=>{let c=new de(new ts(l,10,8));c.position.set(r,o,a),c.visible=!1,c.userData.pet=i,s.add(c),f0.push(c)});let n=new de(new Rn(.95,28),$1);n.rotation.x=-Math.PI/2,n.position.set(t.base.x,.255,t.base.z),n.scale.set(1.05,.85,1),la.add(n)});Q1=A.heart(.13),j1=[et.pink,et.cyan,et.cream].map(i=>new fn({color:i,side:Le})),y0=i=>{if(oa.length>40)return;let t=new de(Q1,j1[Math.floor(Math.random()*3)]);zu(i.base.x+(Math.random()-.5)*1.1,(i.dog?2.6:2.3)+Math.random()*.4,i.base.z+.7,t.position),t.raycast=()=>{},ce.add(t),oa.push({m:t,l:1.3,v:.8+Math.random()*.6,s:Math.random()*6})};window.petAct=(i,t)=>{let e=Rr[i];if(!e)return;if(e.act=null,e.next=2.5,t==="pet"){e.love=Math.min(1.6,e.love+.3),he.T-e.touch>.6&&(e.side=he.hand?Math.sign(he.hand-tM(e))||1:-e.side),e.touch=he.T,e.twitch=1,y0(e);return}let n="#e7c08a",s=i==="gatsby"?mn([[A.cyl(.05,.05,.3,10),n,0,0,0,[0,0,Math.PI/2]],...[-1,1].flatMap(r=>[-1,1].map(o=>[A.ball(.075,10),n,r*.17,o*.055,0]))]):mn([[A.ball(.13,12),"#6cc9c0",0,0,0,null,[1.5,.75,.6]],[A.cone(.12,.18,8),"#6cc9c0",-.24,0,0,[0,0,-Math.PI/2],[1,1,.5]]]);ce.add(s),ra.push({g:s,p:e,t:0,from:zu(e.base.x*.3,.9,5)})};Ar=new D,sa=new D,tM=i=>i.head.getWorldPosition(Ar).project(pe).x,eM={look:[2.6,(i,t,e,n,s)=>{i.yaw+=e*.75*s.s,i.gx+=e*.7*s.s,i.pitch-=e*.08}],buddy:[3,(i,t,e,n,s,r)=>{i.yaw+=e*(r.dog?.85:-.85),i.gx+=e*(r.dog?.8:-.8),i.roll+=e*.12*s.s}],tilt:[2.4,(i,t,e,n,s)=>{i.roll+=e*.42*s.s,i.ear+=e*.35,i.brow+=e*.6}],sniff:[2.2,(i,t,e,n,s)=>{i.pitch+=e*(.34+Math.sin(n*17)*.035),i.bow+=e*.16,i.nose=1+e*Math.sin(n*24)*.13,i.gy-=e*.6,i.yaw+=e*Math.sin(n*1.6)*.3}],shift:[2.8,(i,t,e,n,s)=>{i.lean+=e*.1*s.s,i.roll-=e*.1*s.s,i.leg[s.s>0?0:1]+=Math.max(0,Math.sin(t*Math.PI*2))*.35}],pant:[4.5,(i,t,e,n)=>{i.jaw+=e*.75,i.tongue+=e*(.85+Math.sin(n*15)*.15),i.breath+=e*Math.sin(n*15)*.022,i.pitch-=e*.1,i.happy+=t>.45&&t<.8?.9:0}],yawn:[2.6,(i,t,e)=>{let n=Math.sin(t*Math.PI)**2;i.jaw+=n*1.5,i.tongue+=n*.7,i.pitch-=n*.35,i.shut+=n>.35?1:0,i.ear-=n*.4,i.stretch+=n*.05}],shake:[1.1,(i,t,e,n)=>{i.roll+=e*Math.sin(n*30)*.34,i.yaw+=e*Math.cos(n*30)*.16,i.shut+=e>.4?1:0,i.lean+=e*Math.sin(n*30-.9)*.05}],paw:[2.6,(i,t,e,n)=>{i.leg[1]+=e*(1.35+Math.sin(n*7)*.22),i.elbow[1]+=e*.55,i.lean-=e*.08,i.roll+=e*.2,i.tongue+=e*.5,i.jaw+=e*.4}],bow:[2,(i,t,e,n)=>{i.bow+=e*.26,i.stretch-=e*.13,i.pitch-=e*.32,i.lean+=e*Math.sin(n*6)*.05,i.wag+=e*2,i.jaw+=e*.5,i.tongue+=e*.5}],slow:[3.2,(i,t,e)=>{let n=Math.sin(t*Math.PI);i.half=Math.max(i.half,n),i.pitch+=n*.06}],groom:[4.6,(i,t,e,n)=>{i.leg[1]+=e*1.15,i.elbow[1]+=e*1.75,i.pitch+=e*(.3+Math.sin(n*6.5)*.1),i.yaw+=e*.16,i.roll-=e*.16,i.shut+=e>.7?1:0,i.lean-=e*.05}],flick:[.9,(i,t,e,n,s,r)=>{r.twitch=Math.max(r.twitch,e),i.yaw+=e*.15*s.s}],arch:[2.8,(i,t,e)=>{let n=Math.sin(t*Math.PI);i.stretch+=n*.13,i.pitch-=n*.22,i.shut+=n>.5?1:0,i.ear+=n*.25}],swat:[1.5,(i,t,e,n)=>{let s=Math.max(0,Math.sin(t*Math.PI*3));i.leg[0]+=e*(.7+s*.7),i.elbow[0]+=e*(.9-s*.8),i.yaw-=e*.75,i.gx-=e,i.lean+=e*.06,i.ear-=e*.3}]},nM={gatsby:["pant","pant","tilt","sniff","look","buddy","yawn","shake","paw","bow","shift"],tony:["slow","slow","groom","groom","look","buddy","flick","flick","arch","tilt","swat","shift"]},iM=(i,t,e,n,s,r)=>{let o=i.S[t]||(i.S[t]={x:e,v:0}),a=r/3;for(let l=0;l<3;l++)o.v+=((e-o.x)*n-o.v*s)*a,o.x+=o.v*a;return o.x}});var fd="1.3.32";function xd(i,t,e){return Math.max(i,Math.min(t,e))}function nm(i,t,e){return(1-e)*i+e*t}function im(i,t,e,n){return nm(i,t,1-Math.exp(-e*n))}function pd(i,t){return(i%t+t)%t}var sm=.05,rm=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=xd(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=im(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<sm&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function om(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var am=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=om(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},yd=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},md=40,lm=.875,cm=new Set(["button","checkbox","image","reset","submit"]);function hm(i,t){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&cm.has(i.type)?t===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function um({key:i,shiftKey:t},e,n,s){if(t&&i!==" ")return;let r=e*lm;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:md};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:md,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:t?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var dm=100/6,Vi={passive:!1};function gd(i,t){return i===1?dm:i===2?t:1}var fm=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new yd;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Vi),this.element.addEventListener("touchstart",this.onTouchStart,Vi),this.element.addEventListener("touchmove",this.onTouchMove,Vi),this.element.addEventListener("touchend",this.onTouchEnd,Vi)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Vi),this.element.removeEventListener("touchstart",this.onTouchStart,Vi),this.element.removeEventListener("touchmove",this.onTouchMove,Vi),this.element.removeEventListener("touchend",this.onTouchEnd,Vi)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:t}=i,{deltaX:e,deltaY:n}=i,s=gd(t,this.window.width),r=gd(t,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},_d=i=>Math.min(1,1.001-2**(-10*i)),Nr=new WeakMap,vd=class Md{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new rm;emitter=new yd;dimensions;virtualScroll;static get(t){return Nr.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:g,virtualScroll:y,overscroll:x=!0,autoRaf:v=!1,anchors:T=!1,autoToggle:b=!1,allowNestedScroll:M=!1,__experimental__naiveDimensions:E=!1,naiveDimensions:R=E,stopInertiaOnNavigate:C=!1,respectReducedMotion:I=!0,smoothKeyboard:O=!1}={}){window.lenisVersion=fd,window.lenis||(window.lenis={}),window.lenis.version=fd,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=_d:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:m,wheelMultiplier:_,autoResize:p,prevent:g,virtualScroll:y,overscroll:x,autoRaf:v,anchors:T,autoToggle:b,allowNestedScroll:M,naiveDimensions:R,stopInertiaOnNavigate:C,respectReducedMotion:I,smoothKeyboard:O},this.dimensions=new am(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new fm(n,{touchMultiplier:m,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Nr.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Nr.get(this.rootElement)===this&&Nr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=s,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(hm(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=um(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?pd(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:s,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let f=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let d=e.slice(0,e.indexOf(this.rootElement)),m=this.options.prevent,_=b=>typeof m=="function"&&m?.(b)||b.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||o&&b.hasAttribute?.("data-lenis-prevent-touch")||a&&b.hasAttribute?.("data-lenis-prevent-wheel")||l&&b.hasAttribute?.("data-lenis-prevent-keyboard"),p=d.find(b=>b instanceof HTMLElement&&(_(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:n,deltaY:s})));if(p){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!d.slice(d.indexOf(p)).some(b=>b instanceof HTMLElement&&_(b))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(h)return;let g=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,y=!g&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!y){r.cancelable&&r.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let x=s;this.options.gestureOrientation==="both"?x=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(x=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?x:s)>0||this.animatedScroll===this.limit&&(this._adopter?x:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let v=o&&this.options.syncTouch,T=o&&r.type==="touchend";T&&(x=Math.sign(x)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+x,{programmatic:!1,...v?{lerp:T?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=t,m=e;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let _=null;if(typeof d=="string"?(_=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),_||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(_=d),_){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?T.left:T.top}let p=_.getBoundingClientRect(),g=getComputedStyle(_),y=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),x=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(x.scrollPaddingLeft):Number.parseFloat(x.scrollPaddingTop);d=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(v)?0:v)}}if(typeof d=="number"){if(d+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=d-this.animatedScroll;_>this.limit/2?d-=this.limit:_<-this.limit/2&&(d+=this.limit)}}else d=xd(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=_d:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Nr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Md({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,u,f,d,m,_;if(s-(r.time??0)>2e3){r.time=Date.now();let M=window.getComputedStyle(t);if(r.computedStyle=M,o=["auto","overlay","scroll"].includes(M.overflowX),a=["auto","overlay","scroll"].includes(M.overflowY),h=["auto"].includes(M.overscrollBehaviorX),u=["auto"].includes(M.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,d=t.scrollHeight,m=t.clientWidth,_=t.clientHeight,l=f>m,c=d>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=d,r.clientWidth=m,r.clientHeight=_,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,d=r.scrollHeight,m=r.clientWidth,_=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,y,x,v,T,b;if(p==="horizontal")g=Math.round(t.scrollLeft),y=f-m,x=e,v=o,T=l,b=h;else if(p==="vertical")g=Math.round(t.scrollTop),y=d-_,x=n,v=a,T=c,b=u;else return!1;return!b&&(g>=y||g<=0)?!0:(x>0?g<y:g>0)&&v&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?pd(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};ls();ta();ls();ta();var Zp="data:image/webp;base64,UklGRtSQAABXRUJQVlA4IMiQAAAwIwKdASr4AVgCPpVCm0mlo6kiKTaMCSASiWJu4WmOb3ZDoSq59Tf0ex7kH2n+y/0H7if5f37+Pe7T3v+C/Zf+K99Pfx3B52/R/6U9rX/Z9a39b9Q39g/2M96npX8x/7nerV/2/3G9739n/5PsDf1L/zdbh+93sM/uV///Xy9nb+5f9700vUA///trdGv2l/3fpY8kf1/998g/Kl8A/e/8f/1/8f7qOZP1z+18zf5d+H/5/+F9tn9j/5P8X4//NP/W/yHsEfm39d/4H3BesH/wf6XvB+u/437M+wL8D/df+t/lPUg+x/ar1Y+zn/s9wH+mf3r/w+xP/d8Rf8b/1PYE/ov+Y/bj3hv9D/+f8b0Z/sH+7/bz4Fv6P/kfTw/////+FnpCH/FrHomPfBFO4i8Z3VSEJYTPCJnZk7H8BxQa8guWxxql3+bfJVrUlQGwtNe9G3nl8+IvoM0tOr/kXGSbH3rMNWSaYCwaZqHw9wjSRr5Wip4ES9qebqBl6uC3gdCedYhYIvaG3jzVN+LApjmdEmZflgG/lySSGPI115i0NrEzO/WteZfx3R7z9xj84LkOnEGjwnei5ZdM7CMahMMhw4Yl90chNPMU9chVrYQYEYilmG+BBWSVwO86W9TXReOUSUL+DQTuj2ra6OnBy7HNQlW81uDfyk470OM3tiLsORQN1bA8kx4yV9lg/WAS0e0DIcrueOxg6hiJBfQo41O67OFpRNZ66wlNNaDWCRT5Ke0RkFek2Qm4miOAOWTGVY1YEkos2I2ubZqIi8csx1QfJ/FZzUudz+HuugAlIot5eF9FFSLBVaX2F5AxQGq4fiLPpbVUaM1GkVjAtuwjiB4zfT6OguaNzgtXUbCFWUs/+yW1OsUlgsbGva09lrBZHbVepSEWwhdOxxdffVfeqwX23qvO131wHqVwDcjMJMsjUNTebbT5y+96SyRs3NgSn6jHAgZaZX2XfKRW+JoeFFqJOlGmhb6JOts8rBrLvxs+hVn5d584m+8O2RvoWnmlnb/pxs6pUs/G+gPbfIpcl8dnvdw7tmYP3SB+d+i0IOyYB0yV/8TZUNvAEHbxahietVsthu6WJ3dFZXAJX1bCNWXMFb7dVENbyW/W5x3X/JTsaZdh8t8+dujkh+U+I72kTzy8pfs1N03DoEK/Ly02UT2ml4TCtUkLEnwAs1lGbyARYDfnK1SH2wFfS3HRFuI124uk47zCN2Z3qu8bunjJpQXfRfa3HZ/U6cofrJsBjC8WUDAUaLWjvCHlRTxupIY9owES9hvYYtptm0F5LdPiWbTTttmXnXbApRxuF22OVRAhLQzq8YrbDRQbxmfUphqMdO5gtWemnIndmPwqSU2ouk3hDgRG8urLaoJ0dq3+NW2ZrTbwCb72h3EabM6CvMhl/jSYx+jZVA4O9OxKvhb1nu0BWR1PaVGIHesuJwfcyEZAIPauczje3q1dLRbHRPILyMXI2jAIVHufwtUMbe7Yw457ymhq7vPt0TjQnEJpF6W+Kz9d/VkgUwUIdOs88trJLjyOSbpWtNNRVoQjyWw2MRFgrS/wM+QPDQzwDYOwgHxz9PfnuKM5TjlRW46JSUq5h2qUh4JNejQmoeYC8TskaeBdmm278LXsKdPZqXWI6VxXLorLBp7CqVNDMUOr8ACd5vbc7s37imCGC8dV94jlx+A24yxVVB+/9F99kJ2iTVkhnr4nH7rGe4zMg3ZusCobfFs+9kJ8sXbd+YJDYE18vElaUY72vOv13MTaQ6mAi22QS9si9C6hzGfAqV7wMoaKO8Goi4TkPKDsuFYw10mF/TnwWZUFbjdaY9vhIWmSCw3J/0ciS0zkOreLuaK9QHYmZinrs4X8w5CWUIj4q54r80w2vbKHHw3VO3trYCts62JMDcbM/93zkpdnulXfuiTj/iZNGNSaSc6yRB7m93pBwxTCPXmgprAoHvDMp4FyX+BfPZkuH12SJfbqmskOICkowImK5jkNT0nDcU9hl2BeVIychRh4oeP3Mj6tGUc+CDe1FesNvrLwCfdAcrRD0rFfiesyz/UKCupgkgYiT3aPeBmIgwQE6kwhuUXjE7wdC8j3395vsnVerrpMOPodZDurPuJ6GqqJHW9uz2foQf1EtLJFlGLp3a+Gy3m3jT4dtJWrf5JaTDZv78YE3NYr6xB5RrW9SEb8gSleP27xjuTtT12qglmpKJGWxTfGKuzS4D1rMudF6WO2c1vIuzc47rzNv6CPBdTAAQEjelD/QLMNkPOufKFi+betjPomoLvk5wrZi3j6cPzFkligtlW1R6Jf/UKN8YNNGUjAfiKskj/f20Sl7EsynWJ5Sr1FxhvT3VdV7I8ZWmg7tlCb+z+OXujSQnVEetkgcdSKmbqamCGFNMULQ+rP43LsPgXMXDgPvK4Kit839+o642BGJbwsct4w3MHRWUkNaLv6+G6K5H2ugLi2muCIS+Li6F029nucthGkyG9+vV/5Mz2ygVijDsFj9AVHCwCf8Sjwhgb6pZTL/0jXRh7+8uvp34Mqf9fbLZtIopndjqkoEhxoMeLNaRLBMr2cBnig53fCZ1oDD9Ef25f5S4/xW5fEUP4XbtIaXomOoedprL3Du8cGLRPBofW7cRzaozTBgspJpxzCk0g8L5aotAryRPKlltM8RR3gUciauKNt5V3i4ffy0nQfI4nNuKEgKK7APUfdQnQ3mVzIZXoHjIsWFp5IojgeZRdHIWHunUBCTNXOggfMzeV+GeB1L7wGNfTCf09ZV4i+J+HhnZHmla9kfm5Rh1Rnbp4K9qBNFsghfSJCkLnXHWrPOvIUhO1XX8GFe0RrYUVquuzIRO4r5PKctOsXhH/s8WNrO46z198wkfYD6yn9OOENfvz/7gARwTGQCLpRi+cgY71HwoNVtNZrF+wxLRsvxpj5sLjD6IhlWfFFJC4fTn4+DJ4QUhg7AJhXgvCGLPCWVSQiSf4ohjjgA3RwsNLkbhTr6+ypz6HuFEiOJ7fu5SbQn8gpZOoECt22TCQvpPYG7IzukIZvJwFg5xZugXRYWiZWf8w45do4DM2I0vNbjbmmLc9iJOIg2E7rOIkOHwlKQ/9KxRRHyKCa5a8SCtFf8UW/L0MK50l1DCvJKX/dJOJGAdtMOx2MRWYj9pSXrbqW21JEFmeyimk9qZiRy8k4VLhv0wv20hhz9mz+6pqPo7gB267vsJrgmbfVTMcEIz3c+ncwYWslouTS4R9vXOUi7FascZCfondxYOkI7HB9DRU/Hsn/QeJ/Wlo+nQ3Ml+65bD/VITTbUX9QXyOostIYthyUhqBdszkIVNoX4LhwbJTcW8fS3gDF7xZjgEEfNqWIJli7+87yHLG4obeyPVutJ/+jOhzVqQ5Ljzk4YIpLPkmp5a5HYj75R0M5fAcnH1zhdHkR3OvYluPuQBGIXHSThdTRWp3bVCqz+uWbZKRi3o0dwtDQsPNhMiGDYXNUzB4BM4AOymp9QYGhLTkDXMkFcRYQFdbeIiKD+5W8QD5eX2gaI9RHzKlpuNtgivcPnyKJv26j2EcHq9Bt2aJ/3r5f3eiByro+Z6dMWzelJLkW43jToE5Fr7m4a0zOe8ttPyD079sMFHAjYsp1VLygJE6DxHDW0Nwjua2DHybLmihQTbTzsEAWjTSVeKZrPVHKdIBGGFGgQzvlSbUxMwma8wWy2RsHqIgow1qpRZwMsF+akzZkM/SCMDvp9d3mutpgbKOh+GXMg15iNjftc4iMT0fm4bTkT4roU3+zP3+7ksY/ampGN6oOuceYXapO3Y/N2f/wBhQ7uo2ALYDswRYwNltISCTOBdw/QUDsCHDCevm19Krwj9Q3T9iHaL7W0/0ceNjLkQLIO2Pi3adqYgpWYQ/HyuhEQOLWSnz9UadS/XMna5eYwX1pxA65yZRdCGvEj0OdunTaNiXQxM4RTEpy2ozeZh8S+fribU9uIGcnWlnTVxBJcvHnB7ocQEYFQMlf+EEeb4rCPZ7y8NeUFtptaW+DusHhwp3ZHbfCDZzi7lwe708nB8mk4m4ojJ7i38W0NyxZyA73dZfHzO4yN8XYAz+PRExivQ7e1EI0lvwFwGrYGWViQ3nzmnMDSwMsDVUQ22UyGSob1kS5Ui+ZUGaPic+U+Z+ZMKphTcd/BJjv/33+yn4sXU5nvRNqPKHyNJJvsKzHe4TaSHIz2NCsoNXy6mTBPpx2NzwT2poKLJQ+hn6DBquFUov0V3sRAYVFA90Wv09OjwJuEw/vBy1NKqSqwHH5HGM6yANNtGaW5/aLE08S99f+jfViIJlAlrlhFUPg2bfXjo41+yh/lfGW1vhWFvLdMP/SClnL3F3419TpsdXPeZrS1l+zO++f0vSOF3K7wm6o+DjDNyS6MxF5hVGWsJqWVwSQQGASeEHc0e4uQJGTdDlUX7DfjtEvnLsfWP0em9ObKi2ZRVmD/RHrAt/nH6HbZXVJQGkOW97v/VApHX0mwNLx9Ru96ZZnanN85B8Y2xx5z4KEVWZlfi99YJok3Ab/nyB7ApEScKDu8CDSL8KmOzn5wgc7g++Tmy+NlcHuXeImyJxWWl7+h8KmKUDx+1disP7zln+jbJO+qN4oq0nlWn+mUClPb/RNuS1vqu0xwQBJnWO5IE+w2uXNgvSCA4nSUt9ATisUOrDHIbOimQDvqPqUazj9f6ak2OUmxS6bxZOgHtrvLXmmAnN0mOpOAq8mQbrIttU6oDo3VVF3mt1S6uQqrdF7QijYA9ie73yEpePWHkkhjzWPGdE2IUwFCc2hA22OhG4DpgbTNyPvwQ3RpQTXvXy18YJyj6UqofsRa2BnG1pYAG0hKppRHWg3Roi+m8WfcwNRZO47nyrFgcV6vLD9ShGo0/uu8gelie/+51v30uEKXntAE0TTh8+LupyYRN7tt0ZcDeH4pU8DXUI1YV9qUWG65kBGBVrTlkenVrF+W8wwxrDfnizrPqPvAl3i5dA8lHyUTKIc8W8anfrR2z0na202zMVlOwuwHhac8ZSJQR/L7zhf7zzBVrST7jlDjhYHgmqwuilMvH+bOa1YlaKvuy7F7r8g5nd3jO0eENxPt5b23hKzs1eptvGRVCM/UnuWrb1PjXYhY2HMJhGh7B018YKc83RcmjhLn33fsETdGh1z6D6Oaof3RYbjbzbj1LxtlR9xdTdH8ijf7foa0AYGm/ECT6QZ088A46U9M/x4IQnBRyKOgeMJMm9cU9rdzJE2mvr/wYRtcu890OwCfIpos2et7wjNcegfCQo/q8EzzL97cqBIlBBO9u/eXVgEDM2Um81Bfx3AMW9U4zr9HZ0yEkW8rRM/oCK79kXbBgCYE5H7iJkStWBYKpU75e5B0cHSH+atB+KyxE6GCQ8B/47povx/4YmGYMzh+BEwDrU6H+uVD15TfZXy2MsYQdDOtHIyUT4yRsyv98kTsp31k0llgCCEt6E0AL5Fp9z3b0XIfbftqs4RsyQe1BE4xEfCaihRarjgxAVJBlqKytQd0zuOQOCezcKVHX92kg4W7L24yPwoDHTmGnwRdk/hmm9xQOaBy0zKr7xzOFSRUhMSK3uajC7TA3zdXI7mFLwyemopAeBMRB06McaH2QNxyVsXKd2JR4Bomwp8uGqhyFoMjzA/LIpx2kxIdd5IKEHnwXoXl1WpKPfXoFlAdKAlN90dBo8hLZq8yeGVsVELf7L+naaflFFlgUoMKzJdlAuK4iF3DXhoKbdjwQcmQe5jKSGnN69V/ZopnVRO3ZKr66qh8oHFx6mATELdLuA9KHcaeC8psJa6xajd8UCUYXzoC+1YLSD5ZpdBiGtkETm/ToS66WgfNXKqnXoWfETdG13PKJsqbxFMnVoZGAAA/ux8P/H3UQvICFWrrbAnazccHA5WoU14NuW4bZPLymXGOVK9XRYuXTITwBQRV2FFjbexU/cCUD4KTo96zDfXJD7IjzbeHdpTm4ZYyWSJVtbW6S8TEmDLyrm3nq8PIh2YZ+emv+5FmpMTmQdKw9y3AgqkKfrB3MGakCpQ98kgAUSGWTsqJhxc4qZD1lb7yLFLvcnExQNez+fcluUMFoNUHWjxU70O7dPCG/K9ur9WOGAr8DmGAzzBPQbfDGF8lonjD+WCG6rhlNl3pKHWKweIfWhnG2GeS5hRTSr9O+20R8m4cday3jP/oHWzykCH1eHV6QAsP5LrsqYMb/Ftvmjh/MqFeCTcf4mP5wx8TTzu6+CctpNrOmcJvHHKSl6q+zQBvhn3LFqGh8BEX98EwJXo8Wy2WAOnMS/7IhcunB9n8qi1DbNuTTvSXmpV9Ii5bj4cgPxKmfzfNZo+hy4ztfWW1Q1PbD64dugxlZbsyLhiS3gQJAwammdd0nVsy1NHe8v1hhF92speeCt4Xg8vNKUVnKye+zTq4WBRTQuTng1VZDklmMEh2hPkOLz73emm2QoraAAAg76ZP/KOUlrSMZmFxrea4RWrHW0Q+dv9HFop937+85yxofl4058c1fPtV/X1wEh71bQBXsxqff1J6lKyeCx7lv4pu1V8MGZEp0kanxF3ImhjBGfq1uRWFQz0r5sYyLzGHAS45eSeKj8bK1GR2w56WaSC7Ov/pJJpM7sQfHB0B4+Epa2a21NUIosyi1kNcr1uKloSNw9TxdMviHTKHYNY/Xf3zrOJ2oEvj7qn9sFGNeYIOchNcRqOQaOYx1C2cFgG9vUCfuLPwW5q7DqmQEB/M+zl3GDC+LNubHEbrRDP00tFrTAFyCn2EFp/gennhddcWp8Dsdc0F5T9p+tsYf27py6LWOl0rvP+Z9al27T7mi6m/dDCuuRyxUlWlhZtZ7MlMJltyS1IT+pPq7o2FvprsfMkBLmJp+Lmxrz/BjVtirykfD11dl82HpXkMnqPaQlEZXEF8LB6aHg+OZi8HS3BKVWLtTSi1a9aFFF1dgqdOmZ/KSSBVgUA9Koj7Pv7mvW2nY0ZJ3j3XS7cra3LYtNH1g75yYCnyO4yzfCDvxFBeOmvb5W8LGxJp0fbtiACmPJzd/XCWlaPMuau9wecee6lCFdFl3MipnK4MXta8lxhfV38w5kWWN9vfmV9nN2XyyMoiNBFTbpdzCAxvnodsBV9TUY+dCz8CrLADpUcrdPPcOe6Yc4JDrCmBTLDSHdOrGOQRww69Y1ouMr4HuqyqWtPWT2rxWkF3g0QdQ4+8BP3SLUMyOCA9foN0+Dki/n5j1lO9KhbIj/ohMD7xtGzPFOoX24W0Y4MDFW64iGvpX/CtKhx+r1mtvziAAXD6y9N7GZO24DY5Y3uFXG/Vr/8qJ5kYBqxIUx2MeMDdRr0w64pOSSgUA/DihhWjqCE0B/QTJITlbvlwEKl6jZDZpoFHzRLzB7pr8VK63sOXu38SGPks7N4NPcJZUtefI/eq/k53nxeoyuvi1r7VUHb6+5sthHRBbkY5zk9TJP42EdUjhHrXucQd5GMM84/hODBZRacYor+h0Ehn8VKPAlyftsd3ruNCoqwiiu+0OTbDkt0H/Tk/AOKcINzTwWe5qWjGuDQCbu/VtzW77TggrcOTpH7M1M/voCms8E5XGcNXudsEwDaAAFi98OssteH+zL+J9xLLeRPVFUDSLVDA6Pjw9oOEVuvRNGRs6l2/1BZPSq9OOBPiEF5nioHtQlDEua+du4eziderTjw9C3QV0e5FsYbkJmf/Z4sG1H4Hds0FvYIOUb37G6DbTKxRHVRoP9dGFQf4lFRpCeHSKDovt+gQwpG1q85/OXjlCOdzbO6dqhVzbmr7WirAempbglaMnkfzcBFLBaPt0E6HuxQr495/OEFznI6mSeBJqjjTd3LZ8bUtWnWDDRfYKY/BHrfF1HmJzzeSHBKzO9qzbcFRD2DPt0/JZiDH/HF/5yjrPsq4Qwww5dR3g54xlCim1T/zvVjicfO7jK4ziQPv0hrjiF4X6i0qDoOfnivlTyb1f9PyWPOBXRe/il6gWw2N2+7r+Q6qk7ighmB1pBvkYLiO8stcuHOl/uWxvslUKmWc8gupx2dmgc3BbDI6D9dAOrPtiN5GpHcPHcVjKihXq+B4O8T7aUNh28pSzzEQ9F6VF2XUWpQf9soTvqHInz1rrrr+u6MOPUWrpGwWO32IYhwcuY5YBCjInKtiXlwFGBmw+rMhaatETzVeB8MkeFcb4b7lrRQkYJxRuUiWs2BXX8dPzbACeFAuVipQoJ7ZsRPOkMBe9GD28es1tJCnF6i1/n+3aLVvmAfOjqfBQ0X/6wna08iklag/sDXilhs6nzqsSH+ZioNTL81Dp5Yk3qjlWz4TD34GbHy9LQGutxRBIDSEoaEix5bFQ74CQxVQspfeHmVvLzStmxyg3OVV8CnB62uoJIJt0fJYRCvywK688FEbCQ5bLt6jzq2OCCNTAU2kDO5G08VJ1MS6h5R9QNXIQ7kvTon/rSRKZQMhU1SYdFsU28M/78YIg7R91OPS/fnwkiM/2kM6xtEQ+3YvRcpryxjxHXxSy4t2tBdvcLtSxHeSon8sGsJxqVwvFnsdcRBJt1mG+yeyVFQwX49dZxV1h3RRnu5rhdQy+AxTjZV8Hd0sBDsrw69SXsI7vFRpTB7zeH0OtEYGubt3Qk7onsQA3hh4gLdp1s3W8lSDFLrNq9wltnvCPKLeOgo9zoIuXwWgSnIrwOAdCWKEtXPD0oqkmsGFWw3MSUGvfjcf5PDzkhieL4pJY8jT9QV5+J/arYZPrA6u3I783M9Q0C6UU6yDm+36nAZ4dwpqpJfF1MiyAdinZqvKjYq6XkiLCZipFkY8FjLKqkN/xdL8DuCWo8iJdrD398ltKLAl20AXtpKsbOkE5sTPhbj2fTvJ8B0Nqg05G9F2UOEolvMlaINW5WgwqVFjPQImnI81UjBbrpeQyVZNtLp3FmpB3seq55md2GOvhWMGsLwU5DD+frRotXDGoBxeUitfgc5B9xnf/sQrK0vuioJL+Pyfha9MTbEXheE+QtZ6hZAS2i53QkO8eYt/UnPvms0ToId9bA0evwOeiHJX3sWcg03DKL+IsIuXh2+1baOc0C+ybvGqhK+lz0Aeyhyu6yLmKE7bAgDuDjsQyvS12WEjp0acsDA39seOBepJv0Gl8QZYxGc0D9rbfkXQ1LumRxayAateJhHZmD7JFal6bdnJ0MqROzGXuyD46T0IAuXbM3wANRzALPBo+k3tr4g8XrEApRQSq8eMEVfL1H1Qv/LOkbPN3YTzoJKXmgc/cbKSr+c7ovNC3fH3WdBXCsB6U0yGoqhUk2WsiMlSfdR0S5RqUCODK7NeX9x86yPJWQEGAYpIwvMaukpJvoAsuvdLKfvmKEZ3vgfpc3dYeX5RkFG21yaPwwnw/Rz8ICnImDNJb7nRO397ZaYrHoSpiszlNuOXsX7ojOWcBPjIGEqSMakyQmaS7woJ+6DeuHDfDJg5InDC3QNWtHQ3lYfHKbRkMMO4LR/Uo8TprXJZPrFfwTMDUCG3wIXHb9LhXEVkyV7/+RK6Sta4wxuAREgLKDZFMbju1bvH9o0eFayCV+J8afX7X8uHiKkNYcRkPHw3VU0MzL0LBAlv/5SlrhK+8MS69OQ7H6VLZZC/J+fUZbe+XBKA5xq4bE0OiKSb9VuUvpApC5Chw2JqfvXSyB9Wg4fxjMfZclhl75j0wTX93ZHK+IUa5JFJuljUqDSfYHBIAKG6itJuRHs+nq0shNb6xSGyctkmiKurKEeG8mfoZlbb9jSjT4Ok1HKK1GrxfhsbApeureCYDPUayYSEDVC4QS1OgmFRXfNqphw7Qf/fMOwbMCiE0PvOh9wln7bPv63oqyqTy9asqLtt1yLg8NoapiyhvNP4bUxErSdfkZRxVR2LEZblTUt8kAJxi0sJoIPPNrhFXMdK4McfYvUSwj+N1AcQBYZgYhbu8RlhoJd21dNmIbpgHHER6MXC7iMayFB6Yd0gcPWZKTRwFBXhgoKSRDPfO9qOkJZD7QEkCU42cx29WjPXllaaKsMfsXjw8f1ATHXKmrkGV3srbQSKC7G6hVV0JWL9MWMvKNzFal/y7yWwk1Cf9GU1dpLB9nMCeee7R+00uvJtIw5a/w2Y2CR2+uApZUn3FKek2d7VSgkLbIDNNlPGGYs2O5HV5f22g05pe4hzbDtmmP4vOVtL0hJb1I2tSGUF4pXYFpC20CEenWX7TlDet/VowRlSjFzwqhn94uJhaR+Wxp5LU9KgFnPgaCfy5IKLinin/JhHBxhsRA/CfIoil3UH29mkZrhhYnNpo8mYGmldy6TUnBfTkLEg4oiU47Tl2RyogCQF3luVlr1TqQiyW5Pt6JoSIKEH6hIuumxn7xTMHjJeCo2xirYqd7t/gsijcY1qTTMl7shGwdtLp0yygYZBhZdgz56mGcXcE80v8qLNQawe8PSW8CnZ0qM3fRBzVo+zps9O+kooP55jccY7P2BbSAeQbgUcDUk+0/eCELMtUeqiK0eJNXAlf4GUsaVGtot8grCSiBYkchC8zYDeKTkqY/CD2XllgRj6pYgGC789S5KiwVsz75xWjKdv38NFbMwwMFBbrNSN70CxVFD+Iq7rsVvvCUNhBlMbmOfzubNK1zx0FE7YoekHBc4z6CECG0u7dNfcBLM1HZ7K/1GmjHtYGPQMKCrXbu2nlRQvRW8G42VPbXaQ09p15tvg+yzQa8NHwjbizLmfrdRi681CSXpJUGJlyNPmOQmBShyxQ10RR8IFwtCcYFj283qzfSjRFcyosb6UyVxyMIXzvzqhEW0fSTReUXrEhGpNRf9CuISHK1mXzcLjKSeEsFY20UE0wO5ShxpTOoBJ9bQLvfSl62LMJchB1Fs2tAiAAdudA6MA7GxN63UnsEZoezq2sgrXS+f5ijTXnDac2z/mSIbkqkTVqwd2dlpMdCLjdxJXmI80iy7cakxJWCN5BQdN8y8eK+2nq9/8sG0b/8ciOYvRpxnzgAvIH8UnNX9iDRyBFJZNN38H52opsgDIxyLEoePIPV4DskiyWWEXwnr0RckQlxvA1kJEHIu85DFU36pezSTYHjJCVV0HX5jNswleQ/R1mJ/HKZhq/ov9ucyPAor/oHURKmrfSIvOxwC8Shg0I2KwfS1P1fEyEuRJ/sGm6O9lm6bnx9VucfPQc3PBgrua+R/qgjqW37Tzu2mTvnm8RDJHpaYOdmutBE8h+s6BgaP/cUzjje9Qx36Po7MDzqFMM8S/i8eUQwXfbj7LGY+kfav5LGJ9hlP3EP6nv6IPgwIfqpX3Ur5iQrgwLzYhGtpz/XjKAvbq6GaSj6SDY1R5Ihz6vjAtTrkVM69KWaJ42DKVibI0hMglRKOcQlfvmAc71sFwz7S07T/rfgErKGFVS9d5p6N8gh1fF0wFF1ffnKEbOby5ds2CHjpapSnBsG71unqtPIjTh1gYIfm2X/xqnaqxtd+tZnoKrVrOwlS8VlsPWGiP0sLhPwMCpr8/z11iyQtIW9Lxy3WOB6fN3UksjTLWUA8gZ3g9CDWda7SoNAYa3Ruxz0lKDAB8xwGh74qXfJ9OxoaEntZLP7ZewpQ6o//V0Lpo4dfyaB/hIBOE/lUBpmavz1/0/v0UkohfzhRo+U+SoAoqqVMMc8nctNp7N7AmO/INFiSJbGdi/VizSEX1scFUAbHZ+jdB903GFWxWgY3VH4w7c0Ivgdy+yb7iobFZPAnt73JmYv66Cw0ZR/sfOd2wwQ8TxK+nj2HvN6elMrKsD1poOD0+BlmbEpU70JXkjaKsHxQZ0X+y3X+hDwUWNPX519dhFlIeZbb0lScZses5js7Mu9U4c9x+puAPClwqB0CI8Qu1178tvW6ZvIXaY5MQv+moaZiWVRaQUAm54mOGdzeoKYTG+1gNH5H+uJ0yBxU6JYKevtVOq+JmNM8/19VqXOw/hout4uN0j58fzljOIY1mV+ZqhRoZx90pWDWqsAjTq1FFr4Rwqu5xWgdyaz8yBOZgscB19mtSzu2T2hJREsMECtbRtACPOuyNDMLlL1yuogZrxEsJ6Akm7UJp+Nr9wupvExgiP3qIEImWKraHXMSRl7HrFXPrOaMnhDdEg51X+M1N0y3xgwvlxEHcs6QhFahmNbcpO8Ut2VMTXurkj1mb9iO4AeyY4nqLqalClz+HQcEWfThrVa2MfjNDdrClZdfdh5O6dlBJVtke294F0DiMEbOLPWONdwEfUDn5zkxTNgiYG3TxCtk6DsWX7mvuSa9ZxmeooUrGkLoF5sKI7qe/STzXSf3zDor65pZ8TOtFr4qA1nPKF/wg83+5+K2BWcP+pMB6aNB0VdRALRlGtTlBsb/HyLRJfYwdwMgM0Cc0foN3YwUambxNSlyEyLs/dcEDb5sZ6Dyem08QJOe8pSaW1J7YfLtKEMyaoV6pKvbIsUEfMWnn99IOtQLYGIF9tCPtm0wTvPIAIIztgsQZJuSYYR7SGhQm169CeJX+EJbHBaFp/d50bHQQ+aRp70/xmftwWcQNv+mgve3VkJ/a3VSEJm5ecrUU14mu0nX6JrB7jTxf3VPTMT9P2GaW9S9vm2dkA9HApFos5HZeFEpoyxFSPRl/1w5qlnl531NHSlmCGUnPme/SyBkxENKgKmHOzulg3MZDip+HSvSYjjKVm6twj7VfOX/soG7T7GXJFEhDlZgsXRCK8JMheaMjbHx6XSOf0QjPKXsUGLWMQTEfBocyL4ji7kBaBvPEEl7qFCzXktmK2W7lv50axXJw6PKrzKid1afTm79/hdtr1CV4Tyr6AXXMmRDIhUPGdEY3+6O+M2Koied/jte2UqmcGn5HClLMNpfHQmDhXzK2xuFaWH9tCuKsD+c3JtTLFj3ke0XihmjA/FuHpG8lYddWd3xyljtb8K7g+cUEk4b6KkJ/4H1SgFpN2exoRT3waFwXk4erKXkSTSw22iYohQsV2sNBW36SNVQL7grQcGTR254DNjso7+PWIVO9F0/bX/aEa1g04y5sY9AbzxrJ+vtBCUHHErD38GElEYEDqjNSA5vA3MzRz1Kphwh/DoN/L8Lme5Mb+iJvLDO362ook15eF8azX7twWwO6rTRKnC99jUjo9XrHxmD5w/SmtH5VvgG55/+QC6bEd5En2jUZgzWu/rhSxb9TfXbmKWofDmy8LIVSVp3EY0Z+QVwT/ttKcuN80uswKXKeYxuvV3/Y8avCTwq762OMK8Y++e1+qrQf+qnE6hagJ0wg77qlKyVOjB/V0Ei/ZIBsO7sBAD1XF/KleaGwQw4+7/aARgiWki7TnhfbNUtnUjYXVQ4SyRwJJsX8PMULOAt6/XQZok6p1IAyKvxAD6md3irmoITYe7cDl7GxpRfkhco11r+qpIkSAyQPui0FTl+FQNma2SvZH5hkB+QybGjJpFtSsayzGenfWh+TQStHyTB8iNAFsvJrqQtjvRPE8lqr8dp1W4fvMhIKIC2ihZJWh3h6Qx8fWc/+PkLjJva+Z+m5bMa2+qlhBsanG0Q7NUSNVKIJT4fx2muBl3ZxYU4xeXaJb+EyeQqVQBhMXJ2VPNHI0yprzrzpgC0D83OoKE+19uTwz0JGaW1WjAqOWO5itFltMRl8dFSOnt0mL/8oVtqac7d8TFh+pAHFI11CMqzS9WSQEOU9l3RGhIucJfSQZLF08YmdE+SMhg+w4E8hEKJlqncnl+AmzKNNAS77l+jxysSVKYfEs05N+jdta1hnIcnJEIOn4gKItY3fwofOjJAc+7wWmmWHUqh1igP+Kyrjxu8ZlZF262qWWVuhMNmgefiWpOU2BYFJoRnFST4bez3yreu0FZALmM8AncmdIfstkkUHNNo8fIa2UV82FL0WizQ1cGsF5wV6cU+ikRWjly3HUDrCdV+osduvnubYRQZniqPrPmVwB/Mks7DmmKePSAM2XF9TopJYZ2I1EZBu4Gz/ouvimpis18RoHGmsyIz1HCx+IEjkpE2c+67qHW7RDc+lYlbPibBehDSed8ET/T1nNTrpeiE4cGKaeejxsnKxCDomP3Xt3hj8P5ST0TF7qORsOiXFeLg5xhgXR/ozTkZQxTNlGvgilwLCg2nG9WxWsCaSf69wwV0FNBKzqcoZGd8LNI86VCKBqdmXFsjzDekpry8st3k8IOX3vXZEnz/A2ot9cUtKeX1pvwl2Q1suEljehUfUijL8F9mMqE12O/VLzks+mqHkCAAbtmxW/370x6H5g7PEODlpYF9RXckXvykGtBGoOnBEIlPQfpDVV2uvYEOrG+63OSvW5c+XWGZrsik2OOCxTDF3d6FORqEtRSH59Xle9u4Bq2jeNlbgYrngdomLjtKyGq+lvD/bE2pgX9buGvve3pJnVG9DJtwlv+qBSoiMqrdjvlgTS6WitMEThd8HYOqGX8+PZkADrz/074kxmkesoHdVqRj2TGnK8+09ny0V6dYmQCUBewGK7F+LQACIv/3nlxmWWxgc1rQiZrxgqCwXMNT2oLtBZr6BaZ8i3ztIDY3mClF8pWxwhoAnZvvECED8bzQ8pko9BY+2r5BLdesWb7DK6skVIJY1weSno0QB4ZppZg4OzVU2J9NzAw+Al1QMHmOAbGmq4PuI1taG6VMtPHE3hZ5Sq+yHEQVDxj6OGqHboJhWHsiKm7whYFrdhd3l4NW26duHfhWYiXWb6R3MRr/RMqt64+/NaiauSZIEr0UNdF90BcvE/IPmi+uZSDxDv6qSQjW67R+8Wz3xlVLUVso572uK8rgmE70o7e52/0Ll543na32k8TgfJyiHbN+gLd3h3kZjSec8EZWCtYJV67SHcO47julLBuOrLsxA5QIHowIYA/72YWuCs553H8QpovavcWM0N+s3VWfKyw5CrtTHt7voEk/E04QaD6ytXLGXFyURy2m5qMGzsUmmY4s3XxiviGt/E1BjOo9Ujc3PLubUospjfgjT4NWkIqtTqWnhDOuB+ZK9vGf26yJXaLvft358Vm9WoHimaPZvi7nL/mcIyu7sLjCSRYT8EK3yjXlxaY+mjby4KtsH0FkGVYil+UbvTTptmfNK8yGvnJQKGAPZCR/LankCcL/5vIa5gvtqYQwR2h+u1uF0ZZ4P8Pc/P/GNRChHlm4ZIdNjqI6/TM/0vNzSIwFGmzdNa/A6bk9LK+9ePJGKyzNF9rpfLkwtO5QKOfcfRnGeF5NYlgfvaPmLW78uRK550rxcv/jR9iR0vNmyO/C6c4EM2arIgNne+nu8iYl4biDToOwR1jz4oZDAzfpkmg19h4Ql+JnHwaMXHxOgRjXpdxgLc2ZOd+aAKRDQ9d5hf/NXE06ZIExhHwATkDkJjBgMbAMOQNZJkh4j+UpbcgbGapVY8iI0V4+PE4uk05O9wUWSPkj1SwXAOO8i9pASfG/JBY6jF/+t+U+49X6uNZZlE8Ux1BSc7rUmUoI1THbQ9opl1MpcTy2MZX9+Mr5XeZ3ixQDqU9zEcg9B3ssSTPwReMmTWXmeVzL/Aj9LZAdoijjA4u//AIH0TjDWkv7scc8U3DSXoo+Q1H2iW+cVNQVRzD6dab66z5He6nn5/PlZ1saa+0Hgwf0QruMgoS3c9mYJEIPkAsFIQYXr+fkc1YWlvF8RDEFa6VFG/enbDSQViNu3q3tLAnYtaGLM3KY+XcgDXgrktpnnvTty9lUo6pj0JCxMg1w5fRj+juCkCXHBLvQJUxSXxsJyTLNteqt93dgR12OR8trxJjJXT8hiqjJ83bRGQ/cTO6jU++QpV62pwCz5Yp5KASlWhwgRNJo/gkOGbrS3qrflefcgeJVnMEznJEmB3FS6KYqRr1S1dBOJ3oAi6Vvt/VM6i/PXbTyU1AusRoVSkyOEllCHID+YSQlbMPDaqw5wgKIORbitF5KfGeVrR9Q1qvEnkIE6jRjko34e2DBwN00r+5+KTKn5kRaPITkMtZvZchv0R0S7TtymzW1VELCY2A596D6W/oLCF6INpbKqkLuYZWVx6JdvJ5tFb1dFsFZNs8jrlJ7jH25sFkELDIpqsYkdceSuZWO6jDr50YEZcZoBDLrILnQzlhnWh+vLGUU7AvruDzXslfItWRyp7SeII1JlwD0prsfos18+HJWQO3oYeL1nX//5o3yVOWciuS6an/sBJiya6RrE4FSmgFLT6SdXPIduqZiDQWzdx6rCMInfukavwtdvTXIYzr/te9BiaQaLm+yD2NK10DvPf7RgCPCXWDSjL4Rs9PcZ4GIBMpUfzQZrtsNABA1MkqWVP0We6/VSBCnMpvMQiU9qsQJvoeCOgkhsDoIgC6Iz4mC6S8YCjcVVP6Y4O3hj8Dt/iqvNpL/HH9db/PDfi2tKkAJnhSJZFfMKUuQKtdoddt3Ac667QdLqGBo0HuOiFpqgssGJg7lRD684kzyrJGHH90U1UOBLNoNaAPx9DhelE6idJFYCrxBELpfd/ATuJRQOXe5jKrupAU79NiDUSN3MspSzCnsnWvURj6qbsJNXwegnMHUz5pL4kGedh+t/3Q6gYpsXiB7s0s7+Qfl7VBCv/Nqekeg7RPwrlwWWZzLmUk/8iDWrkiOo7rihOX5bi9YoF11u5siTe5UC+Mabbf+lN/zaQ7wyVNs8SEhjFQO8wtZ3GAzB39MpQRhfq8W0hF2+uZmGxiUjRuOk6w9QaZCWcwXzkBVixnZZJf2V0Cqk4hgtsRfRr3omrzkSBwMtuqcDbs0Knbl1LZoOeL6coaDEY9XQqglgGUjgPZr3SZby1AEx7OVAExHjgFgJhRxMuq+X2u6Ox/+sny+vVRsXQnObj202WLVqq7N4p698pGFzzfULwjs6P4PVu9/7kUc5/StLi70k0XzZH+lGeORq6ETKYpga7Gd+NaVL2nyLc5HrWtL46+JqDVkri/iyq+khBPvm3F9thT1nreVvjY9SBMIX7NSORoZotx4KGXg1sEgtoMikWcgfOeKugeNlyjExSW5d0PDUn1hL6C5Wv3DAMFeIGq5Z3UaWfgsUrmmvxAh/djYvYGemnkCY5o/yG5gy5pC1o3Ino1ZgjcTjqGlEfxwfBtsffV3YtF+2f/iI8wKImzp+PTiNhO6tJwg+3+SPru9xKpWbCDLfenyKg8FxwYoI42BPz8hnrDU/I9kPDa3lm2X+DSygI0ZTzwOgmQACz56zTxeSbpKdcfUiAuhv2/diISEqylDU4SQsZlUs7l9M6nvsSpkH2b83oo2QhFJnYzoRDt1bEXpH2GM4UZDakBoSIUgAM7XYqLyO7g8ZfmKzayMlCBfF53V//+ykN6SXSL8lEsE21WsO791FYkvIOoYo6sTx7BUz+SrxHPPs60/W0wEbSQsBvznrDRZwo6RhzXsUUm0qn+MgQ9cBZVkFWRtgo8SLX3RUf1h5TkTkVnL0PbE+QcX1jxSJ4d6RDP6w+BQHehrKAFcn+qW2EnfjgNXFJArYKPYDSs/LRbSGidG1KX857+5e8IFUk32rCMQpROqcpOetDVKai0E/sEPmpzlmi56Fy51kXVm/UX4duukXcmzbT7wQiYMCS+/JTAK5iMUo6EiDFV8jWkeDcYpo2MdhUR9fruG7DQwefpTO60Fap/l+FVYg/OfYEoJYxapnRvxapFt5O8ZrdXgV0+BT3Qph/LroAtZ9t9Pc2PmIvHWidREQggmo5wbQIB2tFzq67gteFwW7BHx5c/tk21MX9Ma19z6pSQsKGp/sibLWI5v7perbIg6QAVZO/X9k7bT7igYRm5OBE1AVaL86nGwM/NGixGiyz5u7ltiyYsFhRDajRWw5bSUd/S4EMIZYNiXdAGMyggAVT/8ag8EUILfRPYDCbX6lCc8bVHupFqe5+5GT85C/wsq4/v7it4M94CxJMo3NRdnYRPOvA5BRB7VP5Qu3rxTRL1wInrJD86ScPjaV39xyIG1S+dDpkGMKx0SsV0YIVTZF1G++h2yGpw8GMWPG3joRUYi9KJ1L+G5uZiwp4dubi5Hj8bn32Z9TbmivHiKuihTZZVmWZoJF5DIZUf0TVBE31Dcd2VQuBfm0fHfrEvIzH6tdaPTHwCvD1Hh3yJpm93heQXze+Z7+zI8r6qcu4eWHaSuGlsOyhsfUnPdjnxc86qNtjQ6lPuZHIMREvU3813yQvFWnHdnbJjrnX17zbuxjcpwKT7FkcpC576ENlgbwzvVa8ptExc/XJbdlprvmjdu+5NbFBVvQYFWzcKAXGym6NaHGa2WUlBSpbO561Xx6JrSGWuwI7UgQxF9sVAJuiVDrZm4bKgy0QqTLo7FoyQsPJaliwHulstxjZE6tANwy5O5SmLllZHHtg4WnMH8W2CIeKL9Bf8Uk5eWihcOTzNP5AC3Th4JeF4u9lIdeE2hb5le1mvrByF+5SJ/W8Ws7mMMTIy9qvby1qifvgrsDLad6YqXS8LzaNWZ41yoyXPA3sFbGfabBSRNGiSWfzWq6dQ8+VUZBtZhqsA1o345IOizmX6618imVqmAwXe4l9QcW6Zy595VRCKvw5Y2MdOqny2EF/DvFZyiWeT1er6WuUrE66uPicW0dubnOfEAt0hM6Q1a/3Wh8OBBqGZQc8crE5rWDS2UvGk/R1O5mErdboDHKMZeS7IW0kKqIJwYPwNrEkHaicalALmCGkh2DcBZksp1rkoHIebh9V3/rSSpx9FtxygCvDXPQha52mts7+G9wxbva0QXgfT+X67ZD62j0og44RjQHYZLmtIeOYjxQ346UnCEdO0CZMxumBwgrYwkW7F10mJVIfa5rDbSqPIfC1yJJ+8YtPHjiP7GIZmhSrtlaLkUhlzAwB369ZylqBDzlTlLB0rq/yfqaYbU5Ci7cI/8W+ZksxKSqBmSXSiWjWJPNYcf8WoHsuILe/od7yPLBUnfK+8rZaA6P0SbOSoVRUgGbGyprOgfAq6rYCneQDGvETV6IxyzLJw/EHWMmo4khf/wzIp3viof59sIoiEQDdgn8YRfMkGPyfUWlz4H6Yn6URgcYspKCHS9dxpotEwSyZF1D1ZK9ePtKrDcpKBl805l5e3K8q9r8LT03xbfzyc5yY//OIZNM2J0lzipHvuYRrzK4jLBJLM15A5w2lpW4K+9FnvXt6u5kvsHGyF23nDDU/W8L65Q/Se8djAd30ucrVK2ssOnJdyjrNdlZICnc8mgFa6MQetMM4yxUY76Lsf2MpnXHYY+br7w74DQNeVT63PFkgyatQ4xZ1IRPBWcBemg1bCxPsOyzFpWdWbxxZPLTtUtDXdkvyW9WztcLZ+9zxnxYx9jp6/7e6mHyr+ZCvOffucmBLfCu7db+h6I4liE8QlXUB3gU9MINN0TmHpND1lDbEYti+glRItn7bC9YmJdOQNraY5BTmVLBBHBF6T0I95Vwxin1fAmw64U61nPmKxUJXopK0Rh0QDH+RnIn10d6kwFK8k4AwCFepsW4j7uB8yHhMOr/+0g7Iwlr1DY2aKMFclN63Q+Eck8634Q1Y7qNSwZ4BWJk80RE7DME7icJCGcFELdKdd+IVm111OdbNy1SC4CP3jyS503QJTpwSooJnQY7pHjLonkK7H2jB2BfbiVlgp1+OI0xn7AJ6dz1Q6CmaY7bCIbkWbBz21i0ZB8eDxt/EzP6SctMuKT+Qp7oxoesyR4FjXaubf2CoZVOtWjTC+U7ejrsvKXhM6H7Z5Fk7JTFml4UjGGoY6jLn0z1FECsQDJ10ANeol7V7F6J+fJTt70mEiKFyjAscU5/Xnr3IKqBHuKVV2cy75KOA0EjyXoCLRYUek4QNmzNwmsjzwVjMi8Fovj0NJEO6O6hUWivg3rs48D6t5UtpUImVf2O5Zr6FFOHuEETwwSZmfi+Py7iIzogAPfyNoXL9NdKkUqirQf6hrFTcyDzxZEt3yyE2/PKzzbK064gBSmrfQ2qmrdKT+mvyEpNMh4XBylxi17kHTcmQVGGkHNDm9Hh2xKAkv9nIxYDldsLlp+hCt8pQtT0ZqGw7grK0+cEDFZhoPqSHZ6n6sXfgx5oGNjGLYifHkNncRh+jbgbe+hhDwCoVFvfwfE2MJ1/MJgtjiqZe16t+2OtcWvd+MWmGc4GdwXWHJldQIysq81+5RSZGnpCJXJjW+N0zVt7GvHUJSglYXRjeEcKcO2XTvIU9izRYZA9FlDG6NxZ9qM5IjSQujfpEGmYOsp++qFCetBM3MwcKsIYoTJAwXo2TS5t23ObAJ91inG3Ek6cendvY/mkhaBAg8LPZraWTqWgGeBXP3vSIq8aijOaY2ubvL07obqY4PoRHmHW7iOdGxSdG5vOerbOQLpOCegIVkFCd77Qt99c5iscPEnJPGg7ePZb0FhRPtiYktX0BSa9KFLAB84b1duoCKlSukH7Jy53kaL4stYkTx/o9xYtN6K5RMPL5VpxOKgCX+nBWiOPVYaVAirfCHJnA9kqfRHfkVfk/3YacNL0ho4cccoKq1dt1JF3C/V5M/vqo+zWB9d7R0c8KgI12wOPIjFyrfCi3AHfhZVGQEY7MZsVGgry08RDbI4o3fMnQ/jV9qkn9qPP6aKhFmYG/uTAF9HSbxvf03fWtygSlP1+OyDjYMqi+eRH3I5dmH84gFytj/cP5lrp2lrG8FblpnEuIei2kMR2pCzo0op2qcSVWk4jbW5qmy57Azxdfnxn+D0oTQQJcjROsMMcDz3+/FTGUSXIvVP/F8P8XGC3gWLS0KiSHSCbbD1R9y5qWgWl0bmR8sU7oqcrFl3usVpxZDRO7PrLB1/lRmj82keRvRJx0GAEVAr6k6YOBDGJz4BvhdaZFufFDqJRhWyIXnl9Tc2g5ePe6sy+9yduldFAfRZsQ1Ud+gPOigE+r6zPylQal6OoAr/EJsFM4BMqugPfMEhf7+feOQkXwsPfWYgNayn7MRu5DCRC6ASjs4zc1DpJMFCn2Y6oCdPPAC9CUKreoM2N6mhDzE4GNlaBbjJOdBQE44WsRYrJJR99vtIXsVXzeOpoTlDz2vusZcGzl8mXISKDfwC6cxnvxNYcSO9/Q58Ufk/34afAtgRN4hg7EmvRw3pxl76V8wWyJniBeyLkc4c4J3AJ/BRtFcXB24QzWxjG2VjK3GLVQWGGkdWps727qTG99T3BrS/7LQdR2SNRogmFXDwqgCI+05Y0iCIPmn8RKsES2mLIE6nv8+z9cmVP5rcQ8y4LBsQejO8gLZ0cgBUNw0LQOLoWbqengEA9cTkpVG2owbgBcSSzv2lTVnD/o2AdT/iTWRJAml9pMkGpWYcPj7XUmhsIAXBYA1JDb+5O0cObWp4GijrZz7GVVgE3ha/sEJHFGyMu3wGFtHHXHbIWzHWcbHNwh/Tj/YjtgNZRH/+IZAqe33eKVjWRi4cgvgD3IIXVuYG8aN7C9G/YDYtTALBuyS0HPkb606q2Fvn39boasOXc2cnE8KtscxRyU1vz+2HSS7YErV6TsG3O+3nAO4eiIULrCHmPWcdCSPA/aKx8bMAMgICXq0KW24bJjPph9IAx1Nk/18Xg8WyyIKu6J9yVoVEP23dW1Rg9Wvycfla/eodKC8XVjN21jUyXsMQKbvf6dtkql3ouzb7VLhbDNIQDrSoOhe20qv8QRc8cHqYZRSd4Ot5Yfqg5gu8Uq7ULNG7VGaPskwPCrZH6NtonLZCfzQcxkm6uDdrr9dFCfCII7aco8zxIew4JpQD6wmJ5W2Y2Bdbgnsml9FZ6HSoVyryqyOSecWvumILUYLeYQWN7WOhBmUv2qoHBdg4v3nqnf4AubAN6KgWz0V9VgGmW+aPRNx6LLoi8Q4+nd+vnV5erUfm+dWpb0qU0Uv8d4xv2iz6onNNT2iSBGjhW3lEl/tQ0jvOJ457ogPuXLMD4zYew/mDdTMrm9rbG3ytn17n3obcacSntv8S9MY24Qnsn0yh/KgL7jyeQSSQeruDiFUMqfgJEuF2gxTJmlPuYlFAMdodcokDHBkoTxQbEdd3b9P6zhPOg9y+WJ03mMvTyAv6BwjtK2hlRr/g+Kpgy6isHRFlh+C5JlrGUCGOBGYictNkPyXCifSMS6OtXpznVq2UNPlBGb8IaWqoXzQrd0kRfHFvUI1O7+0XxY+sFpKR7yYUGlWJqc3X9fa9ZjKUvQiBfrbbFcLszeyBiBeW/46C2CO6YLjV5DegJZkTZvFo/uT3aaZwKd5m6owUgqQ9iZRwLWVJmArw0tDEWYMMIoBp4bKoYih1ISOMm0ohIk7PhbKA0UKL51FtQx3QZHo5V+FKxbFtsKIoJCo/+4SwOABskhAmaU7MKkhoCEgX/UoNSZUJ85B5PiXXYCDRlVpLjXFnAbMZbXz0x0QI8TvxK/btn4iWLXZ7n1xhJ4mv9Be8GCiRpqIMNWiNPPMwtJe7f/MH4ZGf8nWksMXk1LPYoG6Ya2qjQcOcpGPxJqOE3GYwWufa5CfzHJd3bs9FRFQldEISwlU3gGFEorxL7QB3eNtVQ1Hkx1e4lkejCQ9UkcKfxzyV7S0e546e0uaFvP69tQ+gMjHRdeNlMgV5xzBaCVKlCDJ3yXDviEkMUWByhF50o8kxV/Jru0EqNBWbdlm5bU3EX1Z7PChonMVcHxv3UcCpkVfqGLl8aWANZdmlPYip4FFJDVuXtgDvkMZmQqw8BYx9uCGWxxUL/8oYZRTym/h65CEcDrb3llDpo+VdW/CIEaZwwc+flAEQX1M0B+Q4zl3WHE5caccD9gujYLXQgpToQ8+pSqgbKXnmdfK/RqChzyDtMx+dbZniYrkIg/dmER5iwSgJNz/Ltiy3m90XuK65H/tu5SexF8TlWVvfgpNUpJzLERhyMqHUkiggkm7ak8pLfD2rw+FnS59YUe30tLRzFFo/7Xj4HgpnKfxp+QKn9JZX2sBo0wvqrg7NSO7sQPX6fLzpCgtIVGMDv+klaZd4LJOIZ9fNMQM8IvmD+WT/gFBtVFJ/QU1FE+q1sXbq9fh/L/T2B8s8WL1/5DRBVL3E0Bpb6ozVE26Vv0jafwuWeei4wrVAOozlxxxFE4diIujPzWPtgotbJDzihn5w3hhmgHzJYRBc08Nnc7btjgcKHGCdqX9IF8pO+rA1U6rSaqiAFyLuCO/ARMcQ8l5ioFEfVMWCJwbeujTj+NXr1vEY9VBXOp6Ot2GVen1CYotCcPL8YwS+Tu7wkrTAhZMxN/DNq1yFF3L26snxhHeqZaRjIRwK78HFMCfwaGR1pcLgMYIQetqK12GIq0oPUu6XYi2Prr2g07FXzR4Jfv+3MwN1kJDZyVEgCzAD5S1c2o3LsOrF3b4kp9ENSmWt1y2/cUBwV7VSs1SSgDaCRBLCpjRmqBgVYuMPA4mCfkyS14R73b0m7OT0SUcTKJLGcIxKtluObkZUF3y0M52sVtqrDaQ/SyR02znsrTAB+X1dLckJR5sclGEP2OQTOuGaCu2fHspaF2UFokvjkSdFdMomJFa8nSCzz074FIlZIfextvUS5wGtWGlOTZH87+lfycHr3K+Sip7G1TgLxmIGVlet07o/biCoHm6MZ0tLbQpSnrYbolQMpN4FdqtH8EhQpJGQizNUCuXpM0ncJyXitUaZOQ6YRszsiJq2YA+EZ//8rId1qmKj/jYUU7fao8YrNMnptBDM5t0KQg3kX+Rzk6xatFQPY9XLZi04ObIiDPgW6y/IWtUozj4/2Tse7wiiKnzs+Wc56+rYTVFj9TdgS+uSAkIC+stQAi8IqaXeJXCNJzl8tU4AXdBQogdxYquZijisSymVsZrWanqBOqhf+FPmoxMoutwbbJcA5hmDSDb7ZInYDupsdTK9Uaca6sIBpWNlC8bHklgv9AnTVh62odKF3Jsu5xTlM3pY247JiXSPzVjJQNpltHle6aeBJdwjJt4w9g30KsAwwZae2mhKDM8qsa5ulKSFscSw/c38c/UJVByeRAO2EZtbO/8Mgwj+LKqwPF6BQDIWovWdkTBayYgHIlpHTmlqiUBeEDH71iq82nSXIby8FeMmTUiXJySLSg3B90bGTgqUoam5F+JJNiA1NgzlvOiXvUZLMTXDq7qHsZlFvvdCa2R+9W/fWPY6jpuqVEdJgLedi11HAMrSaE6owqZYZUS/OxtPRxbA+aKmCCh0mZHhA785I5kLqGo6YC0OQciRHL8ihn1T1bggNqLXF94jZL4SzBhTEmZ0LhO7p7of6oVyZwL4Ig70IzI4Dobm+ewcMc8QuyhGQBRTlKYju/iU4w5YirNxQQ5vRWx5dPXpNGkVn89FpYSXBA0ROjscOwK4qVuU5OefHXXcfBZSuKDEfvhvpTYLqxXIcLSqpsp3O7mfq3PV2StSwWR6HOQ+nzxcFRPzl+/N7afVVXxwtnxn7bzL8qiR4GrqN8g9PhF8t6mwfRYISj0pA7xYCGwwfeDIIknSfxgbzK+iqR365jOgXf2QAREA74OietukZlmEKLsMg8XwaucNkKIW4ICIixaCdoS9/3jGGTcMMJnOE2i0B0iJ9euOCPgOHi4loaj9eJUQN9dTze6rE1jxAEYwiAz0UupPEtlHGRtm/VzeqMhKjrqmEK1rnky8SWxMQRdw4Nj/tS3NGBrtVBIqabw/SIdl63DsvCd24qHpoXOaB9zzVf0n4K7noIu4/PcJU78C5b6VKPHvcLBe/wTrZDLdeoU2CNLHtqbuIEC3B9a8dLUmUEpBmirm8FpdStJR3nsFtqaIDfo9n3IdmdcabaPeY4EG/QHSCc4QjfzKlQwDlUIUB7ZWJE5qHo+4x/CMGSQkSeL1CWqEzsBTfp1t9foIIEUDLffKmTTi6adz2rH0BlGc9at+BXC3Ks/07yAj15Tncuxsn9Y1XSvrBh2D9TQeI8NxPxYgvKo9sKOrTPBIzItWGN5FPrWsAGYITHw7XIiS3wNXcx0XgoR0rDzmJkZUx28XP/yw1EsJBVE6RhVk0aA2TrJ/pTRob9j/GpQ4oj4xqrdkU0yKfG+osc2UiGmFlmQ0Sm3UjOCDmZJhH3P4DLxeorCigCO+W0MXSzjg5KbB+UwvQFx8p7uXbvvpcCN1LSnfmJWFnwcelIF1H3/xLJHz5JjKwgQWwwzgJribKzrE5NVgXDIjgolZU/pMWre/7SVADzBrVMH6FPr8oghcTlV8FI6chL0yWCKFrsDFFnXXhi7ArBE8hVvm7QJNYQNKO+VhckVpMRelKwqxg7Gknt4ikS/SQ99tsd2mUmKSdk68bTJJ7pg6oN1t+IM0QEX3cwm80uXaqs965il8z/DSot93Zeg1msYi7W4dznHEyFg1HkMJWke0iAKs3WC2aXbXlI/mDYjHLEQriRwixkTL02wvcY0JhkPfGnzNXbKrJHiXjhNwo87UFmJFkaGG17hJJ7NdEppW/Oc/TuV7v0HobnE1q1wtdNbRZOvP3V+9sAl03Fe+/0pq560OuPW+zDXUYPNxT8dZaucxkMSgW1pTQXEbzqoyUp9SYEBMl6Hnmt8N3v7wMF8fg51BwF7w7qyIsX4Az2jLU1AHjzhRFtypnimxUIgu603IKohGfrNBzzNTLEIpdjMraLmKdtE0jT/xFxj69Qay1y/WmymqS2oy2A14dXt//BY5cRKFlQp5Yco+7vqYudvZujOtGPcYd8kGaZrScAWMdQFu5GpjzeCJChXn7kLabv75HF3h6IF6p5PwLkbCSwoXG1DWv6gbWkAJSUC/GCh/kr7KopRpOr2RcA3jVGX47qZ59i4AysmkyFLupkcX2gOJEcJE6vWGLntuAcn7W1suFnHul8oe5IKZH4tWZ5LNzoY7Pbp3mO36vKXL1OvZt33DJRMbM9/38+kmXkhtNGAin0/f1OEGMXJazQgaDhtemc9WX4trrj48jpc5bU+0OwoMEYl3fYqz5coJ0ooZJL9wG2Dz26lGo9i4dYi7teQF5F3Pyh1/PjtB8q4W/owlUuVdxejnBJ9DcoF8CzLsoo71zOd+zDCbU30NDe//kAWMG27n6KVIZBwn6zapzqoE3pqOZIqAojNq7krQkupBvBcNuM3eKEGMRhWY/wNh3EObuXPGKORAzkOBDCxcpMq7dxN9Nx0v/DBOqxbYzjvtFR+j3ThCO06/DfanLYWvJzRY34aeBwckHFYHqyXBjVff6BfrkxkZmqZHAOZcyqyvf+h+mJqS+CEy8WwHPITb7mqC4Hn3BUJJFABvYuBwHwmFB6e1HoJrZ2NJW/I1tqiXM63uGyBw507HXLKG9rAhWy/gi+ldlvmAUScPrbjhNBjjjb4vDFq0GrMFDpq2B+pgkunnNUNnp9zZe8ndyxLP2jSXAIe13I8FtYsulIU5AElhlV52msjQ+V76stSFOcrpS3vghtq/hK2LWkSJWd1xFOPObW9D8mNxsyXcEKta1CGkH8JmPtY/AkHt/3LxX8CpEMKiMmb1bKpONksIfVQZcU1G4hZXrrlf4eQbRsx42cAfJ3t+cTllmhvQV24nsb381zu83phxzi2+RT52cO3zy8Oj4xg1L5KcsO0JKl06GgnGosOo0S2imOZ+KM/LwEbYHmcKuBCCrS/QbjGoA45Om6Oe+n/SuYSCI/Q/F4B4iodM0iVFdjHwdN0HxcHmfKyhGH9QhLPP0YhUx5kQp/lrB48SMO+JyXN9DeQ3pb26iAFfm0nshPqyPCsNF7HoS7k8A/nq+BLS+lB/Sr/LGijtdxe8HnLh4yqFkiLRzNOm4nuAFjI5Aa7BTQT56Uti17WOydDtyfQF7UbGGxBl4SEdADTceYkeSWGBP8mY+h6ClLBqzxD8T2EuIcJBLJkQBTVJSlXUGcggbZbSVO6hc26X8pBmSEUk/GxkITjUwQaVutFFmTPjfxHlZCD9BmlOklrT5VO/ofG0OUKyLCBTvLHvskXrRdb9Bxpb1K395QnWiz+HNCu1GvGC7lRSxCY0lzkqJ36d/7UBxEdGK7g9DLVctAaadBkMVTTnBH5BcK4QYEYM+XBkvOUzg7qAywjMRq+9pyqgzwQiS8/9iw/vgnt5RsQEOm06TrVTSSW4g6hDshlavswwKOfui5QBa4PpastqjmCAyceEzz+RqjqOjfwXXyUT7IdDQ6qUomDs4wlD7AnAPHCVUlhU2FUa1nRbLaF9F9ZaHR+EN55Geua/29VSYRjfiszhX8HhlHGokYxrYk8JZ63ZtWQlaZUWhjePkK58Q45K1XhMRDZN+TmGTuAnyDscS4T18c11ak9UXlsmcpF+fZgC2jeFn5V7IWHNUdNScfCo7TV2z10LF3QR5EyVvdMIOtXJegDgi/eWJRPoyqGhw0jk+c3KRufGOQ/w22d1rIQEtWayvNo8Q9d6w83uNMveyMeqCBFCoBP+1gErBK6an1njYUdYz8+bBi84/m23f0YDb+dzqs3HguMHzZ74HSvxvtMu+XkthR/wz4Y6oAA4hkiva87F2B5LCbcgEyUkokNHxTG8vZ3g9Rp/AVwQyHcQhs2zk57/IvGapMco6FqIB7XfMaDxynKmt7fB8UzAjnIiLf6bcBPUVz/iPp34WOSza7HdragYOU662YCl4Zj3kG0fYAKbMISUIgrHybIVaLatL5ziAqax0lmBOY7QaB4XMbmOegC+F4CkV3neSRE7tSU+ozzerpGys66VzaruTJRdMGU/09BTUWSslJlWp0E0HCYGe9Az5d3IUxeWSoSpj+/h+wKJjWXO4u5QOdLJVcsIncKcisDnscXXNJ1+gtoCcBGW1HFprzEgiV3AvgXrnrH5eG3l8RgCq6Zjm41F6wD8C9zLwTQZE0s7UBkBBoTYxi08r9dTX9Aa71+b6l3STiIaX6qTUbQnpbzvjjzOvh6AQK2EhPZq+6rhQzoY/ooqCVqkvaDYITVcwbvX5t5G8PZ0snWeiohI64Vxg8+9AAG/auQ3JPzMp0kjB9JAG3CKSKG+dHf8o2LmaAn/3lfLiXrHl4WiH6SHEDPh76yyU34RRL4k9TBQEXIoMquA9RFHRNs57UWiyKCFUQ8CxdRG9LfF7ZjsP3kB8OYeeou39aCvGRe7/J87T4Mj+AEwN7Xxm2CM0iapt4tD8Q1haRrPb2rrJZ48yNpIu0i8zTGaGQsfNJ2I4JMYbJ7Oh9XGMULlEeyrV/A29q597joAQQH74JLYceQf+ersbIKCnSZ/4d6hEl0F9rj9A0dOoIaTF9p+owY734YmZHmU30+zhplTCiNwAOeBvJ2aJt4GXuRBRgKM9wrn4m93DWtf3EHh1hkoAqE7KtloWpME21DtJK5Xaw/aTxuixX1ZH+QDvF/k6bCTlgjaHtW9ZcX3N41LiGLcvK+ERMIgN/AhUKILYjAJT67JKBmlplqK6gEZIraTd4wYwtKEDDL9E4SRXW85Jz6G7ukWnvgqU3FA7jFYJkYoso8rTJw7XxRP4ksx3UKxbwxoz5Z2OVUTtSJP2/nHno4iycgUdM91EW7Ubgyhp9Jja1O2vkjmhWL/4uCLNVDyuJT2nA4+ooze+gzxSsmgB6h74l+LCL4YNleUAoPLKKVLNgzTymZlRDoHvPiN3WK7BFlPeJsdf1bBcD+wEenwcoUARxuMG1VOt8VyQ/8BnguSnIpBbcOlILLpPdnaVOa0tTEOVx8jkyS+rWntyZKy55kZ0OxSSdpf1q8iepxEUU+A/Bbq/FSrnVYUmEduY4Oipaf+7mgCM4u1XR9FAaz2Ulq8OsPWecWWd+G0XewYVAxbC69jaPwh1lE/b1tjnXq++mgouk/dLYL/PJoo6XLKUCGm2QHqlEFBn/38cP4qGec/RLO5E3pR8TnWGFDpcIlxWArehbxMrPiQbHo2YcH+Mr8NlixqWzXYKfUvi1KzSwDpVpiM5n6JGHcPO4XTxdQNLBZ4sZtbM+pajVu0D9hvkSTHX+DbO+jit2oOjxpUeiJ6XVHIT8S5oRDmKjRsAWE/rAW9QcsNMnvLNBgjPc0z0OMo6ZGpv70/rv7JuhW4hpOC5JX/71nbbMi2AAXXKZpAS5pW9VICN88dcN6leDw85/ytr5mw8xlb7HeOQqgztx7Qds6owmycBCRNiZvyIK0cNQhWgnZoV94TANjF2zwC734mNcPSGA+Kd1oU8sKGuUNqYcuTUl0wigPLJHvvtn5Y9DjMY33/EmlZd2YLKzV2sQ+NFCQHdM/7j3+xkjVVPE1ILTT3ZuNd3VolsH7TrzxPiWlRI9/F53JHqCPCnQqiGg24Xld/S6N29c8TGsAGp0w0K3aTcY3I7GPHeARU1t2dXj6u9ifE3Y/NQeI7GBYMiMeMygNnBr8ASaCxgAssDgux3g4q5rsiqQY3lxMXjwZNt2b5Aw7Rvczg5FQpdWtyWoyRjC1Y7AgqkPLq30yxgzc/TXryFFIjYRURRTqKNdoGAzCmApQLtGSGtk8Ga9WA0kcuAbEttLkQomIou6+j+N2HrbvFUTfmff7dqc33VyhtUZh+gkOIDsE2tnHLFhLX2Ko/nmplM8lKz15lm6RMG/n0Od5vr503R5dQdHJ1V8C/D5T2p7HbICdr6HOiqxJxs9D4+44vv7/5vKoUPqmANEXgwVasvCUJB3zA1N2XSju7cLG0O/uQmqkl0XqUD02vv6ygti/g6agbAwJnTPMui7eLGrH894Zsc2CSo7V2evmKSu4pqPBEChglUFsGL95dEQ3RF9J8I4jwD4XToK+nSKi3UaiVLDfixcNSB7Lx9UcvohmwbuyINK7qW2JuVvGMohgONFV+KH9RkajxYDjlg5rVRFh3GrWvahaE5XqmyvzAIJMIGXVV/7uxSAJM52PqhmMRUqMpPScchdfSRVlBiD1Mets6DSlS8/rygT5QyeEmKBgtNLSDyEG2BesOEqv6hTpA/ZiMxp22LnTwvmai/HCJKeOO0lKQeMe14mmnlaSjmxFly72KYzHfluVqiyO74Jws/7RiLjO8DRoM+l3WeLFpQzIJTfmrI2NlxBPovCYn4keH/7qGGIn5FeBzv2U+H+VwZK+Lh2IO++f20CtP8RNUmWYN+vVRpgI5rRCz7L2x4HF0h9UkL5huWLpJeMDjo8bePTBT4nJdgfaoMJ8sTtwaqHaZrNWzND9PkSgJe3mtnoTlhj5U50COCibFN4yFSp8fF+H/iS1Q0uvNqWhNGQDlslAa/fAf2Q9zhd/97XJXqUethPUPgPihki7YBwOPFdO4MFLuBUFXTF03Jzz7OO92NW2Czlk1Nd7fQ6O5Y4CxjJ3YfruMdc/VM8L3XXGqIw2yqTj5c3b4xLBY/J8u8JrQ0Wpo1f/lux+ZJuCVsEbJec+uhm6QZtKKlAvD/bC9r6aVo3TgQgJqomHwGsE0GeOYWDoHqQAnrc9T/q4ZmiKEasonojsZZeI9Q26nwGyaHCg3OAq6CX8UUW016GR5eJTbNq+jkHRbUtqE/tA7/I38uHF4Z8nUq6By0O4MvChPcJxIdCI8VSp9mKalUaFkFZfVXgLE1O6884sPTN9dCRWvGNxekKf4piYnJBjzEU4HgKnmkQmVCoEM+0jpTRatwiER2Bfln2BzJ0lZns0KwUUijd71zL5Ccem+oCEHsecD2teKVKX+hzgsIdfJLwwRC7MY4btmPXAqJd5Te+ZPL0LMueKNOAIcSsfp/5zqSbCT2VBg00dHqQaBR2xJsP4WIj0oh30dhbJveDev6dhnL9srWrUoHTSssxdWkyYmpUeW3zaeilY+as+v8k2rrrhF02WHEiH44n3qDgJYs94tDV314VueAWCPd4l9aUVGGQTR9DFO7JsJBgeU567JbCdHDd/qHlUZ4tDOptQflG4vBGqOdfjf6DqJhIGH0hwdSo95YiM7G/4GBRFj8kqpE/P7VAyllbbKz+P5EuYSSxgn1myZVCTNabnovS9D928aWhjN4y5uqRb+voFlA011obvP6RGNCyRDlUK5BwPABYAWDZ2mkKHC1NZY6EHUqhX6C6MrrJTtDAU/cFp8KLbNLviLGqWk9l7wIu5cTa+HfXQoOfhxi76RFVonVuGtVG3TU1ytn1oJx7dD7ZHxTiviqx7xzkfDINmoufJlpF/VpCFbBaJseMhqidJhtcBS2PYoeBYfNFw9l2nfHXaqK+gXRJpjlEpINOdLQCUAC6hju7JFVRVPWUzJpJddeFkPowpZvDmGW1FnnMZ8URzrLOQRcbtlpKOTBNuR2SMuiijqmK7U+SI+2EfoAKI8J/GhI5mN8NZQEomV3D7IgkXWZFDYgBFS7o6+I3WeQLi/KrEeMlPChhdmMBxSMGM4bKTunRW0dGeULddaMIM14Dhd0adDJ1kPa9fdfZM4F4kKewbnxkkuQubhize/5UvCuQF2e7esS3ABE850XF/1KPv5bfw5/OhzrlkHI4r/Ole/wSibhNYrs8yBGzR71Pb5qtghwIUHF6MRx48j5UYXbsxcjjqtVMk79wLeASPo6lsNWf1RmSfUVb2MbZc2sRM36xYL0TYW+TbS7EsTuKuSGXe4AI30h7UAI+Q3W+CQ37074qZonHGSIT2D9ghFGO2uQ14yvONe7RCd7Q+oqXsuL9EkcPOPrJ/4sWD8qa1sBK3FN61/Nv1vzgIPkrEsdVOwZVMXR3ezAjo1xXCRcwZIO3lE7Zq7quME6j/6fI4Anw4zOLzN1ziq5xTYuVr6UjQgbBdJhH3oC/08rvFtbWbhLlogU37YoP5qCAwADoh4+ANPrzSBVn/2NLb7S8cYhS51mlVgyWog8VkFaNzZ9w7wd1Xoy00ZMQ6aC56PCVwQ+0C8CH3J0AWNlLHZU4JUk6Hw4XwNxmZw6t4MzhMG26Fb6EprejDTLAYNvr6SU0/tT0c1YhNJXHKh0qzZDXZ+cBDEvlllGz+/Apq3f/KqGr1tUbvO4/t9/6hXfKtsa9XdpRMg9EXMXkN7G7XGTvizf9q8YvbQpssv75usSXWcRaK2F4o8dEei9hbBdjIoF+JGJPpc5xRm4B0FxpgmBRZWHrQnTcc3URuoz17e6kJl6kSaXLcdWM9Frrlic66wF2zDQsxer6ymDqVj1HKV6b93cE1dCx/yVO5rBMD7Fc33zskF7G0Jfdl9FWGFvXsf1P2upqSby9QzlgSsXX7/aDmHrtKnYb0U6vk8E2/wMjWq/nm+Y0/1d9MnxLgvd/6UZKMTOuMMOaeR5xT+nhwzc/syz+ThrFEPE4B99cCUW7tl7waiZ6IIgmwvt0OCuRDnlVb+haWLJq1JiQ4FsBvcOqOFRuE82ukDF+FpDg08yZaG6yzVkOd3bU26Td/nndL+9He4cMjwuh/HWUcQC2ufEn0bSP2rA7/q2U1HBCkP33FZMLpucIcyXli6ZoLu/GT9DBToFlrhmJCcSp8XPoW4TmqIG+dR0SrBPfcB9Yl0eHNN4qtrKWrdEmjOondnh57tnH5dQC9LIA+qM3FlGqtEUSP102ubVsalaGKZeHOmHB4GXq0NdH2jK1wqAkWPFCKc2oSTHbgMgxyyd0bXKD3rInuNg5FMERomAV7eNaFDWLStm7rIHKFozkRAOVw2o+cRwImA7bLdSf6Kiz2wPv+wDzkQwiOB9qOgPD9dAS8qO6L1lq3VYJ55qhftv+KSI3q4Z3YG05onlTHwVYBfyu80cYEeBx5wxO3iIMdUV7C7xmswQqHrJ9v3XLPdCR+GnM/VRKtA/7PH+5IkcT31YR8iHmj5HrcaCv9QJUeMJlUxxIFL3gCo6egJU0d6ffKHl5q6cHFtqigxdyNyPLeNgbjvkzzotij0YIE0CAiLEwh2EB2fLxAqUrfoIgdPwV3TwZCswoS2I+Vbml21/TeRAmG9Wcuw/IqoOPVjpFmzI9H04aqrLZH8kdqgovttcUdzPZvGp4L1qSX06oBwzd/fN4nCUTqSPuoT3LQgN1+eyJna3jcKFMpf9o/8lW9ZrXlECtl+hbliG428Pnjo7XJ78Et84C4vvXBWvUeV4EprQLE28L/3ad0wI/Yhe+23bILsB8wb9gW7nN2DDm0tF3+PiACAjKpGFZhxXN205oSezqTH6wQ7wah9gkz/6RPeA8Rs0C7HzonFSvAXyGzVZpxLiuKYtbm7vqKoqWk8K8wFRyuX+w4hfp74q5ImabBme1Mm14vLD01w5LgPgpr6SIilllwECVfxcdrkXWlO1HjC88qKL2oyaVrERyIL7/DgF1vTjfkCnvrweMYJPQZOkPeEB66ne+f0S1EAK30PgsDsVnAWj+YCrOYnviwdM6L1+6g6La5Clbz+ZnBPsPv10VCdNmQ7Cg4Q8Mwzr2uzzATy7reuqrXcpOoncRgeZtDZHTzSSJYzS/5pnlmipRIh+sJrrmk/VIxKwyEalttIhvuqi+6YvJMHBzjDhYl+E9/hLYxdvOzyXzP7XKdiV2c25glTwYEKlmkF2hA4mM1L0y+Anca/EPMnSHwJUVnSEkNeuGRYTprCcr5fmDZXe88OZWNfTIJvvtYWbVBfAzV5r/WT4WWVeGJMGp6SMtBEj01BcAbZ9vF5QqeBWg6oALT0h/p8SIebRbKOzFocnW0uJojN8s9nQbMa/vv+pg8+RwO5Ke55qsGJ4l2V3S4Gm3+48PKeQ5wQF0Gv1oRQSakvegxyDfhBKhOKjZ9YP3w0c4VfnojuS91rv6QzYwQe3TeUYbN3IPFqLto7B4T3jltsSVFDtxsZ8MXa2qumOH5iKEIJLWDM+d1ZKMLNMHMKITXvUu/mwAnNQQEaxemelU5EgXKPuXa6Pq8Hmf134kMION9kN4cI6anA/1BQqn5EQvz4Owqqlj77jzNfCS47e7k/V8W+bATZY90bRqllw7f9sE0O6lPKQ3YAoKzc5XP48L4k86oIcSIR9vqlYXyuxlE1al7KgcKuoCE8iknZrakOuUafafc/K3CBnn8SA3jF2dN1tPS8M4f2WrbvwKuxk1CemcOpiHDMIQFJTeUCVwjL43/uGcddPlchZk1k+LjluthFhyE5NCbXbIYwYdFOmnkSXj/eI2EkvkddS/vSpOGunytygEUt2GN2sVa6nNaww3Qd5fiubKqopiT+vc55guyBjHVqBd7/F0SOJEbqbk5Lm0WIsJ4Y//hdXKQnVT4Tv4Yf7zzn9oL2rTuv9KmWgorzQXOw9Q1zimR4mV0tX8L1s6jCh9ustwd5wwf+EJrvlt7/2f70HUA+K4rOwoFkxQhe3Ljjt4/T5ugFyi+XUL6Krh/zieG7kmp17vouUGzEm3BIcpgf36myXR3VySlkaxSKvVD/+8sVtYLZvrV6A2ZKtJ0B9EjIw0B+4MDXgG4oJ3sbf1Hhn1u/HaFkoBTT27wze9fKZWrC4tKPV+BXP8xiD4RkAo8qOciGo0Ukjul/zvPiTUv2mH6qM9+SDDolbcbm8s2iXP04e1OSvxeGNTbkrdlYrL+Uwyt9kzIzm6nkF1uo0IhKqKvj4QPG6OG9BwAwduCM6kPgC1QsEtCqUJDvryNxmPaR2W2fQ3rDjU6YjOL3oLB/CM8HQVGCtCl2vKEWHo3GVwKv6ZRqELYhX9wwTZWjmt9YAQEUCIOSzYg/fOsd36JhVo7IVAVrbQdrhrrhMHpYd1NfDLLTULPYU5tYZPwVP7gJD3Ij4w0AMkQCt4HWr/W8uc/mq0YBCmcjbwSsRZmQW4X7YgM+z0v9SnfVsQSyzC82+ZzpS6GRnq+3cn6cRN0Futvx2FztGpYn4D5wmhS+IIIfe733MXAVy7w+3TzDU8osHeD04twPK5DgS15u5EG2DM74sCESVmJ1NNEsHJSsObkKKVcHtj2/WvxhCCDyPmCb2mpYe5g5XFyHpEd29fKIyV3itFFN7lx/EoQV7FYnxs2LT1r1ACqRVLUpR4u+7j5kknWXDGlyEkkY4OIPhyqGeH0vWJp539fd5c5XLufxEoViqfdAgdjEuPMH3S6rgIW1ynhwce0g7D7aAzJbcaDIf7wq+JDASh4b2+1sDKYq0lutiQVz8tIBLWldg9UX29A/3uPal1GyyYUNc6j4ioV4hg4rp65QaIgCoUaX6GR9vJXqmUSNnWMUomK0Jr8XzcE6yy73bi34duqgZHBKgizMxURqlZGbsHBUHCJ5vz6bSe5LziiUzubhkIr7J5NN39ZDzmru2rsyjtrmdYJpsrEnhL5xW/XUk7ySflhjtl9M/7n1NeBVGblBu6xcNjX3mLJXHisWshEMeuRBkArV41Iy9ptZDfaYkhwtMGQQfr66yd4d3qH79C6PrVyQW5OZxx8hTwdQgroFY3ZYx8y8mYPBK9vWwobZxjk/IlC2E8Ce2HcChVvL0PDBsJPzy226bOurPvw2kIhX3umZ2kQMichPDXCIXANOhvV5D+BcARy4n3acPBgHczieRFFWy6PI6ED/NuhCqoi9NeodvBN2pUY30tnpmJX8hryBhhf8JAckzGrpg6VlQKevtasy9+ntEARFqd+DdtR7C68lxdnDFq9iCU5BxMhElwf8uTaet1vt3vPlC8MWMF5LquRF6MUTtgFsXAGcqh/KFSuvrfD4J6lNAiMo27JAK7+/lKzSpGOjOMZ1hyH7nRmNNy44o8478+jWL2tf0AGD6CZea+M94pB/bfDjVccvhjbrl9hkl9fE68fPEKsTlRPUK9RgFLzdlkxoUMnoedCCGOQ8bea8B97v3IO3BXSBqAm9E7LP5nwYfBF//G56lY+o2n+cqvC8Jw4jKKRlxVljZUC3tWPMp8FLWpabjq6XaC1NVhvciuTVX9vgEgF+T38Gm6Az0MK96Qvxrsb1EnkT5TF+sS4rNmUqVV68q9hYOaGSqwPz13lalDaB+JTLhM4zU3RdiD4B3qPluT15xQipPZVAEmoW0aEYMX7GUvwugObkNRkULY+iMM6ItOV+hX0ArlSg/rK6rkVMIF/v7nMS33LLsRNhwybJUhHN6U5t0tDKK6t+dEUGqGN7fDf9s5/GARLej1E1dQAxKoh1ty8wIVoV4hmzSOZI4hOVv+x/h3aFv/tE8uFcpRMi/G+TEt7wIR9WipEMczMfZ7Bzo1dgyCtIhKUNiEX5V0aFolI0ILQ8QI1yUC1Zhkmj5vq5/iOjwYU2NmF27F9ov/UhqCVHwot1yQZNSt61g4ArHQLYOg1WqbKRwY2XXlE9o88OvWN9bwqAi8kXj88OzTNqTgqJQoi6kSFT5PDUjWFqGFHuPTlVqrfCMrV3xhHUC51c8SiWuuR+0RuEyZ8dnhII4mWlOKaCiXkXRkmqTOkEaLLpEz6vkaC2SQYmWyP1ha4KEyzs+Gm0IPKZgw2TzihSXLf/loWEV0dV+Rmt966v8USrI/X5Gjr8kCNL79+GMz16k56BgFt+DEVc51MLZDuO9k/fNYZ+0AiCRdkMICznIKsEIrDWynjrG15Uh7bCqyfvsSZQ7mdP4vncFSoE4JZ2t/hOGiCn6NQeRJne4B7zcbYthumsP+fH8b2EtoK3Uww+4t7qH7y//bsMFPrr3gfzx+xIkuy0Yj3O7F+bDdBpiht7+2WatyKHqUU1YwxVdpWMZ/u+YkdXZrscph0v0JbY6PqXq/vDGAKVezjP9vj+xFdTUg6y4FKBSsWQHVKIWCZw113yLzg1JcPkLIA6RPzFoBxZMK5CG5JnUMNkYytd9aqy1V3ZgtZKcnxbLdmYSz8ET1Wr9BrdVLjM676vpCkUP/LYcZk0lKpkwqF7QbM2wD32GwcO+v/KKw4knudEGPMJUi39YW/n6bKKsoNthqne9SKwwQFy4rIlwtv2aYgr7Ns16EbNTDqKLwEuRY/Ve/kFUh5JgF43a4DMtICkCKpfClRYZBJVN1EBDHkYxSJnD9uwZkDXncML2j4fk2dJGN1+GggYQ8hDkqqhSekyguOJWcsdj9dGwOHTWfkI3W/RsZ/Zh+YwNiQkH3pugIML7KWVVh2UbqWG5eMxNv/NLJszyE4wiUnYs8FUO1lNLziXRbls09kqgFqCWzd+86jvU/w7GgVOorXI9rGcn976MxeKraXXvc/g4dsw/iY3ArSxYMBpH+JK44Xic8G661157i04vuebjfjVcOaLlWJbzO2M5IIbfjYGSYUfl2xLO9+r2mEJUEXBdD/8gIqd34+stStHGdaxvyZrLsz9MTbL2v1I5JEOldaDK6TJeCR0BprMFwK4DQ7ZZSPw2bsBcP757BuayXhKB2yzK4O1XFhWhJ9WpP5KZz8RmL9Ueo/Gl9fTIOeTvfBpOqk1DRb4z6B2Xq2VntRFu2MqvoKrkHTff1ccAkV8v1pNC56gqtOF8hphK/O2d8Jq1L91ZOZU77yyVKXNEw91dLTHoIA2dcSFhki4g1ZRp7iIunrqVZnmMQ9C5vMA8n/q1KmOhtPYEHR2kXp1u5Z/JEKzN8CtD85D3U1q6UG7svgP0zniP/DvLie5WuuVeiXk9vRC+PJTYdH58mSG0WYYNw9ND59KS/gdT/yM99ANNTlxxr2Xh4o9seIM03k/Oep1s+5VxjPlJVvDkZJ/P50jjciMzxPfKZREtDxMFa6nWxdRajgEt7GaXVoRcAOTaY14XRINptASidtsAsL+Wyxvxed50IoZskvRUN4JpcSegidHhK6J6Ke+igJCsgqsOfCdS7iAXIaNKdKWjd/VVZ/iyhkLV8M10U4uuPeKDObpBnd+cEM9Ep23zs6Ht7NNNc2VuK1TbxYJkBdaV+pMPYkMCWiAR9oLZHLSBxlbHf/ybZzUNJW6uzV+CRrQ5M9FREcHFlc+oPTe396GN1TygT/TEEJJcXmwH9dGaOwhsPqogFZMiTeo9VWVyabljaY25ZobpNCa7106qSJ1Ak6110W3YAj/4Th8AlnGr7mCPNNJaHhYmG81HiwH7mMmss4/prMvBjqsH1rvRmLjpqNISg3biG6Slz8vmxAjUMPL5NOULCyp5etLsUEnbxKiocTvPnu/QaIKqd9Cm+nLDh5IHny9D/d73zs5pnmfi6iw+QvgxaFv1RKhutpPbtUtNmudVej+N2XhSOi+o2jlTEsj64PpBlj8LczC+45YiZYFGVyn2moOkZFLQ9HTh136pXMAicAxCyO0oStB/VDCY3+lDS1eBfJtcML0Ya+AfjKlm52IULRvErxn2wKKVH2TvD/4xRK1MbbiSVxwv8kxmYYDo5HdSR44OnCLkIVdtT70EkPonOyg/vU6MwlgmZlN/b+Rc39rAoK2UQYXi/qtxsagkN2VAPlMF4OUjsU4xVO6qvp58iACtluDC85v+E2DnsFm+ajKpcqecmNIK4a7HHuVzyiA9T5pI4Vm3j/PB8sYq2K9KK1dRCYPZLFutqSfsHdoG5oijFpCeZ5gmSMlYfhDAaTjcsUY7y8h2W0QK86yl3lzqbweAX4Mwy1oMEYwpNG4QdgVSmP7WPdTIpICo320gELZa9tEE6ULM3pGaLYhxL7C6lD5PUllyXOOkAsLHsWU/8s5vb1nhcQz3S9+QbII1+PgupZmuXSn72q4m/6YWNFf+pTSpr7k4vMTypyb+I3qraujICouXMuLS/KrnogayZc3grHU2xRR9YKjjh3YkVWvfcm4BmQj7XSON7oUu7NpRJeS3iD47Q/edHrW1wf3rriM4QnY6ngntrSHnTamEw8A97Q/Uw2Ab8hd4WXmblfuHmPr0gCGRAfoST5ovgU+XwEP3l3Lszq8BnhcOyucU0t6n2rc+EVCqf7GY23tmzDLiY+r5ln82IMIpK4f1z80PMvLYbCV3szb1l8rK3a18NxjFNlm2Ie+4EUaH6bCRWswpUanpEZpOwG+hMv+eVqUxLYhuBiKXvDZFhL53cjEpz+YmsDVpaQ2lj0WO3m8SXF2WyIL3/mp8skulALId3am+N8x5roJQz9jVTd1MR82aMzSbnXUaKM9OiJ2IoWjo1bAlpbyo7Ff+JB6LnBjNjuoXeMqPrdNfLcrBtpGdpcmRlpkTv9IQ3vHl9K/DFcgzknigE38ty24/W6tXXBiWrd6eSj747xOPOqYh93yKAx89XEZVDNSu0GzX/12Qpakdugqu4J0/+CMgRiM3xsKJFpoo3cxF7K6KJjA2OCyS6iKli5ZsG6xbmMML/yaboF/OQMZT2z4BajJ6tiVpIV2oe18D8P13zRaMb4FS5c8XZ3Jv427MFQnDelWAmr/tYYOtNzLPsfI0mWatEqTStBSY/uDnqbQ0I3atMoRlmTEGdEHh+PEc9kd7haVlkz1uUfqPtrVpXxFrmBRoE7apapHILCS2/2d4dHCFUjKAssezfTo32VBgnR6QXSF3npesBPNLIP71poyXQbV2tDwILSuaHdPAChXmjcPNIn09QnlcsESqwwsQRh/V5gFBLUSGTlEBDq0mAZjhEVk1LoOWmKbvxPIkU1uxRjmOwYs9r1IWb+mH8hZmFyBOX44/sB6T5slW1vadtrGfC4stANqLpFx7shTrEaybn4P8/3KkkPDPCJo0/CY54Gw8X5xK5QTv/r5iVfrwEF7225IBtvFK3KtY61N0Nsl8lRNXQrIc2lVtSO0vI9jUDt5HfCDasoALXMB8pDIe28HaBen6+8L4J46YYDkFcwIlo/3sjPM5t43BjwVjnLcztsx2fuRMrmGsgzdrMDftHOPU+LC2S5HboGyMClKEXM2YGAeDGWSjOxvk/QTVxQhzleiKVy1H0oXdtXbmxhwiGZdNaahNp6njX+LNFswIn7m171S57DfhEF9G/e0tzd7OmR/CprZzlK9o7MHsEEZxCHlTF4do7AnIWiCy50m8vExN7UVcur1+2HepOWOsy3k/Yyt/Jt5u95sa2nQww+iqBZReGbjUPCrf3H2JT9nisWsbIzFEtjvMccdpSxpUp8oCkWWOpmZGh3QQdjh2bInNDAIxPH22k+nEOguhSQHjxXoMeQXfjmPejRypeC1nsn2H8UTXrvei653Az3rzE+ripG9qHf2yEyHMp7rQt+7NY0tRXu401W95p7Qr9jxcQwQIkJ5YBp7/XqXCPS1KFZND6Jex/20646HLDIEVlNecvZNkWb4fzB58PYyZCTIgQb9YXnY8HRLvptE0yWC6sD2Vhy+fcFEVu8hvvzbw4SD/90D1a3CQW80pNIABfjZfOQqeT/cJDkUFlkZ5ejr1eQ8IvzSXj4lU+1XP2kMJFKn5YlQ59DFLAY1RYnQEJkjc5CziwMPRop3TViEO5bwIseUKntyi8Y+ZczkN5l9VoUjtYm8SbtQ2ttbXmQmRO+isqxfRNmgCGQr4simKxVMKlxKE5YBMkyDGcZ86aUOgRk2tQkZVbEixTN6dszilLHrL0mPfYH5BqUOAUXAKn5kMPPrKD2B4LIZPe60axol2XnljFqHeMVxwQuV7gCFnHswwWfjk76ZnbcLG9BBva2xLQrizGDaSJqKufrn8ITwoCwmE8bWwAzIXO9CdIt1Q9hrTNaT7OMyOq400bwOqDkZJb9BzExFIPJi+oInbIW+lCVRPntLYczrYiRoQtPynz8VgtMxR/DGAL95xpz6Ii9ExNUZko/REbOsVXyDC0wxuKhCNZGlZRsc9bQuQuYoGuvph9solJ8Kj1WNadm/aeLNb7v25lGquvX+61jKdWfI2BAMCtWts7sA2ef4l1JCXLLHd8y6OmDWWjkQHDGcoCGDZy5s4sazMczOUHnW34ICQBZmc28XLV5nc/bRJ34CIwCHDUO77MdVIZ5Hp4Zi2z5DEyJyZSM/jFCarPTHbES5kDC/B1SWVSwPZHlM/WXsx4eH1m3nsY5+tsQJenSObOaSsi1+BM6xFZVKMsa4hNVwrW8WscoQbssOJVL/ytiXvhB/5+/EGNILV5eCPw0kXFHFUDOMF8oHOoEXl/XaXoCMGS+6WOEue7isiCK5zhNHu9HkNpThyKOzqPYRhapdqLueAA/PVFskXKYLXgjLP0sPYh0FU+WoNX8qZX0X/uoSm4Z6ICTbrLFC33zZWa/GcfmwHGBsDmna6enQZlf8EXYYurBizW8kLRve0W3cEaRtIv1ExetYAtEG/b7RvRT0EkkE0n8NiDqoYCfltTevXh3kapLONjkWBQHT7kWvtBebJtnp/WBRwohaBzFhqZInJQT2bae5Mi+CLm2ohxdzgK4MuNIJ01K+U74pAigTZNA7KSyAKqRi8GvWxI6yto3uz4pLpeTW5DRaEI7OX37Hcl/Cu1S9P2mCc+Aib3l4HZ9mfslifi00YuWhPBYcxtk5MO65oWr9GAZx4n8WA3G7iLdqTHSCc0uDoZqBTOifJ3rKL0SZTw1Usf2/YypkuhGBvd2tQ0r6uBsU5qLXY8qUzZTzqs2yl/k9SeVK3VK7P89pEA8OTAm2yAXO4aPUpSvRHCLZm2lpe9EnfYSFtmFIYbtIIKu9wmwcQkY0uJ7EOFcD/CE1TRrkSacnhNjlCQs0rxK+cDwX+rQXYIpD9V36qO8oVEwiwL3iSCNOdla08QSxgJpy/9WWRP6bvnl7V82CN+TVoQpzLTNWc1IiG6OFtrU02hRnjlRMn2vQ0+DxN3JmWMBPchyvQMyfJiKMfmbFJrz41K19LYz/IjrVialS4Z5FCgf/hKfU9TEMiZTtDXD6bFXogFGbvwTd5EP+UlZiMHBE8uZqY31dRyo+9SBujArfEeICGTzEg9zWiEFV0Bz+YOlSq1EESOlwVm4ghAaMSp+KJ09wJ96DvsnuQZvVWCw0gzrNWzqHiteY8Kf1NIhX98tadbQoeUzv0cOJX3ZiC2WceqjPUDKQx/N9kAD6j0RA2nzHYKs7j5n04GfVF9ABOiiZ5DVvcJVDfQC7MtKjuaZ9aaxUFfXfJNA8RKsxKBfau+Y5KMAK2efQkSGnVpg2uZbSnt5Ac3JdW9HQdiZDujsdlnvsJETp3/0mXK/90Wt4b2iJeJCtRiPPF4R/cCbGc/vNXOEt4yqcmv2ZLt+QiAOvcktvJ5CkFgb4GieQvtyXmhKczQrNrBs9xDFc8JWyCAgH8qhqbIqKM+RlHAgmogVO/j5jDXsG0OyM5qKWy7VsOAsHr1+v/2QANucWG42hPX1hPyC6iaLPabL2hZLGuY5M9JWo42/xmea1s7bgCGaWD1vDRtLFwhxOpsgRDUh9IEM8+o6UtcYfWfkpR+rP3i4XULFyvR0gU0jGgaycCted7s4vJxOUlbYNcpScKaO4OfUQiuthkTRAD2OEDeAaRKg54bCBj1KEJcg/pKJKpHfUjitJ9bMIcil05YlYFyX4t/gQFTaLXso8pT7uLKKnQA7J8JAiKxsdHiOp7Xrr+5CqHNoiyWsG6EdAOEjHVOLxPNXcMjsMltzkDAG2puTrFo6p0mrid+5gCiDGqmwOlvfx7AAOb5MCWoEGr9ARTjZNJ+1f6efTY9uYIFW6fmUSw6XL2esdBV/7ojXOZUH07vSoqRynAkQ4KXEnixEgS2ZJxJEpOw59vzAys0/43eBMhlAamTkr4ABufucV6sboht6wMXiSC7dOl3eOpn1w/pBNotIOaClTVE2rhF56zP3n+PdCij5qYRRVNt0SOQgloZlnpdEqfjBmrdCGT7su9zNDAqy+UuOucyU9kc+7cX5CDftGBhHIjw0lkX7OY/J7J1U1frhNgfkVIhYLGu49OBN6oteFFoMQOAp2Wj3hat+42lG1zJIdT9lRZaZwzPNA1cBpVY7gkUVMfOdrcGA2AAL72P/6vvrI87usk5x8T1c7qnmoHNfrcSmW3sSJpZA/CSneZsUGPgUvbbM+T6uc4buUrS0jRgnLG5Ne2XAysmQoYaP1aRQMHlBUMj9l/Yb38D8LMLWo68134q8p7yC9APWCfiNZshX0qE8IuN2UH6jNrqRRG5GewpoOJbSX62dYhHQiKPqkoCcNBEZoo1jmt5VwyRxe4FTNf3JhjXQWwxGBvNfkcqExSuH7Z4lHjW3SS3it5p5WqoGcSLynmhJCuwNFmoHYaARxT+N2lxh+pGFRBv1gYfg6GLTIIprUCmPy0FRHX8f6cRrf/LpTsXem2ckH3tG3/X7K4QtOSAzr8VGJsAzEUaR1Rk0k3+ozo4Q8Sqvz+Ivr5NVdPumFe239v0ugSCyRsqvSsWUm2huY9fsTBixu+LxYje0rlfxsv1NgyfuRSVujfoWifhReRHo9GGeepXsKJgq4aLTA9Gp3u7H7Wf0T4PdNApX2K3upR6wSBOZyDhLjeC+6S46i+nFyealfxACHtdtQCZdlsZZBbWTGKEdreCPNRQWb0oCiCebMBefTjhQBGVgSW1+2nFEwITGScsyps7f/YtBe45WDjd+q2c2TagG8EDTLWALrzQUCzXC4eX9s3RU/7pAC853QOXfXvmggVCrxVgRmaKlrc0XpJtJR1HjvVmGbADWZnfWxh9dRfPumQEJB2LBa0C+tfl0ldRJksPH1gHtvGDRdcsYma8iDuDT8Le4+cC3eDSpySXaWwlYvp+UGQD5tiG2Rqj+7j+QrxJ/aOaWDkMnYVpo8x6sjfKnAL4zQEzer8ml0ygCei9/oI4aZa2sFMYQ0lsJ2DF2TjyEPRT4BDVmFNBi8tKDr9sf/8txdetliAdg0fKDc8Ro2Qju5PEil95Ase+r8IuDuC+71si5equz1Vk/nJjJXmOM817OD0POCpMpiKwZB70ZetE7zUOuEd2C1sBU0s/cJ8d9DluMRj+vTxwMUhN+nVAxAkOp+pM3PBqdiBPITQPETp9KSfl5zmKZvXgiHzD37sqHKfdu6YmO7GkGl7Y85S0Q9Jfrmikd77seMoal+BlLeBhNpsrg4TA9pF0XgI7k/KgpGrgVf6hF6eFBkQ0On91CkYZTamNMGtx6iAVZhQaiGfapmDMOHL8mt1fDXzhdvakj/45VWhnxEjluAYYQ0W2jPk/bYdd8TiyDtr1ygUjM3sDZleuJeKG2uYM5DwnmtO/1F464zpTrvteKfx5N2GiyS3iW8DKQEabL7n6pMtsF7Bg3ruDWRfUrO2FsRBNV1NDVH/P5lHWL8680yxI1hXVVeocBWlbFrTfTyWQNOB1BqJMWvpA4Jy6t4C5Kqzds7U2sUtvCUW4vfJAvVeSWiRCvCXVctf4L2K+WgiZu9zJ7v+enHIGUKqVeSKxQJERkXsMjPiaUEjnmspHqYLpED27RC6m97taP3DIQoY6LsI5pGOySpNyyudDzdofKmbumvi+uaUJ/LWZua0NPuVSRDxm5pX8HSQbOHoGmsTMK4yn30Bpac0sakHiOgUIkXAu9RJgd2WXonIF+YU51LUqdedQsI4Pll12T2F0gDgNfRutg9ZthDvLsCkvKyF66BvCvE1asIGobfzx+zU5+45qjK8+8qPs142cHKPrfMq5XnI1JBndsKfvyFeWrootjj+bmitU1gd26+gEYo4JAbz/MvyisbaSzy66ErRqZVcCl5OZlTELr5BNTPUcmGHdjSZjMGlhnul+BUPPK+539TTREZdjuBGOmWc5U0KS8Zieo0bsliV/bTN4smFnPzLXATmMP8O4fn0VvzdwTDuGrW2VQOhFd72cLWSFtXY3TctOJQ5g+7pTXQb5z4ZyIKo1lijC1wAtryKeNI6Fr0ziMDk4Wt9dR2PN4CtgKsrx7gRYCFC6PyGgOUxGBdxyciG67CVy4nr3HG40buMGQJSbeNdYTjBra1JlrLoS0AjE+p8BadrreD+cYwt5x9vFpn2M5wRiNLe3AAfvz/NM9JDrC6WJhfLLjf+om5zC7sT20zlU0UPTuJYUTGlmJfY9hqG/P/I7QuszdGKCVyh1R2RLWalWTfEb881D2mEWdLWyfM6CFw7K4JumkwjFnEed0CmmDeBzwzBqQRVCOIeOj6Ds4k79uDSfbi9VgUCMsUD04XRdWRklacGhKWZkDlU4hxZc9WcJyJwZ4c9nMqDVvpyU0e6biutRSu5Nbuq17xVz7Ib8ofGnd6CLF1KVFGrubpiagCQhIbFB44vmFq9lr9PjoYrC5cvxU1TME239cyFTDaSs2wmvFqn7mqaaYUdJpZgECY4aG5uD9pNLetMmnhTbdhL3jlve0MLIREQ1CoHcFn72rtXJ9hR/9nrHrBShZZmYWV8S4NE+14jxriWDNfKDmAXrkXpbY2QvDcgBFxcxAznSrP+wifuMTlk3p9mVn1x4botel4wN7Vo4uIvKBI0QncAnDx77tcruzRGBXfi6M6hHQ4daTz0B9eIghLK5b3J8irEekadWAjjMhvOejCO2mCMrPR3I+q61N65o1zklV7EMobRnnCNeqgOcgXgdl0VtO0Lc12BFTSYk38uMH/Ff8XwtrlzjR8tFU19ahLskJ40WTMq/SEV/2mffe6PQQ9LYnFx8H3miUdbGBjYAy1AlkaKUfkrFG1Bq5f5E/KFOU0ufi0TLCPHTy4LJX0pHiMxdQ7CNkgDE74c0bL3d1IFsXPLXSAaaT4P+CEdZBvmO2NLtx24409lDBQPIRTctu9OkRhK+gxRsnDArlt08a2q6V2n3ysLX5yertkq/gkqkga6HgZOF+jvkiXgPG+XwaYbJ5OCubqzqiO/J7ppaCQ4AYLpnpL3tiZmqZ4jO8j0OTew9ljVUvQvseNtOLeef+hPxANLN/MwlAi1rod/2prQ0w0ybuXCzRSHg/lmsOQG+sWGMdu55zrzS9mEBuqISybpKVR260JvDHdHCbHswlARKrgDcgUDG4dfaKg18u8o3bxcIXAwYAGnA5VlqS5BBnaFHiztH8X8GgOFlsJGHKfMIvSYCeZ/bAAevcOkq3Yy0y2vsE9As/omD9y9jIuNF6P1W1jJH8NxKqU363E99OkFRMdcE5yL1Qx08VC0YYpqfLzjbFjmAzpnvgREialX1IOJ3wXnSsh2V4aeSTH/iYjsQezlQaSGc5ai+ZJyNuUW05gLmCPaG0xqKDlH37JtGwrsjw870FqDA/q7Aeejjj6lFr2vB3VIscqc5UQ6y46i5J/vCnSBh+y96otJViLcDFezs7xKJFWyoF1nB2gPTvaGCuWvfDoEovzPj+A2Kyxxv7K16b0wSZF6ltzPMykv+72uc+nwWCnBxEvNbFi9R3AfTsbYbbRiul7pEHjutyKedEeQwnOHwcAQVvn3UM82FOsNfBTpLiVBWlYTvOmtj5C6YnMk+CFWDVNhgT4GPrv9irQiZuGAavPAWDArIGiw7UCFhKft4yhfJlucndUYdt8QXx0wI+RIsMqH4/UpPKASAd6JyrvritW/H+pRiTSuoHILgFJ4I/L1L2mxhJi9ypgDNduAokl7DyZMhMXdwrXgK9XNOLGFXq26Z1BPlaBfIroGcFnyhkYSSi/nnCtM7EHZmmAN1IC8w/q/3LuTYOp1ymutue9pIGr33HVg4zkCRYqgXpUclDeu8STa3nhw8Yibq+ZUOlp99iTJyBpHZ8eOFWulHPApgSkJpz6c+Id58rUEKhEtmuK6s38Otjkf87ExG+nFID1CUn8t5sxS0tMkrojRYV72pBxo2g59TJFRynRDWqASR6vhi0/lO88wAmcc7QPAFkwHlN87Cp+papQLHvxmMkvjwOwx5kuqMYKwyH/PRWXkNHhPXvalsLdUrslY2fqXSQP250KEM4+ACDAvOBrwD/9SWiNsVVcMJIE82PWSv60tfDgum/JFRZMiMvG9LE9+6v0iYAvawJotQ3egsU1RpEofInRnF8pDca5JeHSAeds7fDTUbUgmZA3xISF6BDHy5JMjRAKUwCXtjFYb1/Xx/0+Zjln50jgp8/cvcx71Tmf4E2+b1cFeZCfj+mixupvM+TTNQoV60orW6DN31EqiPs4cMnVuC9FVfY06EAfEsnd39pMmLV46SgPMJQv7TbzBB6CCSJ1b1o/+D12WaDwIX7/bc/NfC7RZKDj07kPM5rCeUnrP1orU41ZqlMNrqoOTM+ZmKQQzm3NKaZDoFd15/Rdz91gZy1UHuUCsAXW4IQQ9QxObnxyD/FzjtHqPrSdJ+1tLyVtEZ5dXNy9nN4ILZ9Lp3GJbfmUm8GBmtJHR1vkFJWLQmnVmSlp7IOAF91F5HxA3UunRzmUqcH5xLbAZU6/7IFRZm6d9EwH8DDtzB6xvtibni4GDGkggDfhlze5mqOnSHiydeWnNMczSWWU+945LZfabYnRBjhGgF/HRVL2tJxhHj0h6i5BJFeg7zC8tpbR7GrflweOvH8IszZ2aaMhCDekZkiez8PXPLgMTNre76xAKshiLGdVZ4e9jJjMHUTxIXT/wCETuYAwRbk2zNlncMgBdLj9UNIAFqQD2CQmK6h5eo+NysSVu30pRyr2zXrhxMHD8+bvu9jP4CR2OUMULanKKncdvjvxgHsVwZwSKq84Uu3icJWKuj3asa7nSkFbBOGzW8DTBeG35xu1AFaL+rZz1qqYg80d+qSeJbKx8WewnuzBvInRxs+eBi9pJyOdPC0jQqeuQGGGYqKlbTfc8jIOSFwDzigZFgEtRfqysuvnuLdl/Kyb7sTblnz4Olax6mpNefZR2beEf5jZ9qREOAIqDKbr2fLIDFf8MZHbnfw6HOJw7sR8+Y4blf8mk2q7Any6cjc34j2Ee6Avd6S62BhGifSGJUTQjdoeQiJoKySe6+92aNzdyMSQAt+fzi8LtKSLseH3RCgqW57lgMikgOYdACwbyiSwq5GjCY/R4sEmrr4FFlIq/W5I9fZygn/WzQ0HbxLlO68gV6VPETZH6vktaPNhSMoxmLFGqS7QOLY1BxwzxuVgW9K1fVrKatqKUy9zDVddLCLc+MBfIckh581kM+bPCxE9yUQIiAnOMXF3+ATdPjN9yZ866fZcCEqjXjgHaIMSyzvn/zIpZ3LamOGYObTMuvyB0svqDBd6blErD3aKMZ+MIouJrbM/YMhJIFaePqhW9h+8XusrVgTDyuC2cNoaOGhlbEiJkA/eCBsoYNLMB3Ixik8evMYKp9Hl1FoxQQBHMvaGC9DTvXu36753+sVG9oLKkgAQ8p3QwD9DFIhLc9MVaKTi4E/doA/1YaQknA575AQz+IsGA1aH/b6ncg2DenGDtCoJMxF3M/yPsB/402W5KVlozHZ6fnyqku9nGdbT/QzmiEfqRRtqTS3BJxyhH8tnq+b8y6XGUZ5jL5GuSx1uZFf2uWkuaLkS5qbLpV6sarvOQobcC/SW+YnZo2cb4hnYRSdL5qSjsig2JCWQ/dJ36x+EtfTMPrDqwZZktx6Exf2kkAYUsdpJNfrTJiqwUek6ANXtHxQ+eHyKJA3qJ9Wr65hhfwK0B5GBx4vAAUJq4r9aPQ57/EfnMHwO9GwArlo0A1la/kDfHlJin763qACKE18fCmJtQSdRNkh+xzfKIENhSU6Vlm4B0rXVJyuTX0Vab7M9hi6i+pSTQO1faCPdITNQT4De8s9I1w5vmCvFMm1U+tLmycmJhwb/ZUa9Jjmc15jCSoOosSrm6PwcsGoo/XSO8MaYUN6IksFn7KiuibdFD3rxuZuSkG3OaaS0L344sTG/979gKPvoqrHtot2R7pTgBEzEQpGw/+YzGS1k25VJ0TYuTVUmPUexvpWGrYvoyqYAHNh95GQUc0NGYBC+Z+16C1iHKp1eczQp18FuGlEahUsl/CJAPMK1/3JIxmGNECDENURfdEnJzLw8MX9DJB8jMWB56U9oLESdoOxFsqoZv5gzs9xyZeZyztRRKBCoF7aAam7Jd3ghpL6v6D+aRaZGEwScJdwzWlsA8OGnixBgaYn9DhPoqPaeNElzobZ9LaEomDk2UOHQ5KtzWBEsliMMtzFbIgOscAB1nEd5jc/WglL+9X5o6SCDAZ8O+UIOekTbol5W/smrnLmt+UoqqtCCzK+4JuyP6pspSGPyb+kRW9o3OVPCOcSuVyv3H6EpN61trW3tl/a7qeM+8Sy3q77fYusIeIwkZ7iC5WnPH0zz0ILS26jBA3sHqLJISLfgZaibAG2ullYgvTsHYKtJ2o1I5reTdryQlwDs4Yikh59z5ZzFRDGVZ+HbHM5zbUbQiCK9jAMCNTJrnWrNYQ6xWnfj5YuZBcNj1t4WKuR2fobxCiY+EpaCTGUzug1tR7i+cZrYRn5GiFbHxMW30EXoQjQtSTYaa/9KBKS2iekSluuXy+QOmjlG0Y1wlS08Ss9zmxSgNlWbrTRpm0/4Bv4H1fSx9MHukeXidSlLKMfhXs2TntWYCpMIBrglW/yMzsT8RcFRfq8rhhV5bAii3YhySgjTzav0VQ9UA8PZNAbj/VoRmj6Z3H++nblSjZoBUhr6Xvj6A8H2NJhmuavZrTnJF4vy8ureACEhdtcYPUPVChYzvAv4E4bFt0X1SR75BFLu+5u6QPyTpY6b1zY7FvXRCkrHOw4l7PmIf4YYsF3vQ88/e1fFP20kKHXzWBWgUXxqp1ri95iMlacPQws5VuOOGg8h0K7TlkIg+1n/vc9goYFcm0lZh6H6hbJQUzDqeWFRUcs2CT2qauz9bNIi4oL5TYPkPHW42nOryx0txJJeu4l1LTocnyyeAcbUlg3Vn9/ZT5KiPQBRuzvJG7wue0KAGv6W51bksyfU8OZrqW5ECmHzZvZBqNDvp4ribBI9yutRHwpkYv8hqs/kTUfT7hthBSMAsSZIbI8L63INPLqivmrEGQDTS9sqoy00kkpiNDoXjN2NGLggdLIo1f2+mRXax5yYLddHu96CAwzg1FFfw+1UbS6jU63CChsuEMQAAWcFAt+WIu4cQAwfeRvLXS8HZniQfhKnUngPROnIPt6/5GkwFOQ1avzmjVBYsoU4nQADLKRlBICZbb9g6hbyaq+TBwwoKbAAAA==";var Kp="data:image/webp;base64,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";var Jp=(i,t)=>{let e=new Image;return e.onload=()=>t(e),e.src=i,e},Re=i=>[-1,1].forEach(i),ln=(i,t,e,n)=>{for(let s=0;s<i;s++)n(i===1?0:t+(e-t)*s/(i-1),s)},Ns=i=>(t,e,n)=>i.localToWorld(qe(t,e,n)),k1=new Ms({color:14677759,transparent:!0,opacity:.2,shininess:120,specular:16777215,depthWrite:!1}),H1=cs(et.wood,5),G1=cs("#3a2734",6),V1=cs("#e6dce2",6),Ls=Je(H1),Ds=Je(G1),Pc=Je(V1),Qp=i=>A.lathe([[.15,0],[.15,.16],[.1,.22],[.085,.5],[.095,1.5],[.085,2.7],[.12,2.8],[.12,2.92],[.08,3],[.08,3.2]],16);function jp(i,t,{w:e=5.8,back:n=3.72,front:s=2.98,z0:r=-1.5,z1:o=2.05,n:a=12,drop:l=.42}){let c=h=>Math.abs(Math.sin(h*a/2*Math.PI));i.skin(t,A.sheet((h,u)=>[(h-.5)*e,ve(n,s,Math.pow(1-u,1.25))-c(h)*.05*Math.sin((1-u)*Math.PI),ve(o,r,u)],a*4,10)),i.skin(t,A.sheet((h,u)=>{let f=Math.abs(Math.sin(h*a*Math.PI));return[(h-.5)*e,s-(1-u)*l*(.42+.58*Math.sqrt(f)),o+.05*Math.sin((1-u)*2.4)+.015*Math.sin(h*a*yt)]},a*10,5)),Re(h=>i.skin(t,A.sheet((u,f)=>[h*e/2,ve(ve(n,s,Math.pow(u,1.25)),s-l*.4,1-f),ve(r,o,u)],8,2))),i.matte(A.cyl(.045,.045,e,10),et.bone,0,s,o-.02,[0,0,Math.PI/2])}function ea(i,t,e,{w:n=3.8,h:s=.95,y:r,z:o,frame:a=et.pinkD,lampsOn:l=!0}){i.gloss(A.box(n+.2,s+.2,.16,.07),a,0,r,o-.1),i.skin(De(e),A.plane(n,s),0,r,o-.012),Re(c=>i.gloss(A.ball(.07,10),et.gold,c*(n/2+.03),r+s/2+.03,o-.02)),l&&Re(c=>{let h=c*n*.3;i.matte(A.tube([[h,r+s/2+.08,o-.1],[h,r+s/2+.34,o+.05],[h,r+s/2+.28,o+.3]],.022,10,6),et.steel),i.gloss(A.lathe([[.03,.12],[.06,.1],[.14,0]],14),et.pinkD,h,r+s/2+.17,o+.32,[.35,0,0]),Me(t(h,r+s/2+.17,o+.33),0,1.4,.05)})}function $p(i,t,{stripe:e,wall:n,edge:s,trim:r,skirt:o,name:a,art:l}){i.skin(Ds,A.box(5.1,3.4,.2,0),0,1.7,-1.62),i.skin(De(n),A.plane(4.7,3),0,1.72,-1.5),Re(c=>i.skin(Ds,A.box(.14,2.1,2.7,0),c*2.46,2.15,-.25).skin(Pc,A.box(.18,1.15,2.9,0),c*2.46,.58,-.15)),Re(c=>i.gloss(Qp(),r,c*2.5,0,1.55)),i.skin(Ls,A.box(5.1,.1,3,0),0,.05,0),i.skin(Je(Bi(e,12)),A.sheet((c,h)=>[(c-.5)*4.86,h*.98+.06,1.52+.035*Math.sin(c*24*Math.PI)*(1.15-h)],96,2)),i.skin(o,A.box(5.2,.12,.92,.04),0,1.12,1.24),i.gloss(A.box(5.24,.05,.05,.02),s,0,1.12,1.71),i.skin(Ds,A.box(4.9,1.04,.1,0),0,.55,.82),jp(i,Je(Bi(e,12),{side:Le}),{}),ea(i,t,Is(a,{edge:s,size:165,art:l}),{y:4.18,z:1.35,frame:r}),Re(c=>i.matte(A.cyl(.04,.04,.9,8),et.steel,c*1.4,3.6,1.15)),ln(9,-2.6,2.6,(c,h)=>Me(t(c,2.46,2.02),0,.9,.06))}var W1={looks(i,t,e){let n=et.pink,s="#f3edef",r="#5fc4bb",o=Bi([n,s],16);t.skin(De(Bi(["#e0508c","#e6dde2"],16)),A.cyl(2.35,2.42,.34,40),0,.17,.1).gloss(A.cyl(2.42,2.42,.05,40),et.gold,0,.36,.1).skin(Ls,A.cyl(2.3,2.3,.06,40),0,.39,.1);for(let x=0;x<15;x++){let v=Math.PI*(.02+.96*x/14);Me(e(Math.cos(v)*2.45,.42,.1+Math.sin(v)*2.45),x%2?2:0,.8,.055)}[[-2.02,-1],[2.02,-1],[-2.02,.95],[2.02,.95]].forEach(([x,v])=>t.gloss(A.cyl(.055,.055,5.1,10),s,x,2.9,v).gloss(A.ball(.1,10),et.gold,x,5.46,v));let a=De(Bi(["#e0508c","#f3edef"],16),{side:Le});t.skin(a,A.sheet((x,v)=>{let T=x*yt,b=ve(2.55,.06,v);return[Math.cos(T)*b,5.42+Math.pow(v,1.25)*1.25,Math.sin(T)*b]},64,8),0,0,-.02).skin(a,A.sheet((x,v)=>{let T=x*yt,b=Math.sqrt(Math.abs(Math.sin(x*16*Math.PI)));return[Math.cos(T)*2.56,5.43-(1-v)*(.14+.24*b),Math.sin(T)*2.56]},160,3),0,0,-.02),t.gloss(A.ball(.13,14),et.gold,0,6.72,0).gloss(A.heart(.2,.05),n,0,7.02,0),t.gloss(A.box(2.4,1.86,1.8,.16),n,0,1.36,0).gloss(A.box(2.56,.15,1.96,.06),s,0,2.3,0).gloss(A.box(2.56,.15,1.96,.06),s,0,.49,0);let l=me(1024,720,(x,v,T)=>{let b=x.createLinearGradient(0,0,0,T);b.addColorStop(0,"#ff7db4"),b.addColorStop(1,"#d92b77"),x.fillStyle=b,x.fillRect(0,0,v,T),x.fillStyle="rgba(255,255,255,.13)";for(let M=-4;M<14;M++)x.beginPath(),x.moveTo(M*130,T),x.lineTo(M*130+65,T),x.lineTo(M*130+65+260,0),x.lineTo(M*130+260,0),x.fill();x.fillStyle="#fff4d8";for(let M=0;M<16;M++)[22,T-22].forEach(E=>{x.beginPath(),x.arc(34+M*(v-68)/15,E,9,0,yt),x.fill()});x.fillStyle="#5c1035",x.beginPath(),x.roundRect(560,470,410,190,40),x.fill(),x.textAlign="center",x.textBaseline="middle",x.fillStyle="#fff4d8",x.font=`800 58px ${Ln}`,x.fillText("Turn me",842,88)},{words:!0});t.skin(De(l),A.plane(2.2,1.55),0,1.4,.912);let c=0,h=null,u=me(336,400,(x,v,T)=>{x.fillStyle="#ff5c9f",x.fillRect(0,0,v,T),h&&(x.imageSmoothingQuality="high",x.drawImage(h,c%3*168,Math.floor(c/3)*200,168,200,0,0,v,T)),x.fillStyle="rgba(13,10,17,.78)",x.fillRect(0,T-62,v,62),x.fillStyle="#ffd08a",x.textAlign="center",x.textBaseline="middle",x.font=`800 42px ${Ln}`,x.fillText("Win me!",v/2,T-30)},{words:!0});t.gloss(A.box(1.12,1.32,.1,.05),et.gold,-.42,1.42,.93).skin(De(u),A.plane(.98,1.17),-.42,1.42,.99),setInterval(()=>{document.hidden||!h||(c=(c+1)%9,u.userData.repaint())},1800),t.gloss(A.cyl(.3,.3,.1,28),et.gold,.7,1.55,.94,[Math.PI/2,0,0]).glow(A.cyl(.23,.23,.02,28),"#ffe2ad",.7,1.55,1,[Math.PI/2,0,0]).gloss(A.box(.56,.11,.1,.04),s,.7,1.55,1.05,[0,0,.5]).glow(A.ball(.1,14),n,.93,1.675,1.12),t.gloss(A.box(.72,.42,.24,.08),"#2a1022",.68,.88,.92).glow(A.ball(.15,16),r,.68,.84,1.03).glow(A.sheet((x,v)=>{let T=x*Math.PI;return[.68+Math.cos(T)*.152,.84-Math.sin(T)*.152*v,1.03+.15*Math.sqrt(Math.max(0,1-v*v))*Math.sin(T)+.004]},10,5),s).gloss(A.box(.84,.08,.5,.03),s,.68,.64,1.02),t.gloss(A.cyl(1,1.12,.2,36),et.gold,0,2.46,0);for(let x=0;x<14;x++){let v=x/14*yt;Me(e(Math.cos(v)*1.1,2.46,Math.sin(v)*1.1),x%2?3:0,.7,.05)}let f=[n,r,et.gold,"#b89be6","#ff8fbf","#7ad0ff","#f3a26b","#9be37a"],d=3.42,m=1.24,_=0;for(let x=0;x<5;x++)for(let v=-3;v<=3;v++)for(let T=-3;T<=3;T++){let b=(v+x%2*.5)*.395+(Jt(_*3+1)-.5)*.07,M=(T+x%2*.5)*.395+(Jt(_*5+2)-.5)*.07,E=2.62+x*.29+(Jt(_*7+3)-.5)*.06,R=Math.hypot(b,E-d,M);if(_++,R>m-.21||R<.62&&x<4||M<-.55)continue;let C=f[Math.floor(Jt(_*1.7)*8)],I=jn(C,.18),O=jn(C,-.22),V=Jt(_+9)>.5?1:-1;t.glow(A.ball(.2,14),(N,H)=>H*V>-.05?H>.1?I:H<-.08?O:C:H<-.08?"#cfc2cd":"#f6eef3",b,E,M,[(Jt(_+4)-.5)*.9,0,(Jt(_+6)-.5)*1.1])}t.skin(k1,A.ball(m,40),0,d,0),t.skin(De(me(8,8,x=>{x.fillStyle="#fff",x.fillRect(0,0,8,8)}),{transparent:!0,opacity:.5,depthWrite:!1}),A.sheet((x,v)=>{let T=2.15+x*.55,b=.35+v*.42,M=m+.012;return[Math.cos(T)*Math.cos(b)*M,d+Math.sin(b)*M,Math.sin(T)*Math.cos(b)*M]},8,6)),t.gloss(A.cyl(.4,.56,.22,28),et.gold,0,4.66,0).gloss(A.ball(.17,16),n,0,4.84,0);let p=null,g=me(256,312,(x,v,T)=>{p&&x.drawImage(p,0,T-v*p.height/p.width,v,v*p.height/p.width)});Jp(Kp,x=>{p=x,g.userData.repaint()}),t.skin(De(g,{transparent:!0,alphaTest:.4,side:Le}),A.plane(1.12,1.365),-1.6,1.08,1.12,[0,.3,0]);let y=me(504,700,(x,v,T)=>{x.fillStyle="#1b1621",x.fillRect(0,0,v,T),h&&x.drawImage(h,12,88,v-24,T-100),x.textAlign="center",x.textBaseline="middle",x.fillStyle=et.pink,x.font=`800 62px ${Ln}`,x.fillText("Collect all 9",v/2,46)},{words:!0});t.matte(A.cyl(.03,.03,1.2,8),s,1.42,.95,1.02).matte(A.cyl(.03,.03,1.2,8),s,1.94,.95,.86).gloss(A.box(1,1.36,.05,.03),et.gold,1.7,1.3,1.12,[-.06,-.3,0]).skin(De(y),A.plane(.9,1.25),1.692,1.302,1.152,[-.06,-.3,0]),Jp(Zp,x=>{h=x,u.userData.repaint(),y.userData.repaint()}),[[.95,.56,1.75,n],[.6,.56,1.95,"#7ad0ff"],[-.75,.56,1.85,et.gold]].forEach(([x,v,T,b],M)=>t.glow(A.ball(.15,14),(E,R)=>R>0?b:"#f0e6ed",x,v,T,[.5,M,.5-M*.5])),ea(t,e,Is("Pup\u2019s looks",{edge:et.gold,bg:"#7a1546",size:165}),{w:3.3,h:.82,y:5.4,z:2.62,frame:n,lampsOn:!1}),ln(9,-1.6,1.6,(x,v)=>{Me(e(x,5.88,2.6),v%2?2:0,.8,.05),Me(e(x,4.92,2.6),v%2?0:2,.8,.05)})},arcade(i,t,e){let n=Je(cs("#2f7f7a",9)),s="#16323a",r=De(Ps("#7d3f86","#1a0f26",(l,c,h)=>{l.fillStyle="rgba(255,92,159,.5)",l.fillRect(0,h*.2,c,4),l.fillStyle="rgba(129,216,208,.5)",l.fillRect(0,h*.24,c,3);for(let u=0;u<34;u++)l.fillStyle=["#ff5c9f","#81d8d0","#ffd08a"][u%3],l.globalAlpha=.6,l.fillRect(Jt(u)*c,h*.32+Jt(u+40)*h*.5,4,4);l.globalAlpha=1}));t.skin(n,A.box(5.4,3.7,.2,0),0,1.85,-2.3),Re(l=>t.skin(n,A.box(.2,3.7,4,0),l*2.6,1.85,-.4).skin(n,A.box(1.4,3.7,.24,0),l*2,1.85,1.6)),t.skin(n,A.box(2.7,1.25,.24,0),0,3.075,1.6);let o=Je(me(256,256,l=>{for(let c=0;c<8;c++)for(let h=0;h<8;h++)l.fillStyle=(h+c)%2?"#d94a86":"#5fb3ad",l.fillRect(h*32,c*32,32,32)}));t.skin(o,A.plane(5.5,4.2),0,3.83,-.4,[-Math.PI/2,0,0]),t.matte(A.box(5.7,.26,4.3),et.pinkD,0,3.68,-.4),t.skin(r,A.plane(4.9,3.3),0,1.65,-1.9),Re(l=>t.skin(r,A.plane(3.4,3.3),l*2.4,1.65,-.2,[0,-l*Math.PI/2,0])),t.skin(De(me(256,256,l=>{l.fillStyle="#2a1238",l.fillRect(0,0,256,256);for(let c=0;c<90;c++)l.fillStyle=["#ff5c9f","#81d8d0","#ffd08a","#7a4fb0"][c%4],l.globalAlpha=.55,l.save(),l.translate(Jt(c)*256,Jt(c+9)*256),l.rotate(Jt(c+3)*6),l.fillRect(0,0,13,3),l.restore()})),A.plane(4.9,3.5),0,.03,-.15,[-Math.PI/2,0,0]);let a=(l,c,h,u,f,d)=>{let m=new Sn([[0,0],[.62,0],[.62,.72],[.8,.86],[.76,.95],[.5,1.02],[.38,1.52],[.6,1.64],[.6,1.9],[0,1.9]].map(y=>new it(...y))),_=new Vt().makeRotationY(h).setPosition(l,0,c),p=(y,x,v,...T)=>(Vn(x,...T),x.applyMatrix4(_),y==="skin"?t.skin(v,x):t[y](x,v)),g=new kn(m,{depth:.62,bevelEnabled:!1});p("gloss",g,u,.31,0,0,[0,-Math.PI/2,0]),Re(y=>{let x=new kn(m,{depth:.04,bevelEnabled:!0,bevelSize:.03,bevelThickness:.01,bevelSegments:2});p("gloss",x,f,y*.31+.02,0,0,[0,-Math.PI/2,0])}),p("skin",A.plane(.5,.42),De(me(128,108,y=>{if(y.fillStyle="#0b0716",y.fillRect(0,0,128,108),d===0){y.fillStyle="#81d8d0";for(let x=0;x<12;x++)y.fillRect(12+x%4*28,14+Math.floor(x/4)*18,16,9);y.fillStyle="#ff5c9f",y.fillRect(54,92,22,6)}else if(d===1)y.fillStyle="#ff5c9f",[[4,2],[5,2],[8,2],[9,2],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],[10,3],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[5,5],[6,5],[7,5],[8,5],[6,6],[7,6]].forEach(([x,v])=>y.fillRect(x*9,v*11,9,11));else{y.fillStyle="#ffd08a",y.fillRect(12,20,6,30),y.fillRect(110,50,6,30),y.fillRect(62,50,8,8),y.fillStyle="#4a3f57";for(let x=4;x<108;x+=14)y.fillRect(62,x,3,7)}})),0,1.27,.462,[-.235,0,0]),p("glow",A.box(.54,.2,.02,0),f,0,1.77,.61),p("gloss",A.ball(.045,10),"#ff3f6e",-.12,1.07,.66),p("matte",A.cyl(.012,.012,.1,6),et.steel,-.12,1.01,.66),[0,1,2].forEach(y=>p("gloss",A.cyl(.03,.03,.03,10),["#81d8d0","#ffd08a","#ff5c9f"][y],.05+y*.08,.99,.66))};a(-1.55,-1.3,.5,"#2b2140",et.pink,0),a(1.55,-1.3,-.5,"#2b2140",et.cyan,2),a(-1.95,-.1,1.15,"#1d3340",et.cyan,1),a(1.95,-.1,-1.15,"#3a1a33",et.gold,0),[[1.42,et.pink],[1.56,et.cyan]].forEach(([l,c])=>t.glow(A.tube([[-l,.05,0],[-l,1.7,0],[-l*.94,2.25+(l-1.42),0],[-l*.7,2.5+(l-1.42),0],[0,2.54+(l-1.42),0],[l*.7,2.5+(l-1.42),0],[l*.94,2.25+(l-1.42),0],[l,1.7,0],[l,.05,0]],.032,70,8),c,0,0,1.77)),Re(l=>{[2.62,1.84].forEach(c=>t.gloss(A.lathe([[.17,0],[.17,.2],[.115,.28],[.11,3.3],[.16,3.4],[.17,3.58]],18),"#dfeeec",l*c,0,1.72)),t.skin(De(me(160,256,(c,h,u)=>{c.fillStyle="#120a1c",c.fillRect(0,0,h,u),c.textAlign="center",c.fillStyle=l<0?et.pink:et.cyan,c.font=`800 52px ${Ln}`,c.fillText(l<0?"Win":"Play",h/2,76),c.fillText(l<0?"a clip":"free",h/2,128),c.fillStyle=et.gold,c.beginPath();for(let f=0;f<10;f++){let d=f/10*yt-Math.PI/2,m=f%2?14:32;c.lineTo(h/2+Math.cos(d)*m,190+Math.sin(d)*m)}c.fill()},{words:!0})),A.plane(.56,.9),l*2.23,1.6,1.735),t.gloss(A.box(.66,1,.05,.02),et.pinkD,l*2.23,1.6,1.705)}),[[5,.5,4.05],[4.3,.46,4.48],[2.6,.4,4.86]].forEach(([l,c,h],u)=>{t.matte(A.box(l,c,.5,.06),u%2?"#2f7f7a":"#256a68",0,h,1.45),t.glow(A.box(l-.1,.045,.04,.015),u%2?et.pink:et.cyan,0,h+c/2-.03,1.72)}),t.gloss(A.heart(.26,.09),et.pink,0,5.4,1.42),ea(t,e,Is("Arcade",{size:196,fg:"#ff8fbd",edge:et.cyan}),{w:3.7,h:.92,y:3.2,z:1.86,frame:s,lampsOn:!1}),ln(13,-2.75,2.75,(l,c)=>Me(e(l,3.86,1.8),c%2?3:2,.9)),Me(e(0,2.3,.2),"#ff9cc4",3.4,.02)},balloon(i,t,e){$p(t,e,{stripe:["#6cc9c0","#1c1722"],wall:Ps("#4b8f8c","#152429",(r,o,a)=>{r.globalAlpha=.18,r.fillStyle="#fff";for(let l=0;l<12;l++)r.beginPath(),r.ellipse(Jt(l)*o,Jt(l+5)*a*.8,15,19,0,0,yt),r.fill();r.globalAlpha=1}),edge:et.cyan,trim:"#2b8a83",skirt:Pc,name:"Balloons"});let n=(r,o,a,l,c=1,h)=>{h?t.gloss(A.heart(.42*c,.17),l,r,o,a-.08):t.gloss(Vn(A.ball(.42*c,22),0,0,0,null,[1,1.17,1]),l,r,o,a).gloss(A.cone(.055*c,.09*c,8),l,r,o-.52*c,a)},s=(r,o,a,l,c,h)=>jo(e(r,o,a),e(ve(r,l,.5)+.04,ve(o,c,.5),a),e(l,c,h));[[-2.2,5.35,"#5fbdb5",1],[-1.75,4.75,et.pink,.92,1],[-2.6,4.7,"#f3edef",.85],[2.25,5.4,et.pink,1],[2.65,4.78,"#ffc873",.86],[1.85,4.8,"#b89be6",.9],[2.55,5.95,"#5fbdb5",.8]].forEach(([r,o,a,l,c])=>{n(r,o,-.4,a,l,c),s(r,o-.5,-.4,Math.sign(r)*2.2,3.75,-.5)}),[[-1.7,2.02,et.pink,.7,1],[-1.05,2.2,"#6cc9c0",.72],[-.45,1.98,"#ffc873",.6]].forEach(([r,o,a,l,c])=>{n(r,o,.55,a,l,c),s(r,o-.38,.55,r,1.18,1)}),t.gloss(A.lathe([[.32,0],[.32,.07],[.2,.12],[.2,.74],[.24,.78],[.24,.84],[.06,.88]],24),"#d9a35a",1.25,1.18,1.2).gloss(A.cyl(.035,.035,.5,10),"#e9e2ea",1.25,2.2,1.2).gloss(A.cyl(.055,.055,.62,12),et.pinkD,1.25,2.46,1.2,[0,0,Math.PI/2]).gloss(A.cyl(.16,.16,.06,20),"#e9e2ea",1.25,1.6,1.42,[Math.PI/2,0,0]).glow(A.disc(.13,20),"#fff6e4",1.25,1.6,1.453).glow(A.box(.018,.11,.004,0),et.pinkD,1.27,1.63,1.458,[0,0,-.6]),t.gloss(A.tube([[1.05,1.32,1.3],[.78,1.23,1.5],[.42,1.23,1.42],[.28,1.3,1.25],[.32,1.5,1.2]],.045,26,8),"#a02259"),Re(r=>ln(3,0,.3,(o,a)=>t.gloss(A.cyl(.1,.1,.09,16),[et.pink,"#f3edef","#6cc9c0"][a],1.95+r*.13,1.23+a*.1,1.15)))},range(i,t,e){let n="#c9346f",s=[n,"#f0e7ea"];t.skin(Ds,A.box(5.6,3.6,.2,0),0,1.8,-1.75),t.skin(De(me(1024,640,(h,u,f)=>{let d=h.createLinearGradient(0,0,0,f);d.addColorStop(0,"#24305a"),d.addColorStop(.55,"#7d4d83"),d.addColorStop(1,"#e58aa0"),h.fillStyle=d,h.fillRect(0,0,u,f),h.fillStyle="#fff2cf",h.beginPath(),h.arc(u*.8,f*.2,44,0,yt),h.fill();for(let _=0;_<40;_++)h.globalAlpha=.7,h.fillRect(Jt(_)*u,Jt(_+3)*f*.4,3,3);h.globalAlpha=1,[["#5a4478",.55,60],["#3f3a68",.66,44],["#2b3558",.78,30]].forEach(([_,p,g],y)=>{h.fillStyle=_,h.beginPath(),h.moveTo(0,f);for(let x=0;x<=u;x+=16)h.lineTo(x,f*p-Math.sin(x*.008+y*2)*g-Math.sin(x*.021+y)*g*.4);h.lineTo(u,f),h.fill()});let m=h.createRadialGradient(u/2,f*.4,u*.2,u/2,f*.5,u*.7);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(1,"rgba(10,6,20,.6)"),h.fillStyle=m,h.fillRect(0,0,u,f)})),A.plane(5.2,3.2),0,1.75,-1.64),Re(h=>{t.skin(Ls,A.box(.18,3.5,3.4,0),h*2.72,1.75,-.05),t.gloss(Qp(),"#f0e7ea",h*2.72,0,1.75)}),t.skin(Ls,A.box(5.5,.1,3.3,0),0,.05,0),[1.36,1.98].forEach((h,u)=>{let f=new Sn;f.moveTo(-2.6,-.22);for(let d=0;d<=52;d++)f.lineTo(-2.6+d*.1,.05*Math.sin(d*.9+u*2));f.lineTo(2.6,-.22),t.gloss(new kn(f,{depth:.06,bevelEnabled:!1}),u?"#3b8f9b":"#56b3b4",0,h-.16,-1.2-u*.12)}),ln(3,-1.7,1.7,(h,u)=>{let f=2.66-u%2*.12;t.matte(A.cyl(.29,.29,.06,28),"#f0e7ea",h,f,-1.5,[Math.PI/2,0,0]),[[.23,n],[.16,"#f0e7ea"],[.09,n]].forEach(([d,m],_)=>t.glow(A.disc(d,26),m,h,f,-1.465+_*.004))}),t.skin(Ls,A.box(5.5,.95,.12,0),0,.55,1.62),ln(3,-1.8,1.8,h=>t.gloss(A.box(1.55,.66,.05,.03),n,h,.57,1.69).matte(A.box(1.4,.52,.05,.02),"#f0e7ea",h,.57,1.7).gloss(A.heart(.17,.03),n,h,.57,1.74)),t.skin(Pc,A.box(5.7,.13,.9,.04),0,1.1,1.38),[-.75,.75].forEach((h,u)=>{let f=[0,u?-.5:.45,0];t.gloss(A.cyl(.032,.038,.95,12),"#3a3546",h,1.27,1.05,[Math.PI/2,0,f[1]]).skin(Ls,A.box(.09,.15,.5,.04),h-Math.sin(-f[1])*-.5*0,1.24,1.55,f)});let r=(h,u,f,d,m,_)=>{let p=(g,y,x,v,T,b)=>t.matte(g,y,h+x*_,u+v*_,f+T*_,null,b?b.map(M=>M*_):_);p(A.ball(.2,18),d,0,0,0,[1,1.1,.95]),p(A.ball(.19,18),d,0,.31,.03,[1.08,1,1]),p(A.ball(.09,12),"#fff",0,.26,.19,[1.15,.8,.8]),p(A.ball(.03,8),et.ink,0,.29,.26),Re(g=>{p(A.ball(.08,12),m,g*.18,.38,0,[.6,1.4,.8]),p(A.ball(.022,8),et.ink,g*.075,.35,.195),p(A.ball(.08,12),d,g*.2,.02,.09,[.8,1.3,.8]),p(A.ball(.09,12),d,g*.12,-.18,.13,[.9,.8,1.3])})};Re(h=>[[2.98,"#ff86b5","#c9346f"],[2.28,"#8fd9d1","#3fa89f"],[1.62,"#f3e3cf","#c98a5a"]].forEach(([u,f,d],m)=>{let _=h>0?(m+1)%3:m,p=[["#ff86b5","#c9346f"],["#8fd9d1","#3fa89f"],["#f3e3cf","#c98a5a"]][_];r(h*2.42,u-.42,.7,p[0],p[1],.86)})),jp(t,Je(Bi(s,14),{side:Le}),{w:6,back:3.95,front:3.05,z0:-1.7,z1:2.15,n:14}),ea(t,e,Is("Shooting range",{edge:et.pink,size:150}),{y:4.38,z:1.35,frame:n}),Re(h=>t.matte(A.cyl(.04,.04,.9,8),et.steel,h*1.4,3.8,1.15)),ln(9,-2.7,2.7,h=>Me(e(h,2.52,2.1),0,.9,.06));let o=mn([[A.ball(.18,18),"#ffc95e",0,0,0,null,[1.35,.85,.72]],[A.ball(.115,16),"#ffc95e",.17,.17,0],[A.cone(.05,.13,10),"#e8843a",.31,.155,0,[0,0,-Math.PI/2],[1,1,.8]],[A.cone(.1,.17,10),"#ffc95e",-.24,.07,0,[0,0,.9],[1,1,.6]],[A.ball(.11,12),"#f0ac3c",-.02,.02,.09,null,[1.2,.7,.5]],[A.ball(.018,6),et.ink,.21,.2,.095]],hi),a=12,l=new Bn(o.geometry,hi,a);l.frustumCulled=!1,i.add(l);let c=new Vt;i.userData.ducks=h=>{for(let u=0;u<a;u++){let f=u<6?0:1,d=f?-1:1,m=((u%6*.82+d*h*.32)%4.92+4.92)%4.92-2.46;c.makeScale(d,1,1).setPosition(m,(f?2.02:1.4)+Math.sin(h*1.8+u)*.02,-1.3-f*.12),l.setMatrixAt(u,c)}l.instanceMatrix.needsUpdate=!0},i.userData.ducks(0)},floss(i,t,e){$p(t,e,{stripe:["#ff9cc4","#fbeef3"],wall:Ps("#d9739f","#4a1f3e",(s,r,o)=>{s.globalAlpha=.22,s.fillStyle="#fff";for(let a=0;a<8;a++){let l=Jt(a+2)*r,c=Jt(a+8)*o*.7;for(let h=0;h<4;h++)s.beginPath(),s.arc(l+h*13-20,c+h%2*7,13,0,yt),s.fill()}s.globalAlpha=1}),edge:et.pink,trim:"#f7e6ee",skirt:Pc,name:"Candy floss"});let n=(s,r,o,a,l,c=1)=>{let h=a>.5?46:15;for(let u=0;u<h;u++){let f=Math.acos(1-2*(u+.5)/h),d=u*2.39996,m=a*(.3+Jt(u*3.1)*.14);t.matte(A.ball(m,a>.5?12:9),jn(l,(Jt(u+a*9)-.4)*.22),s+Math.sin(f)*Math.cos(d)*a*.78,r+Math.cos(f)*a*.78*c,o+Math.sin(f)*Math.sin(d)*a*.78)}t.matte(A.ball(a*.8,14),l,s,r,o)};t.gloss(A.lathe([[.05,0],[.12,.5],[.2,1.05]],16),"#f3dfc9",0,4.75,-.7),n(0,6.2,-.7,.72,"#ff9cc4",.92),t.gloss(A.lathe([[.5,0],[.52,.12],[.42,.2],[.72,.36],[.86,.5],[.88,.54],[.82,.54],[.6,.38],[.2,.32],[0,.32]],36),"#d3ccd9",0,1.18,1.05).gloss(A.cyl(.15,.17,.2,18),et.gold,0,1.58,1.05).gloss(A.box(.62,.1,.05,.02),et.pinkD,0,1.26,1.56),[-.16,0,.16].forEach((s,r)=>t.glow(A.ball(.03,8),["#81d8d0","#ffd08a","#ff5c9f"][r],s,1.26,1.595)),t.matte(A.tor(.62,.075,40),"#ffb3d1",0,1.7,1.05,[Math.PI/2,0,0]),[[-1.95,"#ff9cc4"],[-1.35,"#9adfd8"],[1.35,"#c9b2f0"],[1.95,"#ff9cc4"]].forEach(([s,r])=>{t.gloss(A.cone(.085,.72,14),"#f7efe2",s,1.52,1.25,[Math.PI,0,0]),n(s,2.05,1.25,.25,r,1.1)}),t.gloss(A.box(1.1,.06,.24,.02),et.pinkD,-1.65,1.42,1.25).gloss(A.box(1.1,.06,.24,.02),et.pinkD,1.65,1.42,1.25)},quotes(i,t,e){let n=Je(cs("#7a4a35",4)),s=Je(me(512,256,(d,m,_)=>{d.fillStyle="#1f4f55",d.fillRect(0,0,m,_);for(let p=0;p<6;p++)for(let g=-1;g<16;g++){let y=g*34+p%2*17,x=p*43,v=d.createLinearGradient(0,x,0,x+50);v.addColorStop(0,"#2c6b70"),v.addColorStop(.75,"#3f8f91"),v.addColorStop(1,"#153a40"),d.fillStyle=v,d.beginPath(),d.moveTo(y,x),d.lineTo(y+34,x),d.lineTo(y+34,x+26),d.arc(y+17,x+26,17,0,Math.PI),d.fill()}}),{side:Le});t.skin(n,A.box(5,3.1,.18,0),0,1.55,-1.6),t.skin(De(Ps("#e0846a","#4a1b2c",(d,m,_)=>{d.fillStyle="rgba(255,235,205,.16)";for(let p=0;p<7;p++)d.fillRect(p*m/7+6,10,m/7-12,_*.5)})),A.plane(4.7,2.9),0,1.6,-1.5),t.skin(n,A.box(4.4,.08,.5,0),0,1.35,-1.2),ln(5,-1.75,1.75,(d,m)=>{t.gloss(Vn(A.ball(.24,18),0,0,0,null,[1,1.12,1]),"#9fdfe0",d,1.66,-1.15).gloss(A.cone(.1,.2,10),"#c9f0ee",d,1.98,-1.15,[Math.PI,0,0]).gloss(Vn(A.ball(.08,10),0,0,0,null,[1.5,.8,.5]),m%2?"#ff8a4c":"#ff4766",d,1.66,-.94)}),Re(d=>{t.skin(n,A.box(.22,3.5,.22,0),d*2.45,1.75,1.35).skin(n,A.box(.18,3.3,.18,0),d*2.45,1.65,-1.5).skin(n,A.box(.16,.2,3,0),d*2.45,3.3,-.1),t.matte(A.box(.34,.2,.34),"#8b8195",d*2.45,.1,1.35)}),t.skin(n,A.box(5.5,.22,.2,0),0,3.3,1.35),[1,-1].forEach(d=>t.skin(s,A.sheet((m,_)=>{let p=(m-.5)*6.3,g=1-_;return[p,4.55-Math.pow(g,.72)*1.02+Math.pow(Math.abs(m-.5)*2,3)*.2*g,-.1+d*g*2.25]},24,10))),t.gloss(A.tube([[-3.2,4.7,-.1],[-1.6,4.6,-.1],[0,4.58,-.1],[1.6,4.6,-.1],[3.2,4.7,-.1]],.12,24,10),"#17393f"),Re(d=>t.gloss(A.ball(.17,14),et.gold,d*3.2,4.72,-.1));let r=(d,m,_,p,g,y,x)=>{d.save(),d.translate(m,_),d.rotate(g),d.scale(p,p),d.fillStyle=y,d.beginPath(),d.moveTo(66,0),d.bezierCurveTo(48,-32,-14,-34,-50,-6),d.bezierCurveTo(-74,-34,-104,-40,-112,-30),d.bezierCurveTo(-98,-12,-96,10,-114,32),d.bezierCurveTo(-98,40,-72,28,-50,6),d.bezierCurveTo(-14,34,48,32,66,0),d.fill(),d.fillStyle=x,d.beginPath(),d.ellipse(16,-11,24,11,.1,0,yt),d.fill(),d.beginPath(),d.ellipse(-26,5,15,8,0,0,yt),d.fill(),d.globalAlpha=.85,d.fillStyle=y,d.beginPath(),d.moveTo(14,20),d.quadraticCurveTo(-6,54,-30,48),d.quadraticCurveTo(-14,30,-8,20),d.fill(),d.beginPath(),d.moveTo(20,-24),d.quadraticCurveTo(-2,-54,-26,-46),d.quadraticCurveTo(-14,-30,-6,-26),d.fill(),d.globalAlpha=1,d.fillStyle="#0d0a11",d.beginPath(),d.arc(48,-7,4.5,0,yt),d.fill(),d.restore()},o=me(1536,320,(d,m,_)=>{let p=d.createLinearGradient(0,0,0,_);p.addColorStop(0,"#1c2f52"),p.addColorStop(1,"#27497a"),d.fillStyle=p,d.fillRect(0,0,m,_),d.strokeStyle="rgba(159,230,223,.55)",d.lineWidth=4;for(let g=_-66;g<_+30;g+=33)for(let y=-40+(g/33|0)%2*33;y<m+40;y+=66)for(let x of[31,20,9])d.beginPath(),d.arc(y,g+33,x,Math.PI,yt),d.stroke();r(d,250,128,1.35,-.16,"#ff5a4a","#fff1e6"),r(d,m-250,124,1.35,Math.PI+.16,"#fff1e6","#ff5a4a"),d.fillStyle="#fff1e6",d.textAlign="center",d.textBaseline="middle",d.font=`800 112px ${Ln}`,d.fillText("Kingyo",m/2,96,280),d.font=`600 68px ${Ln}`,d.fillStyle="#ffd08a",d.fillText("scooping",m/2,184,270);for(let g=0;g<5;g++){let y=g*m/5,x=d.createLinearGradient(y,0,y+m/5,0);x.addColorStop(0,"rgba(0,0,0,.3)"),x.addColorStop(.2,"rgba(255,255,255,.06)"),x.addColorStop(.55,"rgba(0,0,0,.08)"),x.addColorStop(.8,"rgba(255,255,255,.05)"),x.addColorStop(1,"rgba(0,0,0,.3)"),d.fillStyle=x,d.fillRect(y,0,m/5+1,_)}},{words:!0}),a=Je(o,{side:Le,emissiveMap:o,emissive:"#ffffff",emissiveIntensity:.42});for(let d=0;d<5;d++){let m=A.sheet((p,g)=>[((d+.012+p*.976)/5-.5)*4.6,3.18-(1-g)*.98-(1-g)*.03*Math.sin(p*Math.PI),1.5+(1-g)*(.06*Math.sin(p*7+d)+.05)],14,6),_=m.attributes.uv;for(let p=0;p<_.count;p++)_.setX(p,(d+_.getX(p))/5);t.skin(a,m)}t.skin(n,A.cyl(.05,.05,5,10),0,3.2,1.5,[0,0,Math.PI/2]),t.skin(n,A.cyl(1.72,1.62,.56,48),0,.28,2.35).gloss(A.tor(1.7,.075,60),"#d94f55",0,.57,2.35,[Math.PI/2,0,0]).matte(A.tor(1.69,.03,60),et.gold,0,.24,2.35,[Math.PI/2,0,0]);let l=new de(new Rn(1.64,48),new Pn({uniforms:{T:$o},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float T;void main(){vec2 q=p*3.2;float a=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.7+T*.5),cos(q.x*1.5-T*.4))*.55;a+=1./(.35+abs(sin(q.x+q.y*.6)*4.));}float r=length(p)/1.64;vec3 c=mix(vec3(.16,.62,.64),vec3(.03,.2,.3),smoothstep(.25,1.,r));c+=vec3(.5,.85,.8)*pow(a*.17,2.2)*.35;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));l.rotation.x=-Math.PI/2,l.position.set(0,.572,2.35),i.add(l);let c=mn([[A.ball(.13,14),"#ffffff",0,0,0,null,[1.7,.55,.75]],[A.cone(.12,.24,8),"#ffffff",-.28,0,0,[0,0,-Math.PI/2],[1,1,.28]],[A.cone(.05,.14,6),"#ffffff",.04,0,.12,[Math.PI/2,0,0],[1,1,.3]],[A.cone(.05,.14,6),"#ffffff",.04,0,-.12,[-Math.PI/2,0,0],[1,1,.3]]],hi),h=9,u=new Bn(c.geometry,hi,h),f=new Ae;["#ff4a3a","#ff8a3a","#fff3e6","#ff5c9f","#ffc95e","#2a2430","#ff4a3a","#fff3e6","#ff8a3a"].forEach((d,m)=>u.setColorAt(m,new Dt(d))),u.frustumCulled=!1,i.add(u),i.userData.fish=d=>{for(let m=0;m<h;m++){let _=(m%2?-1:1)*(.2+m%4*.05),p=.42+m%4*.29,g=d*_+m*2.1;f.position.set(Math.cos(g)*p,.6,2.35+Math.sin(g)*p),f.rotation.set(0,-g-Math.sign(_)*Math.PI/2+Math.sin(d*5+m)*.13,0),f.updateMatrix(),u.setMatrixAt(m,f.matrix)}u.instanceMatrix.needsUpdate=!0},i.userData.fish(0),ln(2,-1.2,1.2,(d,m)=>{t.matte(A.tor(.17,.018,22),et.pink,d,.68,3.62-Math.abs(d)*.25,[Math.PI/2-.3,0,0]).glow(A.disc(.16,20),"#fff7ee",d,.68,3.62-Math.abs(d)*.25,[-Math.PI/2-.3+.6,0,0])}),ln(7,-2.3,2.3,d=>Me(e(d,3.42,1.62),0,.8,.055))},stats(i,t,e){Re(l=>{t.skin(Ds,A.box(.34,5.3,.34,0),l*2.55,2.65,0).skin(Ds,A.box(.24,1.9,.2,0),l*2.55,.85,-.55,[.55,0,0]).matte(A.box(.9,.24,1.6),"#5b5266",l*2.55,.12,-.15).gloss(A.lathe([[.2,0],[.2,.08],[.1,.13],[.2,.28],[.16,.44],[0,.52]],18),et.gold,l*2.55,5.28,0)}),t.gloss(A.box(5.9,4.05,.3,.1),et.pinkD,0,3.15,.06).matte(A.box(5.5,3.72,.3,.05),et.ink,0,3.15,.14);let n=new Sn;n.moveTo(-2.4,0),n.bezierCurveTo(-1.9,.5,-1.2,.2,-.95,.55),n.bezierCurveTo(-.6,1.02,.6,1.02,.95,.55),n.bezierCurveTo(1.2,.2,1.9,.5,2.4,0),t.gloss(new kn(n,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:20}),et.pinkD,0,5.15,-.02).gloss(A.heart(.24,.07),et.gold,0,5.62,.2);let s=window.PupStats,r=0,o=()=>{let l=s.board().filter(h=>s.text(h)!==""&&h.value!==null&&h.value!==void 0),c=[];for(let h=0;h<l.length;h+=3)c.push(l.slice(h,h+3));return c.length?c:[s.front()]},a=me(1100,740,(l,c,h)=>{let u=l.createLinearGradient(0,0,0,h);u.addColorStop(0,"#1c1426"),u.addColorStop(1,"#0f0a15"),l.fillStyle=u,l.fillRect(0,0,c,h),l.textAlign="center",l.textBaseline="middle",l.fillStyle=et.pink,l.font=`800 104px ${Ln}`,l.fillText("Scoreboard",c/2,74);let f=o(),d=f[r%f.length];l.fillStyle="rgba(243,237,239,.25)",f.forEach((m,_)=>{l.beginPath(),l.arc(c/2+(_-(f.length-1)/2)*26,h-22,_===r%f.length?8:5,0,yt),l.fillStyle=_===r%f.length?et.pink:"rgba(243,237,239,.25)",l.fill()}),d.forEach((m,_)=>{let p=(h-184)/3,g=142+_*p,y=g+(p-14)/2;l.fillStyle="#271d33",l.beginPath(),l.roundRect(34,g,c-68,p-14,12),l.fill(),l.fillStyle="rgba(255,255,255,.05)",l.fillRect(46,g+3,c-92,3),l.textAlign="left",l.fillStyle=et.cream,l.font=`600 76px ${Ln}`;{let x=m.label.split(" "),v=[""];x.forEach(T=>{let b=(v.at(-1)+" "+T).trim();l.measureText(b).width>640?v.push(T):v[v.length-1]=b}),v.forEach((T,b)=>l.fillText(T,66,y+(b-(v.length-1)/2)*70+2,660))}l.textAlign="right",l.fillStyle=_?et.cyan:et.pink,l.font=`700 104px ${Cc}`,l.fillText(s.text(m),c-66,y+6,330)})},{words:!0});s.on(()=>a.userData.repaint()),setInterval(()=>{document.hidden||(r++,a.userData.repaint())},5e3),t.skin(De(a),A.plane(5.3,3.56),0,3.15,.3),ln(12,-2.75,2.75,(l,c)=>{Me(e(l,5.06,.26),c%2?2:0),Me(e(l,1.24,.26),c%2?0:2)}),ln(6,1.88,4.42,(l,c)=>Re(h=>Me(e(h*2.84,l,.26),c%2?0:2)))},pets(i){let t=new Ge;t.scale.setScalar(.8),i.add(t);let e=new Fi(t),n=Ns(t);e.matte(A.cyl(4.6,4.7,.14,56),"#3c6a5c",0,.07,0);for(let u=0;u<90;u++){let f=Jt(u)*yt,d=2.6+Jt(u+200)*1.75,m=Math.cos(f)*d,_=Math.sin(f)*d;_>2.6&&Math.abs(m)<2.4||[-1,0,1].forEach(p=>e.matte(A.cone(.03,.2+Jt(u+p)*.12,4),["#4f8a74","#5f9c83","#2f5d50"][(u+p+3)%3],m+p*.05,.22,_,[0,0,-p*.3]))}e.matte(A.cyl(2.5,2.55,.08,48),"#8a2a55",0,.17,.9).matte(A.cyl(2.2,2.2,.03,48),"#e9a3bd",0,.215,.9).matte(A.cyl(2.02,2.02,.03,48),"#b2466f",0,.23,.9);for(let u=0;u<40;u++){let f=Math.PI/2+.62+u/39*(yt-1.24),d=Math.cos(f)*4.5,m=Math.sin(f)*4.5,_=new Sn;_.moveTo(-.13,0),_.lineTo(-.13,.78),_.quadraticCurveTo(-.12,.9,0,.98),_.quadraticCurveTo(.12,.9,.13,.78),_.lineTo(.13,0),e.matte(new kn(_,{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:5}),u%2?"#efe5ea":"#d9cbd3",d,.1,m,[0,Math.PI/2-f,0])}[.36,.72].forEach(u=>e.matte(A.tor(4.44,.045,60,yt-1.24),"#c9b9c3",0,u,0,[Math.PI/2,0,.62+Math.PI/2+1e-6+(yt-1.24)*0]));let s=Je(cs("#c2517f",7)),r=Je(cs("#4a3150",9,{upright:!1}));e.skin(s,A.box(1.9,1.3,1.5,0),-3,.8,-1.3);let o=new Sn([[-.95,0],[.95,0],[0,.82]].map(u=>new it(...u)));e.matte(new kn(o,{depth:1.5,bevelEnabled:!1}),"#b34a76",-3,1.45,-2.05),Re(u=>e.skin(r,A.box(1.42,.1,1.95,0),-3+u*.53,1.86,-1.25,[0,0,-u*.71]));let a=new Sn;a.moveTo(-.46,0),a.lineTo(-.46,.5),a.absarc(0,.5,.46,Math.PI,0,!0),a.lineTo(.46,0),e.glow(new vs(a,16),"#170d18",-3,.16,-.54).matte(A.tube([[-.5,0,0],[-.5,.5,0],[-.35,.85,0],[0,1,0],[.35,.85,0],[.5,.5,0],[.5,0,0]],.055,26,8),"#f3e6ec",-3,.16,-.52),e.matte(A.cyl(.8,.86,.18,32),"#6d4a78",3,.24,-1.4).matte(A.cyl(.66,.66,.16,32),"#6fc7bf",3,1.86,-1.4).matte(A.tor(.62,.075,34),"#a8e6df",3,1.94,-1.4,[Math.PI/2,0,0]);for(let u=0;u<15;u++)e.matte(A.tor(.15,.056,18),u%2?"#c7a98a":"#b39272",3,.38+u*.098,-1.4,[Math.PI/2,0,0]);e.matte(A.cyl(.01,.01,.5,4),et.cream,2.5,1.5,-1.15).matte(A.ball(.11,14),et.pink,2.5,1.2,-1.15),[[-1.45,2.35,"#5fbdb5"],[1.45,2.35,"#e0568c"]].forEach(([u,f,d])=>e.gloss(A.lathe([[.34,0],[.27,.17],[.23,.18],[.2,.08],[0,.08]],28),d,u,.17,f).matte(A.disc(.21,22),"#6b3f38",u,.3,f,[-Math.PI/2,0,0])),Re(u=>e.skin(Ds,A.box(.3,5.4,.3,0),u*3.05,2.7,-3.2).gloss(A.ball(.22,18),et.gold,u*3.05,5.52,-3.2)),e.gloss(A.box(6.5,3.5,.22,.08),et.pinkD,0,3.45,-3.2);let l={pink:"#ff9cc4",teal:"#9fe6df",bone:"#f3edef",gold:"#ffd08a"},c=me(1240,640,(u,f,d)=>{u.fillStyle="#2a1d26",u.fillRect(0,0,f,d);for(let p=0;p<1500;p++)u.fillStyle=p%2?"rgba(255,220,190,.05)":"rgba(0,0,0,.14)",u.fillRect(Jt(p)*f,Jt(p+.5)*d,3,3);u.fillStyle=et.pink,u.textAlign="center",u.textBaseline="middle",u.font=`800 92px ${Ln}`,u.fillText("Message wall",f/2,62);let m=[],_=6;for(let p=0;p<Math.min(_,7);p++){let g=m[p],y=p%4,x=Math.floor(p/4),v=268,T=226,b=44+v/2+y*294+(x?146:0),M=128+T/2+x*250;if(u.save(),u.translate(b,M),u.rotate([-.035,.03,-.015,.04,.025,-.04,.02][p]),u.globalAlpha=g?1:.22,u.shadowColor="rgba(0,0,0,.5)",u.shadowBlur=12,u.shadowOffsetY=6,u.fillStyle=l[g?.colour]||l[["pink","teal","bone","gold"][p%4]],u.fillRect(-v/2,-T/2,v,T),u.shadowColor="transparent",u.globalAlpha=1,g){u.fillStyle=et.ink,u.textAlign="left",u.textBaseline="alphabetic",u.font=`700 27px ${Cc}`;let E=[""];g.text.replace(/\s+/g," ").split(" ").forEach(R=>{let C=(E.at(-1)+" "+R).trim();u.measureText(C).width>v-34&&E.at(-1)?E.push(R):E[E.length-1]=C}),E.slice(0,5).forEach((R,C)=>u.fillText(C===4&&E.length>5?R+"\u2026":R,-v/2+17,-T/2+52+C*31,v-34)),u.font=`700 22px ${Cc}`,u.fillStyle="rgba(13,10,17,.66)",u.fillText(g.name,-v/2+17,T/2-16,v-34)}u.fillStyle=et.pinkD,u.beginPath(),u.arc(0,-T/2+10,9,0,yt),u.fill(),u.restore()}},{words:!0});e.skin(De(c),A.plane(6.2,3.2),0,3.45,-3.075);let h=new de(new Cn(6.4,3.4));h.position.set(0,3.45,-3.05),h.visible=!1,h.userData.wall=!0,t.add(h),i.userData.wallHit=h,ln(11,-3.1,3.1,(u,f)=>Me(n(u,5.3,-3.03),f%2?2:0)),i.userData.yard=t},cinema(i,t,e){let n=Je(me(512,512,(c,h,u)=>{c.fillStyle="#4a1f36",c.fillRect(0,0,h,u);for(let f=0;f<22;f++)for(let d=-1;d<9;d++){let m=Jt(d*3.3+f*17.7);c.fillStyle=jn("#a83a66",(m-.55)*.35),c.fillRect(d*60+f%2*30+2,f*23.3+2,56,19),c.fillStyle="rgba(255,255,255,.07)",c.fillRect(d*60+f%2*30+2,f*23.3+2,56,3)}})),s="#f0dfe6";t.skin(n,A.box(5.4,4.3,.2,0),0,2.15,-2.3),Re(c=>t.skin(n,A.box(.2,4.3,4,0),c*2.6,2.15,-.4).skin(n,A.box(1.62,4.3,.24,0),c*1.89,2.15,1.55)),t.skin(n,A.box(2.2,1.7,.24,0),0,3.45,1.55),t.matte(A.box(5.9,.14,4.6),s,0,4.36,-.35).matte(A.box(5.7,.2,4.4),"#6b2444",0,4.5,-.35);let r=De(Ps("#ffb36b","#4a1430",(c,h,u)=>{c.fillStyle="rgba(120,24,56,.55)";for(let f=0;f<16;f++)c.fillRect(f*h/16,0,h/32,u)}));t.skin(r,A.plane(4.6,3.4),0,1.7,-1.4),Re(c=>t.skin(r,A.plane(2.9,3.4),c*1.6,1.7,0,[0,-c*Math.PI/2,0])),t.skin(De(me(64,256,c=>{let h=c.createLinearGradient(0,0,0,256);h.addColorStop(0,"#7a1c3c"),h.addColorStop(1,"#c23a63"),c.fillStyle=h,c.fillRect(0,0,64,256),c.fillStyle="#ffcf7d",c.fillRect(5,0,3,256),c.fillRect(56,0,3,256)})),A.plane(1.7,4.6),0,.035,.9,[-Math.PI/2,0,0]),t.glow(A.box(1.5,.75,.03,0),"#fff1d6",0,1.95,-1.32).gloss(A.box(1.64,.88,.04,.02),"#2a1722",0,1.95,-1.35),[-.5,0,.5].forEach(c=>t.matte(A.box(.4,.42,.34,.08),"#8a1a3e",c,.36,-.9).matte(A.box(.4,.4,.1,.05),"#a3224b",c,.62,-1.06)),Re(c=>{t.gloss(A.box(.12,2.6,.3,.03),et.gold,c*1.1,1.3,1.56);let h=(u,f,d,m,_)=>t.gloss(u,f,c*(1.02+_*.12),m,1.75+d);[[.05,1.3,.07,2.5],[.85,1.3,.07,2.5]].forEach(([u,f,d,m])=>h(A.box(.05,m,d,.02),"#d8a35c",u,f,0)),[.08,2.5,1.1].forEach(u=>h(A.box(.05,.08,.84,.02),"#d8a35c",.45,u,0)),h(A.cyl(.022,.022,.5,8),"#fff",.72,1.35,-.6)});let o=(c,h,u,f,d)=>De(me(256,384,(m,_,p)=>{let g=m.createLinearGradient(0,0,0,p);g.addColorStop(0,c),g.addColorStop(1,h),m.fillStyle=g,m.fillRect(0,0,_,p),d(m,_/2,p*.4),m.fillStyle=et.ink,m.font=`800 40px ${Ln}`,m.textAlign="center",m.fillText(u,_/2,p-64),m.font=`600 32px ${Ln}`,m.fillText(f,_/2,p-28)},{words:!0})),a=(c,h,u)=>{c.fillStyle="rgba(13,10,17,.18)",c.beginPath(),c.arc(h,u,96,0,yt),c.fill(),c.fillStyle=et.cream,c.beginPath(),c.arc(h,u-10,56,Math.PI,0),c.lineTo(h+56,u+60);for(let f=0;f<4;f++)c.quadraticCurveTo(h+42-f*28,u+40,h+28-f*28,u+60);c.closePath(),c.fill(),c.fillStyle=et.ink,[-20,20].forEach(f=>{c.beginPath(),c.ellipse(h+f,u-10,8,12,0,0,yt),c.fill()})};[[-1.94,o("#5fbdb5","#d5ece8","Panic","symphony",(c,h,u)=>{c.fillStyle="rgba(255,255,255,.35)",c.beginPath(),c.arc(h,u,96,0,yt),c.fill(),c.fillStyle=c.strokeStyle=et.ink,c.lineWidth=8,[[-34,30],[30,10]].forEach(([f,d])=>{c.beginPath(),c.ellipse(h+f,u+d,22,16,-.4,0,yt),c.fill(),c.beginPath(),c.moveTo(h+f+18,u+d-4),c.lineTo(h+f+18,u+d-90),c.stroke()}),c.lineWidth=14,c.beginPath(),c.moveTo(h-16,u-64),c.lineTo(h+48,u-84),c.stroke()})],[1.94,o("#e0568c","#f6dbe5","Haunted","mansion",a)]].forEach(([c,h])=>{t.gloss(A.box(1.02,1.46,.08,.03),"#d8a35c",c,1.42,1.69),t.skin(h,A.plane(.88,1.32),c,1.42,1.735),Me(e(c,2.26,1.86),0,1.3,.045)}),t.gloss(A.box(5.9,.16,1.5,.05),"#8a1a4e",0,2.68,2.2).gloss(A.box(5.9,.16,1.5,.05),"#8a1a4e",0,4.02,2.2).gloss(A.box(5.7,1.2,1.3,.04),"#5a1236",0,3.35,2.2),t.skin(De(Is("Fan cinema",{w:1280,h:270,bg:"#1a0d16",edge:"#ff8fbd",size:158,sub:"Now showing: whatever chat made"})),A.plane(5.5,1.14),0,3.35,2.862),ln(17,-2.85,2.85,(c,h)=>{Me(e(c,2.6,2.93),0,.85,.06),Me(e(c,4.1,2.93),h%2?2:0,.85,.06)}),ln(6,-2.3,2.3,c=>Me(e(c,2.57,2.2),0,.9,.05)),t.gloss(A.box(1.5,1.5,.34,.1),"#8a1a4e",0,5.3,1.1),t.skin(De(me(256,256,(c,h,u)=>{c.fillStyle="#1a0d16",c.fillRect(0,0,h,u),c.strokeStyle=et.gold,c.lineWidth=8,c.beginPath(),c.arc(128,128,84,0,yt),c.stroke(),c.fillStyle=et.gold;for(let f=0;f<5;f++){let d=f/5*yt-Math.PI/2;c.beginPath(),c.arc(128+Math.cos(d)*50,128+Math.sin(d)*50,20,0,yt),c.fill()}c.beginPath(),c.arc(128,128,11,0,yt),c.fill()})),A.plane(1.3,1.3),0,5.3,1.275),ln(4,-.66,.66,c=>Me(e(c,6.07,1.2),2,.8,.055))}};function X1(i,t,e,n,s,r,o=1){i.glow(Vn(A.lathe(Array.from({length:23},(a,l)=>{let c=l/22,h=Math.sin(c*Math.PI);return[(.12+.2*Math.pow(h,.6))*(l%2?1:.93),(c-.5)*.72]}),20),0,0,0),(a,l)=>jn(r,(Math.round((l/.72+.5)*22)%2?-.24:.16)+(Math.abs(l)<.2?.08:-.1)),e,n,s,null,o),[-1,1].forEach(a=>i.gloss(A.cyl(.13,.13,.07,18),"#1c141f",e,n+a*.38*o,s,null,o)),i.matte(A.cyl(.012,.03,.2,6),et.gold,e,n-.52*o,s,null,o),Me(t(e,n,s),r,1.75*o,.01)}var Lu={arcade(i,t){i.gloss(A.box(.4,.4,.4,.03),"#1b2a33",0,0,0,[.62,.785,0]),[[.36,et.cyan]].forEach(([e,n])=>{let s=[];for(let r of[-1,1])for(let o of[-1,1])for(let a of[-1,1])s.push([r*e/1.6,o*e/1.6,a*e/1.6]);s.forEach((r,o)=>s.forEach((a,l)=>{l>o&&r.filter((c,h)=>c!==a[h]).length===1&&i.glow(A.tube([r,a],.022,1,6).applyMatrix4(new Vt().makeRotationFromEuler(new An(.62,.785,0))),o%2?et.pink:n)}))}),Me(t(0,0,0),et.cyan,1.9,.01)},range(i,t){let e=new Sn;for(let n=0;n<10;n++){let s=n/10*yt+Math.PI/2,r=n%2?.19:.46;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}i.glow(new kn(e,{depth:.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.13,bevelSegments:1}),(n,s,r)=>Math.abs(r)>.08?"#fff0c9":"#ffb45e"),Me(t(0,0,0),et.gold,1.9,.01)},quotes(i,t){X1(i,t,0,0,0,"#ff6a55",1.15)},stats(i,t){i.glow(A.lathe([[.13,-.26],[.2,.22]],6),"#ffd9a0").gloss(A.lathe([[.02,.5],[.05,.42],[.1,.38],[.3,.22],[.26,.2]],6),"#241d2c").gloss(A.lathe([[0,-.36],[.05,-.33],[.17,-.28],[.17,-.24]],6),"#241d2c");for(let e=0;e<6;e++){let n=e/6*yt+Math.PI/2;i.gloss(A.tube([[Math.sin(n)*.15,-.26,Math.cos(n)*.15],[Math.sin(n)*.225,.22,Math.cos(n)*.225]],.017,1,6),"#241d2c")}Me(t(0,0,0),"#ffc27a",1.9,.01)},cinema(i,t){i.glow(A.ball(.29,26),(e,n)=>jn("#ffc4d8",Ft(.35-n*.9,0,.7))),[0,1,2].forEach(e=>i.gloss(A.tor(.305,.017,36),"#d8a35c",0,0,0,[0,e*Math.PI/3,0])),i.gloss(A.lathe([[.02,.44],[.07,.4],[.14,.3],[.16,.25]],16),"#d8a35c").gloss(A.ball(.05,10),"#d8a35c",0,-.33,0),Me(t(0,0,0),"#ff9cc4",1.9,.01)}},t0=(i,t)=>Fe(i+t*.26).multiplyScalar(an-.4);function q1(i,t){let e=new Ge,n=t0(i.a,t);e.position.copy(n),e.lookAt(0,0,0),ce.add(e);let s=new Fi(e),r={arcade:"#28545a",range:"#a8295c",quotes:"#4a2a2a",stats:"#2f2738",cinema:"#7a2148"}[i.id];s.gloss(A.lathe([[.24,0],[.24,.1],[.16,.16],[.13,.4],[.075,.5],[.06,2.9],[.1,2.96],[.1,3.04],[.05,3.1],[.05,3.62],[.09,3.68],[0,3.8]],18),r);let o=-t*Math.sign(1);s.gloss(A.tube([[0,3.2,0],[.1,3.5,.2],[.05,3.62,.42],[0,3.5,.56]],.028,18,7),r).gloss(A.tube([[0,3,.02],[0,3.12,.2],[0,3.34,.26],[0,3.3,.14]],.02,14,6),r);let a=new Ge;a.position.set(0,i.id==="quotes"?2.96:3.02,.56),e.add(a),Lu[i.id](new Fi(a),Ns(a)),jo(Ns(e)(0,3.5,.56),Ns(e)(0,3.4,.56))}function Y1(){let i=new Ge;ce.add(i);let t=new Fi(i),e=Ns(i),n=28,s=Je(Bi(["#e2508c","#f4e9ee"],n),{side:Le}),r=.052,o=Si,a=p=>.09*Math.pow(Math.abs(Math.sin(p*n/4)),.7),l=(p,g,y)=>[Math.cos(g)*p,y,Math.sin(g)*p];t.skin(s,A.sheet((p,g)=>{let y=o+yt*(r+p*(1-r*2));return l(Nn+a(y-o)*Math.sin(g*Math.PI)+(1-g)*.12,y,g*3.35)},168,6)),t.skin(s,A.sheet((p,g)=>{let y=o+p*yt,x=Math.pow(g,.8),v=ve(Nn+.55,.12,g);return l(v,y,3.35+4.05*(.28*x+.72*Math.pow(g,1.75))-.12*Math.abs(Math.sin((y-o)*n/4))*Math.sin(g*Math.PI))},168,20));let c=Je(Bi(["#5fbdb5","#f4e9ee"],n),{side:Le});t.skin(c,A.sheet((p,g)=>{let y=o+p*yt,x=Math.sqrt(Math.abs(Math.sin(p*n*Math.PI)));return l(Nn+.56+.03*Math.sin(p*n*yt),y,3.38-(1-g)*(.22+.36*x))},280,3)),t.matte(A.tor(Nn+.56,.05,90),et.gold,0,3.38,0,[Math.PI/2,0,0]),t.gloss(A.lathe([[.16,0],[.16,.12],[.07,.2],[.05,1.2],[.11,1.26],[.11,1.4],[0,1.5]],14),et.gold,0,7.3,0);let h=new Ge;h.position.copy(Fe(o).multiplyScalar(Nn)),h.lookAt(Fe(o).multiplyScalar(20)),i.add(h);let u=new Fi(h),f=Ns(h),d=1.38;u.skin(De(Ps("#ffc583","#5e1f3f",(p,g,y)=>{p.fillStyle="rgba(120,30,60,.35)";for(let x=0;x<14;x++)p.fillRect(x*g/14,0,g/28,y);p.fillStyle="rgba(255,240,210,.8)";for(let x=0;x<26;x++)p.fillRect(Jt(x)*g,y*.1+Jt(x+7)*y*.35,3,3)})),A.sheet((p,g)=>{let y=(p-.5)*2.7;return[Math.sin(y)*2.2,g*3.2,-1.7-Math.cos(y)*1.5]},24,1)),u.skin(De(me(64,256,p=>{let g=p.createLinearGradient(0,0,0,256);g.addColorStop(0,"#8a2a4e"),g.addColorStop(1,"#d9567f"),p.fillStyle=g,p.fillRect(0,0,64,256),p.fillStyle="#ffd08a",p.fillRect(4,0,4,256),p.fillRect(56,0,4,256)})),A.plane(1.9,5),0,.035,-.7,[-Math.PI/2,0,0]),Re(p=>{u.matte(A.sheet((g,y)=>{let x=1-.62*Math.exp(-Math.pow((y-.36)/.2,2))-.12*(1-y),v=d-g*.95*x;return[p*(v+.05),y*2.98,.1+.07*Math.sin(g*19)]},40,20),(g,y,x)=>x>.1?"#4fb0a8":"#2f827c"),u.gloss(A.tor(.14,.03,18),et.gold,p*(d-.12),1.07,.16,[.3,0,0],[1.2,.7,1]),u.gloss(A.lathe([[.13,0],[.13,.12],[.06,.2],[.055,2.95],[.1,3.02]],14),et.gold,p*(d+.1),0,.2)}),u.skin(c,A.sheet((p,g)=>[(p-.5)*3.3,3.12-(1-g)*(.3+.2*Math.sqrt(Math.abs(Math.sin(p*7*Math.PI)))),.62],90,3)),u.skin(s,A.sheet((p,g)=>[(p-.5)*3.3,ve(3.12,3.55,g),ve(.62,-.1,g)],20,2)),ea(u,f,Is("Pup Wrapped",{edge:et.pink,size:152}),{w:3.1,h:.78,y:3.92,z:.86,frame:et.gold,lampsOn:!1}),ln(9,-1.55,1.55,(p,g)=>Me(f(p,3.44,.84),g%2?2:0,.9,.055)),Me(f(0,1.7,-1.4),"#ffb36b",5,.01);for(let p=0;p<36;p++){let g=o+(p+.5)/36*yt;Me(qe(Math.cos(g)*(Nn+.64),3.42,Math.sin(g)*(Nn+.64)),p%4===0?2:0,.8,.065)}for(let p=0;p<14;p++){let g=o+(p+.5)/14*yt;if(Math.abs((g-o+Math.PI*3)%yt-Math.PI)<.5)continue;let x=Fe(g).multiplyScalar(5.5);jo(Fe(g).multiplyScalar(Nn+.55).setY(3.35),x.clone().setY(.18)),t.skin(Ls,A.cone(.06,.34,8),x.x,.1,x.z,[Math.PI,0,0])}let m=new de(A.sheet((p,g)=>[p*1.1,(g-.5)*.62*(1-p*.3),Math.sin(p*5)*.06*p],10,2),new on({color:"#6cc9c0",side:Le}));m.position.set(0,8.35,0),ce.add(m);let _=Qn("wrapped");_.group=i,_.a=Si,_.front=Fe(Si).multiplyScalar(Nn),_.flag=m}async function e0(i){for(let e of vi){let n=new Ge;e.a=Mi(e.at),n.position.copy(Fe(e.a).multiplyScalar(Cs)),n.lookAt(0,0,0),e.id==="looks"&&n.scale.setScalar(.8),ce.add(n),n.updateMatrixWorld(),e.group=n,e.front=Fe(e.a).multiplyScalar(an),W1[e.id](n,new Fi(n),Ns(n)),Lu[e.id]&&Re(s=>q1(e,s)),await i()}Y1(),await i();let t=qe(0,7.15,0);vi.forEach((e,n)=>{Lu[e.id]&&Ru(t.clone().add(Fe(e.a+.26).multiplyScalar(.5)),t0(e.a,1).setY(3.75),20,1,n);let s=vi[(n+1)%vi.length],r=Fe(e.a+.215).multiplyScalar(an+1).setY(3.9),o=Fe(s.a-.215).multiplyScalar(an+1).setY(3.9),a=r.distanceTo(o);Ru(r,o,Math.max(4,Math.round(a*1.3)),Math.min(.7,a*.08),n+2)})}ls();ta();var na=(i,t)=>(i.rotation.x=-Math.PI/2,i.position.y=t,ce.add(i),i),Dc=(i,t,e,n)=>{let s=new Bn(i,t,e.length),r=new Ae;return e.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r||[0,0,0]),typeof o.s=="number"?r.scale.setScalar(o.s):r.scale.set(...o.s||[1,1,1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix),o.c&&s.setColorAt(a,new Dt(o.c))}),s.castShadow=!!n,s.receiveShadow=!0,s.matrixAutoUpdate=!1,ce.add(s),s},Nc,wr,Nu,Uc,s0,r0,Oc,ia,Tr;function o0(){let i=me(512,512,(o,a,l)=>{o.fillStyle="#ffffff",o.fillRect(0,0,a,l);for(let c=0;c<2600;c++){let h=Jt(c)*a,u=Jt(c+.3)*l,f=5+Jt(c+.6)*9;o.strokeStyle=c%3?"rgba(20,50,44,.13)":"rgba(255,255,255,.5)",o.lineWidth=1.4,o.beginPath(),o.moveTo(h,u),o.lineTo(h+(Jt(c+.8)-.5)*6,u-f),o.stroke()}},{wrap:!0});i.repeat.set(46,46);let t=new Rn(160,64);na(new de(t,new on({color:"#2f6157",map:i})),0).receiveShadow=!0;let e=me(2048,2048,(o,a)=>{o.setTransform(2,0,0,2,0,0),a/=2,o.fillStyle="#1b1522",o.fillRect(0,0,a,a);let l=a/2;for(let h=26,u=0;h<l-50;h+=25,u++){let f=Math.max(8,Math.round(h*yt/46));for(let d=0;d<f;d++){let m=(d+u%2/2)/f*yt,_=Jt(d*1.9+u*7.3),p=m+2.4/h,g=m+yt/f-2.4/h,y=278+_*26,x=25+_*10;o.lineCap="butt",o.strokeStyle=`hsl(${y} 15% ${x}%)`,o.lineWidth=20,o.beginPath(),o.arc(l,l,h,p,g),o.stroke(),o.strokeStyle=`hsl(${y} 18% ${x+7}% / .8)`,o.lineWidth=2,o.beginPath(),o.arc(l,l,h-8.5,p,g),o.stroke(),o.strokeStyle="rgba(0,0,0,.28)",o.lineWidth=3,o.beginPath(),o.arc(l,l,h+8.5,p,g),o.stroke()}}for(let h=0;h<96;h++)for(let u=0;u<2;u++)o.strokeStyle=(h+u)%2?"#e3d8de":"#17121d",o.lineWidth=11,o.beginPath(),o.arc(l,l,l-34-u*11,h/96*yt,(h+1)/96*yt+.002),o.stroke();o.strokeStyle=et.cyanD,o.lineWidth=9,o.beginPath(),o.arc(l,l,l-14,0,yt),o.stroke();let c=o.createRadialGradient(l,l,120,l,l,l);c.addColorStop(0,"rgba(0,0,0,.28)"),c.addColorStop(.35,"rgba(0,0,0,0)"),o.fillStyle=c,o.fillRect(0,0,a,a)});e.anisotropy=8,na(new de(new Rn(Cs+3.2,96),Je(e)),.02).receiveShadow=!0;for(let o=0;o<5;o++){let a=Mi(o)+yt/10,l=na(new de(new Cn(3,46),new on({color:"#574a63"})),.012),c=Fe(a).multiplyScalar(Cs+3+23);l.rotation.z=-a-Math.PI/2,l.position.x=c.x,l.position.z=c.z,l.receiveShadow=!0}let n=me(128,128,o=>{let a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(255,190,130,.8)"),a.addColorStop(.45,"rgba(255,150,130,.28)"),a.addColorStop(1,"rgba(255,120,150,0)"),o.fillStyle=a,o.fillRect(0,0,128,128)});Tr=new Bn(new Cn(1,1),new fn({map:n,transparent:!0,depthWrite:!1,blending:Es,fog:!1}),vi.length+1);let s=new Ae;s.rotation.x=-Math.PI/2,[...vi.map(o=>[o.a,an-1.1,8.5,5.4]),[Si,6.2,6.5,6]].forEach(([o,a,l,c],h)=>{let u=Fe(o).multiplyScalar(a);s.position.set(u.x,.035+h*.001,u.z),s.rotation.set(-Math.PI/2,0,-o-Math.PI/2),s.scale.set(l,c,1),s.updateMatrix(),Tr.setMatrixAt(h,s.matrix)}),Tr.frustumCulled=!1,ce.add(Tr);let r=[];for(let o=0;o<120;o++){let a=o/120*yt;r.push({p:[Math.cos(a)*24,.5,Math.sin(a)*24],c:"#d8ccd4"})}Dc(A.lathe([[.075,-.5],[.075,.42],[.1,.46],[.06,.54],[0,.6]],8),new on,r),[.42,.8].forEach(o=>{let a=na(new de(new es(24,.035,5,150),new on({color:"#cbbdc7"})),o);a.matrixAutoUpdate=!1,a.updateMatrix()})}function a0(){let t=[],e=Fe(Mi(.5)).multiplyScalar(Tu),n=u=>{let f=Math.sin(u*999.13)*43758.5453;return f-Math.floor(f)},s=(u,f,d)=>Math.hypot(u-e.x,f-e.z)>9.5+d*1.8&&![0,1,2,3,4].some(m=>{let _=Fe(Mi(m)+yt/10);return u*_.x+f*_.z>0&&Math.abs(u*_.z-f*_.x)<2.6+d*1.8})&&t.every(m=>Math.hypot(u-m.x,f-m.z)>(d+m.s)*2.1+.8);for(let u=0;u<4e3&&t.length<80;u++){let f=n(u+1)*yt,d=28+n(u+.37)*42,m=.8+n(u+.71)*.7,_=Math.cos(f)*d,p=Math.sin(f)*d;s(_,p,m)&&t.push({x:_,z:p,s:m})}let r=(u,f)=>jn("#ffffff",-.5*(1-Ue(Ft((f-1)/2.6)))),o=mn([[0,2.5,0,1.25],[-.85,1.95,.25,.9],[.85,2,-.2,.95],[.1,1.85,.85,.85],[-.1,1.9,-.85,.85],[.35,3.15,.15,.72]].map(([u,f,d,m])=>[Vn(new Mo(1,2),u,f,d,null,[m,m*.9,m]),r])).geometry,a=["#2f6f66","#3a857b","#52a79c","#d23a7c","#59406a"];Dc(o,Qo,t.map(({x:u,z:f,s:d},m)=>({p:[u,.5,f],s:d,r:[0,n(m)*6,0],c:a[m%7===0?3:m%5]})),!0),Dc(A.lathe([[.34,0],[.22,.25],[.17,1.1],[.2,2]],9),new on({color:"#5a3a44"}),t.map(({x:u,z:f,s:d})=>({p:[u,0,f],s:d})));let l=[],c=["#ff7ab0","#f3edef","#ffd08a","#b89be6","#ff5c9f"],h=u=>{let f=Math.sin(u*431.7)*15731.31;return f-Math.floor(f)};for(let u=0;u<420;u++){let f=Math.floor(u/12),d=h(f+1)*yt,m=19.6+h(f+9)*3.6,_=((d-Mi(0)-yt/10)%(yt/5)+yt/5)%(yt/5);if(_<.14||_>yt/5-.14)continue;let p=d+(h(u*3.1)-.5)*.12,g=m+(h(u*7.7)-.5)*1.2;l.push({p:[Math.cos(p)*g,0,Math.sin(p)*g],s:.8+h(u*5.3)*.6,r:[0,h(u)*6,0],c:c[f%5]})}Dc(mn([...[0,1,2,3,4].map(u=>[new Rn(.075,6),"#ffffff",Math.cos(u/5*yt)*.075,.25,Math.sin(u/5*yt)*.075,[-Math.PI/2,0,0]]),[new bo(.05),"#ffe9b8",0,.26,0],[A.cyl(.012,.012,.24,4),"#3f7a62",0,.12,0]]).geometry,Qo,l)}function l0(){let t=new Ge,e=Fe(Mi(.5)).multiplyScalar(Tu),n=[];t.position.set(e.x,8.6+2.2,e.z),t.lookAt(0,8.6+2.2,0),ce.add(t),[-.75,.75].forEach(c=>{[[8.6,.13,"#e2508c"],[8.6*.93,.05,"#f0dfe6"],[8.6*.62,.07,"#5fbdb5"]].forEach(([h,u,f])=>n.push([new es(h,u,7,84),f,0,0,c]));for(let h=0;h<12;h++)n.push([A.cyl(.05,.05,8.6*2,6),"#c9c0cf",0,0,c,[0,0,h/12*Math.PI]]);for(let h=0;h<24;h++){let u=h/24*yt,f=u+yt/24,d=[Math.cos(u)*8.6*.62,Math.sin(u)*8.6*.62,c],m=[Math.cos(f)*8.6*.93,Math.sin(f)*8.6*.93,c];n.push([A.tube(h%2?[d,m]:[[Math.cos(f)*8.6*.62,Math.sin(f)*8.6*.62,c],[Math.cos(u)*8.6*.93,Math.sin(u)*8.6*.93,c]],.025,1,5),"#a79db0"])}}),n.push([A.cyl(.95,.95,1.9,28),"#e2508c",0,0,0,[Math.PI/2,0,0]],[A.ball(.6,18),"#ffd08a",0,0,.95,null,[1,1,.4]]),Nc=mn(n,hi),t.add(Nc);let s=[],r=[et.pink,et.cyan,et.cream].map(c=>new Dt(c));for(let c=0;c<72;c++){let h=c/72*yt;s.push({p:qe(Math.cos(h)*8.6,Math.sin(h)*8.6,.92),c:r[Math.floor(c/6)%3],ph:h*6,size:1.35})}for(let c=0;c<12;c++)for(let h=1;h<7;h++){let u=c/12*yt,f=8.6*h/7;s.push({p:qe(Math.cos(u)*f,Math.sin(u)*f,.92),c:r[c%2],ph:h*.9,size:.95})}let o=Iu(s,!0);o.frustumCulled=!1,Nc.add(o);let a=mn([[A.cyl(.07,.07,1.6,8),"#8b8195",0,0,0,[Math.PI/2,0,0]],...[-.5,.5].map(c=>[A.cyl(.03,.03,.95,6),"#8b8195",c,-.5,0]),[A.lathe([[.45,-.32],[.66,-.26],[.72,.1],[.72,.3],[.66,.3],[.64,.02],[0,0]],20),"#ffffff",0,-1.22,0],[A.lathe([[.82,0],[.7,.18],[.3,.42],[0,.5]],20),"#d9ccd4",0,-.42,0],[A.tor(.72,.035,26),"#ffd08a",0,-.92,0,[Math.PI/2,0,0]]]);wr=new Bn(a.geometry,hi,12);for(let c=0;c<12;c++)wr.setColorAt(c,new Dt(["#e2508c","#5fbdb5","#f0dfe6","#8d6bb8"][c%4]));wr.frustumCulled=!1,t.add(wr),Nu={m:new Vt,R:8.6};let l=mn([-1,1].flatMap(c=>[-1.5,1.5].map(h=>[A.cyl(.15,.24,8.6+3,12),"#cfc6d4",c*Math.sin(.3)*(8.6+3)/2,-(8.6+3)/2*Math.cos(.3),h,[0,0,c*.3]])));t.add(l)}var Z1=[["#f3edef","#e59a4b"],["#d6c2ae","#8a5a3c"],["#ffd9a0","#c98240"],["#efe3da","#b89be6"]],K1=[["#24202c","#24202c"],["#e59a4b","#c9763a"]];function c0(){let i=[[0,0,0,1.4],[1.5,-.2,.3,1.05],[-1.5,-.25,-.2,1.1],[.6,.6,-.4,1],[-.7,.5,.5,.9],[2.6,-.45,0,.7],[-2.6,-.5,.2,.7]],t=[];for(let s=0;s<14;s++){let r=s/14*yt,o=120+s%3*30,a=5+s%3*1.5;i.forEach(([l,c,h,u])=>t.push([Vn(A.ball(1,12),l,c,h,null,[u,u*.8,u]),(f,d)=>jn("#ffffff",-.35*Ft(.6-d*.5)),Math.cos(r)*o,24+s%4*9,Math.sin(r)*o,null,a]))}Uc=mn(t,new on({vertexColors:!0,emissive:"#5a2a50",emissiveIntensity:.35})),Uc.frustumCulled=!1,ce.add(Uc),s0=[...Z1.map(s=>[s,0]),...K1.map(s=>[s,1])].map(([[s,r],o],a)=>{let l=[[A.ball(.3,18),s,0,.36,-.02,null,[1,.88,1.25]],[A.ball(.26,18),s,0,.72,.26],[A.ball(.12,14),"#fff",0,.65,.47,null,[1.1,.8,.95]],[A.ball(.04,8),"#241c28",0,.7,.58]];[-1,1].forEach(f=>{l.push([A.ball(.034,8),"#1c1620",f*.1,.78,.475]),o?l.push([A.cone(.09,.2,10),r,f*.15,.98,.24,[0,0,-f*.25],[1,1,.5]]):l.push([A.ball(.1,12),r,f*.225,.76,.22,[0,0,f*.45],[.5,1.45,.7]]),[.2,-.2].forEach(d=>l.push([A.cyl(.062,.07,.26,10),s,f*.14,.13,d]))}),l.push(o?[A.tube([[0,.42,-.34],[0,.6,-.5],[.02,.85,-.5],[.05,.98,-.42]],.045,14,8),r]:[A.tube([[0,.45,-.34],[0,.6,-.46],[0,.72,-.44]],.055,10,8),r]);let c=new Ge,h=mn(l);c.add(h),c.scale.setScalar(.6),ce.add(c);let u=na(new de(new Rn(.36,18),new fn({color:"#0d0a11",transparent:!0,opacity:.3,depthWrite:!1})),.04);return ce.remove(u),u.position.y=.06,u.scale.set(.9,1.2,1),c.add(u),{g:c,m:h,r:10.4+a%3*.4,a:a/6*yt,v:(a%2?1:-1)*(.4+a%3*.1),ph:a*1.3}});let e=Fe(Mi(.5)).multiplyScalar(an+.6);r0=[et.pink,"#6cc9c0","#ffc873","#b89be6"].map((s,r)=>{let o=mn([[A.ball(.26,18),s,0,0,0,null,[1,1.17,1]],[A.cone(.035,.06,8),s,0,-.33,0],[A.cyl(.006,.006,.7,4),"#6a5f75",0,-.68,0]],hi);return o.position.set(e.x,5+r*8,e.z),ce.add(o),{b:o,o:e,ph:r*1.7,v:.45+r%3*.12}});let n=[];for(let s=0;s<600;s++){let r=Jt(s)*yt,o=.08+Jt(s+.4)*.9,a=Math.sqrt(1-o*o);n.push(Math.cos(r)*a*420,o*420,Math.sin(r)*a*420)}Oc=new _s(new Ee().setAttribute("position",new qt(n,3)),new dr({size:2,sizeAttenuation:!1,color:et.cream,transparent:!0,fog:!1,depthWrite:!1})),ce.add(Oc),ia=new de(new Cn(90,90),new fn({transparent:!0,fog:!1,depthWrite:!1,map:me(256,256,s=>{let r=s.createRadialGradient(128,128,34,128,128,128);r.addColorStop(0,"rgba(255,240,205,.5)"),r.addColorStop(.3,"rgba(255,225,205,.14)"),r.addColorStop(1,"rgba(255,225,205,0)"),s.fillStyle=r,s.fillRect(0,0,256,256),s.fillStyle="#fff4d6",s.beginPath(),s.arc(128,128,40,0,yt),s.fill(),s.fillStyle="rgba(214,190,170,.5)",[[116,116,9],[142,126,6],[124,146,7],[146,146,4],[108,138,4]].forEach(([o,a,l])=>{s.beginPath(),s.arc(o,a,l,0,yt),s.fill()})})})),ia.position.set(-130,118,190),ia.lookAt(0,0,0),ce.add(ia)}var Du=0,n0=new Vt;function Fu(i,t){Du+=t*.14,Nc.rotation.z=Du;for(let e=0;e<12;e++){let n=e/12*yt+Du;n0.makeRotationZ(Dn?0:Math.sin(i*.9+e*1.9)*.035).setPosition(Math.cos(n)*Nu.R,Math.sin(n)*Nu.R,0),wr.setMatrixAt(e,n0)}wr.instanceMatrix.needsUpdate=!0,!Dn&&(Uc.rotation.y=i*.0016,Qn("range").group.userData.ducks(i),Qn("quotes").group.userData.fish(i),Qn("wrapped").flag.rotation.y=Math.sin(i*1.1)*.22,s0.forEach(e=>{e.a+=e.v*t/e.r;let n=Math.sign(e.v);e.g.position.set(Math.cos(e.a)*e.r,0,Math.sin(e.a)*e.r),e.g.rotation.y=Math.atan2(-Math.sin(e.a)*n,Math.cos(e.a)*n),e.m.position.y=Math.abs(Math.sin(i*4.6+e.ph))*.045,e.m.rotation.z=Math.sin(i*4.6+e.ph)*.035}),r0.forEach(e=>{e.b.position.y+=e.v*t,e.b.position.x=e.o.x+Math.sin(i*.5+e.ph)*.5+(e.b.position.y-5)*.08,e.b.rotation.z=Math.sin(i*.8+e.ph)*.08,e.b.position.y>37&&(e.b.position.y=5)}))}var J1=7,Ic=["#0a0714","#21163a","#6b2f62","#cfd0ff",1.25,"#b9b2d6","#8a4a70",2.05,1],i0=["#5f9fb0","#a5d0d3","#f3cfd6","#fff0dc",2.5,"#e6eef2","#8f7488",1.9,.12],Lc=[[0,...Ic],[4.8,...Ic],[5.9,"#2b2a52","#8a5480","#ff9f9a","#ffb79a",1.6,"#c7a8cc","#6d4a60",1.7,.6],[7.5,...i0],[16,...i0],[17.7,"#3b3566","#b0567f","#ff9d7d","#ff9f7a",1.9,"#c79ab8","#6a4356",1.7,.7],[19,...Ic],[24,...Ic]].map(i=>i.map(t=>typeof t=="string"?new Dt(t):t)),Bc=document.createElement("canvas");Bc.width=4;Bc.height=256;var Ou=new xs(Bc);Ou.colorSpace=en;ce.background=Ou;var h0=null,Uu=-9;window.setFairHour=i=>{h0=i,Uu=-9};function Bu(){let i=h0??(Date.now()/36e5+J1)%24;if(Math.abs(i-Uu)<.02)return;Uu=i;let t=0;for(;t<Lc.length-2&&Lc[t+1][0]<=i;)t++;let e=Lc[t],n=Lc[t+1],s=Ue(Ft((i-e[0])/(n[0]-e[0]))),r=c=>typeof e[c]=="number"?ve(e[c],n[c],s):e[c].clone().lerp(n[c],s),o=Bc.getContext("2d"),a=o.createLinearGradient(0,0,0,256);a.addColorStop(0,"#"+r(1).getHexString()),a.addColorStop(.38,"#"+r(2).getHexString()),a.addColorStop(.72,"#"+r(3).getHexString()),o.fillStyle=a,o.fillRect(0,0,4,256),Ou.needsUpdate=!0,ci.color.copy(r(4)),ci.intensity=r(5),Jo.color.copy(r(6)),Jo.groundColor.copy(r(7)),Jo.intensity=r(8);let l=r(9);Cu.value=l,Tr.material.opacity=l*.55,Tr.visible=l>.05,ce.fog.color.copy(r(3)).lerp(r(2),.55),Oc.material.opacity=Ft(l*1.6-.7),Oc.visible=ia.visible=l>.65}var Fc=[];window.fairBalloon=i=>{let t=Qn("balloon"),e=mn([[A.ball(.44,20),i,0,0,0,null,[1,1.17,1]],[A.cone(.06,.1,8),i,0,-.55,0]],hi);e.position.copy(Fe(t.a).multiplyScalar(an-1)).setY(2.4),ce.add(e),Fc.push({b:e,t:0})};var u0=i=>{for(let t=Fc.length-1;t>=0;t--){let e=Fc[t];e.t+=i,e.b.position.y+=(.9+e.t*.3)*i,e.b.position.x+=Math.sin(e.t*1.2)*.4*i,e.b.position.y>40&&(ce.remove(e.b),e.b.geometry.dispose(),Fc.splice(t,1))}};var N0=()=>{},ga=null,Ju=[],rM=i=>i*i*i*(i*(i*6-15)+10),kc=(i,t,e)=>i+(((t-i+Math.PI*3)%yt+yt)%yt-Math.PI)*e,wn=[],ku=40,sn=innerWidth,gn=innerHeight,Bs=0,Lr=1,S0=He("#tour"),oM=He("#stage");function Wu(){sn=innerWidth,gn=innerHeight,Bs=S0.getBoundingClientRect().top+scrollY,Lr=Math.max(1,S0.offsetHeight-oM.offsetHeight);let i=sn/gn,t=i<.9,e=an-Nn-1.3,n=2.8/(e*Ft((sn/2-396)/(sn/2),.3,.8))/i;ku=t?58:Ft(Ho.radToDeg(Math.atan(n))*2,45,51);let s=15,r=t?25/i:Math.max(22.5,39/i),o=r/Math.tan(Ho.degToRad(s/2)),a=33*Math.PI/180,l=t?0:-r*i*.13,c=qe(l+1,t?6:7.4,-2);wn=[{p:c.clone().add(qe(0,Math.sin(a)*o,Math.cos(a)*o)),t:c,fov:s}],vi.forEach(f=>{let d=Fe(f.a);wn.push({p:d.clone().multiplyScalar(an-e).setY(t?2.2:1.75),t:d.clone().multiplyScalar(an).setY(t?1:2.3),a:f.a,r:an-e,fov:ku})});let h=Fe(Si),u=t?13.4:12.4;wn.push({p:h.clone().multiplyScalar(u).setY(t?2.4:1.8),t:qe(0,t?2.6:3.3,0),a:Si,r:u,fov:ku})}var _n=qe(0,0,0),ca=qe(0,0,0),ki=40,U0=(i,t,e)=>pe.position.set(_n.x+Math.sin(t)*Math.cos(e)*i,_n.y+Math.sin(e)*i,_n.z+Math.cos(t)*Math.cos(e)*i),Hc=(i,t)=>{ca.subVectors(i,t);let e=ca.length();return[e,Math.atan2(ca.x,ca.z),Math.asin(ca.y/e)]},aM=(i,t)=>{_n.set(pe.position.x+Math.cos(i)*Math.cos(t)*9,pe.position.y+Math.sin(t)*9,pe.position.z+Math.sin(i)*Math.cos(t)*9)};function F0(i){let t=Ft(Math.floor(i),0,wn.length-2),e=Ft(i-t),n=wn[t],s=wn[t+1];if(t)if(t===wn.length-2){let r=kc(n.a,s.a,Ue(Ft(e*1.1))),o=ve(n.r,s.r,e);pe.position.set(Math.cos(r)*o,ve(n.p.y,s.p.y,e),Math.sin(r)*o);let a=n.a,l=Math.atan2(n.t.y-n.p.y,an-n.r),c=Math.atan2(s.t.y-s.p.y,s.r),h=s.a+Math.PI;aM(a+((h-a)%yt+yt)%yt*Ue(Ft((e-.12)/.88)),ve(l,c,e)),ki=ve(n.fov,s.fov,e)}else{let r=kc(n.a,s.a,e);pe.position.set(Math.cos(r)*n.r,ve(n.p.y,s.p.y,e),Math.sin(r)*n.r),_n.set(Math.cos(r)*an,ve(n.t.y,s.t.y,e),Math.sin(r)*an),ki=ve(n.fov,s.fov,e)}else{let[r,o,a]=Hc(n.p,n.t),[l,c,h]=Hc(s.p,s.t),u=e,f=r*Math.pow(l/r,u);_n.lerpVectors(n.t,s.t,Ue(Ft(u*1.5)));let d=Math.log(f/l)/Math.log(r/l),m=Ue(Ft((f-l)/1.5))*Ue(Ft((46-f)/26));U0(f,kc(o,c,u)+m*Math.min(.78,Math.atan(7.4/Math.max(4,f-6))),ve(h,a,Math.pow(d,.42))),ki=ve(n.fov,s.fov,Ue(Ft(u*1.12)))}}var ha=.75,b0=.13,O0=()=>wn.length-1+ha,B0=i=>i?i+ha:0,lM=i=>{let t=Ft((i-Bs)/Lr)*O0(),e=t<1+ha?0:Math.min(wn.length-2,Math.floor(t-ha)),n=e?1:1+ha,s=Ft(((t-B0(e))/n-b0/n)/(1-2*b0/n));return e+Ue(s)},z0=i=>Bs+Lr*B0(i)/O0(),$e=Dn?null:new vd({autoRaf:!1,lerp:.11,wheelMultiplier:1,touchMultiplier:1,smoothWheel:!0,prevent:i=>!!i.closest?.(".room,#wr,#prize,dialog,.yd-panel")});window.lenis=$e;var $u=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,En=0,ze=null,Ye=null,Pr=null,Cr=0,Tn=null,Ir=!1,di=0,k0=(i,t=1)=>{$e?$e.scrollTo(i,{duration:Ft(.9+t*.45,1.1,3),easing:$u,lock:!0}):scrollTo({top:i,behavior:"auto"})},xa=i=>{Tn||k0(z0(i),Math.abs(i-En))};window.scrollToStop=xa;var Xu=1,ua=!1,H0=0,Gc=!1,Qu=()=>{H0=performance.now(),Gc=!0,ua&&(ua=!1)};addEventListener("wheel",Qu,{passive:!0});addEventListener("touchend",Qu,{passive:!0});addEventListener("keydown",i=>{/Arrow|Page|Space/.test(i.code)&&Qu()});$e?.on("scroll",i=>{i.direction&&(Xu=i.direction)});function cM(i){if(!$e||!Gc||ua||ze||Tn||i-H0<140||Math.abs($e.velocity)>6)return;Gc=!1;let t=$e.animatedScroll;if(t<=Bs||t>=Bs+Lr)return;let e=Math.round(En);if(Math.abs(En-e)<.004)return;let s=Xu>0?Math.floor(En):Math.ceil(En),r=Ft(Math.abs(En-s)>.12?s+Xu:s,0,wn.length-1);ua=!0,$e.scrollTo(z0(r)+(r&&r<wn.length-1,0),{duration:Ft(.7+Math.abs(r-En)*.9,.8,1.7),easing:o=>1-Math.pow(1-o,3),onComplete:()=>{ua=!1}})}var E0=[...document.querySelectorAll(".stop")],hM=He("#intro"),G0=[...document.querySelectorAll("#ringmap button[data-i]")],Vc=[...document.querySelectorAll(".mm-st")],w0=He("#mm-you"),uM=He("#mm-you .mm-head"),QE=He(".mm"),da=He("#mm-stamps"),fa=He("#mm-tag"),dM=He("#mm-tag b"),fM=He("#mm-tag small"),Fs=He("#mm-home"),Wc=0,T0=0,qu=-1,Xc=(i,t,e,n)=>{clearTimeout(Wc),dM.textContent=i,fM.textContent=t||"",fa.style.top=Ft(e,8,92)+"%",fa.classList.add("on"),n&&(Wc=setTimeout(()=>fa.classList.remove("on"),n))},_a=i=>{clearTimeout(Wc),i===!0?fa.classList.remove("on"):Wc=setTimeout(()=>fa.classList.remove("on"),90)},zi=new Set,Yu=null;try{zi=new Set(JSON.parse(localStorage.getItem("pupStamps")||"[]"))}catch{}function V0(){Vc.forEach(i=>i.classList.toggle("stamped",zi.has($n[+i.dataset.st-1].id))),da.textContent=`${zi.size}/${$n.length}`,da.setAttribute("aria-label",`${zi.size} of ${$n.length} stalls stamped`)}V0();function pM(){let i=Yu;if(Yu=null,!(!i||zi.has(i))){zi.add(i);try{localStorage.setItem("pupStamps",JSON.stringify([...zi]))}catch{}V0(),da.classList.remove("pop"),da.offsetWidth,da.classList.add("pop"),window.pupSound?.("coin"),zi.size===$n.length&&setTimeout(()=>{Xc("Every stall visited","",50,2800),window.pupSound?.("win","SSR")},600)}}G0.forEach(i=>{let t=Vc.find(r=>r.dataset.st===i.dataset.i),e=$n[+i.dataset.i-1].id,n=()=>{performance.now()<T0||(t?.classList.add("hot"),Xc(i.dataset.name,zi.has(e)?"Stamped":"",parseFloat(i.style.top)))},s=()=>{t?.classList.remove("hot"),_a()};i.addEventListener("pointerenter",n),i.addEventListener("focus",()=>{i.matches(":focus-visible")&&n()}),i.addEventListener("pointerleave",s),i.addEventListener("blur",s),i.addEventListener("click",()=>{T0=performance.now()+1500,Vc.forEach(r=>r.classList.remove("hot")),_a(!0),window.pupSound?.("tick"),xa(+i.dataset.i)})});function W0(i){if(i===qu)return;qu=i,E0.forEach(e=>e.classList.toggle("on",+e.dataset.i===i)),G0.forEach(e=>e.classList.toggle("on",+e.dataset.i===i)),Vc.forEach(e=>e.classList.toggle("on",+e.dataset.st===i)),hM.classList.toggle("on",i===0),document.body.classList.toggle("at-stop",i>0);let t=E0.find(e=>+e.dataset.i===i);t&&document.documentElement.style.setProperty("--card",t.offsetHeight+"px")}document.querySelectorAll("[data-next]").forEach(i=>i.addEventListener("click",()=>{window.pupSound?.("step",1),xa(+i.dataset.next)}));document.querySelectorAll("[data-prev]").forEach(i=>i.addEventListener("click",()=>{window.pupSound?.("step",0),xa(+i.dataset.prev)}));var mM={arcade:[1.3,1.45,-2],cinema:[1.3,1.45,-2],wrapped:[1.1,1.5,-3],balloon:[3.1,2,0],floss:[3.1,2,0],range:[3.3,2,-1],quotes:[4.1,1.9,2.4,.6],stats:[2.6,3.1,0],looks:[3.1,2,0]},gM=i=>{let t=Qn(i),[e,n,s,r]=mM[i],o=i==="wrapped"?l=>Nn+l:l=>Cs-l,a=Fe(t.a);return{p:a.clone().multiplyScalar(o(e)).setY(n),t:a.clone().multiplyScalar(o(s)).setY(r??n)}},A0={arcade:["#2a1230","#ff5c9f"],balloon:["#123236","#81d8d0"],range:["#3a1430","#ffd08a"],floss:["#451a3a","#ff8fbf"],quotes:["#0f2c31","#f3a26b"],looks:["#4a123a","#ff5c9f"],stats:["#1f1838","#ffd08a"],cinema:["#221436","#b89be6"],wrapped:["#3f1233","#ffd08a"]},X0=()=>({color:A0[ze][0],edge:A0[ze][1]}),q0=()=>new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),Os=!1,qc=i=>Math.max(0,$n.findIndex(t=>t.id===i));function _M(){let i=He("#room-"+ze);i.scrollTop=0,i.setAttribute("aria-hidden","false"),[...i.querySelectorAll(".ri > *")].forEach((t,e)=>t.style.setProperty("--i",Math.min(e,6))),i.classList.add("on","show"),i.style.opacity=1,window.onRoom?.(ze),setTimeout(()=>i.querySelector(".leave")?.focus?.({preventScroll:!0}),450)}function ju(i){if(!(ze||Ye||Os||Tn||Ir||di>0||i==="pets"&&!ga)){if(ze=Yu=i,$e?.stop(),document.body.classList.add("in-room"),window.pupSound?.("enter",qc(i)),i==="pets"){document.body.classList.add("yard-go"),Ir=!0;return}Pr=gM(i),Ye={on:1,t0:performance.now(),dur:Dn?1:900,opened:!1},Os=!0}}function td(){if(ze==="pets"){if(!Ir)return;Ir=!1,He("#yard").setAttribute("aria-hidden","true"),document.body.classList.remove("in-yard"),window.pupSound?.("exit",qc("pets"));return}if(!ze||Ye||Os||!Pr)return;let i=He("#room-"+ze),t=X0();Os=!0,window.pupSound?.("exit",qc(ze)),window.PupDots.cover({...t,ms:380,inward:!0}).then(async()=>{window.onRoomLeave?.(ze),i.classList.remove("on","show"),i.style.opacity="",i.setAttribute("aria-hidden","true"),Ye={on:-1,t0:performance.now(),dur:Dn?1:900},await q0(),Ye&&(Ye.t0=performance.now()),Os=!1,window.PupDots.uncover({ms:480})})}function Y0(){ze=null,Pr=null,document.body.classList.remove("in-room"),$e?.start(),setTimeout(pM,300)}function xM(i){let t=$u(i);pe.position.lerp(Pr.p,t),_n.lerp(Pr.t,Ue(i))}window.enterStall=ju;window.leaveRoom=td;var R0=qe(0,0,0),C0=qe(0,0,0);function yM(i){let t=di;if(di=Ft(di+(Ir?i:-i)/(Dn?.01:.95)),!di&&!t)return[0,0];let e=rM(di),n=sn/gn>=.9;return ga(0,n?2.7:2.9,n?7:11,R0),ga(0,n?1.9:1.7,0,C0),pe.position.lerp(R0,e),_n.lerp(C0,e),ki=ve(ki,n?40:58,e),di===1&&t<1&&(document.body.classList.add("in-yard"),He("#yard").setAttribute("aria-hidden","false"),window.onRoom?.("pets"),He("#yard .leave").focus?.({preventScroll:!0})),di===0&&t>0&&(document.body.classList.remove("yard-go"),window.onRoomLeave?.("pets"),Y0()),n?[-.17*e,0]:[0,.21*e]}function vM(){if(Dn)return;let i=document.createElement("div");i.className="ups",i.setAttribute("aria-hidden","true");let t=["#ff5c9f","#81d8d0","#f3edef","#ffd08a","#b89be6"],e=sn<640?7:11,n=e;for(let s=0;s<e;s++){let r=s%3===0,o=(r?150:86)*(sn<640?.62:1)*(.85+Math.random()*.3),a=(s+.5)/e*100+(Math.random()-.5)*8,l=t[s%5],c=document.createElement("i");c.style.cssText=`left:${a}%;width:${o}px;margin-left:${-o/2}px`,c.innerHTML=`<svg viewBox="0 0 100 260"><path d="M50 118q10 44 -3 74t4 66" fill="none" stroke="#f3edef" stroke-opacity=".55" stroke-width="2"/><ellipse cx="50" cy="56" rx="46" ry="54" fill="${l}"/><path d="M42 120l8 -12l8 12z" fill="${l}"/><path d="M50 110A46 54 0 0 0 96 56a60 60 0 0 1 -46 54z" fill="#0d0a11" opacity=".16"/><ellipse cx="33" cy="34" rx="8" ry="14" fill="#fff" opacity=".6" transform="rotate(24 33 34)"/></svg>`,i.append(c);let h=(Math.random()-.5)*60;c.animate([{transform:`translate3d(0,0,0) rotate(${-h/10}deg)`},{transform:`translate3d(${h}px,${-(gn+o*2.8)}px,0) rotate(${h/8}deg)`}],{duration:(r?1250:1750)+Math.random()*250,delay:Math.random()*420,easing:"cubic-bezier(.4,.1,.7,1)",fill:"both"}).onfinish=()=>{--n||i.remove()}}document.body.append(i)}window.goTop=()=>{if(Tn||ze||Ye||Os)return;if(!$e){scrollTo({top:0,behavior:"auto"});return}let i=Bs+Lr,t=$e.animatedScroll;_a(!0);let e=()=>{if(En<.6){k0(0,1.6);return}Tn={t0:0,from:Hc(pe.position,_n),L:_n.clone(),fov:ki},$e.scrollTo(0,{immediate:!0,force:!0}),$e.stop(),Gc=!1,W0(-1),document.body.classList.add("lifting"),vM(),window.pupSound?.("rise")};t>i+4?$e.scrollTo(i,{duration:Ft((t-i)/gn*.6,.4,1),easing:$u,lock:!0,onComplete:()=>requestAnimationFrame(e)}):e()};function MM(i){let t=Tn;t.t0||(t.t0=i);let e=Ft((i-t.t0)/2e3),n=Ue(Ft((e-.06)/.94)),[s,r,o]=t.from,[a,l,c]=Hc(wn[0].p,wn[0].t);_n.lerpVectors(t.L,wn[0].t,Ue(n));let h=s*Math.pow(a/s,n);U0(h,kc(r,l,Ue(Ft(n*1.35)))+.55*Math.sin(Math.PI*n)*(1-n),ve(o,c+.42*(1-Ue(Ft(n*1.6))),Ue(Ft(e/.34)))),ki=ve(t.fov,wn[0].fov,Ue(n)),e>=1&&(Tn=null,document.body.classList.remove("lifting"),$e.start(),window.pupSound?.("land"))}Fs&&(Fs.addEventListener("click",()=>window.goTop()),Fs.addEventListener("pointerenter",()=>{Tn||Xc("Back to the top","",8)}),Fs.addEventListener("pointerleave",_a),Fs.addEventListener("focus",()=>{Fs.matches(":focus-visible")&&!Tn&&Xc("Back to the top","",8)}),Fs.addEventListener("blur",_a));var SM=i=>i.target.closest?.("input,textarea,[contenteditable]");addEventListener("keydown",i=>{i.key==="Home"&&!ze&&!He("dialog[open]")&&!SM(i)&&(i.preventDefault(),window.goTop()),i.key==="Escape"&&ze&&!He("dialog[open]")&&!He("#prize")?.classList.contains("on")&&!He("#wr")?.classList.contains("on")&&td()});document.querySelectorAll("[data-enter]").forEach(i=>i.addEventListener("click",()=>ju(i.dataset.enter)));document.querySelectorAll(".room .leave,#yard .leave").forEach(i=>i.addEventListener("click",td));var P0=new Io,I0=new it,ed=[],Yc=(i,t)=>(I0.set(i.clientX/sn*2-1,-(i.clientY/gn)*2+1),P0.setFromCamera(I0,pe),P0.intersectObjects(t,!1)[0]?.object.userData||null);function bM(){$n.forEach(i=>{let t=i.id==="wrapped",e=new de(t?new Qi(3,Nn+.4,6,12):new Zn(i.id==="pets"?7:5.6,4.8,4));e.position.set(0,t?3:2.4,0),e.visible=!1,e.userData.stall=i.id,i.group.add(e),e.updateMatrixWorld(!0),ed.push(e)})}var ui=null,Zu=null;Oi.addEventListener("pointerdown",i=>{if(di<1||!Ir)return;let t=Yc(i,Ju);t?.pet?(ui={x:i.clientX,y:i.clientY,d:0},he.hand=i.clientX/sn*2-1,Oi.setPointerCapture(i.pointerId),window.onPet?.(t.pet,!0)):t?.wall&&(i.preventDefault(),window.location.href="messages.html")});Oi.addEventListener("pointermove",i=>{Zu=i});for(let i of["pointerup","pointercancel"])Oi.addEventListener(i,()=>{ui=null});Oi.addEventListener("click",i=>{if(ze||Ye||Tn)return;let t=Yc(i,ed)?.stall;if(!t)return;let e=$n.findIndex(n=>n.id===t)+1;e===qu?ju(t):(window.pupSound?.("step",1),xa(e))});function EM(){let i=Zu;if(i)if(Zu=null,di===1){he.look=Ft(i.clientX/sn*2.6-.9,-1,1),he.lookY=Ft(.9-i.clientY/gn*2,-1,1),he.hand=ui?i.clientX/sn*2-1:0;let t=Yc(i,Ju);Oi.style.cursor=t?.pet?"grab":t?.wall?"pointer":"",ui&&t?.pet&&(ui.d+=Math.hypot(i.clientX-ui.x,i.clientY-ui.y),ui.x=i.clientX,ui.y=i.clientY,ui.d>55&&(ui.d=0,window.onPet?.(t.pet,!1)))}else i.pointerType==="mouse"&&!ze&&(Oi.style.cursor=!Tn&&Yc(i,ed)?"pointer":"")}var pa=Math.min(devicePixelRatio||1,1.5),Hu=0,zc=0,Ku=0,L0=!1,D0="";function ma(){bi.setPixelRatio(pa),bi.setSize(sn,gn,!1),Pu.forEach(i=>{i.uniforms.H.value=gn*pa/2})}function wM(i){if(i>200||(zc++,Hu+=i,zc<50))return;let t=Hu/zc;zc=Hu=0,t>21&&pa>.75&&(pa=Math.max(.75,pa*.82),ma())}addEventListener("resize",()=>{let i=sn,t=gn;Wu(),(i!==sn||Math.abs(t-gn)>1)&&ma()});function Z0(i){requestAnimationFrame(Z0);let t=i-Ku,e=Math.min(.05,Math.max(0,t/1e3));Ku=i,he.T+=e,$o.value=Dn?0:he.T,he.room=ze,$e?.raf(i),cM(i);let n=$e?$e.animatedScroll:scrollY;if(En=lM(n),n>Bs+Lr+gn&&!ze&&!Tn)return;Tn?MM(i):F0(En);let[s,r]=ga?yM(Math.min(.25,Math.max(0,t/1e3))):[0,0];if(Ye){let f=Ft((i-Ye.t0)/Ye.dur);Cr=Ye.on>0?f:1-f,Ye.on>0&&!Ye.opened&&f>.34&&(Ye.opened=!0,window.PupDots.cover(X0()).then(async()=>{Cr=1,Ye=null,_M(),await q0(),window.pupSound?.("arrive",qc(ze)),await window.PupDots.uncover({ms:500}),Os=!1})),Ye.on<0&&f>=1&&(Ye=null,Cr=0,Y0())}if(Cr>0&&Pr&&xM(Cr),pe.lookAt(_n),pe.fov=ki,pe.aspect=sn/gn,s||r?pe.setViewOffset(sn,gn,-s*sn,r*gn,sn,gn):pe.view?.enabled&&pe.clearViewOffset(),pe.updateProjectionMatrix(),!Tn){let f=Math.round(En);W0(Math.abs(En-f)<.1?f:-1)}let o=!Tn&&!ze&&!Ye&&En>.6;o!==L0&&(L0=o,document.body.classList.toggle("can-home",o));let a=pe.position.x*2.088,l=pe.position.z*2.088,c=Math.hypot(a,l);c>44&&(a*=44/c,l*=44/c);let h=Math.atan2(_n.z-pe.position.z,_n.x-pe.position.x)*180/Math.PI,u=`translate(${a.toFixed(1)} ${l.toFixed(1)})|rotate(${h.toFixed(0)})`;if(u!==D0){D0=u;let[f,d]=u.split("|");w0.setAttribute("transform",f),uM.setAttribute("transform",d),w0.classList.toggle("sky",pe.position.y>12)}ze&&!Ye&&Cr>=1||(ce.fog.near=Math.max(50,pe.position.distanceTo(_n)*1.12),ce.fog.far=ce.fog.near+150,EM(),Fu(he.T,e),Bu(),u0(e),(En>5.5||di>0||En<.9)&&N0(e),bi.render(ce,pe),document.hidden||wM(t))}var Gu=.08,Vu=()=>(Gu=Math.min(.9,Gu+.06),window.pupLoad?.(Gu),new Promise(i=>setTimeout(i)));(async()=>{$n.forEach(n=>{n.a=n.id==="wrapped"?Si:-Math.PI/2+n.at*yt/5}),Wu(),ma(),F0(0);let i=Promise.all(['800 40px "Grenze Gotisch"','600 40px "Grenze Gotisch"',"700 20px Barlow"].map(n=>document.fonts.load(n))).catch(()=>{}),t=!1;o0(),await Promise.race([i,new Promise(n=>setTimeout(()=>{t=!0,n()},700))]),await e0(Vu),Xp(),Yp(),bM(),ma(),await Vu(),a0(),l0(),c0(),await Vu(),pe.lookAt(_n),pe.fov=ki,pe.updateProjectionMatrix(),Bu(),Fu(0,.001),ma(),bi.shadowMap.autoUpdate=!1,bi.shadowMap.needsUpdate=!0;try{await bi.compileAsync(ce,pe)}catch{}window.pupLoad?.(.95),Wu(),requestAnimationFrame(n=>{Ku=n,Z0(n),document.body.classList.add("ready"),window.pupLoad?.(1)}),await new Promise(n=>setTimeout(n,60));let e=await Promise.resolve().then(()=>(M0(),v0));e.stepPets(.016),N0=e.stepPets,ga=e.yardAt,Ju=[...e.petHits,Qn("pets").group.userData.wallHit],t&&i.then(()=>Au.forEach(n=>n.userData.repaint()))})();})();
