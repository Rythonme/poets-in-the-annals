// 2027-12 批次：后 60 人补齐 · 第六批（明清近代 10 人，每人补 7 节点至 10 节点）
// 袁宏道、钱谦益、吴伟业、顾炎武、朱彝尊、纳兰性德、郑燮、龚自珍、黄遵宪、梁启超。
window.DATA_BATCHES = window.DATA_BATCHES || [];
window.DATA_BATCHES.push({
  label: "2027-12",
  places: {
    xian:{ancient:"西安府",modern:"陕西西安",regime:"明·陕西布政使司西安府",latlng:[34.27,108.95],confidence:"B",note:"袁宏道万历三十七年典试陕西，试院在西安。"},
    huaian:{ancient:"淮安府山阳县",modern:"江苏淮安",regime:"清·江苏省淮安府",latlng:[33.55,119.02],confidence:"B",note:"顾炎武康熙九年初刻《日知录》于淮上，淮上即淮安府治山阳。"},
    guangzhou:{ancient:"广州府",modern:"广东广州",regime:"清·广东省广州府",latlng:[23.13,113.26],confidence:"B",note:"朱彝尊客游岭南、梁启超万木草堂从学皆用此节点。"},
    weifang:{ancient:"莱州府潍县",modern:"山东潍坊",regime:"清·山东省莱州府潍县",latlng:[36.72,119.10],confidence:"B",note:"郑燮知潍县任所。"},
    changsha:{ancient:"长沙府",modern:"湖南长沙",regime:"清·湖南省长沙府",latlng:[28.23,112.94],confidence:"B",note:"黄遵宪署湖南按察使，佐行湖南新政。"},
    sanfrancisco:{ancient:"旧金山（三藩市）",modern:"美国旧金山",regime:"美国·加利福尼亚州旧金山",latlng:[37.77,-122.42],confidence:"B",note:"黄遵宪任驻旧金山总领事，域外落针。"},
    london:{ancient:"伦敦",modern:"英国伦敦",regime:"英国·伦敦",latlng:[51.51,-0.13],confidence:"B",note:"黄遵宪任驻英使馆参赞，域外落针。"},
    tianjin:{ancient:"天津",modern:"天津",regime:"中华民国（北京政府）·直隶省天津",latlng:[39.13,117.20],confidence:"B",note:"梁启超寓津著述，反对帝制文字自津发出。"}
  },
  patches: [
    { personId: "yuanhongdao", events: [
      {id:"yhd10",year:1588,era:"万历十六年",place:"wuchang",title:"应湖广乡试中式举人",hist:"赴武昌应湖广乡试，中式举人，时年二十一。",src:"袁宏道年谱",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["袁宏道年谱","《明史·袁宏道传》"],note:"乡试在武昌贡院，借武昌节点。"},
      {id:"yhd11",year:1592,era:"万历二十年",place:"beijing",title:"举进士，归里待选",hist:"举进士，不即谒选，归公安与兄宗道、弟中道读书论学。",src:"《明史·袁宏道传》",work:null,motifs:[],moods:[],conf:"B",refs:["《明史·袁宏道传》"],note:"史载万历二十年成进士。"},
      {id:"yhd12",year:1596,era:"万历二十四年",place:"suzhou",title:"吴县任上叙小修诗，立性灵之说",hist:"官吴县，为弟中道诗集作叙，申独抒性灵之旨。",src:"《袁中郎全集》",work:{t:"叙小修诗",y:1596,text:"独抒性灵，不拘格套，非从自己胸臆流出，不肯下笔。",bg:"公安派文学纲领，力矫前后七子模拟之弊。"},motifs:[],moods:["xinxi"],conf:"B",refs:["《袁中郎全集》","袁宏道年谱"],note:"作叙年份据年谱，一说稍前。"},
      {id:"yhd13",year:1597,era:"万历二十五年",place:"hangzhou",title:"解吴县官，纵游吴越",hist:"解吴县官去，遍游吴越山水，诗酒自放。",src:"袁宏道年谱",work:null,motifs:["zhuangyou"],moods:["kuangda"],conf:"B",refs:["袁宏道年谱","《袁中郎全集》"],note:"去官年份从年谱，一说在次年。"},
      {id:"yhd14",year:1599,era:"万历二十七年",place:"beijing",title:"京师游满井，作记",hist:"官京师闲曹，春游满井，作记以写局促之闷。",src:"《袁中郎全集》",work:{t:"满井游记",y:1599,text:"高柳夹堤，土膏微润，一望空阔，若脱笼之鹄。",bg:"写北国早春，性灵小品代表。"},motifs:["zhuangyou"],moods:["kuangda"],conf:"B",refs:["《袁中郎全集》","袁宏道年谱"],note:"游记系年从通行说。"},
      {id:"yhd15",year:1606,era:"万历三十四年",place:"beijing",title:"起复入都，累迁郎署",hist:"后起复入都，历官郎署，终吏部郎中。",src:"《明史·袁宏道传》",work:null,motifs:[],moods:[],conf:"C",refs:["《明史·袁宏道传》","袁宏道年谱"],note:"起复与迁转系年诸谱略异，待考。"},
      {id:"yhd16",year:1609,era:"万历三十七年",place:"xian",title:"奉使秦中，主陕西乡试",hist:"奉使秦中主乡试，事竣得疾，明年卒于家。",src:"袁宏道年谱",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["袁宏道年谱","《明史·袁宏道传》"],note:"与 yhd03 卒于公安节点相接。"}
    ]},
    { personId: "qianqianyi", events: [
      {id:"qqy10",year:1610,era:"万历三十八年",place:"beijing",title:"殿试一甲第三人",hist:"殿试一甲第三人，授翰林院编修，时年二十九。",src:"《清史稿·钱谦益传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《清史稿·钱谦益传》","《牧斋初学集》"],note:"科第史明文。"},
      {id:"qqy11",year:1641,era:"崇祯十四年",place:"changshu",title:"纳柳如是为侧室",hist:"纳柳如是为侧室，柳号河东君，工诗善画，相与商略文事。",src:"陈寅恪《柳如是别传》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["陈寅恪《柳如是别传》","《牧斋有学集》"],note:"结缡年份据《别传》考订。"},
      {id:"qqy12",year:1643,era:"崇祯十六年",place:"changshu",title:"筑绛云楼",hist:"筑绛云楼于虞山，聚书数万卷，藏书甲于东南。",src:"《牧斋有学集》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《牧斋有学集》","《牧斋初学集》"],note:"建楼年份诸谱略异，约在结缡后一二年；楼焚于顺治七年。"},
      {id:"qqy13",year:1644,era:"崇祯十七年",place:"jiankang",title:"南都立，任礼部尚书",hist:"福王立于南京，起礼部尚书；期年南都覆。",src:"《清史稿·钱谦益传》",work:null,motifs:["luanli"],moods:["changwang"],conf:"B",refs:["《清史稿·钱谦益传》","《牧斋有学集》"],note:"是岁五月后为南明弘光元年，此从崇祯十七年纪年。"},
      {id:"qqy14",year:1647,era:"顺治四年",place:"jiankang",title:"坐黄毓祺案系狱，柳如是营护",hist:"坐黄毓祺案，被逮系金陵狱；柳如是出而营护，事白得释。",src:"陈寅恪《柳如是别传》",work:null,motifs:["bianzhe"],moods:["beichuang"],conf:"B",refs:["陈寅恪《柳如是别传》","《牧斋有学集》"],note:"被逮系年在顺治四五年间，诸说略异；笔记传「水太凉」诸语，系掌故传闻，不入史笔句。"},
      {id:"qqy15",year:1652,era:"顺治九年",place:"changshu",title:"《列朝诗集》刊成",hist:"辑明一代之诗为《列朝诗集》，序论寓存亡之痛。",src:"《列朝诗集小传》",work:null,motifs:[],moods:["guji"],conf:"B",refs:["《列朝诗集小传》","《牧斋有学集》"],note:"编次历有年所，刊成于顺治九年。"},
      {id:"qqy16",year:1659,era:"顺治十六年",place:"jiankang",title:"郑成功入江，暗通海上",hist:"郑成功舟师入江攻南京；据考牧斋曾暗通海上，事秘不显。",src:"陈寅恪《柳如是别传》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"C",refs:["陈寅恪《柳如是别传》","《牧斋有学集》"],note:"暗通南明事涉隐秘，据《别传》考辨，待考。"}
    ]},
    { personId: "wuweiye", events: [
      {id:"wuy10",year:1631,era:"崇祯四年",place:"beijing",title:"举进士第二，授编修",hist:"举进士第二人，授翰林院编修，出张溥之门。",src:"《清史稿·吴伟业传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《清史稿·吴伟业传》","《梅村家藏稿》"],note:"科第史明文。"},
      {id:"wuy11",year:1644,era:"崇祯十七年",place:"jiankang",title:"南都立，任少詹事，旋乞归",hist:"福王立于南京，起少詹事，与权幸不合，数月乞归。",src:"《清史稿·吴伟业传》",work:null,motifs:["luanli"],moods:["changwang"],conf:"B",refs:["《清史稿·吴伟业传》","吴梅村年谱"],note:"是岁五月后为南明弘光元年，此从崇祯十七年纪年。"},
      {id:"wuy12",year:1645,era:"顺治二年",place:"taicang",title:"南都覆，归隐太仓",hist:"南都既覆，归太仓杜门不出者八年，以遗民自处。",src:"《清史稿·吴伟业传》",work:null,motifs:["luanli","guiyin"],moods:["beichuang"],conf:"B",refs:["《清史稿·吴伟业传》","《梅村家藏稿》"],note:"归隐期间与 wuy02 圆圆曲节点互见。"},
      {id:"wuy13",year:1653,era:"顺治十年",place:"beijing",title:"应诏入都，仕清",hist:"被荐应诏，郡邑敦迫就道，入都授秘书院侍讲。",src:"《清史稿·吴伟业传》",work:null,motifs:[],moods:["fenmen"],conf:"B",refs:["《清史稿·吴伟业传》","吴梅村年谱"],note:"仕清三年而心终悔，临终自悔语见 wuy16 节点。"},
      {id:"wuy14",year:1656,era:"顺治十三年",place:"taicang",title:"以母丧归里，不复出",hist:"以母丧归太仓，自此不复出，以诗文终老。",src:"吴梅村年谱",work:null,motifs:["guiyin"],moods:["changwang"],conf:"B",refs:["吴梅村年谱","《梅村家藏稿》"],note:"归里系年从年谱，一说次年。"},
      {id:"wuy15",year:1659,era:"顺治十六年",place:"taicang",title:"作悲歌赠吴季子",hist:"吴兆骞以科场案谪戍宁古塔，伟业作诗送之。",src:"《梅村家藏稿》",work:{t:"悲歌赠吴季子",y:1659,text:"人生千里与万里，黯然销魂而已矣。君独何为至于此，山非山兮水非水，生非生兮死非死。",bg:"送友人万里遣戍，写尽塞外之苦与不平。"},motifs:["songbie"],moods:["beichuang"],conf:"B",refs:["《梅村家藏稿》","吴梅村年谱"],note:"作诗年份据年谱。"},
      {id:"wuy16",year:1671,era:"康熙十年",place:"taicang",title:"病中自悔，预为身后之言",hist:"病笃，赋《贺新郎》自悔草间偷活，语极沉痛。",src:"《梅村家藏稿》",work:null,motifs:[],moods:["beichuang"],conf:"C",refs:["《梅村家藏稿》","吴梅村年谱"],note:"临终祭文言「吾诗虽不足以传远，而是中之烦恼悲欢万状」，词作与自悔系年待考。"}
    ]},
    { personId: "guyanwu", events: [
      {id:"gyw10",year:1646,era:"顺治三年",place:"kunshan",title:"奉嗣母遗命，誓不事二姓",hist:"昆山既陷，嗣母王氏绝食殉国，遗命勿事二姓；炎武奉之终身。",src:"《清史稿·顾炎武传》",work:null,motifs:["luanli"],moods:["fenmen"],conf:"B",refs:["《清史稿·顾炎武传》","《亭林诗集》"],note:"母殉国在顺治二年，与 gyw02 同年事互见，此系守志之始。"},
      {id:"gyw11",year:1657,era:"顺治十四年",place:"zhangqiu",title:"弃家北游，垦田章丘",hist:"变卖田宅北游，垦田章丘长白山下，自是遍历齐鲁燕赵。",src:"张穆《顾亭林先生年谱》",work:null,motifs:["zhuangyou"],moods:["kuangda"],conf:"B",refs:["张穆《顾亭林先生年谱》","《亭林诗集》"],note:"北游二十余年，历齐鲁燕赵晋秦，与 gyw03 卒于曲沃相接。"},
      {id:"gyw12",year:1663,era:"康熙二年",place:"taiyuan",title:"客太原，与傅山订交",hist:"客太原，与傅山订交，讲论经术音韵，相得甚欢。",src:"张穆《顾亭林先生年谱》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["张穆《顾亭林先生年谱》","《亭林文集》"],note:"订交年份一说康熙元年。"},
      {id:"gyw13",year:1668,era:"康熙七年",place:"jinan",title:"坐黄培诗案系济南狱",hist:"坐莱州黄培诗案，系济南狱，逾年始得释。",src:"张穆《顾亭林先生年谱》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"B",refs:["张穆《顾亭林先生年谱》","《清史稿·顾炎武传》"],note:"文字狱牵连，翌年赖友人援得释。"},
      {id:"gyw14",year:1670,era:"康熙九年",place:"huaian",title:"初刻日知录八卷于淮上",hist:"刻《日知录》初本八卷于淮上，日积所得，以经世自任。",src:"《日知录》",work:{t:"日知录·正始",y:1670,text:"保天下者，匹夫之贱与有责焉耳矣。",bg:"辨亡国与亡天下之别，后人括为「天下兴亡，匹夫有责」。"},motifs:[],moods:["guji"],conf:"B",refs:["《日知录》","张穆《顾亭林先生年谱》"],note:"正始条文字据通行本，初刻未必尽收；初刻年份从通说。"},
      {id:"gyw15",year:1677,era:"康熙十六年",place:"huayin",title:"卜居华阴",hist:"始营华阴之居，谓其地绾毂关河之口，可进可守。",src:"《亭林文集》",work:null,motifs:[],moods:["tuotuo"],conf:"B",refs:["《亭林文集》","张穆《顾亭林先生年谱》"],note:"定居年份一说次年。"},
      {id:"gyw16",year:1678,era:"康熙十七年",place:"huayin",title:"拒博学鸿词科",hist:"诏举博学鸿儒，修明史，大臣争荐之，炎武以死自辞。",src:"《清史稿·顾炎武传》",work:null,motifs:[],moods:["fenmen"],conf:"A",refs:["《清史稿·顾炎武传》","张穆《顾亭林先生年谱》"],note:"史传明文。"}
    ]},
    { personId: "zhuyizun", events: [
      {id:"zyz10",year:1649,era:"顺治六年",place:"jiaxing",title:"成静志居琴趣",hist:"辑少日恋情之作成《静志居琴趣》一卷，时年二十一。",src:"《曝书亭集》",work:{t:"桂殿秋",y:1649,text:"思往事，渡江干，青蛾低映越山看。共眠一舸听秋雨，小簟轻衾各自寒。",bg:"词集压卷，写舟中咫尺相思，语淡情深。"},motifs:[],moods:["changwang"],conf:"B",refs:["《曝书亭集》","《静志居琴趣》"],note:"词集系年从通说，作年或前后数年。"},
      {id:"zyz11",year:1664,era:"康熙三年",place:"guangzhou",title:"客游岭南",hist:"贫而客游，南至岭南，与粤中遗民故老游。",src:"《曝书亭集》",work:null,motifs:["zhuangyou"],moods:[],conf:"C",refs:["《曝书亭集》","朱彝尊年谱"],note:"客游岭南系年诸谱略异，待考。"},
      {id:"zyz12",year:1674,era:"康熙十三年",place:"jiaxing",title:"赋鸳鸯湖棹歌",hist:"里居赋《鸳鸯湖棹歌》百首，备志嘉兴风土。",src:"《曝书亭集》",work:null,motifs:["guiyin"],moods:[],conf:"B",refs:["《曝书亭集》"],note:"作年据集内编次。"},
      {id:"zyz13",year:1678,era:"康熙十七年",place:"jiaxing",title:"与汪森同辑词综",hist:"与汪森同辑《词综》，宗南宋醇雅，为浙西词派张本。",src:"《词综》",work:null,motifs:[],moods:[],conf:"C",refs:["《词综》","《曝书亭集》"],note:"成书刊刻年份一说康熙十七八年间，编成地未详，以里居示意，待考。"},
      {id:"zyz14",year:1684,era:"康熙二十三年",place:"beijing",title:"私携胥吏缮书被劾",hist:"在史馆私携胥吏缮书，为掌院所劾，遂左迁。",src:"《清史稿·朱彝尊传》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"C",refs:["《清史稿·朱彝尊传》","朱彝尊年谱"],note:"被劾年份与处分从一说，待考。"},
      {id:"zyz15",year:1688,era:"康熙二十七年",place:"beijing",title:"成日下旧闻",hist:"辑京城古迹掌故为《日下旧闻》四十二卷，征引浩博。",src:"《日下旧闻》",work:null,motifs:[],moods:[],conf:"B",refs:["《日下旧闻》","《清史稿·朱彝尊传》"],note:"书成于康熙二十七年，刊行稍后。"},
      {id:"zyz16",year:1705,era:"康熙四十四年",place:"jiaxing",title:"迎驾赐研经博物额",hist:"圣祖南巡，彝尊迎驾，赐御书「研经博物」额。",src:"《清史稿·朱彝尊传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《清史稿·朱彝尊传》","朱彝尊年谱"],note:"与 zyz03 卒于嘉兴节点相接。"}
    ]},
    { personId: "nalan", events: [
      {id:"nl10",year:1673,era:"康熙十二年",place:"beijing",title:"应顺天乡试中式举人",hist:"应顺天乡试中式举人，师事徐乾学，问学经史。",src:"纳兰性德年谱",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["纳兰性德年谱","《通志堂集》"],note:"中举系年据年谱。"},
      {id:"nl11",year:1674,era:"康熙十三年",place:"beijing",title:"娶卢氏",hist:"娶两广总督卢兴祖女卢氏，伉俪甚笃。",src:"纳兰性德年谱",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["纳兰性德年谱","《饮水词》"],note:"卢氏为兴祖女，据墓志铭。"},
      {id:"nl12",year:1676,era:"康熙十五年",place:"beijing",title:"举进士，选侍卫",hist:"举进士，选三等侍卫，寻晋一等，出入禁闼。",src:"《清史稿·纳兰性德传》",work:null,motifs:[],moods:[],conf:"B",refs:["《清史稿·纳兰性德传》","纳兰性德年谱"],note:"授侍卫系年据年谱。"},
      {id:"nl13",year:1677,era:"康熙十六年",place:"beijing",title:"卢氏病殁，悼亡之作累牍",hist:"卢氏病殁于京邸，自是悼亡之篇连篇累牍。",src:"纳兰性德年谱",work:{t:"浣溪沙",y:1677,text:"谁念西风独自凉，萧萧黄叶闭疏窗，沉思往事立残阳。被酒莫惊春睡重，赌书消得泼茶香，当时只道是寻常。",bg:"悼亡词压卷，赌书泼茶用李清照赵明诚事，结句尤痛。"},motifs:["daowang"],moods:["beichuang"],conf:"B",refs:["《饮水词》","纳兰性德年谱"],note:"卢氏卒于五月，词作年约在此后数年间。"},
      {id:"nl14",year:1678,era:"康熙十七年",place:"beijing",title:"与顾贞观定交，许援吴兆骞",hist:"与顾贞观定交，读其寄吴兆骞金缕曲，慨然诺以营救。",src:"顾贞观《弹指词》",work:null,motifs:["jiaoyou"],moods:[],conf:"C",refs:["顾贞观《弹指词》","纳兰性德年谱"],note:"定交年份诸谱略异，待考。"},
      {id:"nl15",year:1680,era:"康熙十九年",place:"beijing",title:"通志堂经解刊行",hist:"所辑《通志堂经解》相继刊行，存宋元人经说甚富。",src:"《通志堂集》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《通志堂集》","纳兰性德年谱"],note:"成书刊刻或在康熙十八九年间。"},
      {id:"nl16",year:1681,era:"康熙二十年",place:"beijing",title:"营救既成，吴兆骞生还",hist:"与徐乾学辈集金营救，吴兆骞自塞外生还入关。",src:"纳兰性德年谱",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["纳兰性德年谱","顾贞观《弹指词》"],note:"吴兆骞抵京一说康熙二十一年，与 nl02 扈从出塞同年异说并存。"}
    ]},
    { personId: "zhengxie", events: [
      {id:"zxie10",year:1732,era:"雍正十年",place:"jiankang",title:"应江南乡试中式举人",hist:"赴江宁应江南乡试，中式举人，时年四十。",src:"《板桥全集》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《板桥全集》","《清史稿·郑燮传》"],note:"乡试在江宁贡院。"},
      {id:"zxie11",year:1736,era:"乾隆元年",place:"beijing",title:"举进士",hist:"赴京会试成进士，一时未得官职。",src:"《清史稿·郑燮传》",work:null,motifs:[],moods:[],conf:"B",refs:["《清史稿·郑燮传》","《板桥全集》"],note:"成进士年份史明文。"},
      {id:"zxie12",year:1745,era:"乾隆十年",place:"weifang",title:"调知潍县",hist:"调知潍县，值岁连歉，后开仓赈贷，民赖以生。",src:"《清史稿·郑燮传》",work:null,motifs:[],moods:[],conf:"B",refs:["《清史稿·郑燮传》","《板桥全集》"],note:"乾隆七年先出知范县，十年调潍县；范县事并入 zxie02 互见。"},
      {id:"zxie13",year:1748,era:"乾隆十三年",place:"weifang",title:"画竹题诗及民瘼",hist:"官潍县时画竹呈上官，题诗自警及民瘼。",src:"《板桥全集》",work:{t:"潍县署中画竹呈年伯包大中丞括",y:1748,text:"衙斋卧听萧萧竹，疑是民间疾苦声。些小吾曹州县吏，一枝一叶总关情。",bg:"闻竹声而念百姓疾苦，为题画诗绝唱。"},motifs:[],moods:["fenmen"],conf:"B",refs:["《板桥全集》"],note:"作于潍县任内，系年从任内推断。"},
      {id:"zxie14",year:1751,era:"乾隆十六年",place:"weifang",title:"书难得糊涂横幅",hist:"在潍县任上书「难得糊涂」横幅，自注聪明糊涂之辨。",src:"《板桥全集》",work:{t:"难得糊涂",y:1751,text:"难得糊涂。聪明难，糊涂难，由聪明而转入糊涂更难。放一著，退一步，当下心安，非图后来福报也。",bg:"题跋警句，传诵至今，为板桥处世语。"},motifs:[],moods:["tuotuo"],conf:"B",refs:["《板桥全集》"],note:"横幅自注乾隆辛未。"},
      {id:"zxie15",year:1753,era:"乾隆十八年",place:"weifang",title:"以请赈忤大吏去官",hist:"以岁荒为民请赈忤大吏，乞病去官，百姓遮道攀送。",src:"《清史稿·郑燮传》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"B",refs:["《清史稿·郑燮传》","《板桥全集》"],note:"去官年份一说乾隆十七年。"},
      {id:"zxie16",year:1754,era:"乾隆十九年",place:"yangzhou",title:"客扬州卖画",hist:"去官后客扬州，鬻书画自给，世列扬州八怪。",src:"《清史稿·郑燮传》",work:null,motifs:["guiyin","jiaoyou"],moods:["tuotuo"],conf:"B",refs:["《清史稿·郑燮传》","《板桥全集》"],note:"与 zxie02 罢官居扬州卖画互见。"}
    ]},
    { personId: "gongzizhen", events: [
      {id:"gzz10",year:1813,era:"嘉庆十八年",place:"beijing",title:"作明良论讥切时政",hist:"在京作《明良论》四篇，讥切士风吏治，时年二十二。",src:"《定盦文集》",work:{t:"明良论",y:1813,text:"官益久，则气愈偷；望愈崇，则谄愈固；地益近，则媚亦益工。",bg:"少作讥切时弊，外祖段玉裁激赏之。"},motifs:[],moods:["fenmen"],conf:"B",refs:["《定盦文集》","龚自珍年谱"],note:"作论年份据年谱。"},
      {id:"gzz11",year:1816,era:"嘉庆二十一年",place:"beijing",title:"作乙丙之际箸议",hist:"作《乙丙之际箸议》，揭衰世之象，忧乱将作。",src:"《定盦文集》",work:null,motifs:[],moods:["fenmen"],conf:"B",refs:["《定盦文集》","龚自珍年谱"],note:"乙丙谓嘉庆二十、二十一年之际，诸篇作年略异。"},
      {id:"gzz12",year:1818,era:"嘉庆二十三年",place:"hangzhou",title:"应浙江乡试中式举人",hist:"回杭州应浙江乡试，中式举人，始得出身。",src:"龚自珍年谱",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["龚自珍年谱","《定盦文集》"],note:"乡试在杭州贡院。"},
      {id:"gzz13",year:1820,era:"嘉庆二十五年",place:"beijing",title:"以内阁中书入仕",hist:"以内阁中书入仕，居职京师，沉滞下僚十余年。",src:"龚自珍年谱",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["龚自珍年谱","《定盦文集》"],note:"任内阁中书系年据年谱。"},
      {id:"gzz14",year:1822,era:"道光二年",place:"beijing",title:"上西域置行省议",hist:"上《西域置行省议》，建言新疆设省屯田，谋经久之计。",src:"《定盦文集》",work:null,motifs:[],moods:[],conf:"B",refs:["《定盦文集》","龚自珍年谱"],note:"建言后世引为新疆建省先声。"},
      {id:"gzz15",year:1829,era:"道光九年",place:"beijing",title:"举进士，不得入翰林",hist:"举进士，殿试三甲，以楷法不中程，不得入翰林。",src:"《清史稿·龚自珍传》",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["《清史稿·龚自珍传》","龚自珍年谱"],note:"殿试年份史明文。"},
      {id:"gzz16",year:1838,era:"道光十八年",place:"beijing",title:"送林则徐赴粤禁烟",hist:"林则徐奉旨赴粤查禁鸦片，自珍作序送行，主禁烟并筹战守。",src:"《定盦文集》",work:null,motifs:["songbie"],moods:["fenmen"],conf:"B",refs:["《定盦文集》","龚自珍年谱"],note:"己亥杂诗另有「九州生气恃风雷」句，见 gzz02 同集互见。"}
    ]},
    { personId: "huangzunxian", events: [
      {id:"hzx10",year:1868,era:"同治七年",place:"meizhou",title:"作杂感，倡我手写我口",hist:"年二十一，作《杂感》，申言文合一之志。",src:"《人境庐诗草》",work:{t:"杂感",y:1868,text:"我手写我口，古岂能拘牵？即今流俗语，我若登简编，五千年后人，惊为古斓斑。",bg:"少年论诗名句，诗界革命先声。"},motifs:[],moods:["xinxi"],conf:"B",refs:["《人境庐诗草》","黄遵宪年谱"],note:"作诗年份据年谱。"},
      {id:"hzx11",year:1876,era:"光绪二年",place:"beijing",title:"应顺天乡试中式举人",hist:"应顺天乡试中式举人，寻以参赞随使日本。",src:"《清史稿·黄遵宪传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《清史稿·黄遵宪传》","黄遵宪年谱"],note:"与 hzx02 使日节点相接。"},
      {id:"hzx12",year:1882,era:"光绪八年",place:"sanfrancisco",title:"调任驻旧金山总领事",hist:"调任驻旧金山总领事，力护华工权益，与美吏争。",src:"《清史稿·黄遵宪传》",work:null,motifs:["zhuangyou"],moods:[],conf:"B",refs:["《清史稿·黄遵宪传》","黄遵宪年谱"],note:"域外落针，借旧金山示意行迹。"},
      {id:"hzx13",year:1887,era:"光绪十三年",place:"meizhou",title:"成日本国志四十卷",hist:"成《日本国志》四十卷，志在经世，后为维新借镜。",src:"《日本国志》",work:null,motifs:[],moods:["guji"],conf:"B",refs:["《日本国志》","《清史稿·黄遵宪传》"],note:"书成于光绪十三年，刊行稍后，甲午后方大行。"},
      {id:"hzx14",year:1890,era:"光绪十六年",place:"london",title:"随使英国，任参赞",hist:"随薛福成出使，任驻英使馆参赞，纵观西国政教。",src:"黄遵宪年谱",work:null,motifs:["zhuangyou"],moods:[],conf:"B",refs:["黄遵宪年谱","《清史稿·黄遵宪传》"],note:"域外落针，驻英任所借伦敦示意。"},
      {id:"hzx15",year:1895,era:"光绪二十一年",place:"meizhou",title:"人境庐诗草行世",hist:"甲午兵败，感时伤乱，手定《人境庐诗草》，存诗界革命之绩。",src:"《人境庐诗草》",work:null,motifs:[],moods:["beichuang"],conf:"B",refs:["《人境庐诗草》","黄遵宪年谱"],note:"诗草自序作于光绪十七年伦敦，结集系年从旧说。"},
      {id:"hzx16",year:1898,era:"光绪二十四年",place:"changsha",title:"佐行湖南新政，政变罢归",hist:"署湖南按察使，助陈宝箴行新政；政变起，被劾罢归。",src:"《清史稿·黄遵宪传》",work:null,motifs:["luanli","bianzhe"],moods:["fenmen"],conf:"B",refs:["《清史稿·黄遵宪传》","黄遵宪年谱"],note:"与 lqc02 戊戌变法同年事互见。"}
    ]},
    { personId: "liangqichao", events: [
      {id:"lqc10",year:1889,era:"光绪十五年",place:"guangzhou",title:"应广东乡试中式举人",hist:"应广东乡试中式举人，主考李端棻奇其才。",src:"《饮冰室合集》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《饮冰室合集》","梁启超年谱"],note:"乡试在广州贡院。"},
      {id:"lqc11",year:1890,era:"光绪十六年",place:"guangzhou",title:"受业康有为万木草堂",hist:"谒康有为，执弟子礼，就学万木草堂，讲求经世之学。",src:"梁启超年谱",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["梁启超年谱","《饮冰室合集》"],note:"从学年份据年谱。"},
      {id:"lqc12",year:1895,era:"光绪二十一年",place:"beijing",title:"公车上书",hist:"甲午败，马关约成，联合各省举人上书请变法，声名大起。",src:"《清史稿·梁启超传》",work:null,motifs:[],moods:["fenmen"],conf:"A",refs:["《清史稿·梁启超传》","《饮冰室合集》"],note:"史明文，与 lqc02 戊戌变法节点相接。"},
      {id:"lqc13",year:1896,era:"光绪二十二年",place:"shanghai",title:"主时务报笔政",hist:"主上海《时务报》笔政，著《变法通议》，风靡海内。",src:"《饮冰室合集》",work:{t:"变法通议",y:1896,text:"变亦变，不变亦变。变而变者，变之权操诸己，可以保国，可以保种，可以保教。",bg:"论变法不可缓，为维新运动纲领文字。"},motifs:[],moods:["xinxi"],conf:"B",refs:["《饮冰室合集》","《时务报》"],note:"报馆设上海租界。"},
      {id:"lqc14",year:1902,era:"光绪二十八年",place:"tokyo",title:"创新民丛报于日本",hist:"于日本创《新民丛报》，著《新民说》，论改造国民品格。",src:"《饮冰室合集》",work:{t:"新民说",y:1902,text:"苟有新民，何患无新制度，无新政府，无新国家。",bg:"流亡期间笔耕不辍，新民之论影响一代青年。"},motifs:[],moods:["fenmen"],conf:"B",refs:["《饮冰室合集》","梁启超年谱"],note:"报馆设横滨，借东京节点示意，域外落针。"},
      {id:"lqc15",year:1915,era:"民国四年",place:"tianjin",title:"发文反对帝制，谋护国",hist:"袁氏谋帝制，草文痛斥国体之谬，继与蔡锷谋护国举义。",src:"《饮冰室合集》",work:null,motifs:[],moods:["fenmen"],conf:"B",refs:["《饮冰室合集》","梁启超年谱"],note:"寓居天津时作，公元一九一五年。"},
      {id:"lqc16",year:1925,era:"民国十四年",place:"beijing",title:"受聘清华国学研究院",hist:"清华学校立国学研究院，礼为导师，讲学著述并进。",src:"《饮冰室合集》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《饮冰室合集》","梁启超年谱"],note:"与 lqc03 卒年节点相接，公元一九二五年。"}
    ]}
  ]
});
