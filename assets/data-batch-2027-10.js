// 2027-10 批次 A 组（两宋之交前半 5 人，每人补 7 节点）
// 陈师道、叶梦得、陈与义、张元干、戴复古。既有骨架见 data-batch-2027-06.js（id 01-03），本批补 10-16 号节点。
window.DATA_BATCHES = window.DATA_BATCHES || [];
window.DATA_BATCHES.push({
  label: "2027-10",
  places: {
    yingtian:{ancient:"应天府",modern:"河南商丘",regime:"宋·京东路应天府",latlng:[34.41,115.66],confidence:"A",note:"靖康二年五月高宗即位于应天府，建炎行在初地。"},
    yueyang:{ancient:"岳州岳阳",modern:"湖南岳阳",regime:"宋·荆湖北路岳州",latlng:[29.37,113.10],confidence:"A",note:"岳阳楼所在，陈与义避乱湖湘时登临。"},
    tanzhou:{ancient:"潭州",modern:"湖南长沙",regime:"宋·荆湖南路潭州",latlng:[28.23,112.94],confidence:"B",note:"陈与义避乱湖湘间流寓之地，建炎四年金兵曾陷潭州。"},
    shouyang:{ancient:"寿州寿春",modern:"安徽淮南寿县",regime:"宋·淮南西路寿州",latlng:[32.58,116.57],confidence:"B",note:"八公山在寿州城北，叶梦得《八声甘州》登寿阳楼作。"},
    bianshan:{ancient:"湖州弁山",modern:"浙江湖州弁山",regime:"宋·两浙路湖州",latlng:[30.90,120.05],confidence:"B",note:"叶梦得晚年隐居石林所在，绝顶亭即建于此山。"},
    huangyan:{ancient:"台州黄岩",modern:"浙江台州黄岩区",regime:"宋·两浙路台州",latlng:[28.65,121.27],confidence:"B",note:"戴复古籍贯黄岩，晚归石屏山下。"},
    putian:{ancient:"兴化军莆田",modern:"福建莆田",regime:"宋·福建路兴化军",latlng:[25.45,119.01],confidence:"B",note:"刘克庄籍贯莆田，宋属兴化军，坐标约。"},
    jianyang:{ancient:"建宁府建阳县",modern:"福建南平建阳区",regime:"宋·福建路建宁府",latlng:[27.34,118.12],confidence:"B",note:"刘克庄知建阳县任所，《落梅》诗案发生地。"},
    zhenzhou_song:{ancient:"真州（仪真）",modern:"江苏扬州仪征市",regime:"宋·淮南东路真州",latlng:[32.27,119.18],confidence:"B",note:"宋真州治仪真，江防要地；刘克庄送陈韡赴真州。"},
    qingyuanlu:{ancient:"庆元路鄞县",modern:"浙江宁波",regime:"宋·两浙东路庆元府 / 元·江浙行省庆元路",latlng:[29.87,121.55],confidence:"B",note:"宋末为庆元府，入元改庆元路；王沂孙任学正、张炎晚年流寓鄞中。"}
  },
  patches: [
    { personId: "chenshidao", events: [
      {id:"csd10",year:1068,era:"熙宁元年",place:"xuzhou",title:"年十六谒曾巩",hist:"师道年十六，以文谒曾巩，巩一见奇之，遂从其学文。",src:"《宋史·陈师道传》",work:null,motifs:["zhuangyou"],moods:[],conf:"B",refs:["《宋史》卷四四四"],note:"系年自生年并“年十六”推算。"},
      {id:"csd11",year:1084,era:"元丰七年",place:"xuzhou",title:"曾巩卒，作妾薄命自悼",hist:"曾巩卒，师道念其知遇之恩，作《妾薄命》二首以自悼。",src:"《后山集》",work:{t:"妾薄命·为曾南丰作",y:1084,text:"主家十二楼，一身当三千。",bg:"以侍妾事主喻士之依人，悼曾巩知遇，语极沉痛，为后山早年名作。"},motifs:["daowang"],moods:["beichuang"],conf:"B",refs:["《后山集》","《宋史·陈师道传》"],note:"曾巩卒于元丰六年，诗当作于其后一二年，系年从诸谱。"},
      {id:"csd12",year:1087,era:"元祐二年",place:"xuzhou",title:"苏轼等荐，除徐州教授",hist:"苏轼、孙觉等荐其文行，起为徐州教授，时年三十五，始入仕。",src:"《宋史·陈师道传》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《宋史·陈师道传》"],note:"荐除年份从年谱通行系年。"},
      {id:"csd13",year:1091,era:"元祐六年",place:"yingzhou",title:"调颍州教授，与苏轼唱和",hist:"调颍州教授，会苏轼知颍州，与之游宴唱和甚欢。",src:"陈师道年谱",work:null,motifs:["jiaoyou"],moods:["kuangda"],conf:"B",refs:["陈师道年谱","《后山集》"],note:"苏轼知颍州在元祐六年，任事相接，系年从诸谱。"},
      {id:"csd14",year:1094,era:"绍圣元年",place:"xuzhou",title:"坐党籍罢归",hist:"绍圣议起，师道以尝任苏轼所荐之官，坐党籍罢归。",src:"《宋史·陈师道传》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"B",refs:["《宋史·陈师道传》"],note:"罢归年份从党议大事系年。"},
      {id:"csd15",year:1096,era:"绍圣三年",place:"xuzhou",title:"家贫闭门，觅句苦吟",hist:"师道家贫无以自给，妻子寄食外家，独居贫巷，闭门觅句，人称闭门觅句陈无己。",src:"《宋史·陈师道传》",work:null,motifs:["guiyin"],moods:["guji"],conf:"B",refs:["《宋史·陈师道传》"],note:"寄食外家事史传明文，系年约在罢归后数年间。"},
      {id:"csd16",year:1100,era:"元符三年",place:"bianjing",title:"徽宗即位，复官迎妻子归",hist:"徽宗即位，师道复官入京，迎妻子自外家归，作《示三子》诗。",src:"《宋史·陈师道传》",work:{t:"示三子",y:1100,text:"去远即相忘，归近不忍视。",bg:"久别重逢，欲近情怯，语淡而情深，为后山五律名篇。"},motifs:["jiaoyou"],moods:["changwang"],conf:"B",refs:["《宋史·陈师道传》","《后山集》"],note:"复官系年从年谱，秘书省正字之除见骨架 csd02。"}
    ]},
    { personId: "chenyiyi", events: [
      {id:"cyy10",year:1113,era:"政和三年",place:"bianjing",title:"登进士第",hist:"政和三年，与义登上舍甲科，登进士第。",src:"《宋史·陈与义传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《宋史》卷四四五"],note:"史传明文。"},
      {id:"cyy11",year:1122,era:"宣和四年",place:"bianjing",title:"墨梅诗受知徽宗",hist:"有以上与义墨梅诗者，徽宗见而嘉之，由是知名，擢置馆阁。",src:"《宋史·陈与义传》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《宋史·陈与义传》"],note:"系年从诸谱通行说法，诗全文见《简斋集》待校。"},
      {id:"cyy12",year:1126,era:"靖康元年",place:"xiangyang",title:"金兵南下，避乱南奔",hist:"金兵入寇，与义自陈留避乱南奔，流徙襄邓之间，自此转徙湖湘。",src:"《宋史·陈与义传》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《宋史·陈与义传》","《简斋集》"],note:"避乱路线据《简斋集》行迹诗推考，襄阳借既有地点示意。"},
      {id:"cyy13",year:1128,era:"建炎二年",place:"yueyang",title:"登岳阳楼作诗",hist:"避乱至岳州，登岳阳楼，作诗吊古伤今，诗风至此一变沉郁。",src:"《简斋集》",work:{t:"登岳阳楼",y:1128,text:"洞庭之东江水西，帘旌不动夕阳迟。登临吴蜀横分地，徙倚湖山欲暮时。",bg:"流离之中登楼，天下之变与身世之感并见，为南渡律诗名篇。"},motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《简斋集》","陈与义年谱"],note:"系年从年谱，通行无异说。"},
      {id:"cyy14",year:1130,era:"建炎四年",place:"tanzhou",title:"闻高宗航海，作伤春诗",hist:"金兵深入，高宗避海，与义流寓湖湘，作《伤春》诗讥庙堂无策。",src:"《简斋集》",work:{t:"伤春",y:1130,text:"庙堂无策可平戎，坐使甘泉照夕烽。初怪上都闻战马，岂知穷海看飞龙。",bg:"咏建炎四年时事，讥切朝政而忧愤深广，时人以为诗史。"},motifs:["luanli"],moods:["fenmen"],conf:"B",refs:["《简斋集》","陈与义年谱"],note:"作年从诗咏时事系年，流寓地点取湖湘示意。"},
      {id:"cyy15",year:1131,era:"绍兴元年",place:"linan",title:"至行在，召对授官",hist:"与义自湖湘间关至行在，召对，帝慰劳甚厚，授官居朝。",src:"《宋史·陈与义传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·陈与义传》"],note:"至行在年份从本传与年谱。"},
      {id:"cyy16",year:1137,era:"绍兴七年",place:"linan",title:"拜参知政事，寻以疾引退",hist:"与义拜参知政事，居政府，寻以病求退。",src:"《宋史·陈与义传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·陈与义传》"],note:"拜参政年份从本传，卒年见骨架 cyy03。"}
    ]},
    { personId: "yemengde", events: [
      {id:"ymd10",year:1097,era:"绍圣四年",place:"bianjing",title:"登进士第",hist:"梦得绍圣四年登进士第，释褐授官。",src:"《宋史·叶梦得传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《宋史》卷四四五"],note:"史传明文，与骨架 ymd02 系年出入，以此为准。"},
      {id:"ymd11",year:1127,era:"建炎元年",place:"yingtian",title:"高宗即位，召为翰林学士",hist:"高宗即位于应天府，召梦得为翰林学士，从行在赞画。",src:"《宋史·叶梦得传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·叶梦得传》"],note:"建炎初召为翰林学士，行在初在应天，系年从本传。"},
      {id:"ymd12",year:1129,era:"建炎三年",place:"shouyang",title:"过寿阳，登楼吊八公山",hist:"南来道经寿阳，登楼北望，作《八声甘州》吊淝水古战场，寓中原不返之痛。",src:"《石林词》",work:{t:"八声甘州·寿阳楼八公山作",y:1129,text:"故都迷岸草，望长淮、依然绕孤城。",bg:"借淝水之战故地抒亡国之忧，词风至此转悲壮。"},motifs:["biansai","luanli"],moods:["beichuang"],conf:"C",refs:["《石林词》"],note:"作年诸谱略异，约在建炎绍兴之交，待考。"},
      {id:"ymd13",year:1131,era:"绍兴元年",place:"jiankang",title:"以江东安抚大使知建康府",hist:"梦得除江东安抚大使，兼知建康府，戍守江防，措置裕如。",src:"《宋史·叶梦得传》",work:null,motifs:["biansai"],moods:["kuangda"],conf:"B",refs:["《宋史·叶梦得传》"],note:"首任建康年份从本传与年谱。"},
      {id:"ymd14",year:1135,era:"绍兴五年",place:"bianshan",title:"退居弁山，登绝顶亭作词",hist:"梦得寓居湖州弁山石林，登绝顶小亭，作《点绛唇》纪年自题绍兴乙卯。",src:"《石林词》词题",work:{t:"点绛唇·绍兴乙卯登绝顶小亭",y:1135,text:"缥缈危亭，笑谈独在千峰上。与谁同赏。万里横烟浪。",bg:"闲居而志在万里，孤高之气不减，词题自纪年最可信。"},motifs:["guiyin"],moods:["kuangda","changwang"],conf:"A",refs:["《石林词》"],note:"词题纪年明文。"},
      {id:"ymd15",year:1141,era:"绍兴十一年",place:"jiankang",title:"再镇建康，与客习射西园",hist:"梦得复知建康，与客习射西园，偶病不能射，作《水调歌头》记之，慨然有战阵之思。",src:"《石林词》",work:{t:"水调歌头·九月望日与客习射西园",y:1141,text:"霜降碧天静，秋事促西风。",bg:"老将习射而病不能挽弓，抚剑感慨，为石林晚年雄浑之作。"},motifs:["biansai","zhuangyou"],moods:["kuangda","changwang"],conf:"B",refs:["《石林词》","叶梦得年谱"],note:"再知建康与作年从诸谱，词序今本文字有异同。"},
      {id:"ymd16",year:1143,era:"绍兴十三年",place:"bianshan",title:"致仕归石林，著述自娱",hist:"梦得累乞宫观，退居弁山石林，以读书著述自娱，号石林居士。",src:"《宋史·叶梦得传》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《宋史·叶梦得传》"],note:"退居系年约在卒前数年，从诸谱推断，卒年见骨架 ymd03。"}
    ]},
    { personId: "zhangyuangan", events: [
      {id:"zyg10",year:1120,era:"宣和二年",place:"bianjing",title:"早岁游京师，以词名",hist:"元干弱冠游京师，早负才名，所作小词清丽，时人传诵。",src:"《芦川词》",work:null,motifs:["zhuangyou"],moods:["kuangda"],conf:"C",refs:["《芦川词》"],note:"早年行迹与系年均从词集序跋推考，待考。"},
      {id:"zyg11",year:1126,era:"靖康元年",place:"bianjing",title:"佐李纲幕府，守汴御金",hist:"金兵围汴，元干入李纲亲征行营使幕，参赞守御，亲历围城。",src:"张元干年谱",work:null,motifs:["biansai","luanli"],moods:["fenmen"],conf:"B",refs:["张元干年谱","《芦川词》"],note:"佐李纲行营事见于词序与诸家年表，系年从靖康围城。"},
      {id:"zyg12",year:1127,era:"建炎元年",place:"bianjing",title:"汴京陷落，避地南渡",hist:"汴京陷，元干流寓江浙，自此不复北归，词风渐趋慷慨。",src:"《芦川词》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《芦川词》","张元干年谱"],note:"南渡年份从靖康之变大事系年。"},
      {id:"zyg13",year:1141,era:"绍兴十一年",place:"fuzhou_fj",title:"寄李纲词，力主战守",hist:"李纲罢居福州，元干寄《贺新郎》词与之，勉其风波所愿同起，共图中兴。",src:"《芦川词》",work:{t:"贺新郎·寄李伯纪丞相",y:1141,text:"曳杖危楼去。斗垂天、沧波万顷，月流烟渚。",bg:"寄罢相李纲，慷慨论兵，与送胡铨词并为芦川爱国词双璧。"},motifs:["jiaoyou","biansai"],moods:["fenmen"],conf:"C",refs:["《芦川词》"],note:"作年或系绍兴十年，与骨架 zyg02 同年相重，此处取其后一年示意，待考。"},
      {id:"zyg14",year:1142,era:"绍兴十二年",place:"linan",title:"送胡铨谪新州，作贺新郎",hist:"胡铨以乞斩秦桧之疏再遭窜逐，谪新州，元干作《贺新郎》送之。",src:"《芦川词》",work:{t:"贺新郎·送胡邦衡待制赴新州",y:1142,text:"梦绕神州路。怅秋风、连营画角，故宫离黍。",bg:"送逐臣而语侵国仇，激昂忠愤，为南宋爱国词开山之作。"},motifs:["songbie","bianzhe"],moods:["fenmen","beichuang"],conf:"B",refs:["《芦川词》","张元干年谱"],note:"胡铨谪新州在绍兴十二年，送行词即作于是年，与骨架 zyg02 系年互见。"},
      {id:"zyg15",year:1146,era:"绍兴十六年",place:"linan",title:"坐送胡铨词，除名削籍",hist:"秦桧衔之，元干以作词送胡铨事被追赴大理寺，寻除名削籍。",src:"张元干年谱",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"C",refs:["张元干年谱","《芦川词》序跋"],note:"除名确切年份史无明文，约在绍兴中叶，待考。"},
      {id:"zyg16",year:1156,era:"绍兴二十六年",place:"fuzhou_fj",title:"归老福州，号芦川居士",hist:"元干晚岁归福州，自号芦川老隐，无复仕进意，以词自遣。",src:"《芦川词》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《芦川词》序跋","张元干年谱"],note:"归居福州为卒前通行行迹，系年自卒年逆推，卒年见骨架 zyg03。"}
    ]},
    { personId: "daifugu", events: [
      {id:"dfg10",year:1203,era:"嘉泰三年",place:"shanyin",title:"从陆游学诗于山阴",hist:"复古以布衣谒陆游于山阴，从学诗法，游指授，艺益进。",src:"戴复古年表",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["戴复古年表","《石屏诗集》序跋"],note:"从陆游学诗事为通行说法，系年约在陆游晚年归山阴时。"},
      {id:"dfg11",year:1212,era:"嘉定五年",place:"linan",title:"浪游江湖，以诗干谒名公",hist:"复古弃科举弗为，布衣浪迹江湖，所至以诗投谒名公巨卿。",src:"《石屏诗集》序跋",work:null,motifs:["zhuangyou"],moods:["kuangda"],conf:"C",refs:["《石屏诗集》序跋"],note:"布衣漫游为生平基调，逐年行踪无可确考，系年为示意，待考。"},
      {id:"dfg12",year:1218,era:"嘉定十一年",place:"yueyang",title:"南游洞庭，登岳阳楼赋词",hist:"复古游踪南及湖湘，登岳阳楼，览洞庭，赋词抒怀，多吊古之音。",src:"《石屏诗集》",work:null,motifs:["zhuangyou","luanli"],moods:["changwang"],conf:"C",refs:["《石屏诗集》"],note:"湖湘之行约在中年，登临作年无可确考，待考。"},
      {id:"dfg13",year:1225,era:"宝庆二年",place:"linan",title:"诗入江湖集，名列江湖派",hist:"书坊汇刻江湖诸家诗，复古诗名在列，世遂以江湖诗派目之。",src:"《石屏诗集》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《石屏诗集》序跋"],note:"诗入江湖诸集为确凿事实，系年约在宝庆绍定间，从通例推断。"},
      {id:"dfg14",year:1236,era:"端平三年",place:"linan",title:"闻中原师溃，诗多忧时之作",hist:"端平入洛师溃，兵连不解，复古虽处江湖之远，诗多伤时闵乱之言。",src:"《石屏诗集》",work:{t:"织妇叹",y:1236,text:null,bg:"写织妇机杼不歇而衣食不继，悯农之作，与战时赋敛相表里。"},motifs:["luanli"],moods:["beichuang"],conf:"C",refs:["《石屏诗集》"],note:"忧时诸作逐年难确考，织妇叹原文俟校补，作年为示意，待考。"},
      {id:"dfg15",year:1240,era:"嘉熙四年",place:"huangyan",title:"晚年归黄岩，隐石屏山",hist:"复古浪游数十年，晚乃归黄岩，居石屏山下，因以为号。",src:"《石屏诗集》序跋",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《石屏诗集》序跋"],note:"晚归乡里为通行说法，归乡系年从卒前约数年逆推。"},
      {id:"dfg16",year:1247,era:"淳祐七年",place:"huangyan",title:"卒前岁，诗名满东南",hist:"复古一生不出仕，以诗鸣东南半壁，及门与私淑者众，学者称石屏先生。",src:"《石屏诗集》序跋",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《石屏诗集》序跋"],note:"卒前行迹综述，卒年淳祐八年见骨架 dfg03，系年为卒前一年示意。"}
    ]},
    { personId: "liukezhuang", events: [
      {id:"lkz10",year:1209,era:"嘉定二年",place:"putian",title:"以荫补将仕郎",hist:"克庄年二十三，以门荫补将仕郎，自此踏入仕途。",src:"《宋史·刘克庄传》",work:null,motifs:["zhuangyou"],moods:["xinxi"],conf:"B",refs:["《宋史·刘克庄传》","刘克庄年谱"],note:"补官系年据年谱。"},
      {id:"lkz11",year:1225,era:"宝庆元年",place:"jianyang",title:"知建阳，《落梅》诗案",hist:"克庄知建阳县，为《落梅》诗，言者劾其讪谤，坐罢官。",src:"《宋史·刘克庄传》",work:{t:"落梅",y:1225,text:"一片能教一断肠，可堪平砌更堆墙。飘如迁客来过岭，坠似骚人去赴湘。",bg:"咏梅寄托身世，东风谬掌花权柄句被指讪谤时相，遂遭诗案。"},motifs:["bianzhe"],moods:["fenmen"],conf:"B",refs:["《宋史·刘克庄传》","《后村集》"],note:"诗案系年从诸谱。"},
      {id:"lkz12",year:1227,era:"宝庆三年",place:"zhenzhou_song",title:"送陈子华赴真州",hist:"克庄赋词送陈韡赴真州措置防务，慨然论及中原。",src:"《后村别调》",work:{t:"贺新郎·送陈真州子华",y:1227,text:"北望神州路。试平章、这场公事，怎生分付。记得太行山百万，曾入宗爷驾驭。",bg:"送陈韡知真州，词中论及中原义军，豪放激越，为后村词名篇。"},motifs:["songbie"],moods:["kuangda"],conf:"B",refs:["《后村别调》","刘克庄年谱"],note:"作年约宝庆间，系年从诸谱。"},
      {id:"lkz13",year:1246,era:"淳祐六年",place:"linan",title:"特赐同进士出身",hist:"淳祐六年，克庄特赐同进士出身，迁秘书少监。",src:"《宋史·刘克庄传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《宋史·刘克庄传》","刘克庄年谱"],note:"赐第系年诸谱略同，史传详略不一。"},
      {id:"lkz14",year:1260,era:"景定元年",place:"linan",title:"累迁权工部尚书",hist:"景定初，克庄累迁至权工部尚书，兼侍读。",src:"《宋史·刘克庄传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·刘克庄传》","刘克庄年谱"],note:"官衔系年据年谱。"},
      {id:"lkz15",year:1265,era:"咸淳元年",place:"putian",title:"进龙图阁学士，致仕归里",hist:"度宗即位，进龙图阁学士，寻致仕归莆田。",src:"《宋史·刘克庄传》",work:null,motifs:["guiyin"],moods:[],conf:"B",refs:["《宋史·刘克庄传》","刘克庄年谱"],note:"致仕系年约计。"},
      {id:"lkz16",year:1268,era:"咸淳四年",place:"putian",title:"屏居编定词集",hist:"克庄晚年屏居莆田，词集《后村别调》行世。",src:"《后村别调》",work:{t:"玉楼春·戏林推",y:1268,text:"男儿西北有神州，莫滴水西桥畔泪。",bg:"戏赠林推之作，结句寄寓家国之责，为后村词警句。"},motifs:[],moods:["fenmen"],conf:"C",refs:["《后村别调》"],note:"词集行世与作词系年均约计，待考。"}
    ]},
    { personId: "wuwenying", events: [
      {id:"wwy10",year:1236,era:"端平三年",place:"suzhou",title:"客苏州仓幕",hist:"文英布衣终身，约此际佐苏州仓司幕府，行迹据系年推考。",src:"夏承焘《吴梦窗系年》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["夏承焘《吴梦窗系年》","《梦窗词》"],note:"客苏事据夏承焘系年推断，生平文献极少。"},
      {id:"wwy11",year:1241,era:"淳祐元年",place:"suzhou",title:"游灵岩，作八声甘州",hist:"客苏州间登灵岩山，吊吴宫遗迹，怀古伤今。",src:"《梦窗词》",work:{t:"八声甘州·灵岩",y:1241,text:"渺空烟四远，是何年、青天坠长星。",bg:"登灵岩怀古，问吴越兴亡，气魄奇丽，梦窗词名篇。"},motifs:["zhuangyou"],moods:["changwang"],conf:"B",refs:["《梦窗词》","夏承焘《吴梦窗系年》"],note:"作年据客苏期间推测。"},
      {id:"wwy12",year:1244,era:"淳祐四年",place:"suzhou",title:"去苏州，与苏姬别",hist:"约淳祐四年去苏州仓幕，与居苏所娶姬人别离，词多追忆。",src:"夏承焘《吴梦窗系年》",work:null,motifs:["songbie"],moods:["beichuang"],conf:"C",refs:["夏承焘《吴梦窗系年》"],note:"别姬事据词中线索推断，系年约计，待考。"},
      {id:"wwy13",year:1247,era:"淳祐七年",place:"linan",title:"移寓临安，为贵邸门客",hist:"移寓临安，出入权贵之家，以词客游于贵邸。",src:"夏承焘《吴梦窗系年》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["夏承焘《吴梦窗系年》","《梦窗词》"],note:"行迹据系年推断。"},
      {id:"wwy14",year:1249,era:"淳祐九年",place:"linan",title:"作莺啼序，四叠长调",hist:"作莺啼序，为词中最长调，追悼亡姬，绵丽深挚。",src:"《梦窗词》",work:{t:"莺啼序",y:1249,text:"残寒正欺病酒，掩沉香绣户。燕来晚、飞入西城，似说春事迟暮。",bg:"二百四十字长调，写生死恋慕，梦窗词代表之作。"},motifs:["daowang"],moods:["beichuang"],conf:"B",refs:["《梦窗词》"],note:"作年无确考，系于客杭期间。"},
      {id:"wwy15",year:1266,era:"咸淳二年",place:"suzhou",title:"重过苏州，赋唐多令",hist:"晚年往来苏杭间，重过苏州，赋词惜别。",src:"《梦窗词》",work:{t:"唐多令·惜别",y:1266,text:"何处合成愁？离人心上秋。纵芭蕉、不雨也飕飕。",bg:"惜别之作，情辞清畅，流传甚广。"},motifs:["songbie"],moods:["changwang"],conf:"B",refs:["《梦窗词》","夏承焘《吴梦窗系年》"],note:"作年约咸淳间，系年据诸谱推断。"},
      {id:"wwy16",year:1270,era:"咸淳六年",place:"linan",title:"暮年困踬，行迹无考",hist:"文英暮年落拓困踬，事迹散佚无考，约两年后病卒。",src:"夏承焘《吴梦窗系年》",work:null,motifs:[],moods:["guji"],conf:"C",refs:["夏承焘《吴梦窗系年》"],note:"暮年行迹与卒地均无确据，待考。"}
    ]},
    { personId: "wangyisun", events: [
      {id:"wys10",year:1249,era:"淳祐九年",place:"shanyin",title:"少时读书越中山水",hist:"沂孙早岁读书越中山水间，自号玉笥山人，词名渐起。",src:"《花外集》",work:null,motifs:["zhuangyou"],moods:["guji"],conf:"C",refs:["《花外集》"],note:"早年行迹全无文献，系年自生年推计，待考。"},
      {id:"wys11",year:1263,era:"景定四年",place:"linan",title:"游临安，预词社唱和",hist:"沂孙游临安，与词社诸人唱和，咏物渐精。",src:"《花外集》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《花外集》","《绝妙好词》"],note:"交游据词集所存唱和推考。"},
      {id:"wys12",year:1276,era:"德祐二年",place:"linan",title:"临安陷，南归会稽",hist:"元军入临安，沂孙离城南归会稽故里。",src:"王沂孙年谱",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《花外集》","王沂孙年谱"],note:"归里系推断，据其后隐居行迹。"},
      {id:"wys13",year:1279,era:"至元十六年",place:"shanyin",title:"宋亡，隐居咏物",hist:"宋亡，沂孙居山阴不仕，以咏物词寄托故国之思。",src:"《花外集》",work:null,motifs:["daowang"],moods:["changwang"],conf:"B",refs:["《花外集》"],note:"与 wys02 咏物节点相接，年代注宋祥兴二年。"},
      {id:"wys14",year:1286,era:"至元二十三年",place:"shanyin",title:"唱和乐府补题",hist:"沂孙与周密、张炎等结社唱和，咏物诸阕后辑为乐府补题。",src:"《乐府补题》",work:{t:"齐天乐·蝉",y:1286,text:"一襟余恨宫魂断，年年翠阴庭树。乍咽凉柯，还移暗叶，重把离愁深诉。",bg:"咏蝉寄亡国宫嫔之恨，为补题诸作中名篇。"},motifs:["daowang"],moods:["changwang"],conf:"B",refs:["《乐府补题》","《花外集》"],note:"补题唱和年代有宋亡初与至元中二说，取其一；唱和地点亦诸说不一。"},
      {id:"wys15",year:1288,era:"至元二十五年",place:"shanyin",title:"归老山阴玉笥",hist:"沂孙归老山阴，与越中遗民相往还。",src:"王沂孙年谱",work:null,motifs:["guiyin"],moods:["guji"],conf:"C",refs:["王沂孙年谱","《花外集》"],note:"归老系年推计，待考。"},
      {id:"wys16",year:1290,era:"至元二十七年",place:"qingyuanlu",title:"一度任庆元路学正",hist:"沂孙尝出为元庆元路学正，未几即归，旋卒。",src:"王沂孙年谱",work:null,motifs:[],moods:["changwang"],conf:"C",refs:["王沂孙年谱","《花外集》"],note:"学正一职史料仅一见，系年约计，待考。"}
    ]},
    { personId: "zhoumi", events: [
      {id:"zm10",year:1245,era:"淳祐五年",place:"huzhou",title:"承家学，居吴兴",hist:"密少承家学，随父宦游，家于湖州弁山之阳。",src:"《齐东野语》",work:null,motifs:["zhuangyou"],moods:["xinxi"],conf:"B",refs:["《齐东野语》","周密年谱"],note:"家世明文，系年约计。"},
      {id:"zm11",year:1255,era:"宝祐三年",place:"linan",title:"预西湖吟社唱和",hist:"密与杨缵、施岳等结社西湖，商榷音律，唱和甚富。",src:"《绝妙好词》",work:{t:"闻鹊喜·吴山观涛",y:1255,text:"天水碧，染就一江秋色。鳌戴雪山龙起蛰，快风吹海立。",bg:"观钱塘潮之作，奇景入词，为草窗清丽一路代表。"},motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《绝妙好词》","周密年谱"],note:"吟社年代据诸谱约计。"},
      {id:"zm12",year:1266,era:"咸淳二年",place:"linan",title:"以荫入仕，历运司掾",hist:"密以荫入仕，历两浙运司掾、监丰储仓诸职。",src:"周密年谱",work:null,motifs:[],moods:[],conf:"B",refs:["周密年谱","《齐东野语》"],note:"历任官职系年约计。"},
      {id:"zm13",year:1276,era:"德祐二年",place:"huzhou",title:"临安陷，弃官归弁山",hist:"元军入临安，密弃官归湖州弁山，誓不复出。",src:"《齐东野语》",work:null,motifs:["luanli","guiyin"],moods:["beichuang"],conf:"B",refs:["《齐东野语》","周密年谱"],note:"弃官归里据其后隐居行迹推断。"},
      {id:"zm14",year:1285,era:"至元二十二年",place:"huzhou",title:"著武林旧事",hist:"密隐居著述，成武林旧事，追记南宋都城旧闻。",src:"《武林旧事》",work:null,motifs:["daowang"],moods:["changwang"],conf:"B",refs:["《武林旧事》","《齐东野语》"],note:"成书年份诸说不一，约至元间。"},
      {id:"zm15",year:1292,era:"至元二十九年",place:"hangzhou",title:"寓癸辛街，与张炎雅集",hist:"密寓杭州癸辛街，与张炎等遗民雅集唱和。",src:"周密年谱",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《绝妙好词》","周密年谱"],note:"寓杭年代据诸谱。"},
      {id:"zm16",year:1296,era:"元贞二年",place:"hangzhou",title:"晚年成齐东野语诸书",hist:"密晚年相继成齐东野语、癸辛杂识诸书，存一代文献。",src:"《齐东野语》",work:null,motifs:["daowang"],moods:[],conf:"B",refs:["《齐东野语》","《癸辛杂识》"],note:"成书年代诸说略异，约元贞大德间。"}
    ]},
    { personId: "zhangyan", events: [
      {id:"zy10",year:1262,era:"景定三年",place:"linan",title:"勋贵子弟，少年游冶",hist:"炎出循王张俊之后，世为勋贵，少年骏马游临安。",src:"《词源》",work:null,motifs:["zhuangyou"],moods:["kuangda"],conf:"B",refs:["《词源》","张炎年谱"],note:"家世据自叙及诸谱，系年约计。"},
      {id:"zy11",year:1276,era:"德祐二年",place:"linan",title:"祖父坐诛，家产籍没",hist:"临安陷，祖父张濡坐杀元使事被诛，家产籍没，炎自此落魄。",src:"《宋史》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《宋史》","张炎年谱"],note:"张濡事见宋末纪载，诛年或作至元初。"},
      {id:"zy12",year:1288,era:"至元二十五年",place:"linan",title:"咏孤雁，人称张孤雁",hist:"炎赋解连环咏孤雁，寓身世飘零，时人称张孤雁。",src:"《山中白云词》",work:{t:"解连环·孤雁",y:1288,text:"楚江空晚。怅离群万里，恍然惊散。自顾影、欲下寒塘，正沙净草枯，水平天远。",bg:"咏雁自况，写亡国遗民孤栖无侣之悲。"},motifs:["luanli"],moods:["guji"],conf:"B",refs:["《山中白云词》"],note:"作年约宋亡后，系年约计。"},
      {id:"zy13",year:1290,era:"至元二十七年",place:"dadu",title:"北游大都，缮写藏经",hist:"炎北游大都，尝与缮写金字藏经，寻即意不自释而南归。",src:"《山中白云词》",work:null,motifs:["zhuangyou"],moods:["changwang"],conf:"B",refs:["《山中白云词》","张炎年谱"],note:"北游年份据词序与诸谱。"},
      {id:"zy14",year:1291,era:"至元二十八年",place:"hangzhou",title:"南返，赋八声甘州寄友",hist:"炎自大都南返，赋词寄浙中友朋，写北游之感。",src:"《山中白云词》",work:{t:"八声甘州",y:1291,text:"记玉关踏雪事清游。寒气脆貂裘。",bg:"北游归来寄沈尧道诸人，苍凉激楚。"},motifs:["songbie"],moods:["beichuang"],conf:"B",refs:["《山中白云词》"],note:"南归系年据词序推计。"},
      {id:"zy15",year:1300,era:"大德四年",place:"qingyuanlu",title:"流寓鄞中，落拓卖卜",hist:"炎落拓江湖，尝流寓鄞中，以卖卜自给。",src:"张炎年谱",work:null,motifs:["guji"],moods:["beichuang"],conf:"C",refs:["张炎年谱","《山中白云词》"],note:"卖卜说据诸家序跋及年谱，待考。"},
      {id:"zy16",year:1310,era:"至大三年",place:"hangzhou",title:"著词源，倡清空骚雅",hist:"炎晚岁著词源，论清空骚雅，为宋人论词要籍。",src:"《词源》",work:null,motifs:[],moods:["guji"],conf:"B",refs:["《词源》"],note:"成书年份不详，约晚年。"}
    ]}
  ]
});
