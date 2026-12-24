// Renders public/voyage/flare.mp4: light through a slowly turning crystal, thrown out
// of focus onto a lens. Usage: node scripts/flare.mjs out.mp4 (needs ffmpeg).
import {Worker,isMainThread,parentPort,workerData} from 'worker_threads';import {spawn} from 'child_process';import os from 'os';
const W=1280,H=720,FPS=24,SEC=24,F=FPS*SEC,TAU=Math.PI*2;
let seed=11;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},rr=(a,b)=>a+(b-a)*R();
const COOL=[[.55,.78,1],[.35,.62,1],[.8,.92,1],[.22,.45,1]],WARM=[[1,.62,.28],[1,.78,.52],[1,.48,.16]];
const pick=a=>a[(R()*a.length)|0];
// Facets come in groups, because one light shows up in many faces of the crystal at once.
const groups=[{x:.10,y:.30,d:-.9,w:.55},{x:.90,y:.62,d:2.3,w:.25},{x:.72,y:.08,d:1.2,w:.1},{x:.24,y:.93,d:.5,w:.5},{x:.97,y:.2,d:2.8,w:.7},{x:.52,y:.98,d:-1.5,w:.15}];
const shards=[];
const facet=()=>{if(R()<.62){const a=rr(.04,.22),b=rr(.7,1),k=rr(-.3,.3);return[[-1,-a],[1,-b+k*.3],[rr(.75,1),b],[-1,a]]}const k=rr(-.35,.35);return[[-1,-1+Math.max(0,k)],[1-Math.abs(k)*.3,-1],[1,1-Math.max(0,-k)],[-1+Math.abs(k)*.3,1]]};
const add=(count,o)=>{for(let i=0;i<count;i++){const g=groups[i%groups.length];shards.push({x:g.x+rr(-1,1)*o.spread,y:g.y+rr(-1,1)*o.spread*1.3,g,th:g.d+rr(-.24,.24)+(R()<.2?Math.PI:0),L:rr(...o.L),B:rr(...o.B),soft:rr(...o.soft),disp:rr(...o.disp),n:R()<.8?1:2,ph:rr(0,TAU),sharp:rr(...o.sharp),I:rr(...o.I),col:R()<g.w?pick(WARM):pick(COOL),poly:facet(),mv:rr(...o.mv),lean:rr(-.35,.35),lines:rr(2,6),lp:rr(0,TAU),fade:rr(.5,1.15)})}};
add(16,{spread:.17,L:[210,400],B:[70,150],soft:[55,110],disp:[30,60],sharp:[1.2,2.6],I:[.28,.55],mv:[60,130]});
add(36,{spread:.20,L:[90,230],B:[16,46],soft:[14,34],disp:[16,34],sharp:[2.4,6],I:[.9,2.1],mv:[60,150]});
add(18,{spread:.27,L:[34,90],B:[6,15],soft:[5,11],disp:[7,15],sharp:[7,18],I:[1.3,2.8],mv:[60,170]});
const SPEC=[[-1,1,.02,.0],[-.6,1,.42,.0],[-.2,.55,.85,.08],[.2,.05,.9,.55],[.6,.0,.42,1],[1,.34,.05,1]],SR=2.94,SG=2.66,SB=2.63;
const glows=[...Array(9)].map((_,i)=>({x:rr(.02,.98),y:rr(.05,.95),s:rr(150,330),ax:rr(.04,.12),ay:rr(.04,.12),ph:rr(0,TAU),I:rr(.05,.13),col:i<2?[1,.5,.2]:pick([[.03,.16,.95],[.05,.3,.95],[.12,.5,1]])}));
const ss=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
export function render(f){const t=f/F*TAU,b=new Float32Array(W*H*3);
 for(const g of glows){const cx=(g.x+g.ax*Math.sin(t+g.ph))*W,cy=(g.y+g.ay*Math.cos(t+g.ph*1.7))*H,I=g.I*(.75+.25*Math.sin(t+g.ph*2.3)),k=1/(2*g.s*g.s),m=g.s*3;
  const x0=Math.max(0,cx-m|0),x1=Math.min(W,cx+m|0),y0=Math.max(0,cy-m|0),y1=Math.min(H,cy+m|0);
  for(let y=y0;y<y1;y++){const ey=Math.exp(-(y-cy)*(y-cy)*k)*I;for(let x=x0;x<x1;x++){const e=ey*Math.exp(-(x-cx)*(x-cx)*k),i=(y*W+x)*3;b[i]+=e*g.col[0];b[i+1]+=e*g.col[1];b[i+2]+=e*g.col[2]}}}
 for(const s of shards){const flash=Math.pow(.5+.5*Math.cos(s.n*t+s.ph),s.sharp),I=s.I*flash;if(I<.006)continue;
  const go=Math.sin(s.n*t+s.ph),dir=s.g.d+Math.PI/2,cx=s.x*W+Math.cos(dir)*go*s.mv,cy=s.y*H+Math.sin(dir)*go*s.mv*.8;
  const th=s.th+s.lean*go,c=Math.cos(th),n=Math.sin(th),face=.22+.78*Math.pow(flash,.35),L=s.L,B=s.B*face,P=s.poly;
  // edges of the facet, as inward normals in its own space
  const E=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],ax=p[0]*L,ay=p[1]*B,bx=q[0]*L,by=q[1]*B,l=Math.hypot(bx-ax,by-ay);E.push([-(by-ay)/l,(bx-ax)/l,((by-ay)*ax-(bx-ax)*ay)/l])}
  const m=L+s.disp+4,x0=Math.max(0,cx-m|0),x1=Math.min(W,cx+m|0),y0=Math.max(0,cy-m|0),y1=Math.min(H,cy+m|0),sf=1/Math.min(s.soft,B*.95+2);
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const dx=x-cx,dy=y-cy,u=dx*c+dy*n,v=-dx*n+dy*c;if(Math.abs(v)>B+s.disp||Math.abs(u)>L+s.disp)continue;let r0=0,g0=0,b0=0;
   for(let j=0;j<6;j++){const S=SPEC[j],vv=v+S[0]*s.disp*.62,uu=u+S[0]*s.disp*.3;let e=1;for(let k=0;k<E.length;k++){const d=(E[k][0]*uu+E[k][1]*vv+E[k][2])*sf;if(d<=0){e=0;break}if(d<1)e*=d*d*(3-2*d)}if(e>0){r0+=e*S[1];g0+=e*S[2];b0+=e*S[3]}}
   if(r0+g0+b0===0)continue;const q=.5+.5*u/L,inner=Math.pow(Math.max(0,1-q*s.fade),1.5)*Math.min(1,q*7+.15)*(.82+.18*Math.sin(v/B*s.lines+u/L*1.5+s.lp+t))*1.35,A=I*inner,i=(y*W+x)*3;
   b[i]+=A*r0/SR*(s.col[0]*.75+.25);b[i+1]+=A*g0/SG*(s.col[1]*.75+.25);b[i+2]+=A*b0/SB*(s.col[2]*.75+.25)}}
 // bloom: a quarter-size copy, blurred and added back; a little of it smeared sideways, as anamorphic glass does
 const w4=W>>2,h4=H>>2,q=new Float32Array(w4*h4*3);for(let y=0;y<h4;y++)for(let x=0;x<w4;x++)for(let k=0;k<3;k++){let v=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++)v+=b[((y*4+j)*W+x*4+i)*3+k];q[(y*w4+x)*3+k]=v/16}
 const box=(src,rx,ry)=>{let a=src;if(rx){const o=new Float32Array(a.length);for(let y=0;y<h4;y++)for(let k=0;k<3;k++){let s=0;for(let x=-rx;x<=rx;x++)s+=a[(y*w4+Math.min(w4-1,Math.max(0,x)))*3+k];for(let x=0;x<w4;x++){o[(y*w4+x)*3+k]=s/(2*rx+1);s+=a[(y*w4+Math.min(w4-1,x+rx+1))*3+k]-a[(y*w4+Math.max(0,x-rx))*3+k]}}a=o}
  if(ry){const o=new Float32Array(a.length);for(let x=0;x<w4;x++)for(let k=0;k<3;k++){let s=0;for(let y=-ry;y<=ry;y++)s+=a[(Math.min(h4-1,Math.max(0,y))*w4+x)*3+k];for(let y=0;y<h4;y++){o[(y*w4+x)*3+k]=s/(2*ry+1);s+=a[(Math.min(h4-1,y+ry+1)*w4+x)*3+k]-a[(Math.max(0,y-ry)*w4+x)*3+k]}}a=o}return a};
 const bl=box(box(box(q,9,9),9,9),9,9),an=box(box(box(q,42,1),42,1),30,0);
 const out=Buffer.allocUnsafe(W*H*3);let nz=f*7919+1;
 for(let y=0;y<H;y++){const fy=Math.min(h4-1.001,Math.max(0,(y-1.5)/4)),yi=fy|0,gy=fy-yi;for(let x=0;x<W;x++){const fx=Math.min(w4-1.001,Math.max(0,(x-1.5)/4)),xi=fx|0,gx=fx-xi,p=(yi*w4+xi)*3,i=(y*W+x)*3;
  const X=(x/W-.5),Y=(y/H-.5),bg=Math.exp(-(X*X*3+Y*Y*3.4));nz=(nz*1103515245+12345)&0x7fffffff;const dn=(nz/0x7fffffff-.5)*1.6;
  for(let k=0;k<3;k++){const S=A=>(A[p+k]*(1-gx)+A[p+3+k]*gx)*(1-gy)+(A[p+w4*3+k]*(1-gx)+A[p+w4*3+3+k]*gx)*gy;
   const v=b[i+k]+S(bl)*.62+S(an)*[.10,.20,.36][k]+[.002,.009,.030][k]+[.002,.020,.070][k]*bg;
   out[i+k]=Math.max(0,Math.min(255,255*Math.pow(1-Math.exp(-v*1.15),.92)+dn))}}}
 return out}
if(!isMainThread){parentPort.on('message',f=>{const o=render(f);parentPort.postMessage({f,o})})}
else{const out=process.argv[2],only=process.argv[3]?.split(',').map(Number);const todo=only??[...Array(F).keys()];
 const enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',`${W}x${H}`,'-r',String(FPS),'-i','-',...(only?['-vf',`scale=800:-1,tile=2x${Math.ceil(only.length/2)}`,'-frames:v','1']:['-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p']),out],{stdio:['pipe','inherit','inherit']});
 const N=Math.max(2,os.cpus().length-2);let next=0,write=0;const done=new Map();await new Promise(res=>{for(let i=0;i<N;i++){const w=new Worker(new URL(import.meta.url));const give=()=>next<todo.length?w.postMessage(todo[next++]):w.terminate();w.on('message',({f,o})=>{done.set(f,o);while(write<todo.length&&done.has(todo[write])){enc.stdin.write(Buffer.from(done.get(todo[write])));done.delete(todo[write]);write++}if(write===todo.length)res();give()});give()}});
 enc.stdin.end();await new Promise(r=>enc.on('close',r));process.exit(0)}
