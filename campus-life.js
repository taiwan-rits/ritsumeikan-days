'use strict';
Object.assign(UI,{
 selectClub:tx('部活動に入ろう！|Join a club!|加入社团吧！'),
 clubIntro:tx('高1の5月。運動系・文化系・生徒会から、取り組みたい活動を選びます。選んだ活動に応じた出来事や施設が登場します。|In May of year 1, choose sports, cultural activities or student council. Your activity determines relevant stories and locations.|高一5月，从运动、文化、学生会中选择活动，会出现相应故事与场所。'),
 feedHelp:tx('授業も部活も、立命館での毎日を体験しよう。|Experience everyday life at Ritsumeikan, in class and after school.|体验立命馆的每一天，从课堂到社团。'),
 studentCouncil:tx('生徒会|Student council|学生会'),
 annualReport:tx('学年成績（5段階）|Year report (five-point scale)|学年成绩（五级制）'),
 annualHelp:tx('1〜3学期の教科別平均から学年評定を出します。80点以上＝5、65点以上＝4、50点以上＝3、30点以上＝2、30点未満＝1。|Year ratings use each subject’s three-term mean: 80+ = 5, 65+ = 4, 50+ = 3, 30+ = 2, below 30 = 1.|按各科三学期平均分评定：80以上5、65以上4、50以上3、30以上2、低于30为1。'),
 rating:tx('評定|Rating|评定'),annualMean:tx('学年平均点|Year average|学年平均分'),
 autoReturn:tx('自動で学校生活に戻ります|Returning to school life automatically|将自动返回校园生活'),
 skipReveal:tx('演出をスキップ|Skip animation|跳过动画'),
 toeflContext:tx('立命館大学への推薦を目指すうえで、日々の成績と英語力は大切です。このゲームでは、TOEFLで400点を超えることを推薦の英語条件として設定しています。高2・高3で年3回ずつ受験し、英語の授業や国際交流での経験も点数に反映されます。|Grades and English skills matter when working toward university recommendation. This game uses a TOEFL score above 400 as its English condition. Take three attempts each in years 2 and 3; lessons and international exchange affect performance.|争取大学推荐需要重视日常成绩与英语能力。游戏将TOEFL超过400分设为英语条件。高二、高三每年各考三次，课程和国际交流经验也会影响表现。'),
 facilityCredit:tx('写真：立命館中学校・高等学校「施設紹介」|Photo: Ritsumeikan Junior & Senior High School, Facilities|照片：立命馆中学校・高等学校“设施介绍”'),
 tripPlace:tx('修学旅行の行先|School-trip destination|修学旅行目的地'),
 tripSchedule:tx('修学旅行は高2の3月。高1の7月から実行委員が準備を進めます。|The trip is in March of year 2; planning starts in July of year 1.|修学旅行在高二3月进行，高一7月开始筹备。')
});
UI.toeflRule=UI.toeflContext;
for(const e of EPISODES.filter(e=>e.category==='trip')){e.minYear=1;e.earliestMonth=3;if(e.id==='trip-record')e.afterTrip=true;}
const FACILITY_SOURCE='https://www.ritsumei.ac.jp/nkc/introduce/facilities/';
const FACILITIES={};
[
 ['entrance',1,'エントランスホール|Entrance hall|入口大厅'],['media',12,'メディアセンター|Media center|媒体中心'],['study',14,'自習室|Study room|自习室'],['presentation',11,'プレゼンテーションルーム|Presentation room|发表室'],['creative',5,'クリエイティブエリア|Creative area|创作空间'],['cafeteria',4,'カフェテリア|Cafeteria|食堂'],['open',2,'教室前オープンスペース|Classroom open space|教室前开放空间'],['hall',16,'清和会記念ホール|Seiwakai Memorial Hall|清和会纪念大厅'],['classroom',3,'HR教室|Homeroom|班级教室'],['lab',22,'理科教室|Science classroom|理科教室'],['research',10,'課題研究室|Research room|课题研究室'],['tea',15,'瑞兆軒（日本文化室）|Zuichoken, Japanese culture room|瑞兆轩日本文化室'],['ground1',19,'第1グラウンド|First ground|第一运动场'],['ground2',20,'第2グラウンド|Second ground|第二运动场'],['hockey',6,'第3グラウンド|Third ground|第三运动场'],['pool',13,'屋内プール|Indoor pool|室内泳池'],['dojo',9,'武道場|Martial arts hall|武道场'],['arena1',18,'第1アリーナ|First arena|第一体育馆'],['arena2',8,'第2アリーナ|Second arena|第二体育馆'],['arena3',21,'第3アリーナ|Third arena|第三体育馆'],['tennis',17,'体育棟屋上テニスコート|Rooftop tennis courts|体育楼屋顶网球场'],['roof',7,'屋上|Rooftop|屋顶']
].forEach(([id,n,name])=>{FACILITIES[id]={name:tx(name),path:`assets/facilities/thumb${n}.jpg`,source:FACILITY_SOURCE};});
const CLUB_VENUES={baseball:'ground2',softbaseball:'ground2',soccer:'ground1',rugby:'ground1',track:'ground1',hockeyM:'hockey',hockeyF:'hockey',softtennisM:'tennis',softtennisF:'tennis',basketM:'arena1',basketF:'arena1',volleyM:'arena1',volleyF:'arena1',tabletennis:'arena2',dance:'arena2',swim:'pool',karate:'dojo',kendo:'dojo',fencing:'dojo',science:'research',drama:'hall',band:'hall',broadcast:'presentation',media:'creative',art:'creative',calligraphy:'creative',music:'hall',karuta:'classroom',special:'classroom',rivio:'open',voice:'open',council:'open'};
const FACILITY_DETAILS={
 media:tx('本や資料を使った調べ学習の場。ゲームでは、課題研究の参考資料を探す場面で登場します。|A setting for source research; find project references here in the game.|利用书籍资料调查的空间，游戏中可在这里找研究参考资料。'),
 cafeteria:tx('昼食をとるだけでなく、友達や海外生と話す日常の場所として登場します。|Appears as an everyday place for lunch and conversations with friends and visitors.|不只吃午餐，也会作为与朋友和海外学生聊天的日常场景登场。'),
 research:tx('ゲームでは、自分たちの問いを調べる課題研究やサイエンス部の活動が登場します。|Game research projects and science-club activities take place here.|游戏中课题研究和科学社团活动在这里展开。'),
 study:tx('ゲームでは、授業の復習や課題の解き直し、先生との学習相談の場面で登場します。|A game setting for review, extra practice and study advice.|游戏中用于复习、重做练习与向老师咨询学习。'),
 lab:tx('理科の学びを実験で確かめる場。ゲームでは、手順や安全を確認してから測定します。|A science-learning setting; game measurements start with safety and procedure checks.|通过实验确认理科学习，游戏中先检查安全与步骤再测量。'),
 hall:tx('発表や舞台を思い描けるホール。ゲームでは、本番前の音響確認や通し練習も体験します。|The game uses the hall for stage rehearsals and sound checks.|游戏中可在大厅体验完整彩排和音响检查。'),
 ground1:tx('陸上・サッカー・ラグビーなどに使われるグラウンドです。|Used for athletics, football and rugby, among other activities.|用于田径、足球和橄榄球等活动。'),
 ground2:tx('野球などの活動に使われるグラウンドです。|A ground used for baseball and other activities.|用于棒球等活动的运动场。'),
 hockey:tx('ホッケーなどの活動に使われる第3グラウンド。ゲームのホッケー部イベントにも登場します。|The third ground is used for hockey and appears in game hockey events.|第三运动场用于曲棍球等活动，也在游戏曲棍球事件中登场。'),
 pool:tx('体育館棟にある25mの温水プールです。|A 25-meter heated pool in the sports building.|体育楼内的25米温水泳池。'),
 dojo:tx('剣道・空手・フェンシングなどの活動に使われる場所です。|Used for kendo, karate and fencing activities.|用于剑道、空手道、击剑等活动。'),
 arena1:tx('バスケットボールやバレーボールなどの活動場所です。|A venue for basketball, volleyball and other activities.|篮球、排球等活动场地。'),
 arena2:tx('ダンスや卓球などの活動場所です。|A venue for dance, table tennis and other activities.|舞蹈、乒乓球等活动场地。'),
 tennis:tx('体育棟の屋上にあるテニスコートです。|Tennis courts on the sports-building roof.|体育楼屋顶的网球场。')
};
Object.entries(FACILITIES).forEach(([id,f])=>{f.description=FACILITY_DETAILS[id]||tx('校内の学習や活動のための施設です。ゲームでは、その場所に応じた場面と一緒に紹介します。|A campus facility introduced alongside relevant game activities.|校内学习与活动设施，游戏会结合相关场景进行介绍。');});
CLUBS.push(['council',2,UI.studentCouncil]);
const TRIP_DESTINATIONS=[
 {id:'taiwan',name:tx('台湾|Taiwan|台湾'),text:tx('現地の学校との交流を想定して自己紹介を練習し、街の暮らしや食文化も調べます。|Prepare introductions for a school exchange and explore everyday life and food culture.|准备校际交流的自我介绍，也调查当地生活与饮食文化。')},
 {id:'cairns',name:tx('ケアンズ|Cairns|凯恩斯'),text:tx('英語での交流と、自然環境についての学習を組み合わせる旅を計画します。|Plan a trip combining English exchange with learning about the natural environment.|规划结合英语交流与自然环境学习的旅行。')},
 {id:'hongkong',name:tx('香港|Hong Kong|香港'),text:tx('都市の交通や多言語の表示に注目し、国際都市の暮らしを班で調べます。|Study transport, multilingual signs and life in an international city.|关注交通、多语标识，分组调查国际都市生活。')},
 {id:'okinawa',name:tx('沖縄|Okinawa|冲绳'),text:tx('歴史や平和についての事前学習を行い、現地で確かめたいことを班でまとめます。|Prepare history and peace studies and plan questions to investigate on site.|事前学习历史与和平议题，整理实地想确认的问题。')}
];
// Research names and settings make the activity identifiable before opening it.
EPISODES.forEach(e=>{
 if(e.category==='research'||e.category==='course'){
  const prefix=e.course==='GL'?tx('GL・英語探究|GL English inquiry|GL英语探究'):e.course==='SSG'?tx('SSG・国際共同課題研究|SSG international research|SSG国际共同研究'):tx('課題研究|Research project|课题研究');
  e.title=e.title.map((v,i)=>`${prefix[i]}：${v}`);
  e.facility=e.course==='GL'?'presentation':e.course==='CE'?'media':'research';
 }
 if(e.category==='club')e.facility=CLUB_VENUES[e.club];
});
const RESEARCH_CONTEXT={
 'course-SS-0':tx('課題研究の班で「水温によって溶け方が変わるか」を調べています。水温と量を同時に変えてしまい、どちらが結果に影響したのかわからなくなりました。比べる条件を一つに絞って、計画を立て直します。|Your research group is testing how water temperature affects dissolving. Changing temperature and quantity together hid the cause, so you redesign the comparison.|课题研究小组调查水温对溶解的影响，同时改变水温与用量后无法判断原因，需要重新设计比较。'),
 'course-SS-1':tx('課題研究で、同じ条件の測定を何度か行いました。結果が少しずつ異なるため、測定器の読み方や誤差を確認します。一つの数字だけで結論を決めず、ばらつきも含めて考える時間です。|Repeated measurements in your research project vary. Check instrument readings and error, considering the spread rather than a single number.|课题研究中同条件多次测量结果不同，需要确认仪器读数与误差，结合波动而非单个数值下结论。')
};
Object.entries(RESEARCH_CONTEXT).forEach(([id,text])=>{EPISODES.find(e=>e.id===id).text=text;});
SCHOOL_GUIDE.inquiry.body=tx('立命館の課題研究では、生徒が自分の問いを持ち、資料調査や実験、発表に取り組みます。教科の問題を解くだけでなく、調べ方そのものを考える学習です。ゲームでは班での研究計画、測定、ポスター発表を体験します。|Ritsumeikan research projects involve student questions, investigation and presentation. In the game, plan group research, take measurements and prepare posters.|立命馆课题研究从学生自己的问题出发，进行调查与发表。游戏可体验小组研究计划、测量与海报发表。');
SCHOOL_GUIDE.council.body=tx('生徒会は文化祭などの行事を企画・運営し、学校生活の意見を集める活動も行っています。修学旅行も実行委員が企画に関わります。ゲームの生徒会では、準備の分担、会議、案内づくりなどの仕事が登場します。|The student council organizes events and gathers school-life feedback. Trip committees also help plan. Game council work includes meetings, preparation and notices.|学生会组织活动并收集校园意见，修学旅行执行委员会也参与策划。游戏包含会议、分工与公告制作。');
SCHOOL_GUIDE.global.body=tx('RSGFは海外の高校生と社会課題を英語で議論する場、JSSFは科学研究を発表し交流する場です。ゲームではGLの討論やSSGの英語ポスター発表だけでなく、来校した海外生を案内する場面でも英語を使います。|RSGF connects students through discussions of social issues; JSSF through science. Game exchange includes GL discussions, SSG posters and welcoming visitors.|RSGF通过社会问题讨论交流，JSSF通过科学研究交流。游戏包含GL讨论、SSG海报与接待海外学生。');
// Automatic club episodes: each activity gets different practice, workload and
// competition experiences. These are fictional situations, not club claims.
const CLUB_MOMENTS={
 baseball:['中継プレーの声がそろった|Relay calls came together|中继配合口令统一了','打撃練習でタイミングを調整|Adjusting batting timing|打击练习调整时机','試合後に守備位置を見直した|Reviewing fielding positions|赛后回顾防守站位'],
 softbaseball:['送球が安定してきた|Throws grew more consistent|传球更稳定了','捕球から持ち替えを反復|Repeating catch-to-throw transfers|反复练习接球换手','相手の配球をメモした|Noting the opponent’s pitching|记录对手配球'],
 soccer:['パスがつながりゴールへ|Passing led to a goal|连续传球后进球了','シュートの打ち分けを練習|Practicing shot placement|练习不同射门位置','試合映像で守備を確認|Reviewing defense on video|通过录像确认防守'],
 hockeyM:['第3グラウンドで連携練習|Teamwork practice on the third ground|第三运动场配合训练','休日も練習で宿題が後回し|Practice pushed homework back|休息日训练让作业延后','試合の切り替えが早くなった|Faster transitions in a match|比赛转换更快了'],
 hockeyF:['守備の声かけが増えた|More communication in defense|防守沟通更多了','第3グラウンドでパス練習|Passing on the third ground|第三运动场传球练习','攻守の切り替えを振り返る|Reviewing attacking transitions|回顾攻防转换'],
 band:['合奏で音がまとまった|The ensemble came together|合奏声音更统一了','同じフレーズを繰り返し練習|Repeating a musical phrase|反复练习同一乐句','本番の録音を聞き直した|Reviewing the performance recording|重听正式演出录音'],
 dance:['アリーナで立ち位置を確認|Checking positions in the arena|在体育馆确认站位','振り付けがそろってきた|Choreography grew synchronized|舞蹈动作更整齐了','発表の映像で動きを修正|Adjusting moves from a video|通过表演录像修正动作'],
 drama:['清和会記念ホールで通し稽古|A full rehearsal in Seiwakai Hall|在清和会纪念大厅完整彩排','台詞と照明のタイミング調整|Timing dialogue and lighting|调整台词与灯光时机','場面転換が時間内にできた|A scene change finished on time|换景按时完成了'],
 science:['課題研究室で実験を記録|Logging experiments in the research room|在研究室记录实验','装置の不調を調べた|Investigating a faulty setup|调查装置故障','実験の結果を部内で発表|Sharing findings with the club|在社团发表实验结果'],
 media:['編集した映像を上映した|Screening an edited video|播放剪辑完成的视频','音声のノイズを調整|Reducing audio noise|调整音频噪音','学校紹介動画に字幕を入れた|Captioning a campus video|为校园介绍视频加字幕'],
 rivio:['地域活動の受付を担当|Helping at community reception|负责社区活动接待','活動の案内をわかりやすく修正|Clarifying activity instructions|修改活动指南使其易懂','地域の人と次の活動を相談|Discussing the next community project|与居民商量下一次活动'],
 council:['文化祭の会議を進行|Chairing a festival meeting|主持文化祭会议','体育祭の準備が放課後まで続いた|Sports-day preparation ran late|体育祭准备持续到放学后','立命館TIMESの原稿を確認|Checking Ritsumeikan TIMES copy|检查立命馆TIMES稿件']
};
CLUBS.forEach(c=>{
 const sport=c[1]===0,venue=CLUB_VENUES[c[0]];
 const moments=CLUB_MOMENTS[c[0]]||[
  `${c[2][0]}で基本練習|Fundamentals at ${c[2][1]}|${c[2][2]}基础练习`,
  `${c[2][0]}で先輩に教わった|Advice from a senior in ${c[2][1]}|在${c[2][2]}得到学长指导`,
  `${c[2][0]}の活動を振り返る|Reviewing ${c[2][1]} practice|回顾${c[2][2]}活动`
 ];
 moments.forEach((title,i)=>incident(`club-scene-${c[0]}-${i}`,i===0?'lucky':i===1?'mishap':'life',title,
  i===0?`${c[2][0]}で、前にうまくいかなかった部分を練習した。仲間から具体的な助言をもらい、少し改善できた。|At ${c[2][1]}, teammates helped you improve something that had been difficult.|在${c[2][2]}练习之前没做好的部分，在伙伴的具体建议下有所改善。`:
  i===1?`${c[2][0]}の準備や練習が長引き、帰宅後の課題が後回しになった。翌朝は少し眠く、授業の復習も十分にできなかった。|A long ${c[2][1]} session pushed back homework. You were sleepy and less prepared for class.|${c[2][2]}活动拖长，作业延后，第二天有些困，也没充分复习。`:
  `${c[2][0]}の活動のあと、記録を見ながら次の目標を相談した。できたことだけでなく、次に直したい点も共有した。|After ${c[2][1]}, you reviewed progress and agreed what to improve next.|${c[2][2]}活动后，根据记录讨论下次目标，分享成果与待改进处。`,
  i===0?(sport?{athletic:3,social:1,energy:-3}:{leadership:2,social:1,energy:-3}):i===1?{academic:-1.2,energy:-7}:{leadership:1,academic:1},
  {clubs:[c[0]],facility:venue,info:c[0]==='council'?'council':c[0]==='rivio'?'volunteer':undefined,train:i===0?1:0}
 ));
});
incident('phone-warning','mishap','授業中のスマホで注意された|A warning for using your phone|课堂玩手机被提醒','通知が気になって授業中にスマホを見ていたら、先生に注意された。説明を聞き逃してしまい、あとでノートを確認した。|You checked a notification in class and were warned. Missing the explanation meant reviewing notes later.|上课忍不住看通知，被老师提醒，漏听的内容只好之后看笔记。',{academic:-1,energy:-2},{facility:'classroom'});
incident('club-study-drop','mishap','部活に集中しすぎて小テスト対策不足|Club focus crowded out quiz revision|过于投入社团，小测准备不足','部活の大会が近く、帰宅後もそのことで頭がいっぱい。小テストの範囲を見落とし、いつもより解けなかった。|With a club event approaching, you missed quiz topics and struggled more than usual.|社团比赛临近，回家后也满脑子想着比赛，漏看小测范围，答得比平时差。',{academic:-1.8,energy:-4},{requiresClub:true,facility:'classroom'});
incident('teacher-call','mishap','提出物のことで先生に呼ばれた|A teacher called you about assignments|因作业被老师叫去谈话','未提出の課題が続き、授業後に先生と確認することになった。一度に全部ではなく、今日出す分と次の締切を決めた。|After repeated missing work, a teacher helped you set a manageable submission plan.|连续几次没交作业，课后与老师确认，分清今天补交与下次期限。',{academic:-.8,energy:-4},{maxAcademic:45,facility:'study'});
incident('low-quiz-followup','life','小テストのあと個別に教わった|Individual help after a low quiz score|小测后得到个别指导','小テストでつまずいたところを、先生が放課後に確認してくれた。前の単元から見直し、次に取り組む問題を決めた。|Your teacher reviewed difficulties after a quiz, returning to earlier material and setting a next task.|小测遇到困难后，老师课后带着从前面单元复习，确定接下来练的题。',{academic:3,energy:-3},{maxAcademic:50,facility:'study'});
INCIDENTS.filter(e=>e.info==='inquiry').forEach(e=>{e.title=e.title.map((v,i)=>`${tx('課題研究|Research project|课题研究')[i]}：${v}`);e.facility='research';});
CLUBS.forEach(c=>{
 const sport=c[1]===0,venue=CLUB_VENUES[c[0]];
 const scenes=[
  ['活動計画を立て直した|Revising the activity plan|重新安排活动计划','試験期間と活動予定が重なったため、部内で予定を見直した。短い時間で終える練習と、各自で進める準備を分けられた。|Exams overlapped with club plans, so you split short group sessions from independent preparation.|考试与活动日程重叠，重新区分短时间集体练习与各自准备。',{leadership:2,academic:1}],
  ['片付け当番で最後まで残った|Staying for cleanup duty|值日清理留到了最后','片付けに手間取り、帰宅が遅くなった。疲れて復習の時間が短くなり、翌日の授業で少し困った。|Cleanup ran late, reducing revision time and making the next lesson harder.|清理拖晚，复习时间减少，第二天上课有些跟不上。',{energy:-6,academic:-1}],
  ['練習の担当を任された|Leading part of a session|被委托负责一段练习','一部分の進行を任され、何を先に伝えるか考えた。説明が長くなったが、仲間の助けで時間内に終えられた。|You led part of a session and learned to explain the essentials with help from teammates.|负责一部分流程，说明有些长，在伙伴协助下按时完成。',{leadership:3,social:1,energy:-3}],
  ['大会・発表前の最終確認|Final checks before an event|比赛或发表前最终确认','本番前に持ち物、集合、担当を確認した。足りない物に早めに気づけたので、当日は落ち着いて活動できた。|Checking supplies, meeting times and roles early helped the event run calmly.|提前确认物品、集合和分工，发现缺少物品后及时补好，当天更从容。',{leadership:2,energy:2}],
  ['休養して集中力が戻った|Rest restored your concentration|休息后专注力恢复了','疲れがたまっていたので顧問と相談し、活動の負担を少し減らした。次の活動では、説明を落ち着いて聞けた。|After talking with the advisor, you reduced your workload and returned more focused.|疲劳积累后与老师商量降低负担，下次活动更能专心听说明。',{energy:12,academic:1}]
 ];
 scenes.forEach(([title,body,effects],i)=>{const names=tx(title);incident(`club-extra-${c[0]}-${i}`,i===1?'mishap':i===4?'lucky':'club',names.map((v,j)=>`${c[2][j]}：${v}`).join('|'),body,effects,{clubs:[c[0]],facility:venue,info:c[0]==='council'?'council':undefined});});
});
