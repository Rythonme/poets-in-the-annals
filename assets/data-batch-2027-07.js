// 2027-07 批次：后 60 人补齐 · 第一批（初唐—盛唐 10 人，每人补 7 节点至 10 节点）
// 张若虚、张旭史传极简，按考据规范以存世可考文献为限，分别补至 7 / 8 节点，不虚增节点。
window.DATA_BATCHES = window.DATA_BATCHES || [];
window.DATA_BATCHES.push({
  label: "2027-07",
  places: {
    linhai:{ancient:"台州临海",modern:"浙江台州临海市",regime:"唐·江南东道台州",latlng:[28.86,121.13],confidence:"B",note:"骆宾王贬临海丞任所。"},
    dengzhou:{ancient:"邓州",modern:"河南南阳邓州市",regime:"唐·山南东道邓州",latlng:[32.69,112.09],confidence:"C",note:"道王李元庆封地，卢照邻为府典签；王府实际驻地文献略，置存疑。"},
    taibai:{ancient:"太白山",modern:"陕西宝鸡太白山",regime:"唐·关内道凤翔府",latlng:[33.96,107.79],confidence:"B",note:"卢照邻染疾后入山采药养病。"},
    juoci:{ancient:"具茨山",modern:"河南许昌禹州市具茨山",regime:"唐·河南道许州阳翟县",latlng:[34.42,113.35],confidence:"C",note:"卢照邻徙居养病处，今禹州与新郑之间。"},
    guozhou:{ancient:"虢州弘农",modern:"河南三门峡灵宝市",regime:"唐·河南道虢州",latlng:[34.30,110.42],confidence:"B",note:"王勃补虢州参军任所。"},
    zizhou:{ancient:"梓州",modern:"四川绵阳三台县",regime:"唐·剑南道梓州",latlng:[31.10,105.10],confidence:"B",note:"杨炯贬梓州司法参军；王勃游蜀所经。"},
    jiaozhi:{ancient:"交趾（安南都护府）",modern:"越南北部红河流域",regime:"唐·安南都护府",latlng:[21.03,105.85],confidence:"B",note:"唐王朝安南都护府辖境。王勃渡海省父目的地。"},
    yancheng:{ancient:"郾城",modern:"河南漯河郾城区",regime:"唐·河南道许州郾城县",latlng:[33.59,114.00],confidence:"C",note:"公孙大娘舞剑器处，张旭观舞悟笔法为传说系年。"},
    xinxiang:{ancient:"卫州新乡",modern:"河南新乡市",regime:"唐·河北道卫州",latlng:[35.30,113.89],confidence:"B",note:"李颀调新乡县尉任所。"},
    yingyang:{ancient:"颍阳",modern:"河南登封市颍阳镇",regime:"唐·河南道河南府",latlng:[34.44,112.88],confidence:"B",note:"李颀东川别业所在，今登封颍阳。"},
    yanzhou:{ancient:"兖州",modern:"山东济宁兖州区",regime:"唐·河南道兖州",latlng:[35.55,116.83],confidence:"C",note:"张若虚任兖州兵曹，系年仅据官职通例推断。"},
    xuyi:{ancient:"泗州盱眙",modern:"江苏淮安盱眙县",regime:"唐·淮南道泗州",latlng:[33.00,118.52],confidence:"B",note:"常建为盱眙尉任所。"},
    xindu:{ancient:"益州新都",modern:"四川成都市新都区",regime:"唐·剑南道益州",latlng:[30.82,104.16],confidence:"B",note:"卢照邻任新都尉。"}
  },
  patches: [
    { personId: "luobinwang", events: [
      {id:"lbw10",year:625,era:"武德八年",place:"yiwu",title:"七岁咏鹅",hist:"骆宾王幼慧，七岁能诗。",src:"《新唐书·骆宾王传》",work:{t:"咏鹅",y:625,text:"鹅，鹅，鹅，曲项向天歌。白毛浮绿水，红掌拨清波。",bg:"传为七岁作，妇孺能诵；系年从生年推算。"},motifs:["zhuangyou"],moods:["xinxi"],conf:"C",refs:["《新唐书》卷二〇一"],note:"咏鹅传说色彩重，置信度 C。"},
      {id:"lbw11",year:641,era:"贞观十五年",place:"changan",title:"对策入仕，拜奉礼郎",hist:"宾王对策入仕，授奉礼郎。",src:"《唐才子传》卷一",work:null,motifs:["zhuangyou"],moods:[],conf:"B",refs:["《唐才子传》"],note:""},
      {id:"lbw12",year:661,era:"龙朔元年",place:"dengzhou",title:"入道王府为属",hist:"为道王元庆府属，王使自陈所得，宾王不奉命。",src:"《新唐书·骆宾王传》",work:null,motifs:[],moods:[],conf:"C",refs:["《新唐书》"],note:"道王府驻地文献略，借邓州示意，置信度 C。"},
      {id:"lbw13",year:670,era:"咸亨元年",place:"qiuci",title:"从军西域",hist:"咸亨元年从军西域，历安西。",src:"骆宾王西域诗与年谱",work:null,motifs:["biansai"],moods:["kuangda"],conf:"B",refs:["《骆宾王年谱》"],note:"作《夕次蒲类津》等边塞诗，原文未录以俟校勘。"},
      {id:"lbw14",year:679,era:"仪凤四年",place:"linhai",title:"出狱，贬临海丞",hist:"仪凤中下狱，寻赦出，贬临海丞。",src:"《新唐书·骆宾王传》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"B",refs:["《新唐书》"],note:"与 678 在狱咏蝉节点相接。"},
      {id:"lbw15",year:684,era:"光宅元年",place:"yangzhou",title:"徐敬业起兵，署艺文令",hist:"从徐敬业起兵，为艺文令。",src:"《旧唐书·骆宾王传》",work:null,motifs:["luanli"],moods:["fenmen"],conf:"B",refs:["《旧唐书》"],note:"与 lbw03 檄文节点同年互补充。"},
      {id:"lbw16",year:684,era:"光宅元年",place:"yangzhou",title:"兵败，下落不明",hist:"敬业败，宾王亡命，不知所之；或云僧，或云被杀。",src:"《新唐书·骆宾王传》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"C",refs:["《新唐书》","《唐才子传》"],note:"下落异说并存，作存疑节点。"}
    ]},
    { personId: "luzhaolin", events: [
      {id:"lz10",year:655,era:"永徽六年",place:"dengzhou",title:"为邓王府典签",hist:"照邻为邓王元庆府典签，王爱重之。",src:"《新唐书·卢照邻传》",work:null,motifs:[],moods:[],conf:"B",refs:["《新唐书》卷二〇二"],note:""},
      {id:"lz11",year:662,era:"龙朔二年",place:"xindu",title:"调益州新都尉",hist:"调新都尉，居蜀中。",src:"《旧唐书·卢照邻传》",work:null,motifs:["bianzhe"],moods:[],conf:"B",refs:["《旧唐书》"],note:"新都地点见既往批次。"},
      {id:"lz12",year:668,era:"总章元年",place:"luoyang",title:"去官北归，寓居洛阳",hist:"后去官，寓居洛阳。",src:"《唐才子传》卷一",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["《唐才子传》"],note:""},
      {id:"lz13",year:673,era:"咸亨四年",place:"taibai",title:"染风疾，入太白山养病",hist:"得风疾，入太白山饵药。",src:"《旧唐书·卢照邻传》",work:null,motifs:["guiyin"],moods:["beichuang"],conf:"B",refs:["《旧唐书》"],note:""},
      {id:"lz14",year:674,era:"上元元年",place:"changan",title:"与王勃、杨炯、骆宾王以文齐名",hist:"照邻与勃、炯、宾王以文齐名，海内称王杨卢骆。",src:"《旧唐书·杨炯传》",work:null,motifs:["jiaoyou"],moods:[],conf:"C",refs:["《旧唐书》"],note:"并称起于后人追述，年份系推断。"},
      {id:"lz15",year:677,era:"仪凤二年",place:"juoci",title:"徙居具茨山下",hist:"疾转笃，徙居阳翟具茨山。",src:"《新唐书·卢照邻传》",work:null,motifs:["guiyin"],moods:["beichuang"],conf:"C",refs:["《新唐书》"],note:""},
      {id:"lz16",year:685,era:"垂拱元年",place:"luoyang",title:"卜居龙门，著《五悲文》自悼",hist:"卜居东龙门山，著《五悲文》。",src:"《新唐书·卢照邻传》",work:null,motifs:["guiyin"],moods:["beichuang"],conf:"B",refs:["《新唐书》"],note:"与 680 投水节点相接。"}
    ]},
    { personId: "wangbo", events: [
      {id:"wb10",year:657,era:"显庆二年",place:"puzhou",title:"九岁读《汉书》，撰《指瑕》",hist:"六岁善文辞，九岁得颜师古注《汉书》读之，作《指瑕》以擿其失。",src:"《新唐书·王勃传》",work:null,motifs:[],moods:["xinxi"],conf:"C",refs:["《新唐书》卷二〇一"],note:"神童事迹，系年从生年推。"},
      {id:"wb11",year:665,era:"麟德二年",place:"changan",title:"对策及第，拜朝散郎",hist:"麟德初，刘祥道表于朝，对策高第，拜朝散郎。",src:"《新唐书·王勃传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《新唐书》"],note:""},
      {id:"wb12",year:669,era:"总章二年",place:"zizhou",title:"被逐出沛王府，西游巴蜀",hist:"诸王斗鸡，戏为檄英王鸡，高宗怒斥，即日斥出府；遂游蜀。",src:"《旧唐书·王勃传》",work:null,motifs:["bianzhe","zhuangyou"],moods:["changwang"],conf:"B",refs:["《旧唐书》"],note:"与 wb02 被逐节点相接，此处系离京入蜀。"},
      {id:"wb13",year:671,era:"咸亨二年",place:"guozhou",title:"补虢州参军",hist:"补虢州参军。",src:"《旧唐书·王勃传》",work:null,motifs:[],moods:[],conf:"B",refs:["《旧唐书》"],note:""},
      {id:"wb14",year:674,era:"上元元年",place:"guozhou",title:"擅杀官奴下狱，会赦除名",hist:"倚才陵藉，杀官奴曹达，事觉当诛，会赦除名。",src:"《旧唐书·王勃传》",work:null,motifs:["bianzhe"],moods:["beichuang"],conf:"B",refs:["《旧唐书》"],note:"官奴案异说详见注家。"},
      {id:"wb15",year:676,era:"上元三年",place:"jiaozhi",title:"渡海省父，溺水惊悸而卒",hist:"往省父至交趾，渡海溺水，悸而卒，年二十七。",src:"《旧唐书·王勃传》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《旧唐书》"],note:"交趾属唐安南都护府。"},
      {id:"wb16",year:672,era:"咸亨三年",place:"chengdu",title:"漫游蜀中，与卢照邻等唱和",hist:"勃居蜀，与卢照邻辈诗酒唱和。",src:"王勃、卢照邻年谱",work:null,motifs:["zhuangyou","jiaoyou"],moods:["kuangda"],conf:"B",refs:["杨炯《王勃集序》","王勃年谱"],note:"成都地点已见于既有批次。"}
    ]},
    { personId: "yangjiong", events: [
      {id:"yj10",year:661,era:"显庆六年",place:"changan",title:"举神童，待制弘文馆",hist:"炯幼聪敏博学，举神童。",src:"《旧唐书·杨炯传》",work:null,motifs:[],moods:[],conf:"C",refs:["《旧唐书》卷一九〇"],note:"举神童系年诸谱略异，取常见一说。"},
      {id:"yj11",year:674,era:"上元元年",place:"changan",title:"与王勃等并称初唐四杰",hist:"炯与王勃、卢照邻、骆宾王并以文诗齐名，海内称为王杨卢骆。",src:"《旧唐书·杨炯传》",work:null,motifs:["jiaoyou"],moods:[],conf:"C",refs:["《旧唐书》"],note:"并称系后人追述，年份推断。"},
      {id:"yj12",year:681,era:"开耀元年",place:"changan",title:"迁詹事司直",hist:"迁詹事司直。",src:"《旧唐书·杨炯传》",work:null,motifs:[],moods:[],conf:"B",refs:["《旧唐书》"],note:""},
      {id:"yj13",year:686,era:"垂拱二年",place:"zizhou",title:"从祖弟附敬业乱，连坐贬梓州司法参军",hist:"从祖弟神让坐徐敬业乱，炯贬梓州司法参军。",src:"《新唐书·杨炯传》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"B",refs:["《新唐书》卷二〇二"],note:""},
      {id:"yj14",year:689,era:"永昌元年",place:"luoyang",title:"归洛阳，与宋之问唱和",hist:"秩满还洛，与宋之问同直习艺馆，唱和甚多。",src:"杨炯、宋之问年谱",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["杨炯年谱"],note:""},
      {id:"yj15",year:691,era:"天授二年",place:"luoyang",title:"献《盂兰盆赋》",hist:"献《盂兰盆赋》，甚合帝意。",src:"《旧唐书·杨炯传》",work:null,motifs:[],moods:[],conf:"C",refs:["《旧唐书》"],note:"献赋年份或作 692，存疑。"},
      {id:"yj16",year:692,era:"如意元年",place:"qujiang",title:"选授盈川令",hist:"如意元年，出为盈川令。",src:"《旧唐书·杨炯传》",work:null,motifs:["bianzhe"],moods:[],conf:"B",refs:["《旧唐书》"],note:"与 yj03 卒于官节点相接。"}
    ]},
    { personId: "hezhizhang", events: [
      {id:"hz10",year:695,era:"证圣元年",place:"changan",title:"进士及第",hist:"证圣元年擢进士第。",src:"《唐才子传》卷三",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《唐才子传》"],note:""},
      {id:"hz11",year:710,era:"景龙四年",place:"changan",title:"迁太常博士",hist:"累迁太常博士。",src:"《新唐书·贺知章传》",work:null,motifs:[],moods:[],conf:"C",refs:["《新唐书》卷一六一"],note:"迁转系年从诸谱推断。"},
      {id:"hz12",year:726,era:"开元十四年",place:"changan",title:"迁礼部侍郎",hist:"开元中迁礼部侍郎。",src:"《新唐书·贺知章传》",work:null,motifs:[],moods:[],conf:"C",refs:["《新唐书》"],note:"系年诸谱略异。"},
      {id:"hz13",year:738,era:"开元二十六年",place:"changan",title:"迁太子宾客、秘书监",hist:"迁太子宾客、银青光禄大夫兼正授秘书监。",src:"《旧唐书·贺知章传》",work:null,motifs:[],moods:[],conf:"B",refs:["《旧唐书》卷一九〇"],note:""},
      {id:"hz14",year:742,era:"天宝元年",place:"changan",title:"读李白《蜀道难》，呼为谪仙",hist:"知章见李白文，叹曰子谪仙人也；解金龟换酒为乐。",src:"《本事诗·高逸》",work:null,motifs:["jiaoyou"],moods:["kuangda"],conf:"B",refs:["《本事诗》","《新唐书·李白传》"],note:"与 hz02 告老还乡、李白赠诗相呼应。"},
      {id:"hz15",year:744,era:"天宝三载",place:"shanyin",title:"诏赐镜湖剡溪一曲",hist:"请为道士还乡里，诏赐镜湖剡溪一曲。",src:"《新唐书·贺知章传》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《新唐书》"],note:""},
      {id:"hz16",year:744,era:"天宝三载",place:"shanyin",title:"卒于乡，年八十六",hist:"还乡未几而卒。",src:"《旧唐书·贺知章传》",work:null,motifs:[],moods:[],conf:"B",refs:["《旧唐书》"],note:"与 hz03 回乡偶书同年。"}
    ]},
    { personId: "zhangruoxu", events: [
      {id:"zrx10",year:698,era:"圣历元年",place:"yanzhou",title:"任兖州兵曹",hist:"若虚官兖州兵曹。",src:"《旧唐书·贺知章传》附",work:null,motifs:[],moods:[],conf:"C",refs:["《旧唐书》"],note:"任年无确考，据仕历通例推系。"},
      {id:"zrx11",year:705,era:"神龙元年",place:"suzhou",title:"与贺知章、张旭、包融并称吴中四士",hist:"若虚与贺知章、张旭、包融俱知名，时号吴中四士。",src:"《旧唐书·贺知章传》",work:null,motifs:["jiaoyou"],moods:[],conf:"C",refs:["《旧唐书》"],note:""},
      {id:"zrx12",year:710,era:"景龙四年",place:"yangzhou",title:"文词俊秀，名扬上京",hist:"文词俊秀，名扬于上京。",src:"《旧唐书·贺知章传》附",work:null,motifs:[],moods:[],conf:"C",refs:["《旧唐书》"],note:""},
      {id:"zrx13",year:710,era:"景龙四年",place:"yangzhou",title:"存世仅《春江花月夜》《代答闺梦还》二篇",hist:"存诗二首，其一即孤篇横绝之《春江花月夜》。",src:"《全唐诗》卷一一七",work:null,motifs:[],moods:[],conf:"C",refs:["《全唐诗》"],note:"史料稀缺，节点以存世可考为限；孤篇横绝之评出清人王闿运。"}
    ]},
    { personId: "zhangxu", events: [
      {id:"zx10",year:705,era:"神龙元年",place:"changshu",title:"任常熟县尉",hist:"旭初仕为常熟尉。",src:"《新唐书·张旭传》",work:null,motifs:[],moods:[],conf:"B",refs:["《新唐书》卷二〇二"],note:"任年据仕历通例推系。"},
      {id:"zx11",year:720,era:"开元八年",place:"yancheng",title:"观公孙大娘舞剑器，悟笔法",hist:"旭自言见公主与担夫争道，又闻鼓吹而得笔法意；观公孙大娘舞剑器而得其神。",src:"杜甫《观公孙大娘弟子舞剑器行》诗序",work:null,motifs:[],moods:["kuangda"],conf:"C",refs:["《杜诗详注》"],note:"传说系年，郾城地点据杜甫诗序。"},
      {id:"zx12",year:730,era:"开元十八年",place:"suzhou",title:"今草《千字文》《古诗四帖》传世",hist:"旭草书千字文等传世；古诗四帖旧题其作。",src:"《宣和书谱》",work:null,motifs:[],moods:["kuangda"],conf:"C",refs:["《宣和书谱》"],note:"《古诗四帖》作者尚有争议，作存疑。"},
      {id:"zx13",year:746,era:"天宝五载",place:"changan",title:"杜甫《饮中八仙歌》写其醉态",hist:"张旭三杯草圣传，脱帽露顶王公前，挥毫落纸如云烟。",src:"杜甫《饮中八仙歌》",work:null,motifs:["jiaoyou"],moods:["kuangda"],conf:"B",refs:["《杜诗详注》"],note:""},
      {id:"zx14",year:748,era:"天宝七载",place:"changan",title:"颜真卿从其问笔法",hist:"真卿尝从旭受笔法。",src:"《新唐书·颜真卿传》",work:null,motifs:["jiaoyou"],moods:[],conf:"C",refs:["《新唐书》卷一五三"],note:"受笔法地点或洛阳或长安，系年推测。"}
    ]},
    { personId: "liqi", events: [
      {id:"lq10",year:720,era:"开元八年",place:"yingyang",title:"居颍阳东川，读书交友",hist:"颀家于颍阳，有东川别业。",src:"《唐才子传》卷二",work:null,motifs:["guiyin"],moods:[],conf:"C",refs:["《唐才子传》"],note:"少年居颍阳，系年推断。"},
      {id:"lq11",year:726,era:"开元十四年",place:"xinxiang",title:"调新乡县尉",hist:"开元二十三年进士，调新乡县尉。",src:"《唐才子传》卷二",work:null,motifs:["bianzhe"],moods:["changwang"],conf:"C",refs:["《唐才子传》"],note:"及第诸谱或作 735（开元二十三年），主数据 lq02 系 725，异说并存；调尉从进士后。"},
      {id:"lq12",year:735,era:"开元二十三年",place:"yingyang",title:"久不迁调，弃官归东川",hist:"久不迁调，归颍阳东川别业。",src:"《唐才子传》卷二",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《唐才子传》"],note:""},
      {id:"lq13",year:740,era:"开元二十八年",place:"luoyang",title:"与王维、高适、綦毋潜交游唱和",hist:"与王维、高适等友善，多酬唱之作。",src:"《唐才子传》卷二",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《唐才子传》"],note:""},
      {id:"lq14",year:745,era:"天宝四载",place:"luoyang",title:"听董大弹胡笳声，寄房给事",hist:"董庭兰善鼓琴，房琯为给事中，颀诗兼寄之。",src:"李颀《听董大弹胡笳声兼寄语弄房给事》",work:{t:"听董大弹胡笳声兼寄语弄房给事",y:745,text:"蔡女昔造胡笳声，一弹一十有八拍。胡人落泪沾边草，汉使断肠对归客。",bg:"写董庭兰琴艺如闻胡笳，兼寄房琯，见交游与音乐题材之工。"},motifs:["jiaoyou"],moods:[],conf:"B",refs:["《李颀集》"],note:"房琯任给事中在 744—746，取 745。"},
      {id:"lq15",year:747,era:"天宝六载",place:"luoyang",title:"送陈章甫罢官还乡",hist:"陈章甫江陵人，罢官东归，颀作送行。",src:"李颀《送陈章甫》",work:{t:"送陈章甫",y:747,text:"四月南风大麦黄，枣花未落桐叶长。青山朝别暮还见，嘶马出门思旧乡。",bg:"四月南风起，送友人罢官还乡，写尽唐人送别之旷达。"},motifs:["songbie"],moods:["kuangda"],conf:"B",refs:["《李颀集》"],note:""},
      {id:"lq16",year:750,era:"天宝九载",place:"yingyang",title:"岁暮卧病东川，卒年异说",hist:"晚年卧病，卒年诸谱或作 751 前后。",src:"李颀年谱诸说",work:null,motifs:[],moods:["beichuang"],conf:"C",refs:["诸家年谱"],note:"卒年异说并存，与 lq03 主数据 751 互见。"}
    ]},
    { personId: "wangwan", events: [
      {id:"wwan10",year:710,era:"景龙四年",place:"luoyang",title:"少年力学，词藻出众",hist:"湾词学早著。",src:"《唐才子传》卷一",work:null,motifs:[],moods:[],conf:"C",refs:["《唐才子传》"],note:""},
      {id:"wwan11",year:714,era:"开元二年",place:"xingyang",title:"为荥阳主簿",hist:"开元初为荥阳主簿。",src:"《唐才子传》卷一",work:null,motifs:[],moods:[],conf:"B",refs:["《唐才子传》"],note:"荥阳地点已见于既有批次。"},
      {id:"wwan12",year:721,era:"开元九年",place:"changan",title:"受诏预编《群书四部录》",hist:"马怀素奏整比群书，湾与分部撰次。",src:"《旧唐书·经籍志》序",work:null,motifs:[],moods:[],conf:"B",refs:["《旧唐书》"],note:""},
      {id:"wwan13",year:723,era:"开元十一年",place:"changan",title:"书局改隶丽正书院，续修如故",hist:"怀素卒，褚无量领其事，书局徙丽正书院。",src:"《旧唐书·褚无量传》",work:null,motifs:[],moods:[],conf:"B",refs:["《旧唐书》"],note:""},
      {id:"wwan14",year:726,era:"开元十四年",place:"luoyang",title:"书成，授洛阳尉",hist:"四部录成，调授洛阳尉。",src:"《唐才子传》卷一",work:null,motifs:[],moods:[],conf:"B",refs:["《唐才子传》"],note:""},
      {id:"wwan15",year:740,era:"开元二十八年",place:"luoyang",title:"文名大盛，作多为人称",hist:"湾每有所作，皆为文士所称。",src:"《唐才子传》卷一",work:null,motifs:[],moods:[],conf:"B",refs:["《唐才子传》"],note:""},
      {id:"wwan16",year:716,era:"开元四年",place:"changan",title:"张说手题「海日生残夜」于政事堂",hist:"相公说手题政事堂，每示能文，令为楷式。",src:"《唐才子传》引《河岳英灵集》",work:null,motifs:[],moods:["xinxi"],conf:"C",refs:["《河岳英灵集》"],note:"手题政事堂为传述，系年推断，存疑。"}
    ]},
    { personId: "changjian", events: [
      {id:"cj10",year:715,era:"开元三年",place:"changan",title:"少年读书，负诗名",hist:"建少有诗名。",src:"《唐才子传》卷二",work:null,motifs:[],moods:[],conf:"C",refs:["《唐才子传》"],note:""},
      {id:"cj11",year:727,era:"开元十五年",place:"changan",title:"与王昌龄同榜进士",hist:"开元十五年与王昌龄同榜登科。",src:"《唐才子传》卷二",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《唐才子传》"],note:"与 cj02 及第节点同年互补充。"},
      {id:"cj12",year:730,era:"开元十八年",place:"xuyi",title:"授盱眙尉",hist:"后为盱眙尉。",src:"《唐才子传》卷二",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["《唐才子传》"],note:""},
      {id:"cj13",year:735,era:"开元二十三年",place:"wuchang",title:"访王昌龄隐居，宿其山斋",hist:"昌龄隐居鄂州武昌西山，建过而宿之。",src:"常建《宿王昌龄隐居》",work:{t:"宿王昌龄隐居",y:735,text:"清溪深不测，隐处唯孤云。松际露微月，清光犹为君。",bg:"访友人隐居处，松月清光，讽其复归隐沦，亦自寄慕隐之志。"},motifs:["jiaoyou","guiyin"],moods:["guji"],conf:"B",refs:["《常建集》"],note:"武昌地点已见于既有批次。"},
      {id:"cj14",year:740,era:"开元二十八年",place:"suzhou",title:"弃官归隐，往来吴楚山水",hist:"后弃官，隐居山水间。",src:"《唐才子传》卷二",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"C",refs:["《唐才子传》"],note:"归隐年份无确考。"},
      {id:"cj15",year:746,era:"天宝五载",place:"changshu",title:"题破山寺系年异说",hist:"破山寺诗或系弃官后游常熟破山寺时作。",src:"《常建集》诸注本",work:null,motifs:["guiyin"],moods:["guji"],conf:"C",refs:["诸注本"],note:"主数据 cj02 系诗于 727 及第年，此节点录异说并存。"},
      {id:"cj16",year:755,era:"天宝十四载",place:"suzhou",title:"安史乱后隐居吴中",hist:"乱后建隐居不出，诗益清迥。",src:"《唐才子传》卷二",work:null,motifs:["luanli","guiyin"],moods:["guji"],conf:"C",refs:["《唐才子传》"],note:""}
    ]}
  ]
});
