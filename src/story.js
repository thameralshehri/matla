/* one living map, eight steps. companies are squares, people are dots */
export function story({t,en,rm}){
const $=s=>document.querySelector(s),sec=$('#story'),cv=$('#map'),x=cv.getContext('2d'),box=$('#lbs'),arts=[...document.querySelectorAll('#story article')],N=arts.length;
const C={gold:'212,181,106',red:'255,122,107',white:'255,255,255',blue:'74,123,196',card:'31,67,120'};
let W=0,H=0,dpr=1,cx=0,cy=0,R=0,R2=0,step=-1,t0=0,T=0,last=0,on=true;
const mob=()=>innerWidth<900,ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
/* companies on a hex grid around an empty centre */
const co=[];for(let q=-4;q<=4;q++)for(let r=-4;r<=4;r++){if(Math.abs(q+r)>4||!q&&!r)continue;co.push({x:q+r/2,y:r*.866})}
co.sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y));
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77);
co.forEach((c,i)=>{c.p=rnd();c.v=1;c.g=0;c.d=0;c.w=rnd()*6.28;c.i=i});
const you=co.findIndex(c=>c.x>1&&c.x<2&&Math.abs(c.y-.866)<.1);let src=you,healAt=0;
/* where each company goes when the picture becomes a sunrise */
{const rows=[13,20,27];let k=0;rows.forEach((n,j)=>{for(let i=0;i<n&&k<co.length;i++,k++){const a=Math.PI*(1-i/(n-1)),r=.62+j*.19;co[k].sx=Math.cos(a)*r;co[k].sy=-Math.sin(a)*r}})}
/* labels: [step from, step to, x, y (units of the map box), text, kind] */
const L=[
[1,1,-.56,-.4,t('فريقه|شال شغله عنه','The team|carries the load'),'r'],[1,1,.56,-.4,t('مديره|يدرّب من الصفر','The manager|starts from zero'),'r'],[1,1,-.56,.42,t('الشركة|تدوّر بديل','The company|searches and pays twice'),'r'],[1,1,.56,.42,t('الموظف|يبحث عن وظيفة','The person|is job hunting again'),'r'],
[1,1,-.56,-.86,t('زميله زاد الضغط عليه','More pressure on a colleague'),'s'],[1,1,.56,-.86,t('وقته راح في التدريب','Explains it all again'),'s'],[1,1,-.56,.88,t('وقت وتكلفة إضافية','Time and money gone'),'s'],[1,1,.56,.88,t('وظيفته صارت شاغرة','The job is empty again'),'s'],
[2,2,-.56,-.52,t('من الموظف|ما التزم بالخطة','The person|did not follow the plan'),'c w'],[2,2,.56,-.52,t('من الجهة|ما جهّزت لوصوله','The employer|did not prepare'),'c'],[2,2,-.56,.56,t('من الموظف|ما طلب المساعدة','The person|did not ask for help'),'c w'],[2,2,.56,.56,t('من الجهة|ما وضّحت مهامه','The employer|did not explain the work'),'c'],
[4,4,0,.27,t('وزارة الموارد البشرية|مالك مقترح','HR Ministry|Proposed owner'),'m'],
[4,4,-.02,-.97,t('الوزارة تتابع','The ministry follows'),'k'],[4,4,-.02,.97,t('الشركة تقيس','The company measures'),'k'],
[6,6,-.5,-.62,t('يقيس|جودة استقبال الموظف','Measures|how you receive people'),'v'],[6,6,.5,-.62,t('يكشف|الضعف من أي طرف','Reveals|which side is weak'),'v'],[6,6,-.5,.62,t('يحل|يوضّح وش تصلح أول','Solves|says what to fix first'),'v'],[6,6,.5,.62,t('يحد|من خروج سببه التهيئة','Stops|exits caused by poor onboarding'),'v'],
[7,7,0,.62,t('الهدف 4، أثر غير مباشر|زيادة معدلات التوظيف','Objective 4, indirect|Increase employment'),'m']];
const el=L.map((l,i)=>{const d=document.createElement('div'),[a,b]=l[4].split('|');d.className='lb '+l[5];d.innerHTML='<b>'+a+'</b>'+(b?'<span>'+b+'</span>':'');box.append(d);return d});
const cnt=document.createElement('div');cnt.className='cnt';box.append(cnt);
function size(){const s=$('.st2');W=s.clientWidth;H=s.clientHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;const m=mob();
 const tx=$('.tx').offsetHeight,top=m?Math.max(...arts.map(a=>a.offsetHeight))+84+22:84,bh=H-top-(m?30:46);
 cx=m?W/2:en?W*.735:W*.265;cy=top+bh/2;R=m?W/2-12:Math.min(W*.235,bh*.6);R2=Math.min(bh/2,m?R*1.25:R*1.05);
 el.forEach((d,i)=>{d.style.left=cx+L[i][2]*R*(m?.98:1)+'px';d.style.top=cy+L[i][3]*(R2-14)+'px'});cnt.style.left=cx+'px';cnt.style.top=cy+R2*(m?.86:.94)+'px'}
function go(i){if(i===step)return;const f=step;step=i;t0=T;arts.forEach((a,j)=>{a.classList.toggle('on',j===i);a.inert=j!==i});sec.dataset.s=i;
 el.forEach((d,j)=>{const v=i>=L[j][0]&&i<=L[j][1];d.classList.toggle('on',v);d.style.transitionDelay=v&&!rm?(.35+(j%8)*.13)+'s':'0s'});
 if(i===5){src=you;healAt=T}if(rm)for(let k=0;k<200;k++)frame(T+33,1);}
/* eased state, so scrolling back and forth never jumps */
const S={zoom:0,person:1,lit:1,tree:0,root:0,q:0,link:0,sun:0,dim:0};
function target(){const a=T-t0,b=step===0&&a>2600;return{zoom:step>=3?1:0,person:step<3?1:0,lit:step===0?(b?0:1):0,tree:step===1?1:step===0&&b?.8:0,root:step===2?1:0,q:step===3?1:0,link:step===4||step===6?1:step===5?.35:0,sun:step===7?1:0,dim:step===6?1:0}}
const person=(X,Y,s,c,a)=>{x.fillStyle='rgba('+c+','+a+')';x.beginPath();x.arc(X,Y-s*.62,s*.42,0,7);x.fill();x.beginPath();x.arc(X,Y+s*.62,s*.82,Math.PI,0);x.closePath();x.fill()};
const glow=(X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)};
const mixc=(a,b,k)=>{a=a.split(',');b=b.split(',');return a.map((v,i)=>Math.round(+v+(b[i]-v)*k)).join(',')};
function branch(x0,y0,x1,y1,k,c,w,a){if(k<=0)return;const mx=x0+(x1-x0)*.15,my=y0+(y1-y0)*.75;x.strokeStyle='rgba('+c+','+a+')';x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);const n=22,m=n*Math.min(1,k);for(let i=1;i<=m;i++){const u=i/n,v=1-u;x.lineTo(v*v*x0+2*v*u*mx+u*u*x1,v*v*y0+2*v*u*my+u*u*y1)}x.stroke()}
function frame(now,quiet){const dt=Math.min(60,now-T);T=now;const g=target(),k=1-Math.exp(-dt/(rm?1:260));for(const i in S)S[i]+=(g[i]-S[i])*(i==='lit'?1-Math.exp(-dt/140):k);if(quiet&&!rm)return;
 x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);const a=T-t0,m=mob(),P=Math.min(R*.2,R2*.19,m?34:52);
 glow(cx,cy,R*1.5,C.blue,.16);
 /* --- one person --- */
 if(S.person>.01){const v=S.person,fl=step===0&&a>1700&&a<2600?(Math.sin(a/38)>0?1:.35):1,l=S.lit*fl,c=mixc('98,116,148',C.gold,l),z=1+S.zoom*-.8;
  const pt=(i,b)=>[cx+L[i][2]*R*(m?.98:1),cy+L[i][3]*(R2-14)*(b||1)];
  if(S.tree>.01)for(let i=0;i<4;i++){const e=pt(i),f=pt(i+4),q=S.tree;branch(cx,cy,e[0],e[1],q*1.05,C.red,2.6,.9*v*Math.min(1,q*2));branch(e[0],e[1],f[0],f[1],step===1?(q-.7)*3.6:0,C.red,1.8,.6*v)}
  if(S.root>.01)for(let i=8;i<12;i++){const e=pt(i);branch(e[0],e[1],cx,cy,S.root*1.05,C.gold,2.2,.75*v);if(!rm){const u=(T/1600+i*.27)%1,w=1-u,mx=e[0]+(cx-e[0])*.15,my=e[1]+(cy-e[1])*.75;x.fillStyle='rgba('+C.gold+','+v*S.root+')';x.beginPath();x.arc(w*w*e[0]+2*w*u*mx+u*u*cx,w*w*e[1]+2*w*u*my+u*u*cy,3.6,0,7);x.fill()}}
  if(l>.05)glow(cx,cy,P*3.4,C.gold,.4*l*v);x.fillStyle='rgba(10,26,51,'+v+')';x.beginPath();x.arc(cx,cy,P*1.55*z,0,7);x.fill();x.strokeStyle='rgba('+mixc('74,95,134',C.gold,l)+','+v+')';x.lineWidth=2;x.stroke();person(cx,cy+P*.05,P*z,c,v)}
 /* --- many companies --- */
 if(S.zoom>.02){const v=ease(S.zoom),u=Math.min(R/4.5,R2/4.55),sp=1+(1-v)*2.2,sz=u*.62;
  let ok=0;co.forEach(c=>{const ds=Math.hypot(c.x-co[src].x,c.y-co[src].y);let g=0;if(step===5)g=T-healAt>500+ds*560?1:0;else if(step>=6)g=1;else if(step===4)g=c.i===you?1:0;c.g+=(g-c.g)*(rm?1:1-Math.exp(-dt/220));if(c.g>.5)ok++;
   const bx=cx+c.x*u*sp,by=cy+c.y*u*sp,q=S.sun,sr=Math.min(R*.98,R2*1.35),ey=cy+R2*.32;c.X=bx+(cx+c.sx*sr-bx)*q;c.Y=by+(ey+c.sy*sr-by)*q;c.s=sz*(1-q*.42)});
  if(S.link>.02)co.forEach(c=>{const al=S.link*v*(1-S.dim*.55);x.strokeStyle='rgba('+mixc(C.blue,C.gold,c.g)+','+.34*al+')';x.lineWidth=1;x.beginPath();x.moveTo(cx,cy);x.lineTo(c.X,c.Y);x.stroke();if(!rm&&step===4){const h=(T/2100+c.p)%1,p=c.i%2?h:1-h;x.fillStyle='rgba('+(c.i%2?C.white:C.gold)+','+.9*al*Math.sin(h*Math.PI)+')';x.beginPath();x.arc(cx+(c.X-cx)*p,cy+(c.Y-cy)*p,2.1,0,7);x.fill()}});
  co.forEach(c=>{const bad=step===3||step===4||step===5?1-c.g:0,s=c.s,al=v*(1-S.dim*.62),r=s*.26;if(c.g>.05)glow(c.X,c.Y,s*1.5,C.gold,.22*c.g*al);
   x.fillStyle='rgba('+mixc(C.card,C.gold,c.g)+','+al+')';x.beginPath();x.roundRect(c.X-s/2,c.Y-s/2,s,s,r);x.fill();
   if(c.i===you&&step>=4&&step<6){x.strokeStyle='rgba(255,255,255,'+al+')';x.lineWidth=2;x.stroke()}
   const pc=mixc('160,182,217','10,26,51',c.g);for(let i=0;i<4;i++){const px=c.X+(i%2?1:-1)*s*.18,py=c.Y+(i<2?-1:1)*s*.18,cy4=(T/3400+c.p*4+i*.25)%1;if(i===c.i%4&&bad>.05&&!rm){const o=Math.min(1,cy4*1.4),dx=Math.cos(c.w),dy=Math.sin(c.w);x.fillStyle='rgba('+C.red+','+bad*al*(1-o)+')';x.beginPath();x.arc(px+dx*o*s*.95,py+dy*o*s*.95,s*.11,0,7);x.fill()}else{x.fillStyle='rgba('+(i===c.i%4&&bad>.5&&rm?C.red:pc)+','+al+')';x.beginPath();x.arc(px,py,s*.085,0,7);x.fill()}}});
  /* the centre: a question, then the ministry, then the sun */
  const hub=Math.min(1,S.link*3),r=u*.78;if(S.q>.02){glow(cx,cy,r*2.6,C.red,.25*S.q);x.fillStyle='rgba(10,26,51,'+S.q+')';x.beginPath();x.arc(cx,cy,r*1.15,0,7);x.fill();x.fillStyle='rgba(255,255,255,'+S.q+')';x.font='700 '+r*1.9+'px T,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(en?'?':'؟',cx,cy+r*.12)}
  if(hub>.02&&S.sun<.5){const h=hub*(1-S.sun);glow(cx,cy,r*3,C.gold,.35*h);x.fillStyle='rgba('+C.gold+','+Math.min(1,h*2)+')';x.beginPath();x.arc(cx,cy,r*.92,0,7);x.fill();mark(cx,cy+r*.3,r*.62,'10,26,51',Math.min(1,h*2))}
  if(S.sun>.02){const sr=Math.min(R*.98,R2*1.35),ey=cy+R2*.32;glow(cx,ey-sr*.2,sr*1.25,C.gold,.42*S.sun);person(cx,ey-sr*.17,sr*.235,C.white,S.sun)}
  if(step===5){cnt.textContent=ok+t(' شركة تحسّنت',' companies improved')}}}
function mark(X,Y,s,c,a){x.strokeStyle='rgba('+c+','+a+')';x.lineWidth=s*.24;x.lineCap='butt';x.beginPath();x.arc(X,Y,s*.86,Math.PI,0);x.stroke();x.fillStyle='rgba('+c+','+a+')';x.beginPath();x.arc(X,Y-s*.42,s*.2,0,7);x.fill();x.beginPath();x.arc(X,Y,s*.38,Math.PI,0);x.fill()}
cv.onclick=e=>{if(step!==5)return;const b=cv.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top;let n=null,d=1e9;co.forEach(c=>{const k=Math.hypot(c.X-X,c.Y-Y);if(k<d){d=k;n=c}});if(d<60){src=n.i;co.forEach(c=>c.g=0);healAt=T}};
const top=i=>sec.offsetTop+(sec.offsetHeight-innerHeight)*(i/(N-1));
arts.forEach((a,i)=>a.querySelector('.nx').onclick=()=>i<N-1?scrollTo({top:top(i+1)+2,behavior:rm?'auto':'smooth'}):$('#measure').scrollIntoView({behavior:rm?'auto':'smooth'}));
function scroll(){const p=(scrollY-sec.offsetTop)/(sec.offsetHeight-innerHeight);go(Math.max(0,Math.min(N-1,Math.round(p*(N-1)))))}
function loop(n){if(on&&!document.hidden)frame(n);else T=n;requestAnimationFrame(loop)}
size();T=performance.now();t0=T;scroll();addEventListener('scroll',scroll,{passive:true});let rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{if(innerWidth===rw&&Math.abs(innerHeight-rh)<140)return;rw=innerWidth;rh=innerHeight;size();if(rm)frame(T+33)});
document.fonts&&document.fonts.ready.then(()=>{size();if(rm)frame(T+33)});
if('IntersectionObserver'in window)new IntersectionObserver(e=>on=e[0].isIntersecting).observe(sec);
if(!rm)requestAnimationFrame(loop);window.__st={go:i=>scrollTo({top:top(i)+2,behavior:'instant'}),S}}
