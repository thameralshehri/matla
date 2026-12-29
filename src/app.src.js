import {makeWorld} from './world.js';import {Q,GOALS,DAYS,SAYS,GROW,HOW,BR} from './copy.js';
const en=document.documentElement.lang==='en',t=(a,e)=>en?e:a,SX=en?-1:1,I=en?1:0;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=()=>innerWidth<900,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
document.documentElement.classList.add('js');
const LV=t(['ما هو موجود','على حسب الشخص','موثّق','مطبّق ونقيسه'],['Not in place','Depends on the person','Documented','Applied and measured']),AX=t(['الامتثال','الوضوح','الثقافة','الارتباط','الواقع السعودي'],['Compliance','Clarity','Culture','Connection','Saudi context']);
const SAMPLE=[3,3,2,2,3,1,1,2,1,2,2,1,2,3,2,2,0,2,2,1],FULL=Array(20).fill(3),NONE=Array(20).fill(null);
let ans=NONE.slice(),cur=0,act='idea',W=null,beat=-1,done=false,goal=0,pro=0;
const QK=[3,5,11,13,16],ALL=NONE.map((_,i)=>i);let set=QK;const total=()=>Math.round(set.reduce((s,i)=>s+(ans[i]||0),0)/(set.length*3)*100),mark=p=>document.documentElement.style.setProperty('--mk',p);
/* ---------- simple / specialist ---------- */
function setMode(v){pro=v;document.body.dataset.pro=v;$$('.mode [data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===v));if($('#q').firstChild&&cur<20)drawQ()}
$$('.mode [data-m]').forEach(b=>b.onclick=()=>setMode(+b.dataset.m));
/* ---------- story ---------- */
const S5=t(['كل يوم، فيه أحد يبدأ وظيفة جديدة.','وبعضهم يوصل، ومحد جاهز له. فيترك بدري.','ولو استقبلوه صح، يبقى ويطلع.','مطلع يقيس هالفرق بدرجة من 100.','وكل موظف يبقى، يقرّبنا من رؤية 2030.'],['Every day, someone starts a new job.','Some arrive to find nobody ready. So they leave early.','Welcomed well, they stay and rise.','Matla measures that difference, with a score out of 100.','Everyone who stays brings Vision 2030 closer.']);
const SC=[w=>{w.view('tree');w.levels(NONE);w.size(.4);w.person(1,0,0);w.score(50);w.dawn(.42)},w=>{w.view('tree');w.levels(NONE);w.size(.4);w.person(1,0,1);w.score(0);w.dawn(0)},w=>{w.view('tree');w.levels(FULL);w.size(1);w.person(0,1,0);w.score(100);w.dawn(1)},w=>{w.view('tree');w.levels(SAMPLE);w.size(1);w.person(0,1,0);w.score(62);w.dawn(.72)},w=>{w.view('globe');w.levels(FULL);w.size(1);w.person(0,1,0);w.score(100);w.forest(1)}],MK=[.5,0,1,.62,1];
let st=0;const D=4000;let el=0,playing=!rm,lastT=0;
const cap=$('#cap'),segs=$$('#segs button'),pp=$('#pp');
function setBeat(i){if(i===beat)return;beat=i;cap.classList.remove('in');void cap.offsetWidth;cap.textContent=S5[i];cap.classList.add('in');segs.forEach((b,j)=>{b.setAttribute('aria-current',j===i);b.firstChild.style.transform='scaleX('+(j<i?1:0)+')'});if(act==='idea'){mark(MK[i]);if(W)apply()}}
function setPlay(v){playing=v;pp.dataset.s=v?'pause':done?'again':'play';pp.setAttribute('aria-label',v?t('وقّف','Pause'):done?t('عيدها','Replay'):t('شغّل','Play'))}
function tick(n){const dt=Math.min(100,n-(lastT||n));lastT=n;if(playing&&act==='idea'&&!document.hidden&&scrollY<innerHeight*.6){el+=dt;const i=Math.min(4,el/D|0);setBeat(i);segs[i].firstChild.style.transform='scaleX('+Math.min(1,el/D-i)+')';if(el>=D*5){done=true;setPlay(false);if(W){W.map(1,0);st=setTimeout(()=>{if(act==='idea'&&done)W.map(1,1)},2300)}}}
 /* the sun on the strategy curve eases toward where the page is */
 if(Math.abs(cvT-cvS)>.0005){cvS+=(cvT-cvS)*(rm?1:Math.min(1,dt*.009));drawCurve(cvS)}
 if(Math.abs(pnT-pnS)>.0005){pnS+=(pnT-pnS)*(rm?1:Math.min(1,dt*.01));drawPath()}
 requestAnimationFrame(tick)}
segs.forEach((b,i)=>b.onclick=()=>{el=i*D;done=false;setBeat(i);if(rm)segs[i].firstChild.style.transform='scaleX(1)'});
pp.onclick=()=>{if(done){el=0;done=false;beat=-1;setBeat(0);setPlay(true)}else setPlay(!playing)};
/* ---------- hear it, watch it grow, solve it, find more ---------- */
let sy=0,gi=0,hi=0,bi=0;const swap=(e,h)=>{e.classList.remove('in');void e.offsetWidth;e.innerHTML=h;e.classList.add('in')},press=(p,i)=>[...p.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j)),re=x=>{if(W&&act===x)apply()};
const mk=(p,L,h,f)=>L.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=h(x[I],i);b.onclick=()=>f(i);p.append(b)});
function setSay(i){sy=i;press($('#says'),i);swap($('#saw'),'<b>'+t('وش وراها؟','What is behind it?')+'</b>'+SAYS[i][I][2]);re('hear')}
mk($('#says'),SAYS,x=>'<small>'+x[0]+'</small>'+x[1],setSay);
$('#gr').innerHTML=GROW.map((g,i)=>'<li style="--w:'+(50+i*10)+'%"><b>'+g[I][0]+'</b><span>'+g[I][1]+'</span></li>').join('');
function setGrow(i){gi=i;[...$('#gr').children].forEach((e,k)=>{e.classList.toggle('up',k<=i);e.inert=k>i});$('#gn').textContent=i<5?t('وبعدين؟','And then?'):t('عيدها','Replay');re('grow')}
$('#gn').onclick=()=>setGrow((gi+1)%6);
function setHow(i){hi=i;press($('#hw'),i);re('how')}
mk($('#hw'),HOW,(x,i)=>'<i>'+(i+1)+'</i><span><b>'+x[0]+'</b>'+x[1]+'</span>',setHow);
function setBr(i){bi=i;press($('#bc'),i);const x=BR[i][I];swap($('#bi'),'<p><b>'+t('يكشف','It reveals')+'</b>'+x[1]+'</p><p><b>'+t('فنصلح','So we fix')+'</b>'+x[2]+'</p>');re('branch')}
mk($('#bc'),BR,x=>x[0],setBr);
/* ---------- one employee, two welcomes ---------- */
let way=1,dayI=0,jT=0,jDone=false,dnv=1;const jd=$('#jd'),dq=$('#dq'),dn=$('#dn'),wa=$$('#ways button');
function setDay(i,w=way){const ch=i!==dayI||w!==way||!dq.textContent;dayI=i;way=w;jd.value=i;wa.forEach((b,j)=>b.setAttribute('aria-pressed',j===w));$('#journey').dataset.way=w;const D=DAYS[i],from=dnv,to=D[0],t0=performance.now();jd.setAttribute('aria-valuetext',t('اليوم ','Day ')+to);
 (function run(n){const k=rm?1:cl((n-t0)/450);dnv=Math.round(from+(to-from)*k);dn.textContent=dnv;if(k<1&&dayI===i)requestAnimationFrame(run)})(performance.now());
 if(ch){dq.classList.remove('in');void dq.offsetWidth;dq.textContent=D[1+I][w];dq.classList.add('in')}if(W&&act==='journey')apply()}
function sceneJ(){W.view('tree');const i=dayI;if(!way){if(i===0){W.levels(NONE);W.size(.4);W.person(1,0,0);W.score(12);W.dawn(.4)}else{W.person(0,1,0);W.levels(FULL.map((_,k)=>i===1?(k%2?1:2):i===2?2:3));W.size([0,.5,.72,.88,1][i]);W.score([0,28,52,78,100][i]);W.dawn([0,.5,.65,.82,1][i])}}
 else{if(i===0){W.levels(NONE);W.size(.4);W.person(1,0,1);W.score(5);W.dawn(.08)}else{W.person(0,1,0);W.levels(FULL.map((_,k)=>i===1?(k%3?0:1):i===2?(k%4?0:1):i===3?0:null));W.size([0,.5,.55,.55,.5][i]);W.score([0,16,12,6,0][i]);W.dawn([0,.3,.22,.1,0][i])}}}
const stopJ=()=>{clearInterval(jT);jDone=true};
jd.oninput=()=>{stopJ();setDay(+jd.value)};wa.forEach((b,i)=>b.onclick=()=>{stopJ();setDay(dayI,i)});
function demoJ(){if(jDone||rm)return;jDone=true;jT=setInterval(()=>{if(act!=='journey')return;if(dayI>=4){clearInterval(jT);return}setDay(dayI+1)},2300)}
/* ---------- hand-drawn stroke under the words that matter ---------- */
$$('.ink').forEach((e,i)=>{const p=['M3 9C40 3 88 4 130 6S180 7 197 4','M4 6C52 10 96 3 142 5S182 9 196 6','M3 7C30 4 70 9 108 6S168 3 197 8'][i%3];e.insertAdjacentHTML('beforeend','<svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="'+p+'"/></svg>')});
if('IntersectionObserver'in window){const io=new IntersectionObserver(x=>x.forEach(e=>e.isIntersecting&&(e.target.classList.add('drawn'),io.unobserve(e.target))),{threshold:.9});$$('.ink').forEach(e=>io.observe(e))}else $$('.ink').forEach(e=>e.classList.add('drawn'));
/* ---------- today -> 2030: a gentle curve driven by scroll ---------- */
const cv=$('#cv'),cp=$('#cvp'),cg=$('#cvg'),cs=$('#cvs'),CL=cp.getTotalLength(),stops=$$('#stops button'),steps=$$('#steps article'),AT=[.015,.34,.66,.985];
let cvT=0,cvS=-1,stp=-1;cg.style.strokeDasharray=CL;
function drawCurve(p){const L=(AT[0]+(AT[3]-AT[0])*p)*CL,q=cp.getPointAtLength(L);cg.style.strokeDashoffset=CL-L;cs.setAttribute('transform','translate('+q.x+' '+q.y+')')}
function placeStops(){stops.forEach((b,i)=>{const q=cp.getPointAtLength(AT[i]*CL);b.style.insetInlineStart=q.x/600*100+'%';b.style.top=q.y/210*100+'%'})}
function setStep(i){if(i===stp)return;stp=i;steps.forEach((a,j)=>{a.classList.toggle('on',j===i);a.inert=j!==i});stops.forEach((b,j)=>{b.classList.toggle('past',j<=i);b.setAttribute('aria-current',j===i)});if(act==='today'&&W)apply()}
const today=$('#today');
stops.forEach((b,i)=>b.onclick=()=>scrollTo({top:today.offsetTop+(today.offsetHeight-innerHeight)*(i/3)+2,behavior:rm?'auto':'smooth'}));
/* ---------- measure ---------- */
const box=$('#q'),dots=$('#dots');
Q.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',t('الممارسة ','Practice ')+(i+1));b.onclick=()=>go(i);dots.append(b)});
function go(i){cur=i;drawQ();if(W&&act==='measure')W.focus(i)}
function paint(){const s=total();$('#sc').textContent=s;[...dots.children].forEach((b,i)=>{b.dataset.v=ans[i]==null?'':ans[i];b.setAttribute('aria-current',cur===i);b.hidden=!set.includes(i)});dots.style.gridTemplateColumns='repeat('+set.length+',1fr)';$('#qn').textContent=set===QK?t('5 أسئلة','5 questions'):t('20 سؤال','20 questions');if(act==='measure'){mark(s/100);if(W)apply()}}
function drawQ(){const i=cur,all=set.every(k=>ans[k]!=null);
 if(i>=20&&all){const ax=AX.map((a,k)=>[a,set.filter(i=>i>>2===k).reduce((s,i,_,z)=>s+ans[i]/z.length,0)/3*100]),s=total(),lv=t(['في البداية','ينمو','متقدم','قدوة'],['Beginner','Developing','Advanced','Leading'])[s<40?0:s<60?1:s<80?2:3],low=set.map(k=>[ans[k],k]).filter(x=>x[0]<3).sort((a,b)=>a[0]-b[0]).slice(0,3);
  box.innerHTML='<h3 class="lvl">'+lv+'</h3><ul class="bars">'+ax.map(a=>'<li><span>'+a[0]+'</span><i style="--v:'+a[1]/100+'"></i><b>'+Math.round(a[1])+'</b></li>').join('')+'</ul>'+(low.length?'<p class="ax">'+t('ابدأ بهذي','Start with these')+'</p><ol class="low">'+low.map(l=>'<li>'+Q[l[1]][I][0]+'</li>').join('')+'</ol>':'')+'<div class="nav">'+(set===QK?'<button type="button" class="btn o" id="mr">'+t('كمّل للعشرين','Do all 20')+'</button>':'')+'<button type="button" class="btn" id="sv">'+t('احفظ البطاقة','Save the card')+'</button><button type="button" id="rst">'+t('من جديد','Start over')+'</button></div>';
  if($('#mr'))$('#mr').onclick=()=>{set=ALL;go(ans.findIndex(v=>v==null))};$('#sv').onclick=()=>card(s,lv,ax);$('#rst').onclick=()=>{ans.fill(null);set=QK;go(QK[0]);paint()};paint();return}
 if(i>=20){cur=set.find(k=>ans[k]==null);return drawQ()}
 const at=set.indexOf(i);
 const q=Q[i][I];
 box.innerHTML='<p class="ax">'+AX[i>>2]+' <span>'+(at+1)+t(' من ',' of ')+set.length+'</span></p><div class="qq"><h3 id="qt">'+q[0]+'</h3><p class="hint">'+q[pro?2:1]+'</p></div><div class="op" role="group" aria-labelledby="qt">'+LV.map((l,v)=>'<button type="button" data-v="'+v+'" aria-pressed="'+(ans[i]===v)+'"><i></i>'+l+'</button>').join('')+'</div><div class="nav">'+(at?'<button type="button" id="bk">'+t('رجوع','Back')+'</button>':'')+'<button type="button" id="smp">'+t('عبّها بمثال جاهز','Fill with a sample')+'</button></div>';
 box.querySelectorAll('.op button').forEach(b=>b.onclick=()=>{ans[i]=+b.dataset.v;box.querySelectorAll('.op button').forEach(x=>x.setAttribute('aria-pressed',x===b));paint();if(W)W.focus(i);clearTimeout(go.t);go.t=setTimeout(()=>{const L=set.filter(k=>ans[k]==null),n=L.length?(L.find(k=>k>i)??L[0]):20;go(n)},rm?250:620)});
 if(at)$('#bk').onclick=()=>go(set[at-1]);$('#smp').onclick=()=>{clearTimeout(go.t);ans=SAMPLE.map((v,k)=>set.includes(k)?v:ans[k]);cur=20;drawQ()};paint()}
/* ---------- vision ---------- */
const gl=$('#goals');
GOALS.forEach((g,i)=>{const b=document.createElement('button'),x=g.x[I];b.type='button';b.innerHTML='<i>'+x[0]+'</i><span><b>'+x[1]+'</b>'+x[2]+'</span>';b.onclick=()=>setGoal(i);gl.append(b)});
$('#gd').innerHTML='<p class="obj"><b>'+t('يدعم الهدف 4 في رؤية 2030','Supports Vision 2030 objective 4')+'</b>'+t('زيادة معدلات التوظيف','Increase employment')+'</p><p class="fine">'+t('هذا منطق الفكرة، والقياس هو اللي يثبته.','This is the logic of the idea. Measurement is what proves it.')+'</p>';
function setGoal(i){goal=i;[...gl.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(W&&act==='vision')apply()}
let vT=0,vD=false;gl.addEventListener('click',()=>{vD=true;clearInterval(vT)});function demoV(){if(vD||rm)return;vD=true;vT=setInterval(()=>{if(act!=='vision')return;if(goal>=2){clearInterval(vT);return}setGoal(goal+1)},2200)}
/* ---------- baseline ---------- */
const bs=$('#bs'),BASE=40;let ba=null,bDone=false;
const wd=d=>d%100===0?d+' موظف زيادة':d===10?'10 موظفين زيادة':d+' موظف زيادة';
function setB(v){bs.value=v;const r=70-Math.round(v),d=(BASE-r)*10;$('#bp').textContent=r+'%';bs.setAttribute('aria-valuetext',r+t('% يغادرون','% leave'));$('#base').dataset.d=d>0?'good':d<0?'bad':'';
 $('#br').innerHTML=d>0?t('<b>'+wd(d)+' يبقون</b>من كل 1000. يعني '+d+' وظيفة ما نرجع ندوّر لها بديل.','<b>'+d+' more people stay</b>out of every 1,000. That is '+d+' jobs you do not refill.'):d<0?t('<b>'+wd(-d)+' يروحون</b>من كل 1000 موظف جديد.','<b>'+-d+' more people leave</b>out of every 1,000 new hires.'):t('<b>من هنا نبدأ</b>600 يبقون، و400 يروحون.','<b>We start here</b>600 stay, 400 leave.');
 if(W&&act==='base')sceneB(r)}
function sceneB(r){const k=(100-r)/5;W.levels(Array.from({length:20},(_,i)=>(i*7)%20<Math.floor(k)?3:0));W.score(100-r);W.dawn(cl((75-r)/60,.05,1))}
bs.oninput=()=>{cancelAnimationFrame(ba);bDone=true;setB(+bs.value)};
function demoB(){if(bDone)return;bDone=true;if(rm)return;const t0=performance.now(),f=n=>{const k=cl((n-t0-1500)/2600);setB(30+15*k*k*(3-2*k));if(k<1)ba=requestAnimationFrame(f)};ba=requestAnimationFrame(f)}
/* ---------- scale ---------- */
const rg=$('#rg'),ct=$('#ct');let auto=null,mapOn=0,mt=0,swept=false;const mb=$$('#mm button');
function setN(n){n=Math.round(n);rg.value=n;ct.textContent=n;$('#ph').textContent=t(['جهة وحدة تعرف درجتها وتصلح.','جهات تقارن نفسها بجهات تشبهها.','قطاعات تتنافس على بيئة عمل أحسن.','اللي نجح عند جهة، ينتقل لغيرها.','والموظف هو الكسبان في كل مكان.'],['One employer knows its score and fixes.','Employers compare with others like them.','Sectors compete on better workplaces.','What works in one place moves to others.','And people win everywhere.'])[n<2?0:n<700?1:n<1500?2:n<2030?3:4];if(act==='scale'&&W)W.forest(n/2030)}
function setMap(v){mapOn=v;clearTimeout(mt);mb.forEach((b,i)=>b.setAttribute('aria-pressed',i===v));if(W){W.map(v,v?0:1);if(v)mt=setTimeout(()=>W.map(1,1),rm?0:2300)}if(v)$('#ph').textContent=t('نفس النخيل على أرضه، والشمس تطلع عليه من الشرق.','The same palms on their own land, at sunrise.')}
mb.forEach((b,i)=>b.onclick=()=>{cancelAnimationFrame(auto);if(auto!==null){auto=null;setN(2030)}swept=true;setMap(i)});
rg.oninput=()=>{cancelAnimationFrame(auto);auto=null;if(!mapOn)clearTimeout(mt);setN(+rg.value)};
function sweep(){if(swept)return;swept=true;if(rm){setN(2030);setMap(1);return}const t0=performance.now(),f=n=>{const k=cl((n-t0-500)/4200);setN(1+2029*k*k*(3-2*k));if(k<1)auto=requestAnimationFrame(f);else mt=setTimeout(()=>{if(act==='scale')setMap(1)},2600)};auto=requestAnimationFrame(f)}
/* ---------- card to keep ---------- */
async function card(s,lv,ax){const w=1080,h=1350,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#0A1A33';x.fillRect(0,0,w,h);
 if(W)x.drawImage(W.snap(1080,800),0,110);const g=x.createLinearGradient(0,640,0,920);g.addColorStop(0,'#0A1A3300');g.addColorStop(1,'#0A1A33');x.fillStyle=g;x.fillRect(0,640,w,280);x.fillStyle='#0A1A33';x.fillRect(0,908,w,h);x.fillRect(0,0,w,110);
 x.direction=en?'ltr':'rtl';const S=en?64:w-64,E=w-S,p=(q,X,Y,z,f,b,a)=>{x.fillStyle=f;x.font=(b||400)+' '+z+'px T';x.textAlign=a||'start';x.fillText(q,X,Y)};
 p(t('مطلع','Matla'),S,74,44,'#fff',700);p(t('مبادرة شخصية مستقلة','Independent personal initiative'),E,72,26,'#E8D29C',500,'end');x.fillStyle='#D4B56A';x.fillRect(0,107,w,3);
 p(String(s),S,1010,150,'#D4B56A',700);const nw=x.measureText(String(s)).width,q=en?1:-1;p(t('من 100','out of 100'),S+q*(nw+24),1010,34,'#C9D3E3');p(lv,S+q*(nw+24),955,46,'#fff',700);
 ax.forEach((a,i)=>{const y=1072+i*40;p(a[0],S,y+9,25,'#fff',500);const L=w-64-330-70,X=en?330:134;x.fillStyle='#ffffff26';x.fillRect(X,y-4,L,12);x.fillStyle='#D4B56A';const f=L*a[1]/100;x.fillRect(en?X:X+L-f,y-4,f,12);p(String(Math.round(a[1])),E,y+9,25,'#fff',700,'end')});
 p(t('نتيجة استرشادية، مو تصنيف رسمي','Indicative result, not an official rating'),S,1312,24,'#A9B6CC');x.direction='ltr';p('matla.thameralshehri.sa',E,1312,24,'#A9B6CC',500,en?'right':'left');
 const b=await new Promise(z=>c.toBlob(z,'image/png')),f=new File([b],'matla-'+s+'.png',{type:'image/png'});window.__card=c;
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
/* ---------- today's sunrise ---------- */
const CT=[['الرياض','Riyadh',24.71,46.68],['جدة','Jeddah',21.54,39.17],['مكة المكرمة','Makkah',21.42,39.83],['المدينة المنورة','Madinah',24.47,39.61],['الدمام','Dammam',26.42,50.09],['الأحساء','Al-Ahsa',25.38,49.59],['بريدة','Buraydah',26.33,43.97],['حائل','Hail',27.52,41.69],['عرعر','Arar',30.98,41.04],['سكاكا','Sakaka',29.97,40.21],['تبوك','Tabuk',28.38,36.57],['العلا','AlUla',26.61,37.92],['الطائف','Taif',21.27,40.42],['الباحة','Al-Baha',20.01,41.47],['أبها','Abha',18.22,42.5],['جازان','Jazan',16.89,42.55],['نجران','Najran',17.49,44.13]];
function rise(la,lo){const n=new Date(Date.now()+108e5),J=Math.floor((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-Date.UTC(n.getUTCFullYear(),0,0))/864e5),R=Math.PI/180,g=2*Math.PI/365*(J-1+.25),e=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),d=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),H=Math.acos(Math.cos(90.833*R)/(Math.cos(la*R)*Math.cos(d))-Math.tan(la*R)*Math.tan(d))/R,m=Math.round(720-4*(lo+H)-e+180);return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
// the sun's own route: cities in the order it reaches them today, one every two seconds
const RT=CT.map(c=>[c[I],rise(c[2],c[3]),c[3]]).sort((a,b)=>a[1]<b[1]?-1:a[1]>b[1]?1:b[2]-a[2]),sr=$('#sr'),srt=$('#srt');let ci=0,rT=0;
sr.innerHTML='<span class="ghost" aria-hidden="true">'+RT.map(c=>'<i>'+c[0]+'</i>').join('')+'</span><span class="now"></span>';srt.innerHTML='<span class="dg"></span><span class="dg"></span><span>:</span><span class="dg"></span><span class="dg"></span>';
function showRise(){const c=RT[ci],n=sr.lastChild;n.textContent=c[0];n.classList.remove('in');void n.offsetWidth;n.classList.add('in');srt.setAttribute('aria-label',c[1]);const d=c[1].replace(':','');srt.querySelectorAll('.dg').forEach((e,k)=>{if(e.textContent===d[k])return;e.textContent=d[k];e.classList.remove('in');void e.offsetWidth;e.classList.add('in')})}
const nextRise=()=>{ci=(ci+1)%RT.length;showRise()},stopRise=()=>{clearInterval(rT);rT=0};let rOff=rm;
sr.onclick=()=>{rOff=!rOff;sr.setAttribute('aria-pressed',rOff);if(rOff)stopRise();if(rm||!rOff)nextRise();if(!rOff&&!rT)rT=setInterval(()=>document.hidden||nextRise(),2000)};showRise();
if('IntersectionObserver'in window)new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!rOff&&!rT)rT=setInterval(()=>document.hidden||nextRise(),2000);else if(!v)stopRise()}).observe(srt);
/* ---------- hover ---------- */
const tip=$('#tip');let tq=0;
if(matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('pointermove',e=>{if(!W)return;W.mouse(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);if(tq)return;tq=requestAnimationFrame(()=>{tq=0;const ok=sceneOn&&(act==='measure'||act==='vision')&&!e.buttons&&!e.target.closest('.pan,.top,.sheet,.path'),i=ok?W.pick(e.clientX,e.clientY):-1;tip.hidden=i<0;if(i>=0){tip.innerHTML='<b>'+AX[i>>2]+'</b>'+Q[i][I][0]+(act==='measure'&&ans[i]!=null?'<i>'+LV[ans[i]]+'</i>':'');tip.style.transform='translate('+cl(e.clientX+18,10,innerWidth-290)+'px,'+Math.min(innerHeight-120,e.clientY+18)+'px)'}})},{passive:true});
$('#lang').addEventListener('click',e=>{e.preventDefault();const b=$$('section[id]').reverse().find(x=>x.getBoundingClientRect().top<innerHeight*.45);location.href=$('#lang').getAttribute('href')+(b&&b.id!=='idea'?'#'+b.id:'')});
/* ---------- side path: stops on the curved edge ---------- */
const acts=$$('.act'),path=$('.path'),pb=$$('.path a'),psun=$('#psun');let pnT=0,pnS=-1;
const edge=y=>{const h=innerHeight-68,b=Math.min(130,innerWidth*.075),k=(y-h/2)/(h/2);return b*(1-Math.sqrt(Math.max(0,1-k*k)))};
function drawPath(){if(mob())return;const h=innerHeight-68,at=p=>{const y=h*(.24+.52*p);return[y,edge(y)]};pb.forEach((a,i)=>{const[y,x]=at(i/(pb.length-1));a.style.top=y+'px';a.style.insetInlineEnd=x+'px'});const[y,x]=at(cl(pnS));psun.style.transform='translate('+(en?-x:x)+'px,'+y+'px)'}
/* ---------- scene per act ---------- */
const YOUH=w=>{w.view('tree');w.levels(NONE);w.size(.4);w.person(1,0,1);w.score(12);w.dawn(.2)};let ck=0;
function layout(){if(!W)return;const m=mob();clearTimeout(ck);if(act==='idea'||m)W.clip(null);else ck=setTimeout(()=>{const w=innerWidth*.52,a=Math.min(130,innerWidth*.075)+4,v=document.documentElement.clientWidth-w+a;W.clip(en?[w-a,v]:[0,v])},rm?0:1000);
 if(act==='idea'){m?(W.fit(.62,1),W.offset(0,-.03)):(W.fit(.7,.5),W.offset(SX*.22,-.02));return}
 if(!m){W.fit(.8,.44);W.offset(SX*.265,-.01);return}
 const H=innerHeight-68,pn=$('#'+act+' .pan').offsetHeight,v=cl((H-pn+14)/H,.24,.7);W.fit(v,1);W.offset(0,.5-v/2)}
function apply(){if(!W)return;layout();W.hi(null);if(act!=='scale'){clearTimeout(st);const m=act==='idea'&&beat===4&&done||false;if(m&&act==='today'){W.map(1,0);st=setTimeout(()=>{if(act==='today'&&stp===3)W.map(1,1)},2300)}else W.map(m?1:0,1)}
 if(act==='idea'&&beat>=0)SC[beat](W);
 if(act==='hear')YOUH(W);
 if(act==='grow'){W.view('tree');W.person(gi<2?1:0,gi>1?1:0,gi<2?1:0);W.levels(gi<2?NONE:FULL.map((_,k)=>gi>=4?null:k%(gi+1)?0:1));W.size(gi<2?.4:.5);W.score([20,12,6,4,2,0][gi]);W.dawn([.35,.25,.16,.1,.05,0][gi])}
 if(act==='how'){W.view('tree');W.person(0,1,0);W.levels(hi===0?NONE:hi===1?SAMPLE:FULL);W.size([.5,.8,1][hi]);W.score([20,62,100][hi]);W.dawn([.35,.62,1][hi])}
 if(act==='branch'){W.view('tree');W.person(0,1,0);W.levels(FULL);W.size(1);W.score(80);W.dawn(.75);W.hi(BR[bi][2]);W.focus(BR[bi][2][0])}
 if(act==='journey'){sceneJ();demoJ()}
 if(act==='today')SC[[0,1,1,2][Math.max(0,stp)]](W);
 if(act==='base'||act==='vision'||act==='measure'){W.view('tree');W.person(0,1);W.size(1)}
 if(act==='measure'){const s=total();W.levels(ans);W.size(.5+.5*Math.min(1,ans.filter(v=>v!=null).length/8));W.score(s);W.dawn(.12+.88*s/100)}
 if(act==='base'){sceneB(70-Math.round(+bs.value));demoB()}
 if(act==='vision'){const g=GOALS[goal];W.levels(FULL.map(()=>g.l));W.size(g.z);W.score([35,70,100][goal]);W.dawn(g.d);demoV()}
 if(act==='scale'){W.view('globe');W.person(0,1);W.levels(FULL);W.size(1);W.score(100);W.forest(+rg.value/2030);W.map(mapOn,mapOn?1:null);sweep()}}
let sceneOn=true,still=rm;const bar=$('#bar');
function onScroll(){const m=innerHeight*.52;let a=null,ix=0;acts.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<=m&&r.bottom>m){a=s.id;ix=i}});
 const sh=$('.sheet').getBoundingClientRect().top;sceneOn=sh>0;document.body.classList.toggle('insheet',sh<innerHeight*.75);if(W)W.run(sceneOn&&!document.hidden&&!still);
 const tr=today.getBoundingClientRect(),p=cl(-tr.top/(tr.height-innerHeight));cvT=p;setStep(Math.min(3,Math.round(p*3)));
 bar.style.transform='scaleX('+cl(scrollY/(document.documentElement.scrollHeight-innerHeight))+')';
 if(a){const r=$('#'+a).getBoundingClientRect(),f=cl((m-r.top)/r.height);pnT=cl((ix-1+f-.52)/(acts.length-2))}
 if(a&&a!==act||!acts[0].dataset.k){acts[0].dataset.k=1;act=a||act;document.body.dataset.act=act;acts.forEach(s=>s.classList.toggle('on',s.id===act));mark(act==='measure'?total()/100:act==='idea'?MK[Math.max(0,beat)]:.5);if(act==='scale'&&!swept)setN(1);
  pb.forEach(x=>x.setAttribute('aria-current',x.hash==='#'+act));$$('.top nav a').forEach(x=>x.toggleAttribute('aria-current',x.hash==='#'+act));apply();if(still&&W){W.jump();W.step(.016,1)}}}
addEventListener('scroll',onScroll,{passive:true});document.addEventListener('visibilitychange',onScroll);
let rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{if(innerWidth===rw&&Math.abs(innerHeight-rh)<140)return;rw=innerWidth;rh=innerHeight;pnS=pnT;drawPath();if(!W)return;W.resize();apply();if(still){W.jump();W.step(.016,1)}});
setSay(0);setGrow(0);setHow(0);setBr(0);setDay(0);placeStops();setGoal(0);setMode(0);cur=QK[0];drawQ();setN(2030);setB(30);setPlay(playing);setStep(0);onScroll();drawCurve(0);cvS=0;pnS=pnT;drawPath();
/* ---------- text first, scene after paint ---------- */
function boot(){try{W=makeWorld($('#scene'),{land:(en?'../':'')+'img/land.webp',onTex(){if(still&&W){W.jump();W.step(.016,1)}},still:rm,input:document.querySelector('main'),onTap(x,y){if(act!=='measure'){W.gust();return}const i=W.pick(x,y);if(i>=0){if(!set.includes(i))set=ALL;go(i)}}});
  const raw=W;if(rm){const wrap=f=>(...a)=>{const r=f(...a);clearTimeout(boot.t);boot.t=setTimeout(()=>{raw.jump();raw.step(.016,1)},30);return r};['levels','score','hi','forest','view','map'].forEach(k=>{W[k]=wrap(W[k].bind(W))})}
  $('#scene').addEventListener('webglcontextlost',e=>{e.preventDefault();document.documentElement.classList.add('no3d')});
  if(beat<0)setBeat(0);apply();W.jump();W.step(.016,1);document.documentElement.classList.add('ready');W.run(!still)}
 catch(e){console.error(e);document.documentElement.classList.add('no3d','ready')}
 el=0;lastT=0;requestAnimationFrame(tick);onScroll();window.__w=W}
cap.textContent=S5[0];
(document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,900))]):Promise.resolve()).then(()=>requestAnimationFrame(()=>setTimeout(boot,60)));
