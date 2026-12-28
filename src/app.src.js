import {makeWorld} from './world.js';
import {EN} from './en.js';
const en=document.documentElement.lang==='en',SX=en?-1:1,_=(a,k)=>en?EN[k]:a;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=()=>innerWidth<900;
let LV=['غير موجود','اجتهاد شخصي','موثّق','مطبّق ويُقاس'];let AX=['الامتثال','الوضوح','الثقافة','الارتباط','الواقع السعودي'];
let Q=['عقد الموظف موثّق في منصة قوى قبل المباشرة أو في يومها','الموظف مسجَّل في التأمينات الاجتماعية فور المباشرة','يستلم السياسات مكتوبة ويوقّع عليها في أول أسبوع','جهازه وبريده وحساباته وبطاقة دخوله جاهزة يوم وصوله',
'يستلم وصفاً وظيفياً واضحاً قبل المباشرة أو في يومها','يستلم أهدافاً مكتوبة لفترة التجربة خلال أول 30 يوماً','يلتقي مديره للمتابعة في اليوم 30 و60 و90','يعرف معيار التثبيت قبل نهاية التجربة بوقت كافٍ',
'يعرف من يعتمد، وإلى من يرجع، قبل نهاية أسبوعه الأول','يعرّفه أحد القياديين بقيم الجهة وطريقة عملها','تُشرح له الأعراف غير المكتوبة في التواصل والاجتماعات','يُسأل عن انطباعه في أول شهر، ويُتصرف بناءً على إجابته',
'له رفيق معيّن من الفريق قبل يوم المباشرة','يستقبله مديره المباشر بنفسه في اليوم الأول','يتعرف على فريقه والأقسام المرتبطة به خلال أسبوعين','تُقاس تجربته في اليوم 30 و90',
'موظف الفرع البعيد والميداني يحصل على التهيئة نفسها','توجد تهيئة خاصة لحديثي التخرج في أول وظيفة','تهيئة الوافد تشمل الإقامة والتأمين الطبي والسكن إن وجد','تراعي خطة التهيئة رمضان والأعياد ومواسم الدوام'];
const SAMPLE=[3,3,2,2,3,1,1,2,1,2,2,1,2,3,2,2,0,2,2,1];
let GOALS=[
{c:'اقتصاد مزدهر',n:'4',t:'زيادة معدلات التوظيف',s:'التوظيف يبدأ بالعقد، ولا يكتمل إلا إذا بقي الموظف. مطلع يقيس ما يحدث بعد التوقيع.',p:[13,5,6,7,12,15]},
{c:'اقتصاد مزدهر',n:'4.2.1',t:'تحسين جاهزية الشباب لدخول سوق العمل',s:'أول وظيفة هي أصعب انتقال. مطلع يسأل الجهة: ماذا أعددتم لمن لم يعمل من قبل؟',p:[17,8,5,12]},
{c:'اقتصاد مزدهر',n:'4.4.2',t:'تحسين ظروف العمل للوافدين',s:'الوافد يبدأ حياة كاملة لا وظيفة فقط. مطلع يتحقق من أموره النظامية والمعيشية من البداية.',p:[18,0,2,10]},
{c:'وطن طموح',n:'5.2.3',t:'تحسين إنتاجية موظفي الحكومة',s:'الموظف الذي يجد جهازه وأهدافه ومرجعه من اليوم الأول ينتج أسرع. وهذا يُقاس.',p:[3,5,8,6]}];
if(en){LV=EN.LV;AX=EN.AX;Q=EN.Q;GOALS=GOALS.map((g,i)=>({...g,...EN.GOALS[i]}))}
let ans=Array(20).fill(null),cur=0,act='idea',W=null,beat=-1,done=false,goal=0;
const total=()=>Math.round(ans.reduce((s,v)=>s+(v||0),0)/60*100);
/* ---------- mark in the header: a live gauge ---------- */
const mark=p=>{document.documentElement.style.setProperty('--mk',p)};
/* ---------- story ---------- */
const BEATS=[
 {t:'موظف جديد يبدأ يومه الأول.',f:w=>{w.view('tree');w.levels(Array(20).fill(null));w.size(.4);w.person(1,0,0);w.score(50);w.dawn(.42)}},
 {t:'لا جهاز جاهز، ولا أحد في استقباله. ينطفئ حماسه.',f:w=>{w.view('tree');w.levels(Array(20).fill(null));w.size(.4);w.person(1,0,1);w.score(0);w.dawn(0)}},
 {t:'أحسِن استقباله، وسيطلع.',f:w=>{w.view('tree');w.levels(Array(20).fill(3));w.size(1);w.person(0,1,0);w.score(100);w.dawn(1)}},
 {t:'مطلع يقيس هذا الفرق: 20 ممارسة، ودرجة من 100.',f:w=>{w.view('tree');w.levels(SAMPLE);w.size(1);w.person(0,1,0);w.score(62);w.dawn(.72)}},
 {t:'وإذا قاسته كل جهة في المملكة؟',f:w=>{w.view('globe2');w.levels(Array(20).fill(3));w.size(1);w.person(0,1,0);w.score(100);w.forest(1)}}];
if(en)BEATS.forEach((b,i)=>b.t=EN.BEATS[i]);
let st=0;const D=4000;let el=0,playing=!rm,lastT=0;
const cap=$('#cap'),segs=$$('#segs button'),pp=$('#pp');
function setBeat(i){if(i===beat)return;beat=i;cap.classList.remove('in');void cap.offsetWidth;cap.textContent=BEATS[i].t;cap.classList.add('in');segs.forEach((b,j)=>{b.setAttribute('aria-current',j===i);b.firstChild.style.transform='scaleX('+(j<i?1:0)+')'});if(act==='idea')mark([.5,0,1,.62,1][i]);if(W&&act==='idea')apply()}
function setPlay(v){playing=v;pp.dataset.s=v?'pause':done?'again':'play';pp.setAttribute('aria-label',v?_('إيقاف مؤقت','pause'):done?_('إعادة العرض','again'):_('تشغيل','play'))}
function tick(t){const dt=Math.min(100,t-(lastT||t));lastT=t;if(playing&&act==='idea'&&!document.hidden&&scrollY<innerHeight*.6){el+=dt;const i=Math.min(4,el/D|0);setBeat(i);segs[i].firstChild.style.transform='scaleX('+Math.min(1,el/D-i)+')';if(el>=D*5){done=true;setPlay(false);if(W&&act==='idea'){W.map(1,0);st=setTimeout(()=>{if(act==='idea'&&done)W.map(1,1)},2300)}}}requestAnimationFrame(tick)}
segs.forEach((b,i)=>b.onclick=()=>{el=i*D;done=false;setBeat(i);if(rm)segs[i].firstChild.style.transform='scaleX(1)'});
pp.onclick=()=>{if(done){el=0;done=false;beat=-1;setBeat(0);setPlay(true)}else setPlay(!playing)};
/* ---------- measure ---------- */
const box=$('#q'),dots=$('#dots');
Q.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',_('الممارسة ','practice')+(i+1));b.onclick=()=>go(i);dots.append(b)});
function go(i){cur=i;drawQ();if(W&&act==='measure')W.focus(i)}
function paint(){const s=total();$('#sc').textContent=s;[...dots.children].forEach((b,i)=>{b.dataset.v=ans[i]==null?'':ans[i];b.setAttribute('aria-current',cur===i)});if(W&&act==='measure')apply();if(act==='measure')mark(s/100)}
function drawQ(){const i=cur,all=ans.every(v=>v!=null);
 if(i>=20&&all){const ax=AX.map((a,k)=>[a,ans.slice(k*4,k*4+4).reduce((s,v)=>s+v,0)/12*100]),s=total(),lv=_(['مبتدئ','نامٍ','متقدم','رائد'],'LEVEL')[s<40?0:s<60?1:s<80?2:3],low=ans.map((v,k)=>[v,k]).filter(x=>x[0]<3).sort((a,b)=>a[0]-b[0]).slice(0,3);
  box.innerHTML='<p class="ax">'+_('مستوى الجهة','lvl')+'</p><h3>'+lv+'</h3><ul class="bars">'+ax.map(a=>'<li><span>'+a[0]+'</span><i style="--v:'+a[1]/100+'"></i><b>'+Math.round(a[1])+'</b></li>').join('')+'</ul>'+(low.length?'<p class="ax">'+_('ابدأ بهذه','first')+'</p><ol class="low">'+low.map(l=>'<li>'+Q[l[1]]+'</li>').join('')+'</ol>':'<p>'+_('كل الممارسات مطبّقة وتُقاس.','allgood')+'</p>')+'<div class="nav"><button type="button" class="btn" id="sv">'+_('احفظ البطاقة','save')+'</button><button type="button" id="rst">'+_('ابدأ من جديد','restart')+'</button></div>';
  $('#sv').onclick=()=>card(s,lv,ax);$('#rst').onclick=()=>{ans.fill(null);go(0);paint()};paint();return}
 if(i>=20){cur=ans.findIndex(v=>v==null);return drawQ()}
 box.innerHTML='<p class="ax">'+AX[i>>2]+' <span>'+(i+1)+_(' من 20','of20')+'</span></p><h3 id="qt">'+Q[i]+'</h3><div class="op" role="group" aria-labelledby="qt">'+LV.map((l,v)=>'<button type="button" data-v="'+v+'" aria-pressed="'+(ans[i]===v)+'"><i></i>'+l+'</button>').join('')+'</div><div class="nav">'+(i?'<button type="button" id="bk">'+_('السابق','back')+'</button>':'')+'<button type="button" id="smp">'+_('املأها بمثال جاهز','sample')+'</button></div>';
 box.querySelectorAll('.op button').forEach(b=>b.onclick=()=>{ans[i]=+b.dataset.v;box.querySelectorAll('.op button').forEach(x=>x.setAttribute('aria-pressed',x===b));paint();if(W)W.focus(i);clearTimeout(go.t);go.t=setTimeout(()=>{let n=i+1;if(ans.every(v=>v!=null))n=20;else while(n<20&&ans[n]!=null)n++;go(n>=20&&!ans.every(v=>v!=null)?ans.findIndex(v=>v==null):n)},rm?250:620)});
 if(i)$('#bk').onclick=()=>go(i-1);$('#smp').onclick=()=>{clearTimeout(go.t);ans=SAMPLE.slice();cur=20;drawQ()};paint()}
/* ---------- vision ---------- */
const gl=$('#goals');
GOALS.forEach((g,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<b>'+g.n+'</b><span>'+g.t+'</span>';b.onclick=()=>setGoal(i);gl.append(b)});
function setGoal(i){goal=i;const g=GOALS[i];[...gl.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('#gd').innerHTML='<ol class="path"><li>'+_('رؤية 2030','v2030')+'</li><li>'+g.c+'</li><li>'+_('الهدف ','goal')+g.n+'</li><li class="me">'+g.p.length+_(' من ممارسات مطلع','ofp')+'</li></ol><p>'+g.s+'</p><ul>'+g.p.map(k=>'<li>'+Q[k]+'</li>').join('')+'</ul>';
 if(W&&act==='vision')apply()}
/* ---------- baseline ---------- */
const bs=$('#bs'),BASE=40;let ba=null,bDone=false;
const wd=d=>d%100===0?d+' موظف إضافي':d===10?'10 موظفين إضافيين':d+' موظفاً إضافياً';
function setB(v){bs.value=v;const r=70-Math.round(v),d=(BASE-r)*10;$('#bp').textContent=r+'%';bs.setAttribute('aria-valuetext',r+_('% يغادرون','leave'));$('#base').dataset.d=d>0?'good':d<0?'bad':'';
 $('#br').innerHTML=en?EN.base(d):d>0?'<b>'+wd(d)+' يبقون</b> من كل 1000 موظف جديد، مقارنة بخط الأساس.':d<0?'<b>'+wd(-d)+' يغادرون</b> من كل 1000 موظف جديد. والعكس يُحسب أيضاً.':'<b>خط الأساس.</b> 600 يبقون و400 يغادرون من كل 1000 موظف جديد.';
 if(W&&act==='base')sceneB(r)}
function sceneB(r){const k=(100-r)/5;W.levels(Array.from({length:20},(_,i)=>{const o=(i*7)%20;return o<Math.floor(k)?3:0}));W.score(100-r);W.dawn(Math.max(.05,Math.min(1,(75-r)/60)))}
bs.oninput=()=>{cancelAnimationFrame(ba);bDone=true;setB(+bs.value)};
function demoB(){if(bDone)return;bDone=true;if(rm)return;const t0=performance.now(),f=t=>{const k=Math.min(1,Math.max(0,(t-t0-1500)/2600));setB(30+15*k*k*(3-2*k));if(k<1)ba=requestAnimationFrame(f)};ba=requestAnimationFrame(f)}
/* ---------- scale ---------- */
const rg=$('#rg'),ct=$('#ct');let auto=null;
function setN(n){n=Math.round(n);rg.value=n;ct.textContent=n;$('#ph').textContent=_(['جهة واحدة تقيس.','جهات متفرقة تقيس، ولكل منها درجتها.','قطاعات كاملة تُقارن بمسطرة واحدة.','الصورة الوطنية بدأت تظهر.','المملكة ترى أين يطلع موظفها الجديد، وأين ينطفئ.'],'SCALE')[n<2?0:n<700?1:n<1500?2:n<2030?3:4];if(act==='scale'){if(n<2030)setMapMode(0,1);if(W)W.forest(n/2030)}}
let mapOn=0,mt=0;const mb=$$('#mm button');
function setMapMode(v,quiet){mapOn=v;clearTimeout(mt);mb.forEach((b,i)=>b.setAttribute('aria-pressed',i===v));if(W){W.map(v,v?0:1);if(v)mt=setTimeout(()=>W.map(1,1),rm?0:2300)}if(v)$('#ph').textContent=_('النخيل نفسه على أرضه، والشمس تطلع من شرقه.','map')}
mb.forEach((b,i)=>b.onclick=()=>{cancelAnimationFrame(auto);swept=true;if(+rg.value<2030)setN(2030);else setN(2030);if(i)setMapMode(1);else setMapMode(0)});
rg.oninput=()=>{cancelAnimationFrame(auto);auto=null;setN(+rg.value)};
let swept=false;function sweep(){if(swept||rm){if(rm)setN(2030);return}swept=true;const t0=performance.now();const f=t=>{const k=Math.min(1,Math.max(0,(t-t0-500)/4200));setN(1+2029*k*k*(3-2*k));if(k<1)auto=requestAnimationFrame(f);else mt=setTimeout(()=>{if(act==='scale')setMapMode(1)},2600)};auto=requestAnimationFrame(f)}
/* ---------- scene per act ---------- */
function layout(){if(!W)return;const m=mob(),globe=act==='scale'||(act==='idea'&&beat===4);
 if(act==='idea')m?W.offset(0,globe?-.02:-.025):W.offset(SX*.21,-.02);
 else if(act==='scale')m?W.offset(0,innerHeight<700?.215:.165):W.offset(SX*.2,0);
 else m?W.offset(0,.25):W.offset(SX*.22,-.02)}
function apply(){if(!W)return;W.hi(null);if(act!=='scale'){clearTimeout(st);if(act==='idea'&&beat===4&&done)W.map(1,1);else W.map(0,1)}if(act==='idea'&&beat>=0){BEATS[beat].f(W);if(beat!==4)W.view('tree')}
 if(act==='measure'){const s=total();W.view(mob()?'far':'tree');W.person(0,1);W.levels(ans);W.size(.5+.5*Math.min(1,ans.filter(v=>v!=null).length/8));W.score(s);W.dawn(.12+.88*s/100)}
 if(act==='base'){W.view(mob()?'far':'tree');W.person(0,1);W.size(1);sceneB(70-Math.round(+bs.value));demoB()}
 if(act==='vision'){W.view(mob()?'far':'tree');W.person(0,1);W.levels(Array(20).fill(3));W.size(1);W.score(100);W.dawn(.55);W.hi(GOALS[goal].p);W.focus(GOALS[goal].p[0])}
 if(act==='scale'){W.view('globe2');W.person(0,1);W.levels(Array(20).fill(3));W.size(1);W.score(100);W.forest(+rg.value/2030);W.map(mapOn,mapOn?1:null);sweep()}
 layout()}
const acts=$$('.act');let sceneOn=true;
function onScroll(){const m=innerHeight*.5;let a=null;acts.forEach(s=>{const r=s.getBoundingClientRect();if(r.top<=m&&r.bottom>m)a=s.id});const sh=$('.sheet').getBoundingClientRect().top;sceneOn=sh>0;if(W)W.run(sceneOn&&!document.hidden&&!still);
 if(a&&a!==act){act=a;if(a!=='measure')mark(.5);else mark(total()/100);if(a==='idea')mark([.5,0,1,.62,1][Math.max(0,beat)]);if(a==='scale'&&!swept)setN(1);apply();$$('.top nav a').forEach(x=>x.toggleAttribute('aria-current',x.hash==='#'+(a==='vision'?'base':a)));if(still&&W){W.jump();W.step(.016,1)}}}
let still=rm;addEventListener('scroll',onScroll,{passive:true});document.addEventListener('visibilitychange',onScroll);
let rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{if(!W)return;if(innerWidth===rw&&Math.abs(innerHeight-rh)<140)return;rw=innerWidth;rh=innerHeight;W.resize();apply();if(still){W.jump();W.step(.016,1)}});
/* ---------- card to keep ---------- */
async function card(s,lv,ax){const w=1080,h=1350,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#0A1A33';x.fillRect(0,0,w,h);
 if(W)x.drawImage(W.snap(1080,800),0,110);const g=x.createLinearGradient(0,640,0,920);g.addColorStop(0,'#0A1A3300');g.addColorStop(1,'#0A1A33');x.fillStyle=g;x.fillRect(0,640,w,280);x.fillStyle='#0A1A33';x.fillRect(0,908,w,h);x.fillRect(0,0,w,110);
 x.direction=en?'ltr':'rtl';const S=en?64:w-64,E=w-S,t=(q,X,Y,z,f,b,a)=>{x.fillStyle=f;x.font=(b||400)+' '+z+'px T';x.textAlign=a||'start';x.fillText(q,X,Y)};
 t(_('مطلع','name'),S,74,44,'#fff',700);t(_('مبادرة شخصية مستقلة','indep'),E,72,26,'#E8D29C',500,'end');x.fillStyle='#D4B56A';x.fillRect(0,107,w,3);
 t(String(s),S,1010,150,'#D4B56A',700);const nw=x.measureText(String(s)).width;const q=en?1:-1;t(_('من 100','of100'),S+q*(nw+24),1010,34,'#C9D3E3');t(lv,S+q*(nw+24),955,46,'#fff',700);
 ax.forEach((a,i)=>{const y=1072+i*40;t(a[0],S,y+9,25,'#fff',500);const x0=en?330:64,L=w-64-330-70;x.fillStyle='#ffffff26';x.fillRect(en?x0:64+70,y-4,L,12);x.fillStyle='#D4B56A';const f=L*a[1]/100;x.fillRect(en?x0:64+70+L-f,y-4,f,12);t(String(Math.round(a[1])),E,y+9,25,'#fff',700,'end')});
 t(_('نتيجة إرشادية، وليست تصنيفاً رسمياً','guide'),S,1312,24,'#A9B6CC');x.direction='ltr';t('matla.thameralshehri.sa',E,1312,24,'#A9B6CC',500,en?'right':'left');
 const b=await new Promise(z=>c.toBlob(z,'image/png')),f=new File([b],'matla-'+s+'.png',{type:'image/png'});window.__card=c;
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
/* ---------- the name, literally: today's sunrise ---------- */
const CT=[['الرياض','Riyadh',24.71,46.68],['جدة','Jeddah',21.54,39.17],['مكة المكرمة','Makkah',21.42,39.83],['المدينة المنورة','Madinah',24.47,39.61],['الدمام','Dammam',26.42,50.09],['أبها','Abha',18.22,42.5],['تبوك','Tabuk',28.38,36.57],['حائل','Hail',27.52,41.69]];
function rise(la,lo){const n=new Date(Date.now()+108e5),J=Math.floor((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-Date.UTC(n.getUTCFullYear(),0,0))/864e5),R=Math.PI/180,g=2*Math.PI/365*(J-1+.25),e=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),d=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),H=Math.acos(Math.cos(90.833*R)/(Math.cos(la*R)*Math.cos(d))-Math.tan(la*R)*Math.tan(d))/R,m=Math.round(720-4*(lo+H)-e+180);return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
let ci=0;const sr=$('#sr');function showRise(){const c=CT[ci];$('#srt').textContent=rise(c[2],c[3]);sr.textContent=c[en?1:0]}sr.onclick=()=>{ci=(ci+1)%CT.length;showRise()};showRise();
/* ---------- hover: name the frond, nudge the camera ---------- */
const tip=$('#tip');let tq=0;
if(matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('pointermove',e=>{if(!W)return;W.mouse(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);if(tq)return;tq=requestAnimationFrame(()=>{tq=0;const ok=sceneOn&&(act==='measure'||act==='vision')&&!e.buttons&&!e.target.closest('.pan,.top,.sheet');const i=ok?W.pick(e.clientX,e.clientY):-1;tip.hidden=i<0;if(i>=0){tip.innerHTML='<b>'+AX[i>>2]+'</b>'+Q[i]+(act==='measure'&&ans[i]!=null?'<i>'+LV[ans[i]]+'</i>':'');tip.style.transform='translate('+Math.min(innerWidth-290,Math.max(10,e.clientX+18))+'px,'+Math.min(innerHeight-120,e.clientY+18)+'px)'}})},{passive:true});
/* ---------- language: keep the visitor on the same section ---------- */
$('#lang').addEventListener('click',e=>{e.preventDefault();const b=[...document.querySelectorAll('section[id]')].reverse().find(x=>x.getBoundingClientRect().top<innerHeight*.45);location.href=$('#lang').getAttribute('href')+(b&&b.id!=='idea'?'#'+b.id:'')});
drawQ();setGoal(0);setN(2030);setB(30);setPlay(playing);
/* ---------- start: text first, scene after paint ---------- */
function boot(){try{W=makeWorld($('#scene'),{still:rm,input:document.querySelector('main'),onTap(x,y){if(act!=='measure'){W.gust();return}const i=W.pick(x,y);if(i>=0)go(i)}});
  const raw=W;if(rm){const wrap=f=>(...a)=>{const r=f(...a);clearTimeout(boot.t);boot.t=setTimeout(()=>{raw.jump();raw.step(.016,1)},30);return r};['levels','score','hi','forest','view','map'].forEach(k=>{W[k]=wrap(W[k].bind(W))})}
  $('#scene').addEventListener('webglcontextlost',e=>{e.preventDefault();document.documentElement.classList.add('no3d')});
  if(beat<0)setBeat(0);apply();W.jump();W.step(.016,1);document.documentElement.classList.add('ready');W.run(!still)}
 catch(e){document.documentElement.classList.add('no3d','ready')}
 el=0;lastT=0;requestAnimationFrame(tick);onScroll();window.__w=W}
cap.textContent=BEATS[0].t;
const go3=()=>setTimeout(boot,60);(document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,900))]):Promise.resolve()).then(()=>requestAnimationFrame(go3));
