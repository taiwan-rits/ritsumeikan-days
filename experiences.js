'use strict';
// Authoring format: Japanese | English | Chinese. All episodes are fictional.
const tx=str=>str.split('|');
Object.assign(UI,{
 noPrize:tx('大会・発表会での受賞記録はありません。|No competition or showcase awards recorded.|暂无比赛或展演获奖记录。'),
 conditionNot:tx('今回は400点を超えませんでした|This attempt did not exceed 400|本次未超过400分'),
 tripTitle:tx('修学旅行の計画|Planning the school trip|规划修学旅行'),
 brand:tx('立命館高校で過ごす3年間|Three years at Ritsumeikan|在立命馆高中度过三年'),
 hero:tx('立命館高校の<br>生徒になろう。|Your life at<br>Ritsumeikan High.|成为立命馆高中的<br>一名学生。'),
 intro:tx('授業に部活、委員会、文化祭。コースや進路を選びながら、立命館高校の学校生活を体験するゲームです。|Experience classes, clubs, committees and festivals. Choose your course and future as you experience school life at Ritsumeikan.|体验课程、社团、委员会和文化祭，选择课程与升学方向，感受立命馆高中的校园生活。'),
 prologue:tx('どんな3年間にする？|How will you spend three years?|你想怎样度过三年？'),
 prose:tx('勉強だけでなく、探究活動や国際交流も学校生活の一部。自分の興味や、そのときの体調に合わせて行動を選んでみてください。|Study, research and international exchange are all part of school. Choose activities based on your interests and how you are feeling.|学习、探究活动、国际交流都是校园生活的一部分。根据兴趣与状态选择行动吧。'),
 courseTitle:tx('2年生からのコースを選ぼう|Choose your course for year 2|选择高二起的课程'),
 courseIntro:tx('CE・SS・GL・SSGでは、扱うテーマや学び方が異なります。今の学力だけでなく、興味のある分野や、取り組んでみたい活動も参考に選びましょう。下の人数はゲーム内の設定です。|CE, SS, GL and SSG offer different subjects and learning experiences. Consider your interests and activities you want to try, as well as your abilities. Cohort sizes below are game settings.|CE、SS、GL、SSG的主题和学习方式不同。除了学力，也请参考兴趣与想参加的活动。以下人数为游戏设定。'),
 transcript:tx('成績表・過去の結果|Report cards & results|成绩单与历史结果'),
 examWait:tx('学期の成績がまとまりました。各教科の点数と前回からの変化を確認しましょう。|Your term report is ready. Check each subject and its change from the previous report.|学期成绩已汇总，请查看各科分数及与上次相比的变化。'),
 reveal:tx('成績表を開く|Open report card|打开成绩单'),
 passScore:tx('今学期の成績です。各教科の変化を確認して、次の学期の参考にしましょう。|Here is your term report. Use the changes in each subject to plan next term.|这是本学期的成绩，请参考各科变化规划下学期。'),
 redScore:tx('50点未満の教科は赤点です。補講のお知らせが届くので、苦手な内容を確認しましょう。|Subjects below 50 require extra lessons. A follow-up event will help you review difficult topics.|低于50分的科目需要补习，之后会收到补习通知。'),
 scoreFormula:tx('学期成績（全9回）の平均 × 6（600点）＋ 学力テスト（400点）＋ TOEFL最高点が430以上なら最高点−400を加点（最大150点）。合計1150点。|Mean of nine term reports × 6 (600) + achievement test (400) + best TOEFL minus 400 when at least 430 (up to 150). Total: 1,150.|9次学期成绩平均分×6（600分）＋学力测试（400分）＋TOEFL最高分达到430时加最高分−400（最多150分），总分1150。'),
 rulesText:tx('5月・10月の中間テスト、7月・12月の期末テスト、2月の学年末試験は出来事として進みます。成績発表は7月・12月・3月の年3回。高2・高3の6月・9月・1月にはTOEFLを受けます。|Midterms in May and October, finals in July and December, and the year-end exam in February run as school events. Report cards arrive in July, December and March. TOEFL takes place in June, September and January in years 2 and 3.|5、10月期中考试，7、12月期末考试，2月学年末考试作为事件进行。成绩每年7、12、3月公布。高二、高三6、9、1月参加TOEFL。'),
 term:tx('学期|Term|学期'),subject:tx('教科|Subject|科目'),previous:tx('前回|Previous|上次'),change:tx('前回比|Change|与上次相比'),firstReport:tx('初回|First report|首次'),newSubject:tx('新しい教科|New subject|新科目'),same:tx('変化なし|No change|无变化'),
 reportHelp:tx('各教科の学期成績と前回比を表示しています。教科が変わった場合は新しい教科として扱います。下の一覧から過去の成績表も開けます。|Each subject shows its term score and change. A renamed or new subject starts a new comparison. Open older reports from the list below.|显示各科学期成绩及变化。更名或新科目重新开始比较，可从下方打开历史成绩单。'),
 reportMethod:tx('中間・期末などの試験結果に、提出物や授業への取り組みを加えて学期成績を出しています。補講を受けても過去の点数は変わりません。|Term grades combine exam results with assignments and class participation. Extra lessons improve future performance, not past scores.|学期成绩综合考试、作业与课堂参与。补习会改善未来表现，不改变历史分数。'),
 examHistory:tx('テストの記録|Exam history|考试记录'),termHistory:tx('学期別の成績一覧|Term report history|学期成绩一览'),openResult:tx('結果を開く|Open results|查看结果'),allYears:tx('全学年|All years|所有年级'),yearFilter:tx('学年で絞り込む|Filter by year|按年级筛选'),courseGuide:tx('コースと学校の紹介|Courses & school guide|课程与学校介绍'),
 reportLabel:tx('学期成績|Term report|学期成绩'),tested:tx('受験したテスト|Exams taken|已参加的考试'),studyPlan:tx('試験までの準備|Exam preparation|考前准备'),
 schoolFact:tx('学校紹介|ABOUT THE SCHOOL|学校介绍'),gameEpisode:tx('学校の特色をもとにした架空のエピソードです。|A fictional episode inspired by school features.|根据学校特色创作的虚构故事。'),
 regularScore:tx('学期成績|Term reports|学期成绩'),
 graduation:tx('卒業おめでとう！|Congratulations on graduating!|恭喜毕业！'),
 graduationSub:tx('3年間の成績や活動を振り返ってみましょう。|Look back at your grades and activities over three years.|回顾三年的成绩与活动吧。'),
 waiting:tx('今月の出来事を待っています。速度は上のボタンで変更できます。|Waiting for this month’s events. Use the controls above to change speed.|等待本月事件，可通过上方控件调整速度。')
});
const SCHOOL_GUIDE={
 facilities:{title:tx('校内の施設|School facilities|校园设施'),body:tx('メディアセンター、理科教室、カフェテリアなど、活動に応じて使う場所があります。|Facilities include a media center, science rooms and a cafeteria.|校内有媒体中心、理科教室和食堂等设施。'),url:'https://www.ritsumei.ac.jp/nkc/introduce/facilities/'},
 inquiry:{title:tx('自分でテーマを決める探究|Student research|自主探究'),body:tx('関心から問いを立て、調査・実験・発表へ進む探究活動に取り組みます。|Inquiry involves forming questions, investigating and presenting findings.|探究活动包括提出问题、调查实验和发表成果。'),url:'https://www.ritsumei.ac.jp/nkc/education/inquiry/'},
 council:{title:tx('生徒が参加する学校づくり|Student participation|学生参与学校建设'),body:tx('生徒会や実行委員会が、学校生活や行事の運営に関わっています。|Student councils and organizing committees help run school life and events.|学生会及执行委员会参与学校生活和活动运营。'),url:'https://www.ritsumei.ac.jp/nkc/schoollife/student/'},
 global:{title:tx('海外の高校生との交流|International exchange|国际交流'),body:tx('RSGFでは社会課題を英語で話し合い、JSSFでは科学研究を通じて交流します。|RSGF involves discussion of social issues; JSSF connects students through science.|RSGF以英语探讨社会问题，JSSF通过科学研究开展交流。'),url:'https://www.ritsumei.ac.jp/nkc/education/international/'},
 volunteer:{title:tx('地域とつながる活動|Community activities|社区活动'),body:tx('RIVIOはボランティア局です。地域と関わる活動にも取り組んでいます。|RIVIO is the volunteer office and takes part in community activities.|RIVIO是志愿者组织，参与社区活动。'),url:'https://www.ritsumei.ac.jp/nkc/schoollife/volunteer/'},
 courses:{title:tx('関心に合わせた学び|Learning by interest|根据兴趣学习'),body:tx('文系・理系に加え、国際交流や研究への関心もコース選択のポイントになります。|Humanities, science, international exchange and research inform course choices.|文理方向、国际交流与研究兴趣都是选择课程的参考。'),url:'https://www.ritsumei.ac.jp/nkc/course/third2/'}
};
const COURSE_DETAILS={
 CE:tx('人文・社会科学を中心に学ぶ文系コースです。資料を読み、調べた内容を話し合い、発表する活動があります。ゲームでは地域調査や社会問題の探究が登場します。|A humanities and social sciences course with reading, discussion and presentation. Game episodes include local surveys and social inquiry.|以人文社会科学为主，通过阅读、讨论与发表学习。游戏中会出现地区调查与社会问题探究。'),
 SS:tx('数学や理科を深く学ぶ理系コースです。SSHの取り組みや大学と連携した学習があります。ゲームでは実験の計画、データ分析、研究発表を体験します。|A science course with advanced mathematics, SSH activities and university links. In the game, plan experiments, analyze data and present research.|深入学习数学与理科，参与SSH和大学合作学习。游戏中可以制定实验、分析数据并发表研究。'),
 GL:tx('文系の学びに、実践的な英語や国際的なテーマを組み合わせるコースです。ゲームでは英語ディスカッション、模擬国連、RSGFの準備が登場します。|A humanities course combining practical English and international themes. Game episodes include English discussions, model UN and RSGF preparation.|结合文科学习、实用英语与国际主题。游戏中包括英语讨论、模拟联合国与RSGF筹备。'),
 SSG:tx('理系の学びを国際的な研究交流につなげるクラスです。ゲームでは海外生との共同研究や、JSSFで研究を英語で説明する活動が登場します。|A science class emphasizing international research exchange. In the game, collaborate with overseas students and explain research in English at JSSF.|将理科学习与国际研究交流相结合。游戏中可与海外学生共同研究并在JSSF用英语介绍成果。'),
 Core:tx('1年生は幅広い教科を学び、自分の関心や得意な分野を探します。2年生からのコースを考えるため、文系・理系・国際系の活動も体験してみましょう。|In year 1, study broadly and discover your interests. Try humanities, science and international activities before choosing next year’s course.|高一广泛学习，探索兴趣与特长。选择高二课程前，先体验文科、理科和国际活动。'),
 GJ:tx('1年生で英語や国際的なテーマに触れるクラスです。ゲームでは海外生との交流準備や英語での発表も経験します。2年生のコースは自分で選べます。|A first-year class with English and international themes. Try exchange preparation and English presentations in the game, then choose your next course.|高一接触英语与国际主题。游戏中可体验交流准备和英语发表，高二课程由自己选择。')
};
COURSES.forEach(c=>{c.text=COURSE_DETAILS[c.id];});
const COMMITTEE_DETAILS=[
 'クラスの意見をまとめ、学年協議会で伝えます。発言が偏らないように進行する仕事もあります。|Gather class opinions and represent them at year meetings. Help everyone take part.|汇总班级意见并在年级会议表达，主持讨论让每个人都能参与。',
 '議長を支え、話し合いの準備や役割分担を行います。意見がまとまらないときの調整も担当します。|Support the chair, prepare meetings and coordinate responsibilities.|协助议长，准备讨论、分配职责并协调意见。',
 '話し合いの決定事項や、まだ決まっていないことを記録し、クラスに共有します。|Record decisions and unresolved issues, then share them with the class.|记录决定与待定事项，并向班级共享。',
 '教室の衛生や学校生活のルールについて考え、使いやすい環境をつくります。|Help improve classroom hygiene and everyday school routines.|关注教室卫生与生活规则，创造舒适环境。',
 '体育祭や球技大会の準備を進めます。用具やルール、安全の確認も仕事です。|Prepare sports events, equipment, rules and safety arrangements.|筹备体育祭与球类大会，确认器材、规则和安全。',
 '生徒会選挙の手順を確認し、投票や開票が公平に行われるよう運営します。|Organize voting and counting to keep student elections fair.|负责投票与计票，确保学生会选举公平。',
 '来校者への案内や学校外との連絡など、人と学校をつなぐ仕事をします。|Help welcome visitors and coordinate school contacts.|接待来访者、协助对外联系，连接人与学校。',
 '発表用機器やオンライン授業の接続など、ICTを使う場面でクラスを支えます。|Support presentation equipment and online learning connections.|在发表设备、线上课程连接等ICT使用场景中支持班级。',
 'デザイン、サイズ、予算を確認してクラスTシャツを準備します。全員の希望を聞くことも大切です。|Coordinate T-shirt design, sizes and budget while hearing everyone’s preferences.|确认班服设计、尺码、预算并收集大家的意见。',
 'クラス企画の内容や作業日程を決め、文化祭当日の運営までみんなで進めます。|Coordinate the class festival project, preparation schedule and event-day work.|决定班级企划及准备日程，统筹文化祭当天的运营。'
].map(tx);
// Small effects are additionally moderated by the growth system.
const EPISODES=[];
function episode(id,category,title,body,a,b,effectsA={academic:2,energy:-2},effectsB={social:2},info='inquiry',extra={}){
 EPISODES.push({id,category,title:tx(title),text:tx(body),options:[{label:tx(a),effects:effectsA},{label:tx(b),effects:effectsB}],info,...extra});
}
// Campus life and the actual spaces students use.
episode('media-search','campus','メディアセンターで資料探し|Research at the media center|在媒体中心找资料','探究の課題で、ネットの記事以外の資料も探すことになった。メディアセンターで、何から調べようか。|Your inquiry task needs sources beyond websites. Where will you start at the media center?|探究作业需要网络之外的资料，在媒体中心从哪里开始查呢？','司書の先生に探し方を相談する|Ask the librarian for help|请教图书管理员','関連する本を友達と分担して読む|Split the reading with a friend|与朋友分工阅读',{academic:3,energy:-2},{academic:1,social:2},'facilities');
episode('open-space','campus','オープンスペースで打ち合わせ|Meeting in the open space|在开放空间开会','教室前で、グループ発表の打ち合わせ。通りかかった別の班も、テーマが気になったようだ。|While planning a presentation outside class, another group asks about your topic.|在教室前讨论发表时，路过的小组也对你们的主题产生了兴趣。','途中の案を見てもらう|Ask for feedback on the draft|请他们看看草案','先に班の担当を決める|Assign tasks within your group first|先确定小组分工',{leadership:2,social:1},{leadership:1,academic:1},'facilities');
episode('cafeteria-menu','campus','カフェテリアで昼ごはん|Cafeteria lunch|食堂午餐','昼休みのカフェテリアは混んでいる。午後に実験があるので、早めに食べて準備したい。|The cafeteria is busy. You have a lab session this afternoon and need time to prepare.|午休食堂很拥挤，下午有实验，想早点吃完做准备。','空いている席を友達と探す|Find seats with friends|和朋友找空位','先に注文を決めて並ぶ|Choose your meal before queuing|先决定吃什么再排队',{energy:6,social:1},{energy:5},'facilities');
episode('world-map','campus','エントランスの世界地図|The entrance world map|入口的世界地图','海外交流の参加校について調べている。いつも通り過ぎる世界地図を、今日は立ち止まって見てみた。|You look up a partner school and stop to study the map you usually pass.|调查交流学校时，停下来看平时总会经过的世界地图。','相手の国の学校生活を調べる|Research school life in that country|了解对方国家的学校生活','英語で聞きたい質問を考える|Prepare questions in English|准备想用英语询问的问题',{academic:1,english:2},{english:2,leadership:1},'global');
episode('hall-mic','campus','清和会記念ホールのリハーサル|Rehearsal in Seiwakai Memorial Hall|清和会纪念大厅彩排','発表会のリハーサルで、声が後ろまで届かないと言われた。本番までに確認できることは何だろう。|At rehearsal, someone says your voice is hard to hear at the back. What should you check?|发表会彩排时，有人说后排听不清声音，正式开始前该检查什么？','マイクと話す速さを調整する|Adjust the microphone and pace|调整话筒和语速','後ろの席で友達に聞いてもらう|Ask a friend to listen from the back|请朋友在后排试听',{leadership:2},{leadership:1,social:2},'facilities');
episode('study-room','campus','自習室の席が空いていた|A free seat in the study room|自习室有空位','次の授業まで少し時間がある。自習室で昨日の課題を確認するか、今日の小テストに備えるか迷う。|You have some time before class. Review yesterday’s task or prepare for today’s quiz?|下节课前有点时间，要复习昨天的作业还是准备今天的小测？','間違えた問題を解き直す|Redo questions you got wrong|重做错题','小テストの範囲を確認する|Review the quiz topics|确认小测范围',{academic:3,energy:-3},{academic:2,energy:-1},'facilities');
episode('tea-room','campus','瑞兆軒で日本文化に触れる|Japanese culture at Zuichoken|在瑞兆轩体验日本文化','日本文化を紹介する活動の準備で、所作や言葉の説明を調べている。自分では当たり前でも、説明すると難しい。|Preparing a cultural introduction, you find familiar customs surprisingly hard to explain.|准备介绍日本文化时，发现习以为常的礼仪并不好解释。','意味や背景を調べてまとめる|Research the meaning and background|调查含义与背景','海外生に伝わる英語を考える|Find clear English explanations|思考易懂的英语说明',{academic:2},{english:2,leadership:1},'facilities');
episode('campus-tour','campus','オープンキャンパスの案内係|Helping with a campus tour|开放日校园导览','来校した中学生に、学校のおすすめを聞かれた。パンフレットだけでは伝わらない普段の話もしてみよう。|A visiting student asks what you recommend. Share something from everyday school life.|来访的初中生问学校有什么推荐之处，试着说说宣传册之外的日常吧。','メディアセンターの使い方を紹介する|Explain how students use the media center|介绍媒体中心的使用方式','部活と授業の両立について話す|Talk about balancing clubs and classes|谈谈社团与课程的平衡',{leadership:2,social:1},{leadership:1,social:2},'facilities');
episode('sign-english','campus','英語の校内案内を作る|Making an English campus guide|制作英文校园介绍','海外生を案内するため、校内施設の説明を見直すことになった。名前の訳だけで、使い方まで伝わるだろうか。|You are revising a campus guide for overseas visitors. A translated name may not explain what a room is for.|为海外学生修改校园导览，只翻译设施名称能解释用途吗？','写真に短い説明をつける|Add short captions to photos|给照片添加简短说明','実際に案内する順番で並べる|Arrange it in tour order|按导览顺序排列',{english:2},{leadership:2,english:1},'global');
episode('rain-commute','daily','雨の日の登校|A rainy commute|雨天上学','雨でいつもより登校に時間がかかった。濡れた荷物を片付けていると、友達がタオルを貸してくれた。|Rain slows your commute. A friend lends you a towel as you sort out your wet bag.|下雨让上学花了更久，整理湿书包时朋友借给你一条毛巾。','お礼を言って、授業の準備をする|Thank them and get ready for class|道谢并准备上课','帰りの天気を一緒に確認する|Check the afternoon forecast together|一起查看放学时的天气',{social:1,energy:2},{social:2},'facilities');
episode('phone-notice','daily','授業中にスマホが震えた|A phone notification in class|上课时手机震动','グループチャットの通知が続いている。今は授業中で、先生が課題の説明をしているところだ。|Your group chat keeps buzzing while the teacher explains an assignment.|群聊通知不断，而老师正在讲解作业。','通知を切って説明を聞く|Mute it and listen|关闭通知认真听讲','机の下で確認してしまう|Check it under the desk|忍不住在桌下查看',{academic:1},{academic:-2,leadership:-1},'council');
episode('outfit-chat','daily','今日の私服をほめられた|A compliment on your outfit|今天的私服受到称赞','登校すると、クラスメイトが服をほめてくれた。その流れで、休日によく行く店の話になった。|A classmate compliments your clothes, and you start talking about favorite shops.|同学夸了你的衣服，接着聊起周末常去的店。','おすすめを教え合う|Share recommendations|互相推荐店铺','今度一緒に行く約束をする|Plan to visit together|约好下次一起去',{social:2},{social:2,energy:3},'facilities');
episode('online-class','daily','学級閉鎖でオンライン授業|Online lessons during closure|停班后的线上课','インフルエンザで学級閉鎖になった。オンライン授業では、先生に質問するタイミングを少し考える必要がある。|An influenza outbreak moves lessons online. You need to find a good way to ask questions.|因流感停班，线上课需要考虑什么时候向老师提问。','質問をチャットにまとめる|Summarize questions in chat|在聊天中整理问题','授業後に確認の時間をお願いする|Ask for time after class|请老师课后留时间答疑',{academic:2},{academic:2,leadership:1},'facilities');
episode('forgot-task','daily','課題を家に忘れた|An assignment left at home|把作业忘在家里','提出するはずのプリントがかばんにない。家にはあるので、先生にどう伝えるか考える。|The worksheet due today is not in your bag. You need to explain what happened.|今天要交的练习不在书包里，需要向老师说明情况。','すぐに事情を説明する|Explain promptly|马上说明情况','放課後まで黙ってしまう|Put off explaining until later|拖到放学后再说',{leadership:1,academic:-1},{academic:-3,energy:-2},'inquiry');
episode('group-late','daily','班の資料がまだ届かない|A missing group document|小组资料还没交来','発表前日、担当の資料が共有されていない。連絡すると、別の課題が重なって困っているようだ。|The day before presenting, a teammate has not shared their part. They are overwhelmed with other work.|发表前一天，组员还没分享资料，联系后得知对方被其他作业压得忙不过来。','作業を分け直す|Redistribute the work|重新分配工作','必要な部分だけ先に送ってもらう|Ask for the essential parts first|请对方先发关键部分',{leadership:2,energy:-3},{leadership:1,social:1},'council');
episode('class-photo','daily','クラス写真の並び順|Arranging the class photo|安排班级合照站位','行事の記録用に写真を撮ることになった。誰かの顔が隠れてしまい、なかなか全員が写らない。|Your class is taking an event photo, but someone keeps getting hidden.|班级要拍活动合照，总有人的脸被挡住。','位置を確認して声をかける|Help adjust everyone’s position|确认站位并提醒大家','撮影係を引き受ける|Offer to take the photo|主动负责拍照',{leadership:1,social:1},{social:2},'council');
// Inquiry tasks: choices concern a concrete problem, not a generic study button.
episode('question-narrow','research','探究テーマが広すぎる|Narrowing your research question|探究题目太大','「環境問題」を調べたいと話すと、先生から範囲を絞ってみようと言われた。限られた時間で調べられる問いを考える。|Your teacher suggests narrowing “environmental issues” into a question you can investigate in the time available.|老师建议把“环境问题”缩小成有限时间内能调查的问题。','校内のごみの分別に絞る|Focus on school waste sorting|聚焦校内垃圾分类','通学時の移動手段に絞る|Focus on commuting methods|聚焦通学交通方式',{academic:2,leadership:1},{academic:2,social:1},'inquiry');
episode('survey-bias','research','アンケートの回答が偏った|A biased survey sample|问卷样本偏了','知り合いに答えてもらったアンケートが、同じ部活の人ばかりになった。この結果を全校の意見として扱ってよいだろうか。|Most survey respondents are from one club. Can this represent the whole school?|问卷回答者大多来自同一社团，这能代表全校意见吗？','別の学年にも回答を頼む|Ask another year group too|请其他年级也回答','回答者の偏りを発表に明記する|State the sample limitation|在发表中注明样本局限',{academic:3,energy:-3},{academic:2,leadership:1},'inquiry');
episode('citation-check','research','出典を確認しよう|Checking your sources|确认资料来源','発表スライドの数字について、出典を聞かれた。保存した画像だけでは、元の調査がわからない。|Someone asks where a number in your slides came from. A saved image is not enough.|有人问幻灯片上的数字来自哪里，只存下图片还不够。','元の調査報告を探す|Find the original report|查找原始报告','確かめられない数字は外す|Remove the unverified number|删除无法验证的数据',{academic:3,energy:-2},{academic:2},'inquiry');
episode('poster-density','research','ポスターに文字を詰めすぎた|An overcrowded poster|海报文字太多','研究ポスターを印刷すると、近づかないと読めない。内容は多いが、立ち止まって見てもらえる形にしたい。|Your research poster is hard to read from a distance. You need to make the main point clearer.|研究海报离远了看不清，需要把重点表达得更清楚。','結論と図を中心に組み直す|Rebuild around findings and figures|围绕结论和图表重新排版','詳しい説明を配布資料に分ける|Move details into a handout|把细节放到讲义中',{academic:2,leadership:1},{leadership:2},'inquiry');
episode('failed-experiment','research','予想と違う実験結果|An unexpected experiment result|实验结果出乎意料','予想していた変化が出なかった。失敗と決める前に、条件や測定方法を確認することになった。|The expected change did not appear. Check the conditions and measurements before calling it a failure.|预期变化没有出现，先检查条件和测量方法再下结论。','同じ条件でもう一度測る|Repeat with the same conditions|同条件重新测量','変えた条件を記録し直す|Review the experimental conditions|重新整理实验条件记录',{academic:3,energy:-3},{academic:2},'inquiry');
episode('university-question','research','大学の先生に聞くなら|Questions for a university researcher|向大学老师提问','探究の相談に向けて、質問を準備している。調べればわかることと、専門家に聞きたいことを整理しよう。|You are preparing for research advice. Separate basic questions from those that need expert input.|准备研究咨询时，区分能自行查到的问题与需要专家建议的问题。','今困っている方法を具体的に書く|Describe your methodological problem|具体写下方法上的困难','仮説と結果の違いを図にする|Diagram the gap between hypothesis and results|用图展示假设与结果的差异',{academic:3},{academic:2,leadership:1},'inquiry');
episode('presentation-question','research','発表で答えられない質問|A question you cannot answer|发表时遇到答不上来的问题','発表の質疑応答で、まだ調べていない点を聞かれた。無理に答えるか、今わかる範囲を伝えるか。|In the Q&A, you are asked about something you have not investigated.|答疑时被问到尚未调查的内容。','未確認だと伝えて次の課題にする|Acknowledge it and plan follow-up research|承认尚未确认并列为后续课题','関連するデータを使い、範囲を区切って答える|Answer within the limits of your data|依据现有数据限定范围作答',{leadership:2,academic:1},{academic:2},'inquiry');
episode('research-log','research','研究ノートを見返す|Reviewing your research log|回看研究笔记','前の実験を再現しようとしたが、手順が抜けていた。今後ほかの人でも追えるように記録したい。|You cannot reproduce an earlier experiment because steps are missing from your notes.|想复现实验却发现笔记缺少步骤，要让别人也能追溯过程。','日付と条件を表で残す|Tabulate dates and conditions|用表格记录日期和条件','作業中の写真にも説明をつける|Caption photos of each step|给过程照片添加说明',{academic:3},{academic:2,leadership:1},'inquiry');
episode('fieldwork-route','research','長岡京でフィールドワーク|Fieldwork in Nagaokakyo|在长冈京实地调查','地域の様子を調べる班活動で、見学ルートを考えている。時間内に戻れるかも確認が必要だ。|Your group plans a local fieldwork route and needs to return on time.|小组规划地区实地调查路线，还要确认能否按时回来。','調査地点を減らして一か所を詳しく見る|Study fewer places in more detail|减少地点，深入调查一处','役割分担して記録をそろえる|Assign roles and standardize records|分工并统一记录方式',{academic:2},{leadership:2,social:1},'inquiry');
episode('data-graph','research','グラフの見せ方で印象が変わる|How graph scales change an impression|图表刻度改变印象','同じデータでも、縦軸の範囲で変化の大きさが違って見える。発表で誤解されない形を考える。|The same data looks different with another vertical scale. Choose a clear presentation.|相同数据使用不同纵轴范围，看起来变化大小不同，需要避免误导。','軸の範囲と単位を確認する|Check the scale and units|确认轴范围和单位','元の数値も表で添える|Add a table of the original values|附上原始数值表',{academic:3},{academic:2,leadership:1},'inquiry');
// International activities and volunteering.
episode('rsgf-topic','global','RSGFのテーマを調べる|Exploring an RSGF topic|调查RSGF主题','社会課題について、海外生と話すための準備をしている。日本の例だけで説明できるか、班で相談する。|You prepare to discuss a social issue with overseas students. Your group needs perspectives beyond Japan.|准备和海外学生讨论社会问题，小组需要日本以外的视角。','複数の国の事例を比較する|Compare examples from several countries|比较多个国家的案例','身近な事例を英語で説明してみる|Explain a local example in English|用英语介绍身边案例',{academic:2,english:1},{english:3},'global');
episode('jssf-poster','global','JSSFのポスターを見学|Visiting JSSF posters|参观JSSF海报展示','知らない研究分野のポスターの前で立ち止まった。英語の説明は全部はわからないが、図には興味がある。|A poster in an unfamiliar research field catches your eye. You do not understand every English term.|一张陌生领域的研究海报吸引了你，英文不全懂但图很有趣。','図が何を表すか質問する|Ask what the diagram shows|询问图示含义','気になる用語をメモして調べる|Note unfamiliar terms to look up|记录陌生术语再查阅',{english:2,leadership:1},{academic:2,english:1},'global');
episode('exchange-lunch','global','海外生と昼休み|Lunch with an overseas student|与海外学生共进午餐','交流活動で来た生徒と、カフェテリアで同じ席になった。話題を考えているうちに、ごはんが運ばれてきた。|At the cafeteria you sit with a visiting student. Lunch arrives while you think of something to say.|在食堂和交流学生同桌，思考话题时午饭已经端来了。','互いの学校の昼休みについて聞く|Ask about lunch breaks at their school|询问对方学校的午休','好きな食べ物を紹介し合う|Talk about favorite foods|互相介绍喜欢的食物',{english:2,social:2},{english:1,social:2},'global');
episode('online-timezone','global','オンライン交流の時差|Time zones for an online exchange|线上交流的时差','海外校との打ち合わせ時間が、相手の授業と重なってしまう。両方が参加できる方法を考える。|A planned online meeting clashes with the partner school’s lessons.|约定的线上会议时间与对方课程冲突，需要找到双方都能参加的方法。','候補時間をいくつか送る|Send several possible times|发送多个候选时间','先に質問動画を交換する|Exchange recorded questions first|先交换提问视频',{english:2,leadership:1},{english:2},'global');
episode('model-un','global','模擬国連の準備|Preparing for model UN|准备模拟联合国','自分の担当国の立場を調べる。自分個人の意見と、その国の政策が違うこともある。|You research your assigned country and find its policy differs from your own views.|调查所代表国家的立场，发现其政策与个人想法不同。','政策の背景を調べる|Research the policy background|调查政策背景','他国と合意できる点を探す|Find areas of agreement with others|寻找与其他国家的共识',{academic:2,english:2},{leadership:2,english:1},'global');
episode('english-mail','global','交流相手にメールを書く|Writing to your exchange partner|给交流伙伴写邮件','海外生に当日の予定を送ることになった。集合場所や持ち物は、短くてもはっきり伝えたい。|You need to email a visitor the schedule, meeting point and what to bring.|要把日程、集合地点与携带物品发给海外学生，需要清楚简洁。','箇条書きで確認事項をまとめる|Use a checklist of key details|用条目整理关键事项','地図の画像に説明を添える|Add a captioned map|附上带说明的地图',{english:2,leadership:1},{english:2},'global');
episode('rivio-festival','volunteer','RIVIOの地域活動を手伝う|Helping with a RIVIO activity|协助RIVIO社区活动','地域のイベントの手伝いを募集している。初めて参加する人にも、仕事がわかるようにしたい。|A local event needs volunteers. New helpers need clear instructions.|社区活动招募志愿者，需要让初次参加的人了解任务。','受付の仕事を担当する|Help at reception|负责接待','会場案内の表示を準備する|Prepare direction signs|准备会场导览标识',{social:2,leadership:1,energy:-3},{leadership:2,energy:-2},'volunteer');
episode('bamboo-work','volunteer','地域の竹を使った活動|A local bamboo activity|利用本地竹子的活动','地域活動で竹を使う作業を体験する。慣れない道具を使う前に、扱い方を教えてもらった。|You try a community bamboo activity and learn how to handle unfamiliar tools.|社区活动中体验竹制工作，使用陌生工具前先学习方法。','安全な使い方を確認して作業する|Check safety before starting|确认安全用法后再工作','作業の流れを記録する|Document the process|记录工作流程',{athletic:1,leadership:1,energy:-3},{academic:1,social:2},'volunteer');
episode('charity-message','volunteer','募金の目的を伝える|Explaining a donation project|说明募捐目的','協力を呼びかけるポスターを作っている。金額だけでなく、何に使われるかも伝える必要がある。|You are making a donation poster. Explain the purpose as clearly as the amount.|制作募捐海报时，除了金额也要说明用途。','支援先と使い道を調べる|Check the recipient and intended use|确认支援对象与用途','参加しやすい案内に直す|Make the instructions easy to follow|让参与说明更易懂',{academic:2},{leadership:2,social:1},'volunteer');
episode('community-interview','volunteer','地域の人に話を聞く|Interviewing a local resident|采访当地居民','探究の一環で、地域の人に話を聞けることになった。授業で考えた質問を、そのまま聞いてよいか確認する。|A resident agrees to an interview. Review whether your prepared questions are appropriate.|居民同意接受采访，先确认准备的问题是否合适。','相手に質問内容を先に伝える|Share the questions in advance|提前告知问题内容','記録を残してよいか確認する|Ask permission to record|确认是否可以记录',{leadership:2,social:1},{academic:1,leadership:2},'inquiry');
// Workload and learning problems make weaker grades matter.
episode('quiz-math','study','数学の小テストでつまずいた|A difficult mathematics quiz|数学小测遇到困难','解き方を覚えていたつもりなのに、数字が変わると手が止まった。授業の例題に戻ってみる。|You knew the method, but different numbers threw you off. Return to the worked example.|以为记住了解法，数字一变却不会了，回到课堂例题看看。','式の意味を先生に聞く|Ask what the equation means|请教式子的含义','似た問題を一問ずつ比べる|Compare similar problems one at a time|逐题比较类似问题',{academic:3,energy:-3},{academic:2,energy:-2},'inquiry');
episode('english-listening','study','英語の聞き取りが追いつかない|Struggling with listening|英语听力跟不上','交流の動画を見ても、速くて聞き取れない部分がある。同じ動画を、目的を決めて見直すことにした。|Some parts of an exchange video are too fast. Rewatch with a specific goal.|交流视频有些部分太快听不清，带着明确目标再看一遍。','聞こえた単語を記録する|Write down words you can hear|记下听清的词','字幕と音声を照らし合わせる|Compare subtitles and audio|对照字幕与语音',{english:3,energy:-2},{english:2,academic:1},'global');
episode('assignment-overlap','study','提出日が重なった|Overlapping deadlines|截止日期重叠','探究の資料と教科の課題が同じ日に締切になった。両方を終えるため、先に作業量を見積もろう。|A research task and class assignment share a deadline. Estimate the work before starting.|探究资料和课程作业同一天截止，先估算工作量。','締切から逆算して分ける|Plan backwards from the deadline|从截止日期倒推计划','先生に優先順位を相談する|Ask your teacher about priorities|请老师建议优先顺序',{academic:2,energy:-3},{leadership:2,energy:-1},'inquiry');
episode('notes-compare','study','友達とノートを見せ合う|Comparing class notes|与朋友对照笔记','同じ授業でも、友達が書いたポイントは少し違っていた。丸写しするより、違いの理由を聞いてみたい。|A friend noted different points from the same lesson. Discuss the differences rather than copy them.|同一堂课朋友记录的重点不同，与其照抄不如询问原因。','要点の選び方を聞く|Ask how they choose key points|询问如何选择重点','互いに問題を出し合う|Quiz each other|互相出题',{academic:2,social:1},{academic:2,energy:-2},'inquiry');
episode('rest-choice','health','朝から少し疲れている|Feeling tired this morning|早晨有些疲惫','部活と課題が続き、寝る時間が遅くなっていた。今日は予定を少し調整したほうがよさそうだ。|Clubs and assignments have cut into your sleep. Adjust today’s schedule.|社团和作业让睡眠不足，今天需要调整安排。','放課後の予定を減らして休む|Reduce after-school plans and rest|减少放学后安排并休息','保健室で相談する|Talk to staff in the health room|到保健室咨询',{energy:16},{energy:12,leadership:1},'facilities');
episode('lost-item','daily','メディアセンターに忘れ物|Something left at the media center|在媒体中心遗失物品','借りた資料を返すとき、机の上に見覚えのある筆箱があった。持ち主は今、別の授業に出ている。|Returning materials, you find a familiar pencil case. Its owner is in another lesson.|还资料时发现熟悉的笔袋，失主正在另一堂课。','窓口に届けて連絡する|Hand it to staff and notify the owner|交给工作人员并通知失主','持ち主が取りに来られるよう伝える|Tell the owner where to collect it|告知领取地点',{social:2},{leadership:1,social:1},'facilities');
episode('cleanup','daily','文化祭後の片付け|Cleaning up after the festival|文化祭后清理','展示は終わったが、机の移動やごみの分別が残っている。最後の作業ほど担当が曖昧になりがちだ。|The exhibition is over, but furniture and waste sorting remain. Final tasks need clear owners.|展览结束了，仍需搬桌子和分类垃圾，收尾工作需要明确分工。','残りの仕事を一覧にする|List the remaining jobs|列出剩余工作','人が足りない場所を手伝う|Help where people are needed|协助人手不足的地方',{leadership:2,energy:-3},{social:2,energy:-3},'council',{months:[9]});
episode('library-display','campus','おすすめ本の展示|A recommended-books display|推荐图书展','メディアセンターの展示に、自分の探究テーマに近い本があった。目次を見て、使えそうな章を探す。|A display features a book linked to your research. Check its contents for useful chapters.|媒体中心展示了与探究主题相关的书，翻看目录寻找有用章节。','必要な章を読んでメモする|Read a relevant chapter and take notes|阅读相关章节并记录','別の立場の本も探してみる|Look for a contrasting viewpoint|也寻找不同立场的书',{academic:2},{academic:3,energy:-2},'facilities');
episode('media-edit','campus','動画の説明が長すぎる|A video introduction that runs long|视频说明太长','学校紹介の短い動画を作っている。撮った素材を全部入れると、時間を大きく超えてしまった。|Your school-introduction video is too long if you include all the footage.|学校介绍短视频放入所有素材后严重超时。','紹介する施設を三つに絞る|Focus on three facilities|只介绍三个设施','ナレーションを短く書き直す|Shorten the narration|缩短旁白',{leadership:2},{academic:1,leadership:1},'facilities');
episode('debate-view','research','話し合いで意見が割れた|A disagreement in discussion|讨论意见分歧','賛成と反対のどちらにも理由がある。多数決の前に、何を大事にしているか整理してみよう。|Both sides have reasons. Identify their priorities before taking a vote.|赞成和反对都有理由，投票前先整理彼此重视什么。','双方の根拠を表にする|Tabulate both sides’ evidence|把双方依据列成表','共通して困っている点を探す|Find the shared problem|寻找共同面对的问题',{academic:2,leadership:1},{leadership:2,social:1},'inquiry');
episode('peer-review','research','別の班の発表にコメント|Giving feedback to another group|给其他小组反馈','発表後の相互評価を書くことになった。「よかった」だけで終わらず、次に役立つコメントを考える。|You are writing peer feedback. Make it more useful than simply “good job.”|需要写互评，不只说“很好”，试着给出有用反馈。','わかりやすかった図を具体的に挙げる|Point out a specific helpful figure|具体指出清晰的图示','追加で知りたい点を質問する|Ask what you would like to know next|提出还想了解的问题',{leadership:1,social:1},{academic:2},'inquiry');
episode('class-trip-budget','trip','修学旅行の予算を考える|Planning the trip budget|考虑修学旅行预算','行きたい場所を全部入れると予算を超える。実行委員と参加者で、優先したいことを相談する。|The wishlist exceeds the trip budget. Discuss priorities with planners and participants.|想去的地方全部加上会超预算，需要和执行委员及参与者讨论优先事项。','目的に合う訪問先を選ぶ|Choose visits that fit the trip’s purpose|选择符合旅行目的的地点','移動費と滞在時間を比較する|Compare travel costs and time|比较交通费用与停留时间',{leadership:2},{academic:2,leadership:1},'council',{minYear:2});
episode('trip-interview','trip','修学旅行の希望を集める|Collecting school-trip preferences|收集修学旅行意愿','クラスの希望を聞くと、観光したい人と交流活動をしたい人に分かれた。意見をまとめる方法を考える。|Some classmates want sightseeing, others exchange activities. Find a way to combine their views.|同学分别希望观光或交流，需要想办法汇总意见。','目的別に案を整理する|Group suggestions by purpose|按目的整理方案','短いアンケートを作る|Make a short survey|制作简短问卷',{leadership:2,social:1},{academic:1,leadership:1},'council',{minYear:2});
episode('trip-record','trip','修学旅行の記録をまとめる|Writing the school-trip record|整理修学旅行记录','写真だけでは、現地で話した内容が伝わりにくい。あとから読む人のために、説明も残しておこう。|Photos alone do not explain your conversations on the trip. Add context for future readers.|只有照片难以传达旅途中的对话，需要给后来阅读的人补充说明。','写真に場所と活動内容を書く|Caption places and activities|给照片注明地点与活动','参加した人に感想を聞く|Collect participants’ reflections|收集参与者感想',{academic:1,leadership:2},{social:2},'council',{minYear:2});
// Committee episodes: three concrete jobs per role (30 in total).
const ROLE_JOBS=[
 [['学年協議会に持っていく意見','Preparing for the year council','准备年级会议意见'],['発言が少ない人の意見を聞く','Hearing quieter classmates','听取不常发言同学的意见'],['クラスの要望を整理する','Organizing class requests','整理班级诉求']],
 [['議長が休みの日の進行','Chairing in the chair’s absence','议长缺席时主持会议'],['話し合いの時間配分','Timing a class discussion','安排讨论时间'],['決まった仕事の進み具合を確認','Checking assigned tasks','确认已分配工作的进度']],
 [['議事録に何を残すか','What belongs in the minutes','会议记录应该写什么'],['決定事項をクラスに共有','Sharing class decisions','分享班级决定'],['前回の記録から未決事項を探す','Finding unresolved issues in the minutes','从上次记录中找待定事项']],
 [['教室の換気を相談','Planning classroom ventilation','商量教室通风'],['共有スペースの使い方を見直す','Reviewing shared-space routines','重新讨论公共空间用法'],['体調を崩す人が増えた週','A week with more absences','身体不适同学增多的一周']],
 [['球技大会のルール確認','Checking ball-game rules','确认球类大会规则'],['体育祭の用具点検','Inspecting sports-day equipment','检查体育祭器材'],['運動が苦手な人の役割','Including less athletic classmates','为不擅长运动的同学安排角色']],
 [['投票用紙の確認','Checking ballot papers','检查选票'],['立候補者の紹介順を決める','Arranging candidate introductions','安排候选人介绍顺序'],['開票の手順を練習','Practicing the vote count','练习计票流程']],
 [['来校者への案内文を作る','Writing visitor instructions','编写来访者指南'],['交流先への連絡を確認','Checking messages to a partner school','检查发给交流学校的消息'],['校外の人への質問を整理','Preparing questions for guests','整理对校外人士的问题']],
 [['発表用の接続がうまくいかない','A presentation connection problem','发表设备连接出问题'],['オンライン授業の音声確認','Checking audio for an online lesson','检查线上课音频'],['共有ファイルが見つからない','A missing shared file','找不到共享文件']],
 [['Tシャツのデザインが決まらない','Choosing the class T-shirt design','班服设计难以决定'],['サイズの回答がそろわない','Missing T-shirt sizes','班服尺码没有收齐'],['Tシャツ代と注文数の確認','Checking T-shirt costs and quantities','确认班服费用与数量']],
 [['文化祭企画の待ち列を考える','Planning the festival queue','规划文化祭排队路线'],['文化祭のシフトを調整','Adjusting the festival rota','调整文化祭值班表'],['企画が予算を超えた','A festival project over budget','文化祭企划超预算']]
];
ROLE_JOBS.forEach((jobs,role)=>jobs.forEach((names,i)=>{
 const bodies=[
  tx('担当の仕事を進めていると、確認が必要な点が出てきた。クラスの人にも関わるので、一人で決めずに進めたい。|A question comes up in your committee work. It affects classmates, so check before deciding alone.|负责工作时出现待确认事项，因为涉及同学，需要沟通后再决定。'),
  tx('最初の案では、一部の人に仕事が集中していた。事情を聞きながら、無理なく参加できる形に直そう。|The first plan puts too much work on a few people. Adjust it after hearing their circumstances.|初稿把工作集中在少数人身上，先了解情况再调整。'),
  tx('締切が近づいてきたが、まだ未確認の部分が残っている。終わった仕事と残りの仕事を分けて確認する。|The deadline is near, but some details remain unchecked. Separate completed and remaining tasks.|截止日期临近，仍有待确认部分，先区分已完成和剩余工作。')
 ];
 const actions=[
  [tx('クラスで状況を共有して相談する|Explain the situation and consult the class|向班级说明情况并讨论'),tx('先生や担当者に確認してから進める|Check with the teacher or organizer first|先向老师或负责人确认')],
  [tx('担当を分け直す案を出す|Suggest redistributing responsibilities|建议重新分工'),tx('手順を簡単にできないか見直す|Look for a simpler procedure|考虑简化流程')],
  [tx('チェックリストを作って確認する|Check the remaining work with a list|制作清单逐项确认'),tx('困っている担当を手伝う|Help the person who is stuck|帮助遇到困难的负责人')]
 ];
 EPISODES.push({id:`role-${role}-${i}`,category:'committee',role,title:names,text:bodies[i],info:'council',options:[{label:actions[i][0],effects:{leadership:2,social:1,energy:-2}},{label:actions[i][1],effects:{leadership:1,academic:1}}]});
}));
// Four course-specific progressions, used in order across years 2 and 3.
const COURSE_TASKS={
 CE:[['地域の商店を調べる','Surveying local shops','调查地区商店'],['新聞記事の立場を比べる','Comparing newspaper viewpoints','比较报纸观点'],['社会問題の資料を読む','Reading about a social issue','阅读社会问题资料'],['聞き取り調査の質問を作る','Preparing interview questions','制作访谈问题'],['調査結果を発表する','Presenting survey findings','发表调查结果']],
 SS:[['実験の変数を整理する','Identifying experimental variables','整理实验变量'],['測定データのばらつきを考える','Understanding measurement variation','思考测量数据的波动'],['理系学部の講義を体験','Trying a university science lecture','体验理科学部讲座'],['研究の再現性を確認する','Checking reproducibility','确认研究可复现性'],['結果をグラフで説明する','Explaining results in graphs','用图表解释结果']],
 GL:[['英語ディスカッションの準備','Preparing an English discussion','准备英语讨论'],['国際問題のエッセイを書く','Writing an essay on an international issue','撰写国际问题短文'],['模擬国連で立場を説明','Explaining a position at model UN','在模拟联合国说明立场'],['RSGFの討論に備える','Preparing for an RSGF discussion','准备RSGF讨论'],['英語の発表に質問をもらう','Taking questions after an English talk','英语发表后接受提问']],
 SSG:[['海外生に研究計画を送る','Sharing a research plan overseas','向海外学生发送研究计划'],['共同研究の条件をそろえる','Aligning collaborative research conditions','统一共同研究条件'],['研究要旨を英語にする','Writing a research abstract in English','用英语撰写研究摘要'],['JSSFの発表練習をする','Rehearsing for JSSF','练习JSSF发表'],['海外生の研究に質問する','Asking about an overseas student’s research','向海外学生的研究提问']]
};
Object.entries(COURSE_TASKS).forEach(([course,tasks])=>tasks.forEach((title,i)=>EPISODES.push({id:`course-${course}-${i}`,category:'course',course,minYear:2,title,text:tx('コースの活動で、班ごとに準備を進めている。今回は内容をまとめるだけでなく、相手にどう伝えるかも確認することになった。|Your course group is preparing its work. This time, focus on communicating it clearly as well as completing the content.|课程小组正在准备活动，不仅要完成内容，也要确认如何清楚传达。'),info:course==='GL'||course==='SSG'?'global':'courses',options:[{label:tx('根拠になる資料やデータを確認する|Check the supporting sources or data|确认支持材料或数据'),effects:{academic:3,energy:-3}},{label:tx('説明を練習して意見をもらう|Rehearse and ask for feedback|练习说明并征求反馈'),effects:{leadership:2,english:course==='GL'||course==='SSG'?2:0,social:1}}]})));
// Club-specific situations (all 33 activities have their own episode).
const CLUB_TASKS={
 baseball:'守備の連携練習|Coordinating fielding|防守配合练习',softbaseball:'捕球の基本を見直す|Reviewing catching technique|复习接球基本功',soccer:'試合映像で動きを確認|Reviewing match footage|通过比赛录像确认跑位',softtennisF:'ダブルスの声かけ|Doubles communication|双打沟通',tabletennis:'苦手な回転への対応|Handling difficult spin|应对不擅长的旋转',basketM:'速攻の役割分担|Organizing a fast break|组织快攻',basketF:'パスコースを増やす|Creating passing options|增加传球路线',volleyF:'サーブレシーブをそろえる|Coordinating serve reception|统一接发球',sailing:'出艇前の風の確認|Checking wind before sailing|出航前确认风向',ski:'映像でフォームを確認|Checking skiing form on video|通过录像确认滑雪姿势',hockeyM:'連日のホッケー練習|Hockey practice on consecutive days|连续多日曲棍球训练',hockeyF:'ホッケーの守備連携|Coordinating hockey defense|曲棍球防守配合',track:'記録会への調整|Preparing for a track meet|准备田径记录赛',karate:'形の細部を直す|Refining kata technique|修正型的细节',kendo:'間合いの取り方|Working on distance in kendo|练习剑道间距',swim:'ターンのタイミング|Timing swimming turns|练习游泳转身时机',softtennisM:'ペアとの作戦相談|Planning with your doubles partner|与双打搭档讨论战术',volleyM:'ブロックの連携|Coordinating blocks|拦网配合',fencing:'攻めるタイミングを読む|Reading an opening in fencing|判断击剑进攻时机',rugby:'セットプレーを確認|Reviewing rugby set plays|确认橄榄球定位战术',band:'合奏の音量バランス|Balancing the ensemble|合奏音量平衡',dance:'振り付けの立ち位置|Spacing in choreography|舞蹈编排站位',art:'作品展示の照明|Lighting an art display|作品展照明',broadcast:'放送原稿の読み合わせ|Rehearsing a broadcast script|广播稿试读',drama:'場面転換の練習|Rehearsing a scene change|练习舞台换景',science:'実験装置の調整|Adjusting an experiment setup|调整实验装置',media:'動画の音声を調整|Adjusting video audio|调整视频音频',calligraphy:'展示作品を書く|Preparing calligraphy for display|书写展览作品',music:'バンドのリハーサル|A band rehearsal|乐队彩排',karuta:'読み札への反応練習|Practicing karuta reactions|练习歌牌反应',special:'企画の担当を決める|Assigning project roles|分配企划职责',rivio:'ボランティアの当日準備|Preparing a volunteer event|志愿活动当天准备',voice:'意見を伝える企画づくり|Planning a way to share views|策划表达意见的活动'};
CLUBS.forEach(c=>{
 const sports=c[1]===0;
 EPISODES.push({id:`club-${c[0]}`,category:'club',club:c[0],title:tx(CLUB_TASKS[c[0]]),text:tx('部活で次の大会や発表に向けた準備が始まった。今日はうまくいかない部分を確かめてから、練習の仕方を決める。|Your club is preparing for its next event. Identify what needs work before deciding how to practice.|社团开始准备下一次比赛或发表，先确认问题再决定练习方式。'),info:c[0]==='rivio'?'volunteer':'facilities',options:[{label:tx('動きや作品を記録して振り返る|Record the work and review it|记录动作或作品并回顾'),effects:sports?{athletic:2,energy:-5}:{leadership:2,energy:-4},action:'train'},{label:tx('先輩に見てもらって直す|Ask a senior for feedback|请学长指导并改进'),effects:{social:2,energy:-3},action:'train'}]});
});

// Give each committee task its own problem, rather than reusing generic prose.
const ROLE_SITUATIONS=[
 ['クラスで出た要望がいくつもあり、そのままでは会議の時間に収まらない。優先順位と理由を整理してから学年協議会に持っていく。|Your class has more requests than the meeting can cover. Organize priorities and reasons first.|班级诉求太多，会议时间有限，需要先整理优先级与理由。','いつも同じ人が発言するので、ほかの人の考えがわからない。意見を聞く方法を変えてみよう。|The same people always speak. Find another way to hear everyone’s views.|总是同几个人发言，需要换一种方式听取大家的想法。','要望の中に、クラスだけで直せることと学校に相談することが混ざっていた。話し合う相手ごとに分けたい。|Some requests can be addressed in class; others need school input. Sort them by responsibility.|诉求中混有班级能解决和需要学校协助的事项，先分类。'],
 ['議長が欠席した日に、行事の役割を決めることになった。議題と残り時間を確認して進行する。|The chair is absent when event roles must be assigned. Check the agenda and remaining time.|议长缺席时需要决定活动分工，确认议题与剩余时间后主持。','一つの議題が長引き、あと二つの話題が残っている。結論を急がず、今日決める範囲を確認しよう。|One issue has run long and two remain. Decide what really needs agreement today.|一个议题讨论过久，还有两个未讨论，需要确认今天必须决定的范围。','担当を決めたはずの作業が止まっていた。困っている点と、手伝える人を確かめる。|An assigned task has stalled. Find out what is blocking it and who can help.|已分配的任务停滞，需要了解困难与可协助的人。'],
 ['発言を全部書こうとすると、決定事項が埋もれてしまう。決まったこと、担当、締切を分けて記録する。|Writing every comment hides decisions. Separate decisions, owners and deadlines.|把每句发言都写下反而掩盖结论，需要区分决定、负责人和期限。','欠席していた人にも、今日決まったことを伝えたい。略語や内輪の説明だけで通じるか見直す。|Absent classmates need the decisions too. Check whether abbreviations make the summary unclear.|缺席同学也需要了解决定，检查缩写是否影响理解。','前回の議事録に「あとで決める」と書かれた項目が残っていた。次の議題に入れる必要がある。|An item marked “decide later” is still open. Add it to the next agenda.|上次记录中“以后再决定”的事项仍未处理，需要加入下一次议程。'],
 ['寒い日が続き、窓を開けるタイミングで意見が分かれている。教室の使い方と体調に配慮して相談する。|Cold weather creates disagreement about ventilation. Discuss a routine that considers everyone.|天冷时对开窗时机有分歧，需要兼顾教室使用与健康。','共有の机に荷物が残り、次に使う人が困っていた。注意書きだけで解決できるか考えよう。|Items left on shared desks cause problems. Consider whether a sign alone will help.|共用桌面遗留物品影响后来使用者，需要考虑只贴提醒是否足够。','欠席者が増えてきた。手洗いや教室の環境について、押しつけにならない伝え方を考える。|Absences are rising. Find a helpful way to communicate hygiene reminders.|缺席人数增加，思考如何不生硬地提醒卫生习惯。'],
 ['球技大会で、普段の授業とは違うルールを使う予定だ。クラスが当日困らないよう確認する。|The ball-game event will use different rules from class. Explain them beforehand.|球类大会采用与体育课不同的规则，需要提前确认并说明。','体育祭で使う用具の数と状態を確認している。足りないものは、早めに担当へ伝えよう。|Check the number and condition of sports equipment and report shortages early.|检查体育祭器材数量与状态，尽早报告不足。','出場したい種目が集中した一方、まだ担当が決まらない人もいる。無理なく参加できる案を考える。|Some events are oversubscribed while some classmates have no role. Find an inclusive arrangement.|有些项目报名过多，有些同学尚无角色，需要考虑合适安排。'],
 ['投票用紙の候補者名と枚数を確認する。印刷ミスに気づいたので、使う前に対応を相談したい。|You find a printing error while checking ballot names and quantities. Resolve it before voting.|检查选票姓名和数量时发现印刷错误，需要在投票前处理。','候補者の紹介順について質問が出た。特定の人が有利にならない決め方を確認する。|A question arises about candidate order. Check a procedure that treats everyone fairly.|有人询问候选人介绍顺序，需要确认公平的安排方法。','開票の練習で数が合わなかった。急いで結論を出さず、数え方と記録を照らし合わせる。|The practice vote count does not match. Compare procedures and records rather than rush.|模拟计票数量不一致，需要对照计数方法与记录。'],
 ['学校に来る人へ集合場所を案内する。校内で使う呼び名だけでは、初めての人にはわかりにくい。|You are explaining a meeting point to visitors. Internal room names may be confusing.|向来访者介绍集合地点，校内简称对初访者可能难懂。','交流先への連絡に、日時の書き方が二通りあった。誤解される前に表記をそろえる。|A message to a partner school uses two date formats. Standardize them to avoid confusion.|发给交流学校的消息有两种日期格式，需要统一避免误解。','来校する人に聞きたい質問が多く集まった。限られた時間で答えてもらえるよう整理する。|There are too many questions for a visitor. Organize them to fit the available time.|给来宾的问题过多，需要按时间整理。'],
 ['発表前に端末と画面がつながらない。資料の問題か接続の問題か、順番に切り分けて確認する。|A device will not connect to the display. Check the file and connection separately.|发表前设备无法连接屏幕，需要区分文件问题与连接问题。','オンライン授業で音が二重に聞こえる。近くにある端末のマイクも入っていないか確認する。|Online audio echoes. Check whether nearby devices also have live microphones.|线上课程声音重复，需要检查附近设备的话筒是否也开启。','共有したはずのファイルが開けないと相談された。保存先と閲覧権限を、本人と一緒に確かめる。|A classmate cannot open a shared file. Check its location and permissions together.|同学打不开共享文件，需要一起检查位置与访问权限。'],
 ['Tシャツの案が二つに分かれた。好みだけでなく、印刷費や見え方も比べて決めたい。|Two T-shirt designs divide the class. Compare cost and readability as well as preference.|班服设计分成两派，除了喜好也要比较印刷费用与效果。','注文の締切が近いのに、サイズの回答がそろっていない。未回答の人がわかるよう確認する。|The order deadline is near, but some sizes are missing. Check who still needs to answer.|订购截止临近，仍未收齐尺码，需要确认未答复者。','注文数と集める金額が合うか計算している。追加注文ができるかも、先に聞いておこう。|Check quantities against payments and ask whether additional orders are possible.|核对订购数量与收款，也提前询问能否追加。'],
 ['文化祭企画の入口と出口が近く、待つ人と出る人がぶつかりそうだ。教室の図で動きを確かめる。|The festival entrance and exit are close. Use a room plan to check the flow.|企划出入口过近，排队者与离场者可能相撞，需要用平面图确认动线。','文化祭の担当時間と部活の発表が重なった人がいた。本人に確認し、交代できる時間を探す。|A festival shift overlaps with a club performance. Find a workable swap.|有人班级值班与社团发表时间重叠，需要确认并调整。','企画の材料費を合計すると予算を超えていた。見た目だけでなく、必要な機能から考え直す。|Materials exceed the budget. Reconsider essentials before decorative extras.|材料费超预算，需要从必要功能重新考虑。']
];
ROLE_SITUATIONS.forEach((rows,role)=>rows.forEach((body,i)=>{EPISODES.find(e=>e.id===`role-${role}-${i}`).text=tx(body);}));
episode('council-opinion-box','committee','意見箱に集まった声|Ideas from the opinion box|意见箱里的声音','生徒会の意見箱に、似た内容の要望が何件か届いた。具体的にどこで困っているか、追加で確認したい。|Several similar requests arrive in the student opinion box. Find out where the problem occurs.|学生会意见箱收到几条类似诉求，需要进一步确认具体困难。','状況を整理して担当に伝える|Summarize the situation for the organizer|整理情况并转交负责人','クラスでも同じ困りごとがないか聞く|Ask if classmates share the problem|询问班级是否也有相同困难',{leadership:2},{social:2,leadership:1},'council');
episode('council-times','committee','立命館TIMESの記事を考える|Planning a Ritsumeikan TIMES article|构思立命馆TIMES文章','行事の様子を生徒会誌で紹介することになった。写真に写りにくい準備の仕事も伝えたい。|An event needs coverage in the council newsletter. Include preparation work that photos may miss.|学生会刊要介绍活动，也想传达照片不易呈现的筹备工作。','準備を担当した人に話を聞く|Interview someone who prepared the event|采访筹备负责人','当日の仕事を時系列でまとめる|Summarize the day’s work chronologically|按时间整理当天工作',{social:2,leadership:1},{academic:2},'council');
episode('council-assembly','committee','生徒総会の資料を読む|Reading student assembly papers|阅读学生大会资料','生徒総会で話し合う資料が配られた。自分の委員会に関わる部分を読み、クラスに説明する準備をする。|Assembly papers are distributed. Read the part affecting your committee and prepare to explain it.|学生大会资料已分发，阅读与委员会相关部分，准备向班级说明。','質問したい点をメモする|Note questions to ask|记录想提问的部分','変更前と変更後を比べる|Compare the old and proposed arrangements|比较调整前后的安排',{academic:2},{leadership:2},'council');
episode('council-video','committee','TV会報の内容を相談|Planning a video bulletin|讨论视频会报内容','学校生活について伝える短い映像を考える。見る人が次に何をすればよいか、はっきりさせたい。|Plan a short school-life bulletin with a clear next step for viewers.|准备一段校园生活短片，需要明确观众看完后该做什么。','要点を三つに絞る|Limit it to three key points|只保留三个重点','実際の場面を撮って説明する|Explain using footage of the situation|拍摄真实场景辅助说明',{leadership:2},{leadership:1,academic:1},'council');
episode('council-budget','committee','委員会の予算を確認|Checking the committee budget|核对委员会预算','活動に必要な物を買う前に、手元にある物を確認することになった。使い回せる用具もありそうだ。|Before buying supplies, check what the committee already has.|购买活动物资前，先确认委员会现有用品，也许有可重复使用的器材。','在庫の一覧を作る|Make an inventory|制作库存清单','ほかの担当と共有できる物を探す|Find supplies that can be shared|寻找可与其他负责人共享的用品',{academic:1,leadership:1},{leadership:2,social:1},'council');
episode('council-recruit','committee','新しい担当者に引き継ぐ|Handing over to new representatives|向新负责人交接','次の担当者が困らないよう、仕事の手順を残す。うまくいった方法だけでなく、注意点も伝えておきたい。|Write down procedures for your successor, including pitfalls as well as successes.|为继任者留下工作流程，不只写成功经验，也要写注意事项。','締切と連絡先をまとめる|List deadlines and contacts|整理期限与联系人','困った例と対応を書き残す|Document problems and how you handled them|记录问题案例与处理方式',{leadership:2},{academic:1,leadership:1},'council');
episode('council-different-class','committee','他クラスのやり方を聞く|Learning from another class|了解其他班级的做法','同じ係でも、クラスによって進め方が違うらしい。自分のクラスにも使える方法があるか聞いてみる。|Another class handles the same role differently. See whether their approach would help yours.|同样的职责在别的班有不同做法，询问是否能借鉴。','担当者と手順を比べる|Compare procedures with their representative|与负责人比较流程','自分のクラスの困りごとを相談する|Ask for advice on your class’s problem|咨询本班遇到的困难',{social:2,leadership:1},{leadership:2},'council');
episode('council-rain-plan','committee','雨天時の行事運営|A wet-weather event plan|雨天活动运营','行事当日の天気が怪しい。決行か中止かだけでなく、連絡する順番も確認しておく必要がある。|Rain may affect the event. Check not only the decision but how everyone will be informed.|活动当天可能下雨，除了是否举行，也需要确认通知顺序。','変更時の連絡方法を決める|Agree how changes will be announced|确定变更时的通知方法','屋内でできる作業を分ける|Identify tasks that can move indoors|区分可移至室内的工作',{leadership:2},{leadership:1,academic:1},'council');
episode('council-reflection','committee','行事後の振り返り会|Post-event review|活动后总结会','行事は終わったが、次に直したい点を集めている。印象だけでなく、起きたことを具体的に残そう。|The event is over. Gather specific observations for improvement next time.|活动结束，收集下次要改善的地方，需要具体记录发生过的事。','よかった点と課題を分ける|Separate successes from issues|区分优点与问题','参加者にも感想を聞く|Ask participants for feedback|询问参与者感想',{academic:1,leadership:2},{social:2,leadership:1},'council');
episode('council-poster-check','committee','掲示物が読みにくいと言われた|An unclear notice|公告被说难以阅读','行事の案内を掲示したが、集合場所がわからないと言われた。必要な情報が見つけやすい配置に直そう。|A notice leaves the meeting point unclear. Make essential information easier to find.|活动公告让人找不到集合地点，需要调整为更易查找的信息布局。','日時と場所を目立たせる|Highlight the date and location|突出日期和地点','初めて読む人に確認してもらう|Ask someone unfamiliar with it to check|请第一次阅读的人检查',{leadership:2},{social:1,leadership:1},'council');
episode('health-sleep','health','睡眠時間を見直す|Reviewing your sleep schedule|调整睡眠时间','課題に時間がかかり、授業中に眠くなる日が続いた。今週は終える時間を先に決めてみよう。|Late assignments leave you sleepy in class. Set a stopping time this week.|作业做太晚导致上课犯困，这周先设定结束时间。','予定を減らして早く寝る|Reduce plans and sleep earlier|减少安排早点睡','課題の分け方を先生に相談する|Ask how to divide up the work|向老师咨询作业分配方法',{energy:18},{energy:12,academic:1},'facilities');
episode('health-recovery','health','練習後の疲れが残っている|Still tired after practice|练习后的疲劳还未消退','体が重く、いつもの練習でも集中しにくい。無理を続ける前に、休み方も考えておきたい。|You feel heavy and cannot focus during practice. Consider recovery before pushing further.|身体沉重、练习难集中，需要先考虑恢复。','顧問に相談して負荷を調整する|Discuss reducing the load with your coach|与教练商量降低强度','今日は帰宅して休む|Go home and rest today|今天回家休息',{energy:14,leadership:1},{energy:18},'facilities');
episode('health-lunch','health','昼食の時間を確保する|Making time for lunch|留出午餐时间','行事の準備で昼休みが埋まり、食事が後回しになっていた。午後の予定を少し組み直そう。|Event preparation has squeezed out lunch. Rearrange the afternoon plan.|活动准备占满午休，午餐被推迟，需要调整下午安排。','仕事を分担して食事をとる|Share the work and take a lunch break|分担工作并吃午饭','今日中に必要な仕事を絞る|Limit tasks to what must be done today|只保留今天必须完成的工作',{energy:14,social:1},{energy:10,leadership:1},'council');
episode('health-talk','health','予定が多くて落ち着かない|Feeling overwhelmed by your schedule|日程太满有些焦虑','試験と行事と部活のことを同時に考えてしまう。今すぐ決めなくてよいことも分けてみよう。|Exams, events and clubs are all on your mind. Separate urgent decisions from things that can wait.|考试、活动、社团挤在脑海里，需要区分紧急决定与可稍后处理的事。','担任に予定を見てもらう|Review your schedule with your homeroom teacher|请班主任一起查看日程','今週の予定だけ書き出す|Write down only this week’s plan|只列出本周安排',{energy:12,leadership:1},{energy:14},'facilities');

const COURSE_SCENES={
 CE:[
 '調査した店の数が少なく、地域全体の特徴と言えるか迷っている。現地で見たことと、自分の推測を分けたい。|Your shop sample is small. Separate observations from assumptions about the whole area.|调查商店数量有限，需要区分实际观察与对整个地区的推测。',
 '同じ出来事を扱う記事でも、見出しや使う資料が違っていた。どこから印象の違いが生まれるか比べる。|Articles about the same event use different headlines and evidence. Compare the effect.|报道同一事件的标题与资料不同，比较印象差异的来源。',
 '社会問題の資料を読むと、立場によって提案する解決策が異なる。前提になっている考え方を確かめる。|Different perspectives propose different solutions. Identify the assumptions behind them.|不同立场提出不同方案，需要确认各自的前提。',
 '聞き取り調査の質問に、答えを誘導してしまう表現があった。相手が自由に話せる聞き方に直そう。|An interview question leads the respondent. Reword it so they can answer freely.|访谈问题可能诱导回答，需要修改为可自由表达的问法。',
 '調査結果を発表する時間は短い。見つけたことを全部話すより、問いに答える内容を選ぶ必要がある。|Presentation time is short. Choose findings that answer the question rather than include everything.|发表时间有限，需要选择能回答研究问题的内容。'
 ],
 SS:[
 '一度に複数の条件を変えたため、結果の違いの原因がわからなくなった。比較する条件を組み直す。|Changing several conditions at once obscures the cause. Redesign the comparison.|一次改变多个条件，无法判断结果差异原因，需要重新设计比较。',
 '同じ手順でも、測定値が少しずつ違う。平均を出すだけでよいか、ばらつきも見ながら考える。|Repeated measurements vary. Consider variation as well as the mean.|相同步骤的测量值也不同，需要同时考虑平均与波动。',
 '大学の講義では、知らない用語が次々に出てきた。高校で学んだ内容とつながる部分を探してみる。|A university lecture introduces unfamiliar terms. Find connections to high-school learning.|大学讲座中陌生术语不断出现，寻找与高中内容的联系。',
 '別の班が同じ方法で試すと、少し違う結果になった。手順の説明で抜けていた部分を確認する。|Another group gets a different result using your method. Check for missing procedural details.|别的小组用同一方法得到不同结果，需要确认遗漏步骤。',
 '測定した値をグラフにしたが、単位と誤差の説明が足りなかった。研究を知らない人にも伝わるよう直す。|Your graph lacks units and uncertainty. Make it understandable to someone outside the project.|图表缺少单位与误差说明，需要让项目外的人也能理解。'
 ],
 GL:[
 '英語の討論で話すため、主張と根拠を用意する。難しい単語を並べるより、質問にも答えられる内容にしたい。|Prepare a claim and evidence for an English discussion, including answers to likely questions.|准备英语讨论的主张与依据，也要能回答可能的问题。',
 '国際問題のエッセイで、資料の要約ばかりになってしまった。自分の主張をどこで示すか考える。|Your essay mostly summarizes sources. Decide where to state your own argument.|国际问题短文大多在概括资料，需要明确自己的论点。',
 '模擬国連で、担当国の政策と自分の考えが違っていた。国の立場を説明できるよう背景を調べる。|Your assigned country’s policy differs from your views. Research its background.|所代表国家的政策与个人看法不同，需要调查背景以说明立场。',
 'RSGFの話し合いに向け、テーマについて資料を集める。日本以外の事例も確認しておきたい。|Gather sources for RSGF and include examples beyond Japan.|为RSGF收集资料，也需要确认日本以外的案例。',
 '英語の発表後、予想していなかった質問を受けた。聞き返して内容を確認してから答える。|An unexpected question follows your English presentation. Clarify it before answering.|英语发表后收到意料之外的问题，先确认问题再回答。'
 ],
 SSG:[
 '共同研究の計画を海外生に送る前に、使う道具と測る内容をそろえる。同じ言葉でも意味が違わないか確認する。|Before sending your research plan overseas, align equipment and measurements.|向海外学生发送计划前，需要统一器材与测量内容，并确认术语含义。',
 '海外の班と実験条件が少し違っていた。このまま結果を比べられるか、条件表を作って相談する。|Your overseas team used different conditions. Make a comparison table before comparing results.|海外小组实验条件略有不同，先制作条件表讨论能否比较结果。',
 '研究の要旨を英語で短くまとめる。背景の説明に文字数を使いすぎて、結果が入らなくなった。|Your abstract spends too many words on background and leaves no room for results.|英文摘要背景说明太长，导致结果写不下。',
 'JSSFの発表練習で、図を見せるタイミングが説明とずれていた。英語とスライドを合わせて確かめる。|In JSSF rehearsal, figures and explanations are out of sync. Rehearse them together.|JSSF彩排中图示与说明不同步，需要结合英语和幻灯片练习。',
 '海外生の研究を聞いて、自分の班とは違う方法が使われていた。結果だけでなく、その方法を選んだ理由も聞きたい。|An overseas student used a different method. Ask why they chose it as well as what they found.|海外学生使用不同方法，不只想知道结果，也想了解选择原因。'
 ]
};
Object.entries(COURSE_SCENES).forEach(([course,rows])=>rows.forEach((body,i)=>{EPISODES.find(e=>e.id===`course-${course}-${i}`).text=tx(body);}));
// Avoid a repeated body across clubs; each sport or art has a concrete task.
const CLUB_CONTEXT={
 baseball:'打球を追う人と中継に入る人の動きが重なった。声を出すタイミングから見直す。|Fielding and relay movements overlap. Review when to call for the ball.|追球与中继跑位重叠，先确认何时喊声。',
 softbaseball:'捕球のあとに送球が遅れることがある。足の運びと持ち替えを分けて確認する。|Throws are delayed after catching. Check footwork and ball transfer separately.|接球后传球迟缓，分开检查脚步与换手。',
 soccer:'試合映像を見ると、ボールがない場面での動きに課題があった。チームで確認する。|Match footage reveals a problem off the ball. Review it with the team.|录像显示无球跑位有问题，需要全队确认。',
 hockeyM:'練習が続いて疲れがたまっている。連携練習も大切だが、顧問と練習量の相談も必要そうだ。|Consecutive practices are tiring. Discuss workload with your coach as well as teamwork.|连续训练积累疲劳，配合练习之外也需要与教练商量训练量。',
 hockeyF:'相手の動きに合わせて守る位置を変える練習をしている。声が届かない場面を確認する。|Practice changing defensive positions with opponents’ movement and check communication gaps.|根据对手移动调整防守位置，并确认沟通不到位的情况。',
 sailing:'出艇前に風と用具を確認する。急いで準備を終えるより、安全確認の手順をそろえたい。|Check wind and equipment before sailing. Consistent safety checks matter more than speed.|出航前确认风与器材，统一安全检查流程比赶时间更重要。',
 band:'合奏を録音すると、旋律より伴奏が大きく聞こえた。パートごとの音量を調整する。|A recording shows the accompaniment overpowering the melody. Adjust the section balance.|合奏录音中伴奏盖过旋律，需要调整声部音量。',
 dance:'全員で踊ると移動のときに間隔が詰まる。正面だけでなく、横からの映像も確認する。|Spacing closes during transitions. Review footage from the side as well as the front.|集体舞移动时距离过近，需要同时查看正面与侧面录像。',
 art:'展示場所の光で、作品の色の見え方が変わった。位置と照明を調整して見比べる。|Exhibition lighting changes the colors. Compare different positions and light.|展区灯光改变作品颜色，需要比较位置与照明。',
 broadcast:'原稿を読むと予定時間を超えた。内容を削るか、読み方を変えるか相談する。|Reading the script takes too long. Discuss cutting content or changing delivery.|读稿超时，需要讨论删减内容还是调整读法。',
 drama:'場面転換で小道具の置き場所がわからなくなった。袖の配置と担当を確認する。|Props are misplaced during a scene change. Check backstage layout and responsibilities.|换景时找不到道具，需要确认后台布局与分工。',
 science:'実験装置の接続を変えると数値が安定しなくなった。元の状態と比べて原因を探す。|Readings become unstable after changing a connection. Compare with the earlier setup.|改变连接后读数不稳，需要与原配置比较。',
 media:'編集した動画の声とBGMの音量差が大きい。スマホでも聞き取りやすいか確かめる。|Speech and music levels differ too much. Check how it sounds on a phone.|视频人声与配乐音量差大，需要确认手机上是否清楚。',
 calligraphy:'展示用の作品を書く前に、文字の間隔を試している。離れた位置からも見て調整する。|Test character spacing before the final piece and view it from a distance.|书写展览作品前试字距，并从远处观察调整。',
 music:'リハーサルで歌が楽器に埋もれた。全体の録音を聞いて、音量と立ち位置を考える。|Vocals are lost among instruments. Review a recording and adjust volume and placement.|彩排中歌声被乐器盖住，听录音并调整音量与站位。',
 karuta:'似た読み出しの札で反応が遅れる。間違えた組み合わせを分けて練習する。|Similar openings slow your reactions. Practice the combinations you confuse.|相似开头的歌牌让反应变慢，分组练习易混组合。',
 rivio:'ボランティア当日の仕事を確認している。初参加の人も動けるよう、集合場所と担当を伝える。|Review event-day jobs and brief new volunteers on meeting points and roles.|确认志愿活动当天工作，向初次参与者说明集合点与职责。'
};
CLUBS.forEach(c=>{
 const e=EPISODES.find(e=>e.id===`club-${c[0]}`);
 e.text=CLUB_CONTEXT[c[0]]?tx(CLUB_CONTEXT[c[0]]):e.text.map((v,i)=>`${c[2][i]}: ${e.title[i]}。${v}`);
 if(c[0]==='hockeyM'||c[0]==='hockeyF')e.options[1]={label:tx('顧問に練習量を相談して休養する|Discuss workload with the coach and rest|与教练商量训练量并休息'),effects:{energy:14,leadership:1}};
});

const COURSE_ACTIONS={
 CE:[
 ['調べる店を増やして比較する|Compare more shops|增加调查商店进行比较','調査範囲の限界を発表に明記する|State the limits of the survey|在发表中注明调查范围局限'],
 ['記事で引用されている資料を比べる|Compare the sources cited|比较文章引用的资料','見出しを外して本文を読み比べる|Compare the texts without headlines|去掉标题比较正文'],
 ['提案が成り立つ条件を整理する|Identify when each solution would work|整理各方案成立的条件','影響を受ける人ごとに表にする|Map the effects on different people|按受影响的人群列成表'],
 ['答えを決めつけない質問に直す|Rewrite the leading questions|修改带有诱导性的问题','友達に試しに答えてもらう|Test the questions with a friend|请朋友试答问题'],
 ['問いと結論を最初に示す|Start with the question and conclusion|先展示问题与结论','結果を一つの図にまとめる|Summarize the findings in one figure|用一张图汇总结果']
 ],
 SS:[
 ['変える条件を一つにする|Change one variable at a time|一次只改变一个变量','条件ごとの比較表を作る|Make a table of conditions|制作各条件比较表'],
 ['測定回数を増やす|Take more measurements|增加测量次数','測定器の使い方を確かめる|Check how the instrument is used|确认测量仪器的用法'],
 ['高校の教科書との対応をメモする|Note links to your textbook|记录与高中教材的联系','質問を一つまとめて先生に聞く|Prepare one focused question|整理一个具体问题请教老师'],
 ['手順を一緒に再現する|Repeat the procedure together|一起重现实验步骤','違いが出た条件を一つずつ比べる|Compare differing conditions one by one|逐项比较不同条件'],
 ['単位と軸の説明を加える|Add units and axis explanations|补充单位与坐标轴说明','測定のばらつきも図に示す|Show measurement variation|在图中展示测量波动']
 ],
 GL:[
 ['主張を支える例を二つ用意する|Prepare two supporting examples|准备两个支持案例','反対の意見への答えを考える|Prepare a response to an opposing view|思考如何回应反对意见'],
 ['段落ごとに主張と根拠を分ける|Separate claims and evidence by paragraph|按段落区分主张与依据','結論を先に書いて構成を直す|Write the conclusion first and restructure|先写结论再调整结构'],
 ['担当国の公式資料を確認する|Check official sources from your country|查阅所代表国家的官方资料','他国と協力できる条件を探す|Find conditions for cooperation|寻找可与他国合作的条件'],
 ['国ごとの事例を比較しておく|Compare examples across countries|提前比较各国案例','相手に聞きたい質問を英語で準備する|Prepare questions for your partners|用英语准备想问对方的问题'],
 ['質問の意味を言い換えて確認する|Paraphrase the question to check it|改述问题以确认含义','わかる範囲と未確認の点を分けて答える|Separate known facts from unknowns|区分已知与未确认部分作答']
 ],
 SSG:[
 ['装置と単位の一覧を英語で送る|Send an English equipment and units list|用英语发送器材与单位清单','実験手順を図で共有する|Share a diagram of the procedure|用图共享实验步骤'],
 ['条件をそろえて再実験を提案する|Suggest repeating under matched conditions|建议统一条件后重做实验','比較できるデータだけを分ける|Separate comparable data|区分可比较的数据'],
 ['背景を短くして結果を入れる|Shorten the background to include results|压缩背景以写入结果','伝えたい結論を先に英語で書く|Write the main conclusion in English first|先用英语写主要结论'],
 ['図を指す場所まで決めて練習する|Rehearse exactly where to point|确定指图位置后练习','録画を見て説明の順番を直す|Review a recording and reorder explanations|观看录像并调整说明顺序'],
 ['その方法を選んだ理由を英語で聞く|Ask why they chose that method|用英语询问选择该方法的理由','自分の班の方法と違いを説明する|Explain how your method differs|解释与本组方法的差异']
 ]
};
Object.entries(COURSE_ACTIONS).forEach(([course,rows])=>rows.forEach((pair,i)=>{const e=EPISODES.find(e=>e.id===`course-${course}-${i}`);pair.forEach((label,j)=>{e.options[j].label=tx(label);});}));

const ROLE_ACTIONS=[
 [
 ['要望を緊急度ごとに分ける|Sort requests by urgency|按紧急度区分诉求','会議で伝える理由をクラスに確認する|Check the reasons with the class|向班级确认表达诉求的理由'],
 ['無記名で意見を集める|Collect anonymous suggestions|匿名收集意见','小グループで話してもらう|Let smaller groups discuss first|先分小组讨论'],
 ['クラスで対応できることから始める|Start with what the class can change|从班级能解决的事项开始','学校への相談事項を一枚にまとめる|Summarize issues for the school|把需向学校咨询的事项整理成一页']
 ],
 [
 ['議題を黒板に書いて進める|Write the agenda on the board|在黑板上写议程主持','各担当に短く状況を聞く|Get short updates from representatives|请各负责人简短汇报'],
 ['今日決める議題を確認する|Confirm today’s essential decisions|确认今天必须决定的事项','未決の話題を次回に引き継ぐ|Carry unresolved issues forward|把未决事项留到下次'],
 ['担当者に困っている点を聞く|Ask the owner what is blocking them|询问负责人遇到的困难','手伝える人を募る|Ask for helpers|招募协助者']
 ],
 [
 ['決定・担当・締切を表にする|Tabulate decisions, owners and deadlines|列出决定、负责人和期限','未決事項を別の欄にまとめる|List unresolved issues separately|把待定事项单独列出'],
 ['略語を使わずに書き直す|Rewrite without abbreviations|不用缩写重新编写','読んでもらってわかりにくい所を直す|Ask someone to check clarity|请人试读并修改不清楚的部分'],
 ['次の議題として議長に伝える|Tell the chair to add it to the agenda|通知议长列入下次议程','決定が必要な期限を確認する|Check the deadline for a decision|确认必须决定的期限']
 ],
 [
 ['換気する時間をクラスで決める|Agree ventilation times|全班商定通风时间','座席ごとの困りごとも聞く|Ask how different seats are affected|听取不同座位的困难'],
 ['使ったあとの確認手順を提案する|Suggest an after-use check|提议使用后检查流程','荷物を置ける場所を確認する|Check where belongings can go|确认物品可放置的位置'],
 ['手洗いの案内を見直す|Improve hygiene reminders|调整洗手提示','担任と教室環境を確認する|Review the classroom with the teacher|与班主任确认教室环境']
 ],
 [
 ['変更点をクラスに共有する|Share rule changes with the class|分享规则变更','審判役と具体例を確認する|Check examples with the referee|与裁判确认具体情况'],
 ['数と状態をチェックリストで確認する|Check quantities and condition with a list|用清单确认数量与状态','不足する物を担当に伝える|Report missing equipment|向负责人报告缺少器材'],
 ['出場しない時間の担当も用意する|Plan roles between games|准备非参赛时间的职责','本人の希望を聞いて組み直す|Reorganize after hearing preferences|听取本人意愿后重新安排']
 ],
 [
 ['問題のある用紙を分ける|Set aside faulty ballots|分开有问题的选票','必要な枚数を数え直す|Recount the required copies|重新计算所需份数'],
 ['順番の決め方を全員に説明する|Explain how the order is chosen|向所有人说明顺序决定方式','実行手順を委員で確認する|Review the procedure with the committee|与委员确认执行流程'],
 ['記録と票数を照らし合わせる|Compare records against the ballots|核对记录与票数','二人で確認する手順にする|Use a two-person check|改为双人核对流程']
 ],
 [
 ['入口からの道順を書く|Write directions from the entrance|从入口开始写路线','写真付きの案内を作る|Make photo instructions|制作照片指南'],
 ['月名と曜日を添えて書く|Include month names and weekdays|添加月份名称与星期','相手の地域の時刻も確認する|Check the partner’s local time|确认对方地区时间'],
 ['似た質問をまとめる|Combine similar questions|合并类似问题','特に聞きたい質問を選ぶ|Prioritize key questions|优先选择关键问题']
 ],
 [
 ['別のケーブルで確認する|Try another cable|换线检查','資料を別の端末で開く|Open the file on another device|在另一台设备打开资料'],
 ['近くの端末のマイクを確認する|Check nearby microphones|检查附近设备话筒','イヤホンで接続を試す|Test with headphones|用耳机测试连接'],
 ['共有リンクの権限を確認する|Check link permissions|确认链接权限','保存場所を本人と確認する|Check the location with the owner|与本人确认保存位置']
 ],
 [
 ['印刷費も含めて案を比べる|Compare designs including printing costs|结合印刷费比较方案','修正案を作って再確認する|Make a revised design for feedback|制作修改稿再次征询意见'],
 ['未回答の人に個別に声をかける|Contact missing respondents individually|单独联系未答复者','締切と回答先をもう一度伝える|Repeat the deadline and response method|再次告知期限与答复方式'],
 ['注文表と集金表を照合する|Match orders against payments|核对订单与收款表','追加注文の条件を問い合わせる|Ask about additional orders|询问追加订单条件']
 ],
 [
 ['入口と出口を分ける案を作る|Plan separate entrance and exit routes|规划分离出入口','実際に歩いて確かめる|Walk through the layout|实际走一遍检查'],
 ['交代できる人を探す|Find someone who can swap|寻找可换班的人','部活の予定と表を照合する|Match the rota with club schedules|对照值班表与社团日程'],
 ['装飾より必要な材料を優先する|Prioritize essential materials|优先必要材料','借りられる物を探す|Look for items you can borrow|寻找可借用物品']
 ]
];
ROLE_ACTIONS.forEach((rows,role)=>rows.forEach((pair,i)=>{const e=EPISODES.find(e=>e.id===`role-${role}-${i}`);pair.forEach((label,j)=>e.options[j].label=tx(label));}));
