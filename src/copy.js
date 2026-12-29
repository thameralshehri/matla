// each practice: [arabic: question, plain meaning, specialist term], [english: same]
export const Q=[
[['عقده موثّق في قوى قبل ما يباشر أو في يومها','يعني حقه محفوظ من أول يوم.','توثيق العقد، التزام نظامي'],['The contract is documented on Qiwa before or on day one','Their rights are protected from the start.','Contract authentication, statutory']],
[['مسجّل في التأمينات أول ما يباشر','يعني اشتراكه ينحسب له من البداية.','تسجيل المشترك دون تأخير'],['Registered with GOSI as soon as they start','Their contributions count from the beginning.','Social insurance registration']],
[['يستلم سياسات الجهة مكتوبة ويوقّع عليها أول أسبوع','يعني ما يتفاجأ بقاعدة محد قالها له.','Policy Acknowledgment'],['Receives written policies and signs them in week one','No surprise rules nobody mentioned.','Policy acknowledgment']],
[['جهازه وإيميله وبطاقته جاهزين يوم وصوله','يعني ما يقعد أول يوم يتفرج.','Day 1 Readiness'],['Laptop, email and access card are ready on arrival','They do not spend day one waiting.','Day 1 readiness']],
[['وصفه الوظيفي واضح قبل ما يباشر أو في يومها','يعني يعرف وش المطلوب منه بالضبط.','Role Clarity'],['A clear job description before or on day one','They know exactly what is expected.','Role clarity']],
[['أهدافه مكتوبة خلال أول 30 يوم','يعني يعرف على وش بيتقيّم.','Probation Goals'],['Goals are written within the first 30 days','They know how they will be assessed.','Probation goals']],
[['يجلس مع مديره في اليوم 30 و60 و90','يعني لو فيه مشكلة تنحل بدري.','30/60/90 Check-ins'],['Sits with their manager on days 30, 60 and 90','Problems get solved early.','30/60/90 check-ins']],
[['يعرف معيار التثبيت قبل نهاية التجربة بوقت','يعني ما ينتظر النتيجة وهو قلقان.','Confirmation Criteria'],['Knows the confirmation criteria well before probation ends','No anxious waiting for the verdict.','Confirmation criteria']],
[['يعرف مين يعتمد ومين يسأل قبل نهاية أول أسبوع','يعني ما يضيع بين الأقسام.','مصفوفة الصلاحيات، Ways of Working'],['Knows who approves and who to ask by the end of week one','They do not get lost between departments.','Authority matrix, ways of working']],
[['أحد القياديين يعرّفه على قيم الجهة وطريقة شغلها','يعني يحس إن وجوده مهم.','Leadership Welcome'],['A leader introduces the values and how things work','They feel their presence matters.','Leadership welcome']],
[['أحد يشرح له الأشياء اللي ما تنكتب','مثل كيف تمشي الاجتماعات، ومتى تتصل ومتى ترسل.','الأعراف التنظيمية، Cultural Norms'],['Someone explains the things nobody writes down','Like how meetings run, and when to call or text.','Cultural norms']],
[['يُسأل عن انطباعه أول شهر، وأحد يتصرف','يعني رأيه يغيّر شي، مو بس استبيان.','Feedback Loop'],['Asked for impressions in month one, and someone acts','Their opinion changes something.','Feedback loop']],
[['له رفيق من الفريق قبل ما يباشر','يعني يعرف وجه واحد على الأقل أول يوم.','Buddy Program'],['Has a buddy from the team before starting','They know at least one face on day one.','Buddy program']],
[['مديره يستقبله بنفسه أول يوم','يعني ما يدخل ويسأل الاستقبال وين يروح.','Manager-led Onboarding'],['Their manager greets them in person on day one','They do not have to ask reception where to go.','Manager-led onboarding']],
[['يتعرف على فريقه والأقسام اللي يشتغل معها خلال أسبوعين','يعني يعرف مين يكلم.','Stakeholder Introduction'],['Meets the team and related departments within two weeks','They know who to talk to.','Stakeholder introduction']],
[['تجربته تنقاس في اليوم 30 و90','يعني الجهة تعرف إذا هي ماشية صح.','New Hire Pulse Survey'],['Their experience is measured on days 30 and 90','The organization knows if it is on track.','New hire pulse survey']],
[['موظف الفرع البعيد والميداني ياخذ نفس التهيئة','يعني عرعر مثل الرياض.','Onboarding Equity'],['Remote-branch and field staff get the same onboarding','Arar gets what Riyadh gets.','Onboarding equity']],
[['فيه تهيئة خاصة لحديث التخرج في أول وظيفة','يعني أحد ياخذ بيده، لأنها أول مرة يشتغل.','Graduate Onboarding'],['Dedicated onboarding for graduates in their first job','Someone guides them, because it is all new.','Graduate onboarding']],
[['تهيئة الوافد تشمل الإقامة والتأمين والسكن إن وجد','يعني يرتاح باله ويركز في شغله.','Relocation Support'],['Expat onboarding covers residency, insurance and any housing','They settle in and focus on work.','Relocation support']],
[['الخطة تراعي رمضان والأعياد ومواسم الدوام','يعني ما تبدأ تهيئته في آخر أسبوع من رمضان.','Seasonal Planning'],['The plan accounts for Ramadan, Eid and seasonal hours','Nobody starts onboarding in the last week of Ramadan.','Seasonal planning']]];
// one invented employee, two welcomes: [day label, [ar welcomed, forgotten], [en welcomed, forgotten]]
export const DAYS=[[1,['مديري استقبلني عند الباب. جهازي جاهز، واسمي على المكتب.','وصلت، ومحد يدري إني جاي. جلست أنتظر ساعتين.'],['My manager met me at the door. My laptop was ready, my name on the desk.','I arrived and nobody knew I was coming. I waited two hours.']],
[7,['عرفت مين أسأل ومين يعتمد. واليوم تغديت مع الفريق.','جهازي ما وصل للحين. أشتغل من جوالي.'],['I know who to ask and who approves. Today I had lunch with the team.','Still no laptop. I am working from my phone.']],
[30,['جلست مع مديري، وصارت أهدافي واضحة.','محد قال لي وش المطلوب مني بالضبط.'],['I sat with my manager, and my goals became clear.','Nobody has told me what exactly is expected of me.']],
[90,['سألوني عن رأيي، وتغيّر شي فعلاً.','أمس حدّثت سيرتي الذاتية.'],['They asked what I think, and something actually changed.','Yesterday I updated my CV.']],
[180,['ثبّتوني. واليوم أنا اللي أستقبل الموظف الجديد.','قدّمت استقالتي. وبيرجعون يدورون من جديد.'],['I am confirmed. And today I am the one welcoming the new hire.','I handed in my resignation. They will start searching all over again.']]];
export const WHO=[
[['موظف','تذكر أول يوم لك؟ أكيد تذكر مين استقبلك، أو إن محد استقبلك. هذي الفكرة عشان اللي يجي بعدك.'],['I have a job','Remember your first day? You remember who welcomed you, or that nobody did. This is for whoever comes after you.']],
[['أدور وظيفة','وظيفتك الجاية لها يوم أول. وتستاهل تدخل وتلقى كل شي جاهز لك.'],['I am job hunting','Your next job has a first day. You deserve to walk in and find everything ready.']],
[['مدير','اللي يتركك بدري ترجع تدور بداله وتعلّم من الصفر. هنا تعرف وش تصلح أول.'],['I manage people','When someone leaves early, you search and train from zero again. Here you see what to fix first.']],
[['لسه أدرس','مثل أول يوم مدرسة. لو أحد مسك يدك ووراك فصلك، تحبها من أول يوم. الوظيفة نفس الشي.'],['I am a student','It is like the first day of school. If someone takes your hand and shows you your class, you love it from day one. Work is the same.']],
[['أم أو أب','ولدك أو بنتك بيوم بيدخلون أول وظيفة لهم. مين بيستقبلهم؟'],['I am a parent','One day your son or daughter will walk into a first job. Who will be there to greet them?']],
[['أهل الرؤية','كل هدف كبير يمر من يوم موظف واحد. وهذا اليوم نقدر نقيسه.'],['I work on the Vision','Every big objective passes through one person’s day. And that day can be measured.']],
[['متقاعد','سنين خبرتك كلها بدت بيوم أول. وأكيد تذكر اسم اللي علّمك فيه.'],['I am retired','All your years of experience began with one first day. You surely remember who taught you.']],
[['بس مار','حياك! بس بكرة يا إنك جديد عند أحد، يا إن أحد جديد عندك.'],['Just passing by','Welcome! But tomorrow you will be new somewhere, or someone will be new with you.']]];
// what one indicator does: label, four things, and the Vision objective it feeds
export const GOALS=[
{n:0,t:['بيئة عمل يبقى فيها الموظف','A workplace people stay in'],a:['داخل الجهة','Inside one employer'],s:[['تعرف درجتها','تصلح أضعف نقطة','موظفها يبقى','ما ترجع تدوّر بديل'],['Knows its score','Fixes its weakest point','Its people stay','No need to refill the job']],k:[3,5,13,15]},
{n:0,t:['منافسة ترفع بيئات العمل كلها','Competition that lifts every workplace'],a:['بين الجهات','Between employers'],s:[['تقارن نفسها بمثيلتها','تتنافس على التحسّن','تتبادل اللي نجح','الموظف يختار الأفضل'],['Compares with its peers','Competes on improvement','Shares what worked','People choose the best']],k:[8,6,9,16,11]},
{n:'4',t:['زيادة معدلات التوظيف','Increase employment'],a:['رؤية 2030','Vision 2030'],s:[['وظايف تثبت','ناس أقل ترجع تدوّر','شباب ينجحون في أول وظيفة','بيئة عمل صحية'],['Jobs that last','Fewer people searching again','Youth who succeed early','Healthier workplaces']],k:[12,10,18,7,14,17]}];

// what people say -> what is behind it: [who, line, behind]
export const SAYS=[
[['موظف جديد','لي أسبوع، وما استلمت جهازي.','محد جهّز لوصوله. فأول انطباع أخذه: وجودي مو مهم.'],['New hire','A week in, and still no laptop.','Nobody prepared for the arrival. The first impression: I do not matter.']],
[['موظف جديد','ما أدري وش المطلوب مني بالضبط.','أهدافه ما انكتبت. يشتغل ويخمّن، ويخاف من التقييم.'],['New hire','I am not sure what is expected of me.','No written goals. They guess, and fear the review.']],
[['المدير','توّنا موظفينه! ليش ترك؟','محد سأله وهو موجود. السبب كان واضح من أول شهر.'],['Manager','We just hired them! Why did they leave?','Nobody asked while they were here. The reason was clear in month one.']],
[['الموارد البشرية','رجعنا ندوّر لنفس الوظيفة.','نفس السبب يتكرر، لأن محد سجّله ولا قاسه.'],['HR','We are hiring for the same job again.','The same cause repeats, because nobody recorded or measured it.']],
[['أهله','ترك الوظيفة، يقول ما ارتحت.','«ما ارتحت» وراها شي نقدر نعرفه، لو سألنا بدري.'],['Family','They quit. They said it did not feel right.','Behind that line is something we could have known by asking early.']]];
export const GROW=[
[['أول يوم','جهازه مو جاهز، ومحد استقبله.'],['Day one','No laptop, and nobody to greet them.']],
[['أول شهر','يحس إنه غلطان يوم قبل العرض.'],['Month one','They feel accepting was a mistake.']],
[['قبل 180 يوم','يترك.'],['Before day 180','They leave.']],
[['الفريق','يشيل شغله، ويتعب. وممكن غيره يلحقه.'],['The team','Carries the extra work. Others may follow.']],
[['الجهة','ترجع تدوّر، وتدرّب، وتدفع من جديد.'],['The employer','Searches, trains and pays all over again.']],
[['البلد','توظف واحد، ورجع يدوّر. وما فيه رقم يقول لنا كم مثله.'],['The country','Someone was hired, and is searching again. No number tells us how many.']]];
export const HOW=[
[['نسأل','الجهة تجاوب عن 20 شي بسيط: الجهاز جاهز؟ الأهداف واضحة؟ مديره استقبله؟ ونسأل الموظف نفسه عشان نتأكد.'],['Ask','The employer answers 20 simple things. Laptop ready? Goals clear? Did the manager greet them? Then we ask the new hire too, to be sure.']],
[['نعطيها درجة','من 100، ومعها أضعف نقطة عندها. يعني تعرف وش تصلح أول.'],['Score','Out of 100, with the weakest point shown. So they know what to fix first.']],
[['تصلح، ونقيس','كم واحد ترك قبل 180 يوم؟ لو نزل الرقم، يعني فعلاً تحسّنت.'],['Fix, then measure','How many left before day 180? If the number falls, things really improved.']]];
// [short name, what it reveals, what gets fixed, practice indexes to light up]
export const BR=[
[['الفروع البعيدة','موظف الفرع ياخذ أقل من موظف المقر.','نفس التهيئة للكل، وين ما كانوا.'],['Remote branches','Branch staff get less than head office.','The same onboarding, wherever they are.'],[16]],
[['المدراء','الجدد يطلعون من إدارة وحدة أكثر من غيرها.','ندعم المدير، بدل ما نبدّل الموظفين.'],['Managers','New hires keep leaving one department.','Support the manager instead of replacing people.'],[13,6]],
[['وصف الوظيفة','الوظيفة اللي استلمها غير اللي انوصفت له.','إعلان صادق، ومرشح يعرف وين داخل.'],['Job ads','The job is not the one that was described.','An honest ad, and a candidate who knows what to expect.'],[4]],
[['الضغط النفسي','موظف مضغوط من أول شهر، وساكت.','أحد يسمعه بدري، قبل ما يتعب.'],['Pressure','Someone under stress from month one, and silent.','They are heard early, before it wears them down.'],[11,12]],
[['حديث التخرج','أول وظيفة له، والكل يفترض إنه يعرف.','أحد يمسك بيده، وما يضيع أول فرصة.'],['Graduates','A first job, and everyone assumes they know.','Someone guides them, so the first chance is not lost.'],[17]],
[['التوطين','ننشغل بكم سعودي توظف، وننسى كم واحد بقى.','النجاح يصير بالبقاء، مو بالتوظيف بس.'],['Saudization','We focus on how many Saudis were hired, not how many stayed.','Success means staying, not only hiring.'],[8,15]]];
