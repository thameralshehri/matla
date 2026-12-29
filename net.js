(()=>{const ar=document.documentElement.lang!=='en',$=i=>document.getElementById(i),M=$('nmap');if(!M)return;
const L=ar?{g:'يعطي',t:'ياخذ',o:'المالك المقترح'}:{g:'Gives',t:'Gets',o:'Proposed owner'};
const N=ar?[
['وزارة الموارد البشرية',50,50,'تملك المؤشر','تجمع الأرقام، وتعتمد طريقة الحساب، وتنشر النتيجة بالقطاع والمنطقة.','صورة وطنية: كيف تستقبل الجهات موظفها الجديد، ووين الخلل بالضبط.','هي اللي تقدر تربط الكل مع بعض، وتحوّل الرقم إلى قرار.'],
['قوى',50,11,'تعرف متى بدأ ومتى انتهى','تاريخ بداية العقد ونهايته في القطاع الخاص.','صورة عن جودة العقود: كم عقد يكمل فترة التجربة.','اللي يطلع فجأة وبدون إشعار، تاريخ عقده يبيّنه.'],
['التأمينات الاجتماعية',84,30.5,'تعرف وين راح بعدها','هل تسجّل عند جهة ثانية، أو وقف اشتراكه.','تشوف استقرار المشتركين الجدد من بدري.','تفرّق بين اللي انتقل لوظيفة ثانية، واللي طلع من السوق كله. الثاني هو اللي يهم البطالة.'],
['الشركات الخاصة',84,69.5,'تقيس وتصلح','تقييمها لعشرين ممارسة في استقبال موظفها الجديد.','درجة من 100، وأضعف محور عندها، ووش تصلح أول.','هنا يصير التغيير الحقيقي، عند باب الشركة.'],
['الجهات الحكومية',50,89,'تقيس بنفس المسطرة','نفس العشرين ممارسة، وتواريخ المباشرة والمغادرة من أنظمتها.','تقارن نفسها بنفسها كل دورة، وتشارك اللي نجح معها.','المسطرة الوحدة تخلي القطاعين يتعلمون من بعض.'],
['الموظف الجديد',16,69.5,'يقول لنا ليش','جواب قصير ومجهول في اليوم 7 و30 و90.','جهة تسمعه وتصلح قبل ما يفكر يترك.','السجلات تقول كم واحد طلع. هو الوحيد اللي يقول ليش.'],
['مركز تعزيز الصحة النفسية',16,30.5,'يضبط الأسئلة','رأي مختص في الأسئلة اللي تمس راحة الموظف وضغطه.','إشارة مبكرة: وين يزيد الضغط على الموظفين الجدد.','هذا المركز الوطني المختص، وعنده مشاريع للصحة النفسية في بيئة العمل.']]:[
['Ministry of Human Resources',50,50,'Owns the indicator','Gathers the numbers, approves the method and publishes results by sector and region.','A national picture: how employers receive new hires, and where it goes wrong.','It can connect everyone, and turn the number into a decision.'],
['Qiwa',50,11,'Knows when it started and ended','Contract start and end dates in the private sector.','A view of contract quality: how many outlast probation.','When someone leaves without notice, the contract date still shows it.'],
['GOSI',84,30.5,'Knows where they went next','Whether they registered with another employer, or stopped.','An early view of how stable new contributors are.','It separates those who changed jobs from those who left the market. The second group is what matters for unemployment.'],
['Private companies',84,69.5,'Measure and fix','Their own rating on 20 onboarding practices.','A score out of 100, their weakest area, and what to fix first.','This is where change really happens, at the company door.'],
['Government entities',50,89,'Use the same ruler','The same 20 practices, with start and exit dates from their own systems.','They compare with themselves each cycle, and share what worked.','One ruler lets both sectors learn from each other.'],
['The new hire',16,69.5,'Tells us why','A short anonymous answer on days 7, 30 and 90.','An employer that listens and fixes things before they think of leaving.','Records say how many left. Only the person can say why.'],
['Mental health promotion center',16,30.5,'Shapes the questions','Expert input on questions about comfort and pressure.','An early signal of where pressure on new hires is rising.','It is the specialized national center, with projects on mental health at work.']];
const P=ar?[
['التوظيف',['الوزارة تشوف وين التهيئة ضعيفة','الجهة تعرف أضعف نقطة في استقبالها وتصلحها','ناس أكثر تكمل في وظيفتها، وما ترجع تدوّر'],'الهدف 4 في رؤية 2030','زيادة معدلات التوظيف','البطالة بين السعوديين وصلت 6.5% في الربع الثاني 2026، ومستهدف 2030 في تقرير الرؤية السنوي 7%. الرقم تحقق، والتحدي إنه يثبت.'],
['الصحة النفسية',['نسأل الموظف: المطلوب منك واضح؟ وفيه أحد يدعمك؟','الضغط يبان في أول شهر، مو في خطاب الاستقالة','مديره يتدخل بدري، والموظف يبدأ وهو مرتاح'],'الهدف 2 في رؤية 2030','تمكين حياة عامرة وصحية','مطلع ما يشخّص أحد، ولا يقيس الصحة النفسية نفسها. يقيس ظروف البداية اللي ممكن تأثر فيها، والإجابات مجهولة.'],
['الصحة التنظيمية',['كل الجهات تنقاس بنفس المسطرة','كل جهة تعرف أضعف محور عندها، وتقارن نفسها بنفسها','أدوار أوضح، وبداية أسرع، وخروج أقل'],'الهدف 5.2.3 في رؤية 2030','تحسين إنتاجية موظفي الحكومة','الأثر نفسه ينفع القطاع الخاص، بس هذا الهدف بالذات مكتوب للجهات الحكومية.'],
['الشباب',['نمسك بيد الخريج في أول وظيفة','ينجح فيها ويكمل','جيل جاهز لسوق العمل'],'الهدف 4.2.1 في رؤية 2030','تحسين جاهزية الشباب لدخول سوق العمل','أول وظيفة تعلّم أكثر من أي دورة.'],
['الكفاءات الوافدة',['أموره مرتبة من أول أسبوع','يركز في شغله ويبقى','المملكة وجهة للكفاءات'],'الهدف 4.4.2 في رؤية 2030','تحسين ظروف العمل للوافدين','يشمل الإقامة والتأمين والسكن إن وجد.']]:[
['Employment',['The ministry sees where onboarding is weak','Each employer finds its weakest point and fixes it','More people stay in the job, and do not go back to searching'],'Vision 2030, objective 4','Increase employment','Saudi unemployment was 6.5% in Q2 2026. The 2030 target in the Vision annual report is 7%. The number is met. The challenge is keeping it.'],
['Mental health',['We ask: is your role clear? Is someone supporting you?','Pressure shows in the first month, not in the resignation letter','The manager steps in early, and the person starts at ease'],'Vision 2030, objective 2','Enable a fulfilling and healthy life','Matla does not diagnose anyone or measure mental health itself. It measures starting conditions that may affect it, and answers are anonymous.'],
['Organizational health',['Every employer is measured with the same ruler','Each one knows its weakest area and compares with itself','Clearer roles, a faster start and fewer exits'],'Vision 2030, objective 5.2.3','Improve productivity of government employees','The effect helps private companies too, but this objective is written for government.'],
['Youth',['We guide graduates through a first job','They succeed and carry on','A generation ready for work'],'Vision 2030, objective 4.2.1','Improve readiness of youth to enter the labor market','A first job teaches more than any course.'],
['Expat talent',['Everything is in order from week one','They focus on work, and stay','The Kingdom attracts talent'],'Vision 2030, objective 4.4.2','Improve working conditions for expats','Covers residency, insurance and any housing.']];
M.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true">'+N.slice(1).map((n,i)=>`<g data-l="${i+1}"><path d="M${n[1]} ${n[2]}L50 50"/><path class="p" pathLength="1" d="M${n[1]} ${n[2]}L50 50"/></g>`).join('')+'</svg>'+N.map((n,i)=>`<button type="button" data-i="${i}" style="left:${n[1]}%;top:${n[2]}%">${i?'':`<small>${L.o}</small>`}<span>${n[0]}</span></button>`).join('');
const B=[...M.querySelectorAll('button')],G=[...M.querySelectorAll('g')];
const show=i=>{const n=N[i];B.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));G.forEach((g,k)=>g.classList.toggle('on',!i||k+1===i));
$('ninfo').innerHTML=`<div class="in"><h3>${n[0]}</h3><p class="nr">${n[3]}</p><dl><div><dt>${L.g}</dt><dd>${n[4]}</dd></div><div><dt>${L.t}</dt><dd>${n[5]}</dd></div></dl><p class="nw">${n[6]}</p></div>`};
B.forEach((b,i)=>b.onclick=()=>show(i));
const T=$('ntabs');T.innerHTML=P.map(p=>`<button type="button">${p[0]}</button>`).join('');const TB=[...T.children];
const path=i=>{const p=P[i];TB.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('npath').innerHTML=`<ol>${p[1].map((x,k)=>`<li style="--i:${k}"><b>${k+1}</b><span>${x}</span></li>`).join('')}<li class="goal" style="--i:3"><small>${p[2]}</small><span>${p[3]}</span></li></ol><p class="nf">${p[4]}</p>`};
TB.forEach((b,i)=>b.onclick=()=>path(i));show(0);path(0);
if(matchMedia('(min-width:900px)').matches)document.querySelectorAll('.kg').forEach(d=>d.open=true);
/* the race: invented employers, four cycles */
const R=ar?[['شركة تقنية',[71,74,76,78]],['مستشفى',[63,68,74,79]],['جهة حكومية',[58,66,75,83]],['مصنع',[41,55,68,77]],['متجر تجزئة',[36,45,57,66]]]:[['Tech company',[71,74,76,78]],['Hospital',[63,68,74,79]],['Government entity',[58,66,75,83]],['Factory',[41,55,68,77]],['Retail store',[36,45,57,66]]];
let c=0,m=0;const O=$('rl'),S=[...$('rs').children],Z=$('rn');O.innerHTML=R.map(r=>`<li><b></b><span>${r[0]}</span><i><u></u></i><strong></strong><em></em></li>`).join('');const K=[...O.children];
const draw=()=>{const g=i=>R[i][1][c]-R[i][1][0],o=R.map((_,i)=>i).sort((a,b)=>m?g(b)-g(a)||R[b][1][c]-R[a][1][c]:R[b][1][c]-R[a][1][c]);o.forEach((i,k)=>{const e=K[i];e.style.transform=`translateY(${k*100}%)`;e.classList.toggle('first',!k);e.children[0].textContent=k+1;e.querySelector('u').style.transform=`scaleX(${R[i][1][c]/100})`;e.children[3].textContent=R[i][1][c];e.children[4].textContent=c?'+'+g(i):''});S.forEach((b,k)=>b.setAttribute('aria-pressed',k===m));Z.textContent=c<3?(ar?'الدورة الجاية':'Next cycle'):(ar?'من البداية':'Start over')};
S.forEach((b,k)=>b.onclick=()=>{m=k;draw()});Z.onclick=()=>{c=(c+1)%4;draw()};draw()
/* the worked example: [name, question, [practice, company 0-3, confirmed of 10]x4] */
const X=ar?[
['الامتثال','حقوقه محفوظة، وكل شي جاهز؟',[['عقده موثّق',3,10],['مسجّل في التأمينات',3,10],['استلم السياسات',3,8],['جهازه وحساباته جاهزة',3,9]]],
['الوضوح','يعرف وش المطلوب منه؟',[['وصفه الوظيفي واضح',3,9],['أهدافه مكتوبة أول شهر',3,4],['يجلس مع مديره في 30 و60 و90',1,6],['يعرف معيار التثبيت',2,7]]],
['الثقافة','يعرف كيف يمشي الشغل هنا؟',[['يعرف مين يعتمد ومين يسأل',3,8],['قيادي عرّفه على الجهة',2,6],['أحد شرح له اللي ما ينكتب',2,7],['سألوه عن رأيه، وتصرفوا',2,6]]],
['الارتباط','له أحد يسانده؟',[['له رفيق من الفريق',2,7],['مديره استقبله بنفسه',3,9],['تعرّف على فريقه',3,8],['انسأل عن تجربته',2,6]]],
['الواقع السعودي','راعينا ظروفه وموقعه؟',[['موظف الفرع مثل المقر',2,3],['تهيئة خاصة لحديث التخرج',3,8],['الوافد: إقامة وتأمين وسكن',3,9],['مراعاة رمضان والمواسم',2,7]]]]:[
['Compliance','Are their rights protected and is everything ready?',[['Contract documented',3,10],['Registered with GOSI',3,10],['Received the policies',3,8],['Laptop and accounts ready',3,9]]],
['Clarity','Do they know what is expected?',[['Clear job description',3,9],['Written goals in month one',3,4],['Manager meetings, days 30, 60, 90',1,6],['Knows confirmation criteria',2,7]]],
['Culture','Do they know how things work here?',[['Knows who approves and who to ask',3,8],['A leader introduced the place',2,6],['Unwritten rules explained',2,7],['Asked for views, and acted on',2,6]]],
['Connection','Does someone support them?',[['Has a buddy',2,7],['Manager greeted them',3,9],['Met the team',3,8],['Asked about their experience',2,6]]],
['Saudi context','Did we consider their situation?',[['Branch gets the same as head office',2,3],['Graduate onboarding',3,8],['Expat: residency, insurance, housing',3,9],['Ramadan and seasons considered',2,7]]]];
const xd=$('xd');if(xd){const pt=p=>p[2]<5?0:p[1],su=d=>d[2].reduce((a,p)=>a+pt(p),0),tot=X.reduce((a,d)=>a+su(d),0),cl=X.reduce((a,d)=>a+d[2].reduce((b,p)=>b+p[1],0),0),W=ar?['الممارسة','الشركة قالت','أكّدوها','تنحسب']:['Practice','Company says','Confirmed','Counts'];
xd.innerHTML=X.map(d=>`<button type="button"><span>${d[0]}</span><i><u style="transform:scaleX(${su(d)/12})"></u></i><b>${su(d)}<small>/12</small></b></button>`).join('');
const xb=[...xd.children],xs=i=>{xb.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));const d=X[i],lost=d[2].filter(p=>p[2]<5);$('xt').innerHTML=`<div class="in"><h4>${d[1]}</h4><table><thead><tr>${W.map(w=>`<th scope="col">${w}</th>`).join('')}</tr></thead><tbody>${d[2].map(p=>`<tr${p[2]<5?' class="no"':''}><th scope="row">${p[0]}</th><td>${p[1]}</td><td>${ar?`${p[2]} من 10`:`${p[2]} of 10`}</td><td><b>${pt(p)}</b></td></tr>`).join('')}</tbody></table><p>${lost.length?(ar?`<b>شفت؟</b> الشركة قالت ${lost[0][1]}، بس ${lost[0][2]} من 10 أكّدوا، وما عندها إثبات. فصارت صفر.`:`<b>See that?</b> The company said ${lost[0][1]}, but only ${lost[0][2]} of 10 confirmed, and it had no proof. So it counts as zero.`):(ar?'كل اللي قالته الشركة، الموظفين أكّدوه.':'Everything the company said, the new hires confirmed.')}</p></div>`};
xb.forEach((b,i)=>b.onclick=()=>xs(i));xs(1);
$('xs').innerHTML=`<p class="xe" dir="ltr">${X.map(su).join(' + ')} = <b>${tot}</b></p><p class="xe" dir="ltr">${tot} ÷ 60 × 100 = <b class="big2">${Math.round(tot/60*100)}</b></p><p class="xn">${ar?`لو أخذنا كلام الشركة لحاله، كانت ${Math.round(cl/60*100)}. الفرق هو اللي ما وصل الموظف.`:`On the company's word alone it would be ${Math.round(cl/60*100)}. The difference is what never reached the new hire.`}</p>`}
})();

;(()=>{const L=document.querySelector('.br5');if(!L)return;const I=[...L.querySelectorAll('img')],B=[...document.querySelectorAll('.b5 [data-d]')],z=document.getElementById('bz'),zi=z.querySelector('img'),R=document.dir==='rtl'?-1:1;let k=0;
const st=()=>{const x=Math.abs(L.scrollLeft);B[0].disabled=x<8;B[1].disabled=x>L.scrollWidth-L.clientWidth-8};
B.forEach(b=>b.onclick=()=>L.scrollBy({left:R*b.dataset.d*(L.children[1].offsetWidth+16),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));L.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();
const sh=i=>{k=Math.max(0,Math.min(I.length-1,i));zi.src=I[k].src;zi.alt=I[k].alt;z.querySelector('[data-z="-1"]').disabled=!k;z.querySelector('[data-z="1"]').disabled=k===I.length-1};
I.forEach((m,i)=>m.parentNode.onclick=()=>{sh(i);z.showModal()});
z.onclick=e=>{const b=e.target.closest('[data-z]');if(b)+b.dataset.z?sh(k+ +b.dataset.z):z.close();else if(e.target===z)z.close()};
z.onkeydown=e=>{if(e.key==='ArrowLeft')sh(k-R);if(e.key==='ArrowRight')sh(k+R)}})();
