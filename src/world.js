import * as THREE from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
const V=THREE.Vector3,C=h=>new THREE.Color(h),PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const R=6;
function rnd(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
function dune(x,y,z){let v=0,a=.5,f=.62;for(let i=0;i<4;i++){const X=x*.8+z*.6,Z=-x*.6+z*.8;x=X;z=Z;const Y=y*.8+z*.6;z=-y*.6+z*.8;y=Y;const w=Math.sin(x*f+1.7*Math.sin(y*f*.9+i))*Math.cos(z*f*1.1+1.3*Math.sin(x*f*.7+i*2));v+=a*(1-Math.abs(w)*1.6);a*=.45;f*=2.1}return cl(v*.42,0,.5)}
function height(n){const flat=ss(.985,.93,n.y);return dune(n.x*R,n.y*R,n.z*R)*(.12+.88*flat)*mix(.25,1,flat)-.05}
function sand(){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:.04});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vO;float h3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5453);}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
float fd=clamp(1.-length(vViewPosition)/22.,0.,1.);float w1=vO.x*17.+sin(vO.z*2.3+vO.x*1.1)*2.6+sin(vO.y*4.)*1.4;normal=normalize(normal+vec3(cos(w1)*.13,sin(w1*.5+vO.z*9.)*.05,cos(w1+1.)*.06)*fd);`).replace('#include <color_fragment>',`#include <color_fragment>
diffuseColor.rgb*=.93+.14*h3(floor(vO*90.));`)};return m}
const surf=(n,o=0)=>n.clone().multiplyScalar(R+height(n)+o);

function frondGeo(pairs,wide){const t=[],s=[],u=[],w=[],ix=[];let n=0;const v=(a,b,c,d)=>{t.push(a);s.push(b);u.push(c);w.push(d);return n++};
 const SEG=16;for(let i=0;i<SEG;i++){const a=v(i/SEG,0,0,-1),b=v(i/SEG,0,0,1),c=v((i+1)/SEG,0,0,-1),d=v((i+1)/SEG,0,0,1);ix.push(a,b,c,b,d,c)}
 for(let i=0;i<pairs;i++)for(const sd of[-1,1]){const T=.13+.87*(i+(sd>0?.5:0))/pairs,q=[0,.35,.7,1];let p=null;for(const U of q){const a=v(T,sd,U,-wide),b=v(T,sd,U,wide);if(p)ix.push(p[0],p[1],a,p[1],b,a);p=[a,b]}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));[['aT',t],['aS',s],['aU',u],['aW',w]].forEach(([k,a])=>g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(a),1)));g.setIndex(ix);return g}
const FV=`attribute float aT,aS,aU,aW;uniform float uE,uK,uL,uTime,uPh,uFW,uG;varying float vT,vU,vS;varying vec3 vN,vP;
void main(){float k=max(uK,.05),e=uE-k*aT;vec3 T=vec3(cos(e),sin(e),0.),N=vec3(-T.y,T.x,0.),B=vec3(0.,0.,1.);
vec3 P=vec3((sin(uE)-sin(e))/k,(cos(e)-cos(uE))/k,0.)*uL;vec3 d=normalize(B*aS*.92+T*.66+N*(.34-.95*aU));
float ll=uL*.35*pow(sin(3.1416*clamp(aT*.9+.07,0.,1.)),.65);vec3 p;
if(abs(aS)<.5){p=P+B*aW*.028*(1.-aT*.8)*min(uL,1.);vN=N;}else{p=P+d*ll*aU+T*aW*uFW*(1.-aU*aU*.94)*uL;vN=normalize(cross(d,T)*aS+N*.4);}
float sw=sin(uTime*1.25+uPh+aT*2.4)*.05+sin(uTime*2.7+uPh*3.+aT*7.+aU*2.)*.012;sw+=sin(uTime*7.5+uPh+aT*4.)*uG*.16;p.y+=sw*aT*aT*uL;p.z+=sw*1.4*aT*aT*uL;
vN=normalize(mat3(modelMatrix)*vN);vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vT=aT;vU=aU;vS=abs(aS);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FF=`uniform vec3 uA,uB,uSun;uniform float uGlow,uDawn,uDim;varying float vT,vU,vS;varying vec3 vN,vP;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);vec3 c=mix(uA,uB,smoothstep(0.,1.,vT*.65+vU*.45));
float l=.3+.55*abs(dot(n,uSun)),tr=pow(max(dot(-v,uSun),0.),3.);c*=(l+.25*max(n.y,0.))*.62;c+=uB*tr*uDawn*(.1+vU*.22);c+=uB*uGlow*(.05+vU*.22);c*=mix(.55,1.,vS*.6+.4)*mix(.62,1.,vT);c=min(c*vec3(.8,.66,.42),vec3(.74,.46,.13));
gl_FragColor=vec4(c*uDim,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;

export function makeWorld(canvas,opt={}){
 const small=matchMedia('(max-width:899px)').matches,rm=opt.still;
 const r=new THREE.WebGLRenderer({canvas,antialias:small,powerPreference:'high-performance'});r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;r.setClearColor(0x0A1A33);
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,200),world=new THREE.Group();sc.add(world);
 const sunDir=new V(0,.1,-1).normalize(),U={uSun:{value:sunDir},uDawn:{value:0},uTime:{value:0},uG:{value:0}};
 // sky
 const sky=new THREE.Mesh(new THREE.SphereGeometry(90,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{...U,uZ:{value:0},uR:{value:1}},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform vec3 uSun;uniform float uDawn,uZ,uR;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec3 v=normalize(d);float y=v.y*.5+.5;vec3 n0=vec3(.0045,.0085,.019),n1=vec3(.009,.022,.056);vec3 c=mix(n1,n0,smoothstep(.45,.85,y));
 vec3 dw=mix(vec3(.30,.135,.04),vec3(.03,.075,.18),smoothstep(-.04,.3,v.y));dw=mix(dw,vec3(.008,.02,.055),smoothstep(.18,.72,v.y));float s=max(dot(v,uSun),0.);
 float near=.25+.75*pow(s,2.);c=mix(c,dw*near+n1*.8,uDawn*(1.-uZ*.93));c+=vec3(1.,.6,.24)*(pow(s,14.)*.1+pow(s,120.)*.3*uR)*uDawn*(1.-uZ*.8);c+=vec3(1.,.86,.6)*(smoothstep(.9978,.9986,s)+pow(s,420.)*.55)*1.5*uR*min(uDawn*1.6,1.)*(1.-uZ);
 gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)*.004,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));sc.add(sky);
 {const g=new THREE.BufferGeometry(),a=[],q=rnd(11);for(let i=0;i<900;i++){const v=new V(q()*2-1,q()*1.5-.5,q()*2-1).normalize().multiplyScalar(80);a.push(v.x,v.y,v.z)}g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));var stars=new THREE.Points(g,new THREE.PointsMaterial({color:0xBFD0EC,size:small?.24:.2,transparent:true,opacity:.8,depthWrite:false}));sc.add(stars)}
 // light
 const sun=new THREE.DirectionalLight(0xFFCF8A,0);sc.add(sun);const hemi=new THREE.HemisphereLight(0x6F97DA,0x0A1A33,.7);sc.add(hemi);const key=new THREE.DirectionalLight(0xE6EEFC,.7);key.position.set(3,5,6);sc.add(key);
 // planet
 {const g=new THREE.IcosahedronGeometry(1,small?40:72),p=g.attributes.position,c=[],v=new V(),A=C('#15325E'),B=C('#7f6a3f');for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const h=height(v);const w=surf(v);p.setXYZ(i,w.x,w.y,w.z);const k=A.clone().lerp(B,ss(.1,.4,h));c.push(k.r,k.g,k.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
  g.deleteAttribute('normal');g.deleteAttribute('uv');const m=new Map(),ix=[],P=[],Cc=[];for(let i=0;i<p.count;i++){const k=p.getX(i).toFixed(3)+p.getY(i).toFixed(3)+p.getZ(i).toFixed(3);let j=m.get(k);if(j===undefined){j=P.length/3;m.set(k,j);P.push(p.getX(i),p.getY(i),p.getZ(i));Cc.push(c[i*3],c[i*3+1],c[i*3+2])}ix.push(j)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('color',new THREE.Float32BufferAttribute(Cc,3));G.setIndex(ix);G.computeVertexNormals();
  const M=new THREE.Mesh(G,sand());M.position.y=-R;world.add(M)}
 const atm=new THREE.Mesh(new THREE.SphereGeometry(R*1.09,64,48),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{...U,uO:{value:0}},vertexShader:'varying vec3 n,p;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:`uniform float uO;uniform vec3 uSun;varying vec3 n,p;void main(){vec3 v=normalize(cameraPosition-p);float f=pow(clamp(dot(-normalize(n),v)*2.4,0.,1.),2.2);float s=.35+.65*smoothstep(-.4,.9,dot(normalize(n),uSun));gl_FragColor=vec4(mix(vec3(.14,.3,.65),vec3(1.,.7,.34),s*.75)*f*s*uO,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));atm.position.y=-R;sc.add(atm);
 // plinth
 const gold=()=>new THREE.MeshStandardMaterial({color:0xD4B56A,metalness:.75,roughness:.34,emissive:0xD4B56A,emissiveIntensity:.06}),pl=new THREE.Group();world.add(pl);
 {const cv=document.createElement('canvas');cv.width=256;cv.height=128;{const c=cv.getContext('2d');c.fillStyle='#10264a';c.fillRect(0,0,256,128);c.fillStyle='#D4B56A';c.fillRect(0,6,256,5);c.fillRect(0,117,256,5);for(let i=0;i<4;i++){const x=i*64;c.fillStyle='#D4B56A';c.beginPath();c.moveTo(x,106);c.lineTo(x+32,26);c.lineTo(x+64,106);c.fill();c.fillStyle='#10264a';c.beginPath();c.moveTo(x+14,106);c.lineTo(x+32,60);c.lineTo(x+50,106);c.fill();c.fillStyle='#F2EBDA';c.beginPath();c.moveTo(x+24,106);c.lineTo(x+32,84);c.lineTo(x+40,106);c.fill();c.fillStyle='#4A7BC4';c.beginPath();c.moveTo(x-11,22);c.lineTo(x+11,22);c.lineTo(x,50);c.fill();c.beginPath();c.moveTo(x+53,22);c.lineTo(x+75,22);c.lineTo(x+64,50);c.fill()}}
  const tx=new THREE.CanvasTexture(cv);tx.wrapS=THREE.RepeatWrapping;tx.repeat.set(24,1);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const pm=new THREE.MeshStandardMaterial({color:0x12294d,roughness:.6,metalness:.25});const b=new THREE.Mesh(new THREE.CylinderGeometry(1.42,1.6,.2,120),[new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:.22,roughness:.7}),pm,pm]);b.position.y=.0;pl.add(b);for(const[a,t]of[[1.42,.016],[.52,.012]]){const o=new THREE.Mesh(new THREE.TorusGeometry(a,t,8,120),gold());o.rotation.x=PI/2;o.position.y=.103;pl.add(o)}}
 {const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d'),g=c.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(4,10,24,.75)');g.addColorStop(1,'rgba(4,10,24,0)');c.fillStyle=g;c.fillRect(0,0,128,128);var shade=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false}));shade.rotation.x=-PI/2;shade.position.y=.112;pl.add(shade)}
 const wedges=[];for(let i=0;i<5;i++){const s=new THREE.Shape(),a0=i/5*2*PI+.05,a1=(i+1)/5*2*PI-.05;s.absarc(0,0,1.3,a0,a1,false);s.absarc(0,0,.64,a1,a0,true);const holes=[];const g=new THREE.ShapeGeometry(s,30),m=new THREE.MeshBasicMaterial({color:0x1F4378});const w=new THREE.Mesh(g,m);w.rotation.x=-PI/2;w.position.y=.106;pl.add(w);wedges.push(m)}
 // palm
 const palm=new THREE.Group();palm.position.y=.09;world.add(palm);const H=2.35,bend=y=>.16*Math.sin(y/H*2.2);
 {const n=30,g=new THREE.CylinderGeometry(.135,.092,H/n*1.22,9,1),m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0xb08f55,roughness:.7,metalness:.1}),n),o=new THREE.Object3D();for(let i=0;i<n;i++){const y=(i+.5)*H/n,k=mix(1.42,.86,Math.pow(i/n,.55));o.position.set(bend(y),y,0);o.rotation.set(0,i*.7,0);o.scale.set(k,1,k);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,C(i%2?'#ffffff':'#c9bda3'))}palm.add(m)}
 const crown=new THREE.Group();crown.position.set(bend(H),H-.02,0);palm.add(crown);{const b=new THREE.Mesh(new THREE.SphereGeometry(.15,18,14),new THREE.MeshStandardMaterial({color:0x9d8350,roughness:.5,metalness:.4}));b.scale.y=1.25;crown.add(b)}
 const fg=frondGeo(small?38:58,1),E0=[.42,1.05,.7,1.32],LV=[{L:.95,k:3.15,a:'#273750',b:'#55617a',g:0},{L:1.32,k:2.45,a:'#4d3f22',b:'#93783f',g:0},{L:1.62,k:2.0,a:'#7a5f2a',b:'#D4B56A',g:.12},{L:1.86,k:1.66,a:'#a58339',b:'#F3DFA6',g:.42}],NUL={L:.34,k:.5,a:'#24457a',b:'#4A7BC4',g:.1};
 const F=[];for(let i=0;i<20;i++){const a=(i>>2),j=i%4,m=new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:FV,fragmentShader:FF,uniforms:{...U,uE:{value:1.4},uK:{value:.5},uL:{value:.05},uFW:{value:small?.0135:.0098},uPh:{value:i*1.7},uA:{value:C(NUL.a)},uB:{value:C(NUL.b)},uGlow:{value:.1},uDim:{value:1}}});const h=new THREE.Mesh(fg,m);h.frustumCulled=false;h.rotation.y=(a/5+(j+.5)/20)*2*PI;h.position.y=j*.03;crown.add(h);F.push({m:m.uniforms,e:E0[j],lv:null,L:.05,k:.5,g:.1,d:1,h,ca:C(NUL.a),cb:C(NUL.b),E:1.45})}
 const fruit=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,10,8),new THREE.MeshStandardMaterial({color:0xD98B2B,roughness:.32,metalness:.15,emissive:0x8a4a10,emissiveIntensity:.4}),150);{const o=new THREE.Object3D(),q=rnd(5);for(let i=0;i<150;i++){const c=i%5,a=c/5*2*PI+.3,t=q(),rr=.34+(q()-.5)*.17*(1.2-t);o.position.set(Math.cos(a)*rr+(q()-.5)*.13*(1.2-t),-.14-t*.5,Math.sin(a)*rr+(q()-.5)*.13*(1.2-t));o.scale.setScalar(.8+q()*.4);o.updateMatrix();fruit.setMatrixAt(i,o.matrix)}}crown.add(fruit);
 // 2030 palms spelling 2030 on the globe
 const N=2030,fo=[];{const K=small?7:9,SG=small?3:4,g=new THREE.CylinderGeometry(.02,.034,.42,4,1,true);g.translate(0,.21,0);const P=[],I=[];let n=0;for(let f=0;f<K;f++){const a=f/K*2*PI,e0=f%2?.8:.35;let x=0,y=.42;for(let q=0;q<=SG;q++){const e=e0-q*(2.1/SG),w=.075*Math.sin(PI*cl(q/SG*.85+.12)),d=.36/SG;if(q){x+=Math.cos(e)*d;y+=Math.sin(e)*d}for(const k of[-1,1])P.push(Math.cos(a)*x-Math.sin(a)*w*k,y-w*.25,Math.sin(a)*x+Math.cos(a)*w*k);if(q)I.push(n-2,n-1,n,n-1,n+1,n);n+=2}}
  const L=new THREE.BufferGeometry();L.setAttribute('position',new THREE.Float32BufferAttribute(P,3));L.setIndex(I);L.computeVertexNormals();
  var fT=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0x8a7245,roughness:.7}),N),fL=new THREE.InstancedMesh(L,new THREE.MeshStandardMaterial({color:0xE0BC66,roughness:.5,metalness:.2,side:THREE.DoubleSide,emissive:0xD4A23E,emissiveIntensity:.5}),N);fT.frustumCulled=fL.frustumCulled=false;fT.position.y=fL.position.y=-R;world.add(fT,fL);
  // digits as strokes: distance to a skeleton, so no font is needed before the scene can start
  const seg=(p,a,b)=>{const vx=b[0]-a[0],vy=b[1]-a[1],t=cl(((p[0]-a[0])*vx+(p[1]-a[1])*vy)/(vx*vx+vy*vy));return Math.hypot(p[0]-a[0]-vx*t,p[1]-a[1]-vy*t)};
  const arc=(cx,cy,r0,a0,a1,m=16,ry=r0)=>Array.from({length:m+1},(_,i)=>{const a=a0+(a1-a0)*i/m;return[cx+Math.cos(a)*r0,cy+Math.sin(a)*ry]});
  const Z=[...arc(0,.45,.42,0,PI,16,.42),...arc(0,-.45,.42,PI,2*PI,16,.42),[.42,.45]],T2=[...arc(0,.45,.42,PI*.95,-PI*.18,16),[-.42,-.87],[.46,-.87]],T3=[...arc(0,.44,.4,PI*.85,-PI*.5,16,.43),...arc(0,-.42,.44,PI*.5,-PI*.87,16,.45)],D=[[T2,-1.98],[Z,-.66],[T3,.66],[Z,1.98]];
  const ink=(x,y)=>{for(const[p,o]of D){if(Math.abs(x-o)>.75)continue;for(let i=1;i<p.length;i++)if(seg([x-o,y],p[i-1],p[i])<.145)return true}return false};
  let st=.06,pts=[];for(let k=0;k<26;k++){pts=[];let row=0;for(let y=-1.06;y<=1.06;y+=st*.866,row++)for(let x=-2.75+(row%2)*st/2;x<=2.75;x+=st)if(ink(x,y))pts.push([x,y]);if(pts.length>=N&&pts.length<N+70)break;st*=Math.sqrt(pts.length/(N+30))}
  const q=rnd(77);for(let i=pts.length-1;i>0;i--){const j=q()*(i+1)|0;[pts[i],pts[j]]=[pts[j],pts[i]]}
  for(let i=0;i<N;i++){const p=pts[i%pts.length],lo=p[0]*.335,la=p[1]*.4-.1,v=new V(Math.sin(lo)*Math.cos(la),Math.sin(la),Math.cos(lo)*Math.cos(la));fo.push({p:surf(v,-.01),q:new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),v).multiply(new THREE.Quaternion().setFromAxisAngle(new V(0,1,0),q()*6)),s:.31+q()*.09})}}
 let fNow=-1;const _m=new THREE.Matrix4(),_v=new V();const setForest=g=>{fT.visible=fL.visible=g>.0005;if(Math.abs(g-fNow)<.0004)return;const lo=Math.min(g,fNow)*N-50,hi2=Math.max(g,fNow)*N+2;fNow=g;for(let i=Math.max(0,lo|0);i<Math.min(N,hi2+1);i++){const o=fo[i],k=cl((g*(N+40)-i)/40);_v.setScalar(Math.max(k*(2-k)*o.s,.0001));_m.compose(o.p,o.q,_v);fT.setMatrixAt(i,_m);fL.setMatrixAt(i,_m)}fT.instanceMatrix.needsUpdate=fL.instanceMatrix.needsUpdate=true};for(let i=0;i<N;i++){_m.makeScale(.0001,.0001,.0001);fT.setMatrixAt(i,_m);fL.setMatrixAt(i,_m)}
 // the employee from the mark: half-dome body, round head; the head rises and becomes the sun
 const wm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,metalness:0,emissive:0xe6e9f0,emissiveIntensity:.3}),body=new THREE.Mesh(new THREE.SphereGeometry(1.12,56,28,0,2*PI,0,PI/2),wm),hm=wm.clone(),head=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),hm);body.position.y=.1;sc.add(body,head);const sunP=new V(),h0=new V();
 // gauge
 const ring=new THREE.Group(),tick=new THREE.InstancedMesh(new THREE.BoxGeometry(.03,.26,.03),new THREE.MeshBasicMaterial({toneMapped:false}),101);{const o=new THREE.Object3D();for(let i=0;i<=100;i++){const a=PI-i/100*PI;const maj=i%10==0;o.position.set(Math.cos(a)*3.35,Math.sin(a)*3.35,0);o.rotation.z=a-PI/2;o.scale.set(1,maj?1.35:.8,1);o.updateMatrix();tick.setMatrixAt(i,o.matrix);tick.setColorAt(i,C('#1F4378'))}}ring.add(tick);sc.add(ring);
 // dust
 {const g=new THREE.BufferGeometry(),a=[],q=rnd(3);for(let i=0;i<150;i++)a.push((q()-.5)*9,q()*5,(q()-.5)*6);g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));var dust=new THREE.Points(g,new THREE.PointsMaterial({color:0xE8C98A,size:.03,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));sc.add(dust)}
 const bu={uT:{value:0},uO:{value:0}};{const P=[],A=[],K=[];for(let i=0;i<9;i++){const k=Math.ceil(i/2),sd=i%2?1:-1,ox=-k*.62-(i%3)*.08,oy=-k*.1+Math.sin(i*2.1)*.12,oz=k*.5*sd;for(const w of[-1,1])for(const v of[[.13,0,0],[-.1,0,0],[-.05,0,w*.4],[-.05,0,w*.4],[-.1,0,0],[-.2,0,w*.86]]){P.push(...v);A.push(ox,oy,oz);K.push(i*1.3)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aO',new THREE.Float32BufferAttribute(A,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(K,1));
  var birds=new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,uniforms:bu,vertexShader:'attribute vec3 aO;attribute float aK;uniform float uT;void main(){vec3 p=position;float w=abs(p.z),f=sin(uT*5.2+aK)*(.55+.45*sin(uT*.6+aK*.4));p.y+=f*w*.55;p.z*=1.-abs(f)*.16;p+=aO;p.y+=sin(uT*.8+aK)*.07;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'uniform float uO;void main(){gl_FragColor=vec4(.03,.055,.12,uO);}'}));birds.frustumCulled=false;birds.scale.setScalar(.42);sc.add(birds)}
 const drop=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),new THREE.MeshStandardMaterial({color:0xD98B2B,roughness:.32,emissive:0x8a4a10,emissiveIntensity:.4}));drop.visible=false;world.add(drop);let dv=0,gust=0,mx=0,my=0,MX=0,MY=0;
 const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4}),comp=new EffectComposer(r,rt);let lite=small;const draw=()=>lite?r.render(sc,cam):comp.render();comp.addPass(new RenderPass(sc,cam));const bloom=new UnrealBloomPass(new THREE.Vector2(256,256),small?.2:.24,.55,.86);const bs=bloom.setSize.bind(bloom);bloom.setSize=(w,h)=>bs(Math.max(2,w>>1),Math.max(2,h>>1));comp.addPass(bloom);comp.addPass(new OutputPass());
 // state
 const S={dawn:0,size:.42,z:0,forest:0,score:0,fruit:0,fig:0,rise:1,sad:0,ox:0,oy:0,cx:0,cy:1.45,cz:8.2,ty:1.72},G={...S};let yaw=.35,vy=0,drag=null,auto=1,W=1,Hh=1,on=true,last=0,tm=0,raf=0,hi=null,gz=-1,Q=Math.min(2,Math.max(small?1:1.5,devicePixelRatio||1)),acc=0,cnt=0,ups=0,locked=0;const Qmin=small?.9:1;
 const portrait=()=>W/Hh<.8;
 const api={levels(a){F.forEach((f,i)=>f.lv=a[i])},score(s){G.score=s;G.fruit=s>=80?1:0},dawn(v){G.dawn=v},size(v){G.size=v},
  view(n){const p=portrait();if(n.startsWith('globe')){api._y=null;vy=0;G.z=1;G.cy=p?-2:-1.5;G.cz=p?(n=='globe2'?(Hh<620?52:42):37):27;G.ty=p?-4.9:-3.9}else{G.z=0;G.cy=n=='close'?1.9:1.45;G.cz=p?(n=='far'?14.5:11.2):8.4;G.ty=1.75;G.forest=0}},forest(v){G.forest=v},person(f,u,d=0){G.fig=f;G.rise=u;G.sad=d},get forestNow(){return S.forest},get scoreNow(){return S.score},
  offset(x,y){G.ox=x;G.oy=y},gust(){gust=Math.min(1.5,gust+1);if(S.fruit>.5&&!drop.visible){const a=Math.random()*6.28;drop.position.set(crown.position.x+Math.cos(a)*.36,H-.45,Math.sin(a)*.36);dv=0;drop.visible=true}},mouse(x,y){MX=x;MY=y},
  quality:()=>({q:+Q.toFixed(2),lite,w:canvas.width,h:canvas.height}),lock(v){locked=1;Q=v;resize()},
  snap(w,h){const o={...S},rn=on;on=false;S.ox=S.oy=0;S.cz=8.7;S.ty=1.75;S.cy=1.45;S.z=0;r.setPixelRatio(1);r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const oW=W,oH=Hh;W=w;Hh=h;upd(0);r.render(sc,cam);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(canvas,0,0);W=oW;Hh=oH;Object.assign(S,o);on=rn;resize();upd(0);draw();return c},hi(l){hi=l},spin(v){auto=v},
  jump(){Object.assign(S,G);if(G.z)yaw=0;F.forEach(f=>{const t=f.lv==null?NUL:LV[f.lv];f.L=t.L;f.k=t.k;f.g=t.g;f.ca.set(t.a);f.cb.set(t.b);f.E=f.lv==null?1.45:f.e;f.d=!hi||hi.includes(F.indexOf(f))?1:.2})},
  focus(i){if(G.z)return;const a=F[i].h.rotation.y;let t=PI/2-a+.25;while(t-yaw>PI)t-=2*PI;while(t-yaw<-PI)t+=2*PI;api._y=t},
  pick(x,y){const b=canvas.getBoundingClientRect();let best=-1,bd=70;F.forEach((f,i)=>{const L=f.L,k=Math.max(f.k,.05),t=.62,e=f.E-k*t,v=new V((Math.sin(f.E)-Math.sin(e))/k*L,(Math.cos(e)-Math.cos(f.E))/k*L,0);f.h.localToWorld(v);const z=v.distanceTo(cam.position);v.project(cam);const d=Math.hypot((v.x*.5+.5)*b.width+b.left-x,(-v.y*.5+.5)*b.height+b.top-y)+z*3;if(d<bd+24){if(d<bd){bd=d;best=i}}});return best},
  run(v){on=v;if(v&&!raf){last=0;raf=requestAnimationFrame(loop)}},resize,step(dt,n=1){for(let i=0;i<n;i++)upd(dt);draw()},_y:null};
 function resize(){const b=canvas.parentElement.getBoundingClientRect();W=Math.max(2,b.width|0);Hh=Math.max(2,b.height|0);const cap=small?3.2e6:7.5e6,d=Math.min(Q,Math.sqrt(cap/(W*Hh)));r.setPixelRatio(d);r.setSize(W,Hh,false);comp.setPixelRatio(d);comp.setSize(W,Hh);cam.aspect=W/Hh;cam.updateProjectionMatrix()}
 const gC=C('#E9CC85'),dC=C('#22406f'),tc=new THREE.Color();
 function upd(dt){tm+=rm?0:dt;const k=(s)=>1-Math.exp(-dt*s);for(const n in S)S[n]=mix(S[n],G[n],k(n=='score'?3.2:n=='forest'?1.5:n=='rise'?1.25:n=='fig'?2.6:n[0]=='c'||n=='ty'||n=='z'?1.7:2.4));
  if(api._y!=null&&!drag){yaw=mix(yaw,api._y,k(3));if(Math.abs(yaw-api._y)<.01)api._y=null}else if(!drag){yaw+=vy*dt;vy*=Math.exp(-dt*2.6);if(S.z>.02||G.z){const t=Math.round(yaw/(2*PI))*2*PI+(rm?0:Math.sin(tm*.35)*.16);yaw=mix(yaw,t,k(1.6))}else if(!rm)yaw+=auto*dt*.09}
  world.rotation.y=yaw;U.uTime.value=tm;U.uDawn.value=S.dawn;sunDir.set(mix(portrait()?-.1:-.16,-.55,S.z),mix(mix(-.2,portrait()?.17:.3,S.dawn),.6,S.z),mix(-1,.5,S.z)).normalize();sun.position.copy(sunDir).multiplyScalar(30);sun.intensity=mix(3.6*S.dawn,3.1,S.z);hemi.intensity=mix(.9+.5*S.dawn,1.0,S.z);key.intensity=mix(1.1+.5*S.dawn,1.3,S.z);sky.material.uniforms.uZ.value=S.z;sky.material.uniforms.uR.value=cl((S.rise-.9)*10);stars.material.opacity=mix(.85*(1-S.dawn*.75),.95,S.z);atm.material.uniforms.uO.value=mix(.06*S.dawn,.8,S.z);dust.material.opacity=.5*S.dawn*(1-S.z);dust.position.y=Math.sin(tm*.2)*.2;dust.rotation.y=tm*.02;
  palm.scale.setScalar(Math.max(.001,S.size*(1-cl(S.fig*1.15))));palm.visible=S.fig<.86;const fv=S.fig>.01;body.visible=fv;body.scale.set(Math.max(S.fig,.01),Math.max(S.fig,.01)*mix(1,.86,S.sad),Math.max(S.fig,.01));body.position.y=.1-(1-S.fig)*.3;
  const ri=S.rise*S.rise*(3-2*S.rise);sunP.copy(sunDir).multiplyScalar(20).add(cam.position);h0.set(S.sad*.16,mix(1.86,1.52,S.sad),S.sad*.3);head.position.lerpVectors(h0,sunP,ri*ri);head.position.y+=Math.sin(ri*PI)*1.1;head.scale.setScalar(mix(.53,1.2,ri*ri)*(ri<.9?1:1));head.visible=ri<.985&&(fv||ri>.01&&ri<.985)&&S.z<.5;hm.emissive.setRGB(mix(.8,1.7,ri),mix(.82,1.3,ri),mix(.88,.8,ri));hm.emissiveIntensity=wm.emissiveIntensity=mix(.32,.04,S.sad);hm.emissiveIntensity=mix(hm.emissiveIntensity,1,ri);
  F.forEach((f,i)=>{const t=f.lv==null?NUL:LV[f.lv],s=k(2.6);f.L=mix(f.L,t.L,s);f.k=mix(f.k,t.k,s);f.g=mix(f.g,t.g,s);f.E=mix(f.E,f.lv==null?1.45:f.e,s);f.ca.lerp(tc.set(t.a),s);f.cb.lerp(tc.set(t.b),s);const h=!hi||hi.includes(i);f.d=mix(f.d,h?1:.2,k(5));const m=f.m;m.uL.value=f.L;m.uK.value=f.k;m.uE.value=f.E;m.uGlow.value=f.g+(hi&&h?.9:0);m.uDim.value=f.d;m.uA.value.copy(f.ca);m.uB.value.copy(f.cb)});
  wedges.forEach((m,a)=>{let s=0;for(let j=0;j<4;j++)s+=(F[a*4+j].lv||0)/12;m.color.lerp(tc.set('#1a3a6b').lerp(gC,s*.8),k(3))});
  fruit.scale.setScalar(Math.max(S.fruit,.001));fruit.visible=S.fruit>.02;setForest(S.forest);
  if(Math.abs(S.score-gz)>.02||gz<0){gz=S.score;for(let i=0;i<=100;i++)tick.setColorAt(i,tc.copy(dC).lerp(gC,cl(S.score-i+.5)*(S.score>.4?1:0)));tick.instanceColor.needsUpdate=true}ring.visible=S.z<.5;ring.scale.setScalar(mix(1,2.32,S.z));ring.position.set(0,mix(.12,-R,S.z),mix(-1,0,S.z));
  gust*=Math.exp(-dt*1.1);U.uG.value=gust;mx=mix(mx,MX,k(2.2));my=mix(my,MY,k(2.2));bu.uT.value=tm;{const c=(tm*.55)%26-13;birds.position.set(c,4.35+Math.sin(tm*.13)*.3,-7);bu.uO.value=.85*cl(S.dawn*1.5-.5)*(1-S.z)*(1-S.fig)*ss(13,10,Math.abs(c));birds.visible=bu.uO.value>.01}
  if(drop.visible){dv-=dt*6;drop.position.y+=dv*dt;if(drop.position.y<.16){if(Math.abs(dv)<.7){drop.visible=false}else{dv=-dv*.38;drop.position.y=.16}}}shade.material.opacity=1-S.z*.6;
  cam.position.set(S.cx+mx*.42,S.cy-my*.2,S.cz);cam.lookAt(0,S.ty,0);cam.setViewOffset(W,Hh,S.ox*W,S.oy*Hh,W,Hh)}
 function loop(t){raf=0;if(!on)return;const raw=last?(t-last)/1000:.016,dt=Math.min(.05,raw);last=t;upd(dt);draw();if(!locked&&tm>1.2){acc+=raw;if(++cnt>=36){const a=acc/cnt;acc=cnt=0;if(a>.0205&&Q>Qmin){Q=Math.max(Qmin,Q*(a>.034?.72:.87));ups=9;resize()}else if(a>.03&&!lite){lite=true;resize()}else if(a<.0125&&ups<2&&Q<2&&!small){Q=Math.min(2,Q*1.12);ups++;resize()}}}raf=requestAnimationFrame(loop)}
 const el=opt.input||canvas;el.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,input,.pan'))return;drag={x:e.clientX,y:e.clientY,m:0,t:e.timeStamp}});
 addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;drag.x=e.clientX;drag.m+=Math.abs(dx)+Math.abs(e.clientY-drag.y);drag.y=e.clientY;yaw+=dx*.0065;vy=dx*.0065/Math.max(.008,(e.timeStamp-drag.t)/1000);drag.t=e.timeStamp;api._y=null});
 const up=e=>{if(!drag)return;if(drag.m<8&&e.type=='pointerup')opt.onTap&&opt.onTap(e.clientX,e.clientY);if(e.timeStamp-drag.t>80)vy=0;vy=cl(vy,-4,4);drag=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 resize();api.view('tree');api.jump();api._s=S;return api}
