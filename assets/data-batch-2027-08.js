// 2027-08 批次 A 组：中唐前半 5 人（张继、钱起、戴叔伦、卢纶、孟郊），每人补 7 节点
// id 规则：沿用既有前缀 +10~16，年份均不与既有节点重复；地点优先复用既有 key。
window.DATA_BATCHES = window.DATA_BATCHES || [];
window.DATA_BATCHES.push({
  label: "2027-08",
  places: {
    songshan:{ancient:"河南府嵩山",modern:"河南郑州登封市嵩山",regime:"唐·河南道河南府",latlng:[34.50,113.05],confidence:"B",note:"孟郊少时隐居处，与颍阳（登封）同域而另有其名。"},
    fuzhou_jx:{ancient:"抚州临川",modern:"江西抚州",regime:"唐·江南西道抚州",latlng:[27.95,116.35],confidence:"A",note:"戴叔伦任抚州刺史任所，与宋代王安石临川同城而 key 不同。"},
    lanxi:{ancient:"婺州兰溪",modern:"浙江金华兰溪市",regime:"唐·江南东道婺州",latlng:[29.21,119.46],confidence:"B",note:"戴叔伦《兰溪棹歌》所咏，坐标约。"},
    liyang:{ancient:"宣州溧阳",modern:"江苏常州溧阳市",regime:"唐·江南西道宣州",latlng:[31.42,119.48],confidence:"A",note:"孟郊任溧阳尉任所，《游子吟》自注迎母溧上。"},
    weinan:{ancient:"渭南",modern:"陕西渭南市临渭区",regime:"唐·京兆府渭南县",latlng:[34.50,109.51],confidence:"B",note:"王建为渭南尉任所。"},
    shanzhou:{ancient:"陕州",modern:"河南三门峡市陕州区",regime:"唐·河南道陕州",latlng:[34.75,111.19],confidence:"B",note:"王建出为陕州司马任所。"},
    guangzhou_hn:{ancient:"光州",modern:"河南信阳潢川县",regime:"唐·淮南道光州",latlng:[32.15,115.05],confidence:"C",note:"志乘载王建晚岁刺光州，系年待考。"},
    huishan:{ancient:"无锡惠山",modern:"江苏无锡市惠山",regime:"唐·江南东道常州无锡县",latlng:[31.57,120.26],confidence:"B",note:"李绅幼孤读书惠山处；无锡唐属常州，骨架旧注以润州示意。"},
    duanzhou:{ancient:"端州",modern:"广东肇庆市",regime:"唐·岭南道端州",latlng:[23.05,112.47],confidence:"B",note:"李绅长庆二年贬端州司马任所。"},
    songzhou:{ancient:"松州",modern:"四川阿坝松潘县",regime:"唐·剑南道松州",latlng:[32.64,103.60],confidence:"C",note:"传薛涛罚赴松州边，系年待考。"},
    changjiangxian:{ancient:"遂州长江县",modern:"四川遂宁蓬溪县",regime:"唐·剑南东道遂州",latlng:[30.77,105.55],confidence:"B",note:"贾岛贬授长江主簿任所，今蓬溪长江坝。"},
    puzhou_shu:{ancient:"普州",modern:"四川资阳安岳县",regime:"唐·剑南东道普州",latlng:[30.10,105.34],confidence:"B",note:"贾岛迁普州司仓参军任所，今安岳。"}
  },
  patches: [
    { personId: "zhangji", events: [
      {id:"zj10",year:736,era:"开元二十四年",place:"suzhou",title:"早岁力学，声闻吴中",hist:"继早岁家于吴中，力学工诗，声闻乡里。",src:"《唐才子传》",work:null,motifs:[],moods:[],conf:"C",refs:["《唐才子传》","《全唐诗》小传"],note:"早年行迹史传阙略，系年从生年约举，待考。"},
      {id:"zj11",year:753,era:"天宝十二载",place:"changan",title:"登进士第",hist:"继登天宝十二载进士第。",src:"徐松《登科记考》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["徐松《登科记考》","《唐才子传》"],note:"天宝十二载杨浚榜，从《登科记考》通行结论。"},
      {id:"zj12",year:758,era:"乾元元年",place:"suzhou",title:"行经阊门，赋诗记乱后凋敝",hist:"继过苏州阊门，赋诗记乱后吴中民生凋敝之状。",src:"《全唐诗》",work:{t:"阊门即事",y:758,text:"耕夫召募逐楼船，春草青青万顷田。试上吴门窥郡郭，清明几处有新烟。",bg:"安史乱后重经吴中，写战乱征役下田畴荒芜、人烟寥落。"},motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《全唐诗》","《唐才子传》"],note:"作年约乱后初返吴中时，系年约举。"},
      {id:"zj13",year:764,era:"广德二年",place:"nanchang",title:"入盐铁幕，驻洪州",hist:"刘晏领东南盐铁转运，辟继为判官，驻洪州，检校祠部员外郎。",src:"傅璇琮《唐代诗人丛考》",work:null,motifs:[],moods:[],conf:"B",refs:["傅璇琮《唐代诗人丛考》","《唐才子传》"],note:"洪州佐盐铁之任据傅考；与 zj03 官终检校祠部员外郎相接。"},
      {id:"zj14",year:769,era:"大历四年",place:"suzhou",title:"与刘长卿辈唱酬吴越",hist:"继与刘长卿、皇甫冉辈唱酬吴越间，诗名相埒。",src:"傅璇琮《唐代诗人丛考》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["傅璇琮《唐代诗人丛考》","《唐才子传》"],note:"交游见诸家考订，系年约举。"},
      {id:"zj15",year:774,era:"大历九年",place:"suzhou",title:"罢秩归吴，寄情湖寺",hist:"继罢洪州之秩，归栖吴中，寄情湖山寺宇。",src:"《唐才子传》",work:null,motifs:["guiyin"],moods:["changwang"],conf:"C",refs:["《唐才子传》","《全唐诗》小传"],note:"罢秩归吴诸谱约举，待考。"},
      {id:"zj16",year:778,era:"大历十三年",place:"suzhou",title:"老病吴中，卒前一年",hist:"继晚年多病，犹居吴中，越明年卒，接 zj03 卒年节点。",src:"《全唐诗》小传",work:null,motifs:[],moods:["beichuang"],conf:"C",refs:["《全唐诗》小传","《唐才子传》"],note:"卒前行迹史传阙略，待考。"}
    ]},
    { personId: "qianqi", events: [
      {id:"qq10",year:746,era:"天宝五载",place:"wangchuan",title:"隐居蓝田谷口",hist:"起隐居蓝田谷口，读书赋诗，有《谷口书斋》诸作。",src:"《钱考功集》",work:{t:"谷口书斋寄杨补阙",y:746,text:"泉壑带茅茨，云霞生薜帷。竹怜新雨后，山爱夕阳时。",bg:"隐居蓝田谷口时作，邀友来访，写山居清景。"},motifs:["guiyin"],moods:[],conf:"B",refs:["《钱考功集》","傅璇琮《唐代诗人丛考》"],note:"隐居蓝田见于诸家考述，系年约举。"},
      {id:"qq11",year:751,era:"天宝十载",place:"changan",title:"登进士第",hist:"起登天宝十载进士第。",src:"徐松《登科记考》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["徐松《登科记考》","《唐诗纪事》"],note:"从《登科记考》通行结论；与 qq02 省试节点相衔接。"},
      {id:"qq12",year:768,era:"大历三年",place:"changan",title:"与十才子齐名，推为之冠",hist:"起与卢纶、吉中孚、韩翃、司空曙、李端辈以诗齐名，号大历十才子，起为之冠。",src:"《新唐书·卢纶传》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《新唐书·卢纶传》","《唐诗纪事》"],note:"并称系史传明文而年份推断；推为之冠从旧评。"},
      {id:"qq14",year:772,era:"大历七年",place:"changan",title:"咏归雁，寄潇湘清怨",hist:"起作《归雁》，托物寄慨，一时传诵。",src:"《钱考功集》",work:{t:"归雁",y:772,text:"潇湘何事等闲回，水碧沙明两岸苔。二十五弦弹夜月，不胜清怨却飞来。",bg:"咏雁南归潇湘而复北回，暗寓流寓迁谪之感。"},motifs:[],moods:["changwang"],conf:"B",refs:["《钱考功集》","《唐诗纪事》"],note:"作地作年皆约举，姑系于大历中在朝时。"},
      {id:"qq13",year:773,era:"大历八年",place:"changan",title:"投诗赠阙下裴舍人",hist:"起在长安，作诗投赠阙下裴舍人，状春禁之景。",src:"《钱考功集》",work:{t:"赠阙下裴舍人",y:773,text:"二月黄鹂飞上林，春城紫禁晓阴阴。长乐钟声花外尽，龙池柳色雨中深。",bg:"投谒之作，以宫苑春色起笔，望援引之意在言外。"},motifs:[],moods:["changwang"],conf:"B",refs:["《钱考功集》","《唐诗纪事》"],note:"系年约举，裴舍人名字无确考。"},
      {id:"qq15",year:777,era:"大历十二年",place:"changan",title:"迁考功郎中",hist:"起迁考功郎中，世称钱考功。",src:"《旧唐书·钱起传》",work:null,motifs:[],moods:[],conf:"B",refs:["《旧唐书·钱起传》","《唐才子传》"],note:"官至考功郎中史传明文，迁转年份约举。"},
      {id:"qq16",year:779,era:"大历十四年",place:"changan",title:"老于郎署，卒前一年",hist:"起老于郎署，卒前一年犹居长安，越明年卒，接 qq03 卒年节点。",src:"《旧唐书·钱起传》",work:null,motifs:[],moods:["beichuang"],conf:"C",refs:["《旧唐书·钱起传》","《唐才子传》"],note:"卒前行迹史传阙略，待考。"}
    ]},
    { personId: "daishulun", events: [
      {id:"dsl10",year:748,era:"天宝七载",place:"runzhou",title:"少从萧颖士受学",hist:"叔伦少从萧颖士受学，早有声于诸生间。",src:"《唐才子传》",work:null,motifs:[],moods:[],conf:"B",refs:["《唐才子传》","《新唐书·戴叔伦传》"],note:"师承萧颖士见诸传记，系年约举。"},
      {id:"dsl11",year:757,era:"至德二载",place:"poyang",title:"避乱寓居鄱阳",hist:"安史乱起，叔伦避地寓居鄱阳，躬耕自给。",src:"傅璇琮《唐代诗人丛考》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["傅璇琮《唐代诗人丛考》","《新唐书·戴叔伦传》"],note:"乱中寓鄱阳诸谱皆从，系年约举；poyang 为宋饶州旧针，唐饶州同城，借用之。"},
      {id:"dsl12",year:766,era:"大历元年",place:"yangzhou",title:"入刘晏转运幕府",hist:"刘晏领东南盐铁，叔伦入其幕府为从事，往来江淮。",src:"傅璇琮《唐代诗人丛考》",work:null,motifs:[],moods:[],conf:"B",refs:["傅璇琮《唐代诗人丛考》","《新唐书·戴叔伦传》"],note:"入幕年份约举。"},
      {id:"dsl13",year:773,era:"大历八年",place:"lanxi",title:"泊舟兰溪，赋棹歌",hist:"叔伦泊舟兰溪，赋《棹歌》，状越中春夜如画。",src:"《全唐诗》",work:{t:"兰溪棹歌",y:773,text:"凉月如眉挂柳湾，越中山色镜中看。兰溪三日桃花雨，半夜鲤鱼来上滩。",bg:"舟行夜泊之作，写兰溪山水空灵，民歌风味。"},motifs:["zhuangyou"],moods:["xinxi"],conf:"B",refs:["《全唐诗》","《唐才子传》"],note:"系年不详，约举于此。"},
      {id:"dsl14",year:776,era:"大历十一年",place:"fuzhou_jx",title:"出为抚州刺史",hist:"叔伦出为抚州刺史，居官有惠政。",src:"《新唐书·戴叔伦传》",work:null,motifs:[],moods:[],conf:"B",refs:["《新唐书·戴叔伦传》","傅璇琮《唐代诗人丛考》"],note:"抚州刺史史传明文，年份诸谱约举。"},
      {id:"dsl15",year:782,era:"建中三年",place:"changan",title:"秋夜与故人偶集客舍",hist:"叔伦在长安，秋夜与江南故人偶集客舍，赋诗纪之。",src:"《全唐诗》",work:{t:"江乡故人偶集客舍",y:782,text:"天秋月又满，城阙夜千重。还作江南会，翻疑梦里逢。",bg:"羁旅长安遇江南故人，喜而疑梦，写乱后重逢之慨。"},motifs:["jiaoyou"],moods:["changwang"],conf:"B",refs:["《全唐诗》","《唐才子传》"],note:"系年约举，姑系于入朝后。"},
      {id:"dsl16",year:788,era:"贞元四年",place:"rongzhou",title:"老病容州，卒前一年",hist:"叔伦老病容州，卒前一年犹视事府中，越明年卒，接 dsl03 卒年节点。",src:"《新唐书·戴叔伦传》",work:null,motifs:[],moods:["beichuang"],conf:"C",refs:["《新唐书·戴叔伦传》","《唐才子传》"],note:"卒前行迹史传阙略，待考；容州沿用既有批次落针。"}
    ]},
    { personId: "lunlun", events: [
      {id:"ll10",year:758,era:"乾元元年",place:"changan",title:"始应进士试，不第",hist:"纶始应进士举，试而未第，此后屡试不售。",src:"《唐才子传》",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["《唐才子传》","《新唐书·卢纶传》"],note:"屡试不第见诸传记，首试年份约举。"},
      {id:"ll11",year:764,era:"广德二年",place:"guozhou",title:"元载荐引，补阌乡尉",hist:"宰相元载取纶文以进，补阌乡尉。",src:"《新唐书·卢纶传》",work:null,motifs:[],moods:[],conf:"B",refs:["《新唐书·卢纶传》","《旧唐书·卢纶传》"],note:"阌乡故城在今河南灵宝境内，与虢州同城域，落针从近。"},
      {id:"ll12",year:765,era:"永泰元年",place:"jiangxia",title:"南游晚次鄂州",hist:"纶客游南下，晚次鄂州，作《晚次鄂州》纪行旅。",src:"《全唐诗》",work:{t:"晚次鄂州",y:765,text:"云开远见汉阳城，犹是孤帆一日程。估客昼眠知浪静，舟人夜语觉潮生。",bg:"乱后舟行江上，写漂泊羁旅之情，历来传诵。"},motifs:["luanli"],moods:["guji"],conf:"B",refs:["《全唐诗》","《唐才子传》"],note:"系年约举，或谓乱后南行时作。"},
      {id:"ll13",year:767,era:"大历二年",place:"changan",title:"与十才子齐名",hist:"纶与钱起、吉中孚、韩翃、司空曙、李端辈皆以诗齐名，号大历十才子。",src:"《新唐书·卢纶传》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《新唐书·卢纶传》","《唐诗纪事》"],note:"并称系史传明文而年份推断。"},
      {id:"ll14",year:770,era:"大历五年",place:"hedong",title:"客中送李端",hist:"纶与李端别，作五律相送，情深辞苦。",src:"《全唐诗》",work:{t:"送李端",y:770,text:"故关衰草遍，离别自堪悲。路出寒云外，人归暮雪时。",bg:"乱后送别之作，寒云暮雪，倍见离情。"},motifs:["songbie"],moods:["beichuang"],conf:"B",refs:["《全唐诗》","《唐才子传》"],note:"作地系年皆约举，姑系于乡关附近。"},
      {id:"ll15",year:785,era:"贞元元年",place:"puzhou",title:"入浑瑊河中幕府",hist:"浑瑊出镇河中，辟纶入幕为判官，累迁检校户部郎中。",src:"《旧唐书·卢纶传》",work:null,motifs:["biansai"],moods:["kuangda"],conf:"B",refs:["《旧唐书·卢纶传》","《新唐书·卢纶传》"],note:"入幕年份从诸谱；军幕边情与 ll02 塞下曲相呼应。"},
      {id:"ll16",year:798,era:"贞元十四年",place:"changan",title:"老病长安，卒前一年",hist:"纶老病居长安，卒前一年犹与文士往还，越明年卒，接 ll03 卒年节点。",src:"《旧唐书·卢纶传》",work:null,motifs:[],moods:["beichuang"],conf:"C",refs:["《旧唐书·卢纶传》","《唐才子传》"],note:"卒前行迹史传阙略，待考。"}
    ]},
    { personId: "mengjiao", events: [
      {id:"mj10",year:776,era:"大历十一年",place:"songshan",title:"少隐嵩山，自称处士",hist:"郊少时隐居嵩山，自称处士，苦吟自励。",src:"《唐才子传》",work:null,motifs:["guiyin"],moods:[],conf:"B",refs:["《唐才子传》","《孟东野诗集》"],note:"隐嵩山见诸传记，系年约举。"},
      {id:"mj11",year:792,era:"贞元八年",place:"changan",title:"初应进士试，不第",hist:"郊初赴长安应进士试，不第。",src:"孟郊年谱",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["孟郊年谱","《唐才子传》"],note:"两度落第见诸谱，首败年份约举。"},
      {id:"mj12",year:793,era:"贞元九年",place:"changan",title:"再试再黜，赋《再下第》",hist:"郊再应进士试，复不第，赋《再下第》自伤。",src:"《孟东野诗集》",work:{t:"再下第",y:793,text:"一夕九起嗟，梦短不到家。两度长安陌，空将泪见花。",bg:"两度落第之痛，语直而恸，与及第后《登科后》恰成对照。"},motifs:[],moods:["beichuang"],conf:"B",refs:["《孟东野诗集》","孟郊年谱"],note:"贞元九年再下第，从通行年谱。"},
      {id:"mj13",year:794,era:"贞元十年",place:"luoyang",title:"北游洛下，与韩愈订交",hist:"郊落第后北游洛下，与韩愈订交，倡和往还。",src:"孟郊年谱",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["孟郊年谱","韩愈年谱"],note:"订交年份据韩孟交游谱推断，韩孟并称由此起。"},
      {id:"mj14",year:800,era:"贞元十六年",place:"liyang",title:"调授溧阳尉，迎母之任",hist:"郊调授溧阳尉，迎母之任；性迂于吏事，多以吟咏废务。",src:"《唐才子传》",work:null,motifs:[],moods:[],conf:"B",refs:["《唐才子传》","《新唐书·孟郊传》"],note:"授尉年份或作贞元十七年，从通行年谱；《游子吟》自注迎母溧上即此时。"},
      {id:"mj15",year:806,era:"元和元年",place:"luoyang",title:"为河南水陆运从事，试协律郎",hist:"郊为河南水陆转运从事，试协律郎，定居洛下。",src:"《旧唐书·孟郊传》",work:null,motifs:[],moods:[],conf:"B",refs:["《旧唐书·孟郊传》","孟郊年谱"],note:"任职系年从诸谱。"},
      {id:"mj16",year:813,era:"元和八年",place:"luoyang",title:"贫病寓洛，卒前一年",hist:"郊贫病寓洛，卒前一年犹吟咏不辍，越明年卒，接 mj03 卒年节点。",src:"孟郊年谱",work:null,motifs:[],moods:["beichuang"],conf:"C",refs:["《旧唐书·孟郊传》","孟郊年谱"],note:"卒前行迹史传阙略，待考。"}
    ]},
    { personId: "zhangji2", events: [
      {id:"zj210",year:791,era:"贞元七年",place:"hezhou_anhui",title:"少贫苦学于和州",hist:"籍少贫，折节读书，于和州故里苦学有成。",src:"《唐才子传》卷五",work:null,motifs:[],moods:["guji"],conf:"C",refs:["《唐才子传》卷五"],note:"早年行迹系年从生年推定，待考。"},
      {id:"zj211",year:796,era:"贞元十二年",place:"bianzhou",title:"北游汴州，从韩愈学",hist:"贞元中董晋镇汴，韩愈居幕，籍北游汴州，从愈学文。",src:"韩愈诗《此日足可惜》",work:null,motifs:["jiaoyou"],moods:["tuotuo"],conf:"B",refs:["《韩昌黎诗系年集释》","《登科记考》"],note:"韩愈辟籍于汴，事具韩集及诸年谱。"},
      {id:"zj212",year:799,era:"贞元十五年",place:"xuzhou_gu",title:"避汴州兵乱，移居徐州",hist:"宣武军乱，杀陆长源，籍南去，移家徐州。",src:"韩愈诗《此日足可惜》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《韩昌黎诗系年集释》","张籍年谱"],note:"贞元十五年二月汴州兵乱，籍乱后移居徐州。"},
      {id:"zj213",year:806,era:"元和元年",place:"changan",title:"调补太常寺太祝",hist:"登第后积年不调，元和初始补太常寺太祝。",src:"《新唐书·张籍传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《新唐书·张籍传》","《登科记考》"],note:"两《唐书》本传叙太祝一职，系年据诸谱。"},
      {id:"zj214",year:815,era:"元和十年",place:"changan",title:"患目疾，人称穷瞎张太祝",hist:"籍在太祝任久，目疾几废，时人号穷瞎张太祝。",src:"白居易赠籍诸诗",work:null,motifs:[],moods:["guji"],conf:"B",refs:["白居易《读张籍古乐府》","张籍年谱"],note:"目疾确有其事，系年推定，待考。"},
      {id:"zj215",year:821,era:"长庆元年",place:"changan",title:"韩愈荐为国子博士",hist:"愈为国子祭酒，荐籍代己为国子博士。",src:"《新唐书·张籍传》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《新唐书·张籍传》","《韩昌黎文集》"],note:"史传明文，系年据韩愈官历。"},
      {id:"zj216",year:828,era:"大和二年",place:"changan",title:"转水部员外郎，世称张水部",hist:"历国子博士，累迁水部员外郎，世称张水部。",src:"《唐诗纪事》卷四十一",work:{t:"酬朱庆余",y:826,text:"越女新妆出镜心，自知明艳更沉吟。齐纨未足时人贵，一曲菱歌敌万金。",bg:"朱庆余应试投卷，籍以此酬之；作年约宝历间，暂系于此。"},motifs:[],moods:["tuotuo"],conf:"B",refs:["《唐诗纪事》","张籍年谱"],note:"水部迁转据诸谱推定，卒前终国子司业。"}
    ]},
    { personId: "wangjian", events: [
      {id:"wjiang10",year:789,era:"贞元五年",place:"youzhou",title:"从军塞上，历幽蓟间",hist:"建少游侠，北走幽蓟，从军塞上凡十余年。",src:"《王建诗集》",work:null,motifs:["biansai"],moods:["kuangda"],conf:"B",refs:["《王建诗集》","王建年谱"],note:"从军行迹据其自述诗与年谱，系年约数。"},
      {id:"wjiang14",year:812,era:"元和七年",place:"changan",title:"为昭应县丞",hist:"元和中入京兆为昭应县丞，官舍萧条，以诗自遣。",src:"王建诗《昭应官舍》",work:null,motifs:[],moods:["guji"],conf:"B",refs:["《王建诗集》","王建年谱"],note:"昭应丞据集内诗题，系年据诸谱。"},
      {id:"wjiang11",year:816,era:"元和十一年",place:"weinan",title:"调渭南尉",hist:"建调渭南尉，亲历田家疾苦，乐府益工。",src:"王建年谱",work:{t:"雨过山村",y:816,text:"雨里鸡鸣一两家，竹溪村路板桥斜。妇姑相唤浴蚕去，闲着中庭栀子花。",bg:"写田家风情，作年不可考，暂系于渭南任内。"},motifs:[],moods:["tuotuo"],conf:"B",refs:["《王建诗集》","王建年谱"],note:"昭应、渭南先后据诸谱，元和任满有异说。"},
      {id:"wjiang12",year:823,era:"长庆三年",place:"changan",title:"与张籍唱和，世称张王乐府",hist:"建与张籍友善，俱工乐府，并称张王乐府。",src:"《唐诗纪事》卷四十四",work:{t:"十五夜望月寄杜郎中",y:823,text:"中庭地白树栖鸦，冷露无声湿桂花。今夜月明人尽望，不知秋思落谁家。",bg:"寄杜郎中之作，作年不可考，暂系于此。"},motifs:["jiaoyou"],moods:["tuotuo"],conf:"B",refs:["《唐诗纪事》","《王司马集》"],note:"张王并称起于时人，年份据两人在京时段推定。"},
      {id:"wjiang13",year:828,era:"大和二年",place:"shanzhou",title:"出为陕州司马",hist:"太和中出为陕州司马，世称王司马。",src:"《全唐诗》小传",work:null,motifs:["bianzhe"],moods:["changwang"],conf:"B",refs:["《全唐诗》","王建年谱"],note:"出刺司马系年诸谱略异，取常见一说。"},
      {id:"wjiang15",year:833,era:"大和七年",place:"guangzhou_hn",title:"出刺光州",hist:"志乘载建晚岁出刺光州，治汝阴之东。",src:"地方志乘",work:null,motifs:[],moods:["tuotuo"],conf:"C",refs:["《光州志》"],note:"刺史光州仅见志乘，系年待考。"},
      {id:"wjiang16",year:835,era:"大和九年",place:"guangzhou_hn",title:"晚岁刺光州，卒前犹以诗名",hist:"建老于光州郡斋，卒前诗名满天下，宫词尤盛。",src:"地方志乘",work:null,motifs:[],moods:["guji"],conf:"C",refs:["《光州志》","《王司马集》"],note:"卒年行迹仅志乘可稽，待考。"}
    ]},
    { personId: "lishen", events: [
      {id:"ls10",year:790,era:"贞元六年",place:"huishan",title:"幼孤，读书惠山",hist:"绅幼孤，母卢氏教之读书，尝读书于惠山寺。",src:"《旧唐书·李绅传》",work:null,motifs:["guiyin"],moods:["guji"],conf:"B",refs:["《旧唐书·李绅传》","《云溪友议》"],note:"幼孤失怙史传明文，系年从生年推定。"},
      {id:"ls11",year:805,era:"永贞元年",place:"changan",title:"与元稹订交",hist:"绅游长安，与元稹订交，唱和甚密，后并称元和体。",src:"元稹《莺莺传》",work:null,motifs:["jiaoyou"],moods:["tuotuo"],conf:"B",refs:["元稹《莺莺传》","《旧唐书·李绅传》"],note:"绅尝作《莺莺歌》配稹传，订交约在元和初，系年推定。"},
      {id:"ls12",year:819,era:"元和十四年",place:"changan",title:"入翰林，与李德裕元稹号三俊",hist:"绅擢翰林学士，与李德裕、元稹同在禁署，时号三俊。",src:"《旧唐书·李绅传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《旧唐书·李绅传》","《翰林学士壁记》"],note:"入翰林系年据《翰林学士壁记》。"},
      {id:"ls13",year:822,era:"长庆二年",place:"duanzhou",title:"坐李逢吉之构，贬端州司马",hist:"逢吉构绅于穆宗，绅贬端州司马，道南中几殆。",src:"《旧唐书·李绅传》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"A",refs:["《旧唐书·李绅传》","《资治通鉴》卷二百四十二"],note:"长庆二年政争史有明文。"},
      {id:"ls14",year:825,era:"宝历元年",place:"jiangzhou",title:"量移江州长史",hist:"敬宗即位，逢吉辈败，绅量移江州长史。",src:"《旧唐书·李绅传》",work:null,motifs:[],moods:["tuotuo"],conf:"B",refs:["《旧唐书·李绅传》","李绅年谱"],note:"量移次第据本传，系年约数。"},
      {id:"ls15",year:831,era:"大和五年",place:"chuzhou",title:"出为滁州刺史",hist:"绅出为滁州刺史，兴利除弊，民甚便之。",src:"《旧唐书·李绅传》",work:null,motifs:[],moods:["tuotuo"],conf:"C",refs:["《旧唐书·李绅传》","李绅年谱"],note:"滁、寿先后系年诸谱有异，待考。"},
      {id:"ls16",year:841,era:"会昌元年",place:"changan",title:"拜相，进尚书右仆射",hist:"会昌初绅拜相，进尚书右仆射门下侍郎，封赵郡公。",src:"《旧唐书·李绅传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《旧唐书·武宗纪》","《旧唐书·李绅传》"],note:"会昌元年拜相，史有明文。"}
    ]},
    { personId: "xuetao", events: [
      {id:"xt10",year:786,era:"贞元二年",place:"chengdu",title:"父卒家贫，入乐籍",hist:"涛父郧宦蜀，卒后家贫，涛遂入乐籍，工诗善书。",src:"《唐才子传》卷六",work:null,motifs:["guji"],moods:["beichuang"],conf:"C",refs:["《唐才子传》卷六"],note:"入乐籍年份不可考，系年推定，待考。"},
      {id:"xt11",year:793,era:"贞元九年",place:"chengdu",title:"应韦皋召，赋诗幕府",hist:"韦皋镇蜀，召涛侍酒赋诗，涛以校书之才见知于幕府。",src:"《唐才子传》卷六",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《唐才子传》","《全唐诗》"],note:"韦皋贞元元年后镇蜀，召见约在其初年，系年约数。"},
      {id:"xt12",year:800,era:"贞元十六年",place:"chengdu",title:"幕府拟奏校书，人称女校书",hist:"皋拟奏涛为校书郎，格于旧例未行，时人呼为女校书。",src:"《唐诗纪事》卷七十九",work:null,motifs:[],moods:["tuotuo"],conf:"B",refs:["《唐诗纪事》","《全唐诗》"],note:"奏校书事见诸记载，年份约数，称谓从女校书。"},
      {id:"xt13",year:803,era:"贞元十九年",place:"songzhou",title:"罚赴松州边",hist:"涛以事忤皋，罚赴松州边，作诗自陈，旋得召还。",src:"薛涛诗《罚赴边上韦相公》",work:null,motifs:["bianzhe"],moods:["beichuang"],conf:"C",refs:["《全唐诗》"],note:"罚边缘由与系年皆待考。"},
      {id:"xt14",year:809,era:"元和四年",place:"zizhou",title:"元稹使东川，与涛唱和",hist:"元稹以监察御史使东川，与涛诗简往还，唱和传诵。",src:"元稹《使东川》诸作",work:null,motifs:["jiaoyou"],moods:["changwang"],conf:"C",refs:["元稹年谱","《全唐诗》"],note:"元薛交往系年学界有异说，待考。"},
      {id:"xt15",year:813,era:"元和八年",place:"chengdu",title:"移居碧鸡坊，筑吟诗楼",hist:"涛晚岁居碧鸡坊，创吟诗楼，偃息其上，女诗人之名益著。",src:"《唐才子传》卷六",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《唐才子传》卷六"],note:"筑楼事见唐才子传，系年约数。"},
      {id:"xt16",year:830,era:"大和四年",place:"chengdu",title:"裒平生诗为锦江集",hist:"涛诗名动蜀，裒平生所作五卷，号锦江集。",src:"《唐才子传》卷六",work:{t:"春望词",y:830,text:"花开不同赏，花落不同悲。欲问相思处，花开花落时。",bg:"春望词其一，作年不可考，暂系晚年。"},motifs:[],moods:["guji"],conf:"B",refs:["《唐才子传》卷六","《全唐诗》"],note:"锦江集五卷见唐才子传著录，今佚，系年待考。"}
    ]},
    { personId: "jiaodao", events: [
      {id:"jd10",year:802,era:"贞元十八年",place:"luoyang",title:"为僧，法名无本",hist:"岛初为浮屠，名无本，居东都洛下，吟咏自苦。",src:"《新唐书·贾岛传》",work:null,motifs:["guiyin"],moods:["guji"],conf:"B",refs:["《新唐书·贾岛传》","《长江集》"],note:"为僧事史传明文，早年系年推定。"},
      {id:"jd11",year:812,era:"元和七年",place:"luoyang",title:"韩愈教为文，去浮屠举进士",hist:"岛来东都，韩愈教其为文，去浮屠服，举进士。",src:"《新唐书·贾岛传》",work:null,motifs:["jiaoyou"],moods:["tuotuo"],conf:"B",refs:["《新唐书·贾岛传》","《韩昌黎诗系年集释》"],note:"还俗从学事明文，系年据韩愈官东都时段推定。"},
      {id:"jd12",year:816,era:"元和十一年",place:"changan",title:"屡试不第，苦吟自伤",hist:"岛举进士久不第，苦吟锻字，穷愁自见。",src:"《唐诗纪事》卷四十",work:{t:"寻隐者不遇",y:816,text:"松下问童子，言师采药去。只在此山中，云深不知处。",bg:"寻隐者不遇作年不可考，暂系于此。"},motifs:["guji"],moods:["guji"],conf:"B",refs:["《唐诗纪事》","《长江集》"],note:"不第确有其事，屡试年份取约数。"},
      {id:"jd13",year:837,era:"开成二年",place:"changan",title:"坐飞谤，责授长江主簿",hist:"文宗时岛坐飞谤，责授遂州长江县主簿。",src:"《新唐书·贾岛传》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"B",refs:["《新唐书·贾岛传》","贾岛年谱"],note:"贬授事史传明文，系年据诸谱。"},
      {id:"jd14",year:838,era:"开成三年",place:"changjiangxian",title:"赴长江主簿任",hist:"岛南赴长江县主簿任，穷僻之邑，犹日事吟哦。",src:"贾岛年谱",work:null,motifs:["bianzhe"],moods:["guji"],conf:"B",refs:["贾岛年谱","《长江集》"],note:"赴任期年据诸谱，集内多长江纪行诗。"},
      {id:"jd15",year:841,era:"会昌元年",place:"puzhou_shu",title:"秩满，迁普州司仓参军",hist:"长江秩满，岛迁普州司仓参军，老于下僚。",src:"贾岛年谱",work:null,motifs:[],moods:["tuotuo"],conf:"B",refs:["贾岛年谱","《唐诗纪事》"],note:"迁普州据诸谱，系年约数。"},
      {id:"jd16",year:842,era:"会昌二年",place:"puzhou_shu",title:"普州任上苦吟不辍，裒为长江集",hist:"岛在普州吟诵不辍，裒平生诗为长江集，卒前一岁犹自订正。",src:"《长江集》",work:null,motifs:[],moods:["guji"],conf:"B",refs:["《长江集》","《唐诗纪事》"],note:"卒年卒地另有专节点，此补卒前行迹。"}
    ]}
  ]
});
