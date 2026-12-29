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
{n:'4',t:['زيادة معدلات التوظيف','Increase employment'],a:['يقيس','Measures'],s:[['جاهزية أول يوم','وضوح المطلوب منه','علاقته بمديره وفريقه','كم واحد ترك بدري'],['Day-one readiness','How clear the role is','Ties with manager and team','How many left early']],k:[3,5,13,15]},
{n:'5.2.3',t:['تحسين إنتاجية موظفي الحكومة','Improve productivity of government employees'],a:['يحسّن','Improves'],s:[['بيئة العمل','شغل المدير مع فريقه','سرعة إنجاز الموظف','تجربة الفروع البعيدة'],['The workplace','How managers lead','How fast people deliver','Life in remote branches']],k:[8,6,9,16,11]},
{n:'2',t:['تمكين حياة عامرة وصحية','Enable a fulfilling and healthy life'],a:['يحافظ على','Protects'],s:[['الموظف في وظيفته','راحته النفسية','خبرة الفريق','وقت وتكلفة التوظيف'],['People in their jobs','Their peace of mind','Team know-how','Hiring time and cost']],k:[12,10,18,7,14]}];
