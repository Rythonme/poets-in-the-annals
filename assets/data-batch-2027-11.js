// 2027-11 批次：后 60 人补齐 · 第五批（宋末金元—明前期 10 人，每人补 7 节点至 10 节点）
window.DATA_BATCHES = window.DATA_BATCHES || [];
window.DATA_BATCHES.push({
  label: "2027-11",
  places: {
    zhushan:{ancient:"常州宜兴竹山",modern:"江苏无锡宜兴市",regime:"元·江浙行省常州路",latlng:[31.36,119.82],confidence:"B",note:"蒋捷宋亡后隐居自号竹山处。"},
    wujiang:{ancient:"平江路吴江州",modern:"江苏苏州吴江区",regime:"元·江浙行省平江路",latlng:[31.16,120.63],confidence:"B",note:"蒋捷舟过吴江作一剪梅之地。"},
    qiantang:{ancient:"杭州路钱塘",modern:"浙江杭州",regime:"元·江浙行省杭州路",latlng:[30.27,120.15],confidence:"A",note:"元改临安府为杭州路，汪元量、张可久晚年居地。"},
    taiyuan_jin:{ancient:"太原府",modern:"山西太原",regime:"金·河东北路太原府",latlng:[37.87,112.55],confidence:"B",note:"并州即太原，雁丘词自序赴试并州。"},
    dengfeng:{ancient:"河南府登封",modern:"河南登封",regime:"金·南京路河南府",latlng:[34.45,113.04],confidence:"B",note:"贞祐南渡后元好问侨居嵩山之下。"},
    bianjing_jin:{ancient:"南京开封府",modern:"河南开封",regime:"金·南京路开封府",latlng:[34.80,114.31],confidence:"A",note:"金贞祐南迁后都此，与宋东京同城。"},
    liaocheng:{ancient:"东昌路聊城",modern:"山东聊城",regime:"蒙古·东昌路聊城县",latlng:[36.45,115.99],confidence:"B",note:"元好问金亡后羁管地，居此数年。"},
    wuxing:{ancient:"湖州路吴兴",modern:"浙江湖州",regime:"元·江浙行省湖州路",latlng:[30.89,120.09],confidence:"A",note:"元改湖州为湖州路，赵孟頫故里。"},
    jiangzhe:{ancient:"江浙等处行中书省",modern:"浙江杭州",regime:"元·江浙行省",latlng:[30.27,120.15],confidence:"A",note:"行省治所杭州，马致远宦游地。"},
    zhenjiang_yuan:{ancient:"镇江路丹徒",modern:"江苏镇江",regime:"元·江浙行省镇江路",latlng:[32.19,119.43],confidence:"B",note:"萨都剌首任官地。"},
    jinling_yuan:{ancient:"集庆路",modern:"江苏南京",regime:"元·江浙行省集庆路",latlng:[32.06,118.80],confidence:"A",note:"元天历二年改建康府为集庆路，萨都剌怀古词作于此。"},
    kunshan_yuan:{ancient:"昆山州",modern:"江苏苏州昆山",regime:"元·江浙行省昆山州",latlng:[31.39,120.98],confidence:"B",note:"张可久晚年为幕僚处。"},
    pingjiang:{ancient:"平江路",modern:"江苏苏州",regime:"元·江浙行省平江路",latlng:[31.30,120.58],confidence:"A",note:"元末张士诚据吴亦治此，高启故里。"},
    suzhou_fu:{ancient:"苏州府",modern:"江苏苏州",regime:"明·南直隶苏州府",latlng:[31.30,120.58],confidence:"A",note:"明初魏观任苏州知府，上梁文案发生地。"},
    yingtian:{ancient:"京师应天府",modern:"江苏南京",regime:"明·京师应天府",latlng:[32.06,118.80],confidence:"A",note:"明初都城应天府；汤显祖官南京时为留都，仍称应天府。"},
    shuntian:{ancient:"京师顺天府",modern:"北京",regime:"明·京师顺天府",latlng:[39.92,116.40],confidence:"A",note:"明成祖迁都后之京师，杨慎状元及第、汤显祖会试皆在此。"},
    yongchang:{ancient:"永昌卫",modern:"云南保山",regime:"明·云南布政司永昌卫",latlng:[25.11,99.16],confidence:"B",note:"杨慎大礼议后谪戍地。"},
    xindu_ming:{ancient:"成都府新都县",modern:"四川成都新都区",regime:"明·四川布政司成都府",latlng:[30.82,104.16],confidence:"A",note:"杨慎故里，父杨廷和葬此。"},
    xuwen:{ancient:"徐闻县",modern:"广东湛江徐闻县",regime:"明·广东布政司雷州府",latlng:[20.34,110.17],confidence:"B",note:"汤显祖贬徐闻典史任所。"},
    suichang:{ancient:"遂昌县",modern:"浙江丽水遂昌县",regime:"明·浙江布政司处州府",latlng:[28.59,119.28],confidence:"B",note:"汤显祖任遂昌知县五年。"}
  },
  patches: [
    { personId: "jiangjie", events: [
      {id:"jj10",year:1264,era:"景定五年",place:"changzhou",title:"少年负才，读书宜兴",hist:"蒋捷少负才名，读书宜兴故里，工于长短句。",src:"《竹山词》诸家序跋",work:null,motifs:[],moods:[],conf:"C",refs:["《竹山词》","诸家年谱"],note:"少年事迹系年从生年推算，待考。"},
      {id:"jj11",year:1274,era:"咸淳十年",place:"linan",title:"登咸淳十年进士第",hist:"捷登咸淳十年进士第，后以词中樱桃句人称樱桃进士。",src:"《全宋词》小传",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《全宋词》","唐圭璋《宋词四考》"],note:"樱桃进士之称源自其《一剪梅》樱桃句，为后人追称。"},
      {id:"jj12",year:1276,era:"德祐二年",place:"linan",title:"临安陷落，流离吴中",hist:"元军入临安，捷离京流寓吴中，自此再未出仕。",src:"《竹山词》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《竹山词》","《全宋词》"],note:"德祐二年临安陷落史明文，捷行迹据词作推考。"},
      {id:"jj13",year:1281,era:"至元十八年",place:"wujiang",title:"舟过吴江，作一剪梅",hist:"漂泊吴江，舟中作《一剪梅》，写客愁与流光之叹。",src:"《竹山词》",work:{t:"一剪梅·舟过吴江",y:1281,text:"一片春愁待酒浇。江上舟摇，楼上帘招。秋娘渡与泰娘桥，风又飘飘，雨又萧萧。何日归家洗客袍？银字笙调，心字香烧。流光容易把人抛，红了樱桃，绿了芭蕉。",bg:"舟过吴江写羁旅春愁，红了樱桃绿了芭蕉为传诵名句。"},motifs:["luanli"],moods:["changwang","guji"],conf:"C",refs:["《竹山词》","《全宋词》"],note:"作年学界推定宋亡后漂泊吴江时，待考。"},
      {id:"jj14",year:1297,era:"大德元年",place:"zhushan",title:"隐居竹山，自号竹山",hist:"隐居宜兴竹山，自号竹山，教授乡里，不仕元朝。",src:"《竹山词》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《竹山词》","诸家词人传记"],note:"隐居竹山为通说，系年推定，与 jj02 听雨节点相衔接。"},
      {id:"jj15",year:1305,era:"大德九年",place:"zhushan",title:"竹山词行世，并称宋末四大家",hist:"《竹山词》传世，与周密、王沂孙、张炎并称宋末四大家。",src:"《竹山词》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《竹山词》","《全宋词》"],note:"结集行世年无确载，系年推定。"},
      {id:"jj16",year:1308,era:"至大元年",place:"zhushan",title:"卒前行迹，遗民以终",hist:"晚岁隐居著词以终，入元不仕，以遗民节操为世所重。",src:"《竹山词》",work:null,motifs:["guiyin"],moods:[],conf:"B",refs:["《竹山词》","诸家词人传记"],note:"与 jj03 卒年节点相衔接，系年概括推定。"}
    ]},
    { personId: "wangyuanliang", events: [
      {id:"wyl10",year:1269,era:"咸淳五年",place:"hangzhou",title:"以善琴入侍宫掖",hist:"以善琴出入宫掖，侍奉谢太后，为宫廷琴师。",src:"《湖山类稿》",work:null,motifs:[],moods:[],conf:"C",refs:["《水云集》","《湖山类稿》"],note:"入宫年无确载，据仕历通例推系，待考。"},
      {id:"wyl11",year:1276,era:"德祐二年",place:"linan",title:"随三宫北迁，舟中作湖州歌",hist:"临安陷落，随谢太后与三宫北迁，沿途以诗纪亡国之痛。",src:"《水云集》",work:{t:"湖州歌（其六）",y:1276,text:"北望燕云不尽头，大江东去水悠悠。夕阳一片寒鸦外，目断东西四百州。",bg:"纪三宫北迁舟行所感，与醉歌同为诗史之作。"},motifs:["luanli","songbie"],moods:["beichuang"],conf:"B",refs:["《水云集》","《湖山类稿》"],note:"与 wyl02 随宋室被俘北上节点同年互补充。"},
      {id:"wyl12",year:1279,era:"至元十六年",place:"dadu",title:"狱中访文天祥",hist:"文天祥系狱大都，元量以遗民之谊入狱相访，以诗唱酬。",src:"《湖山类稿》",work:null,motifs:["jiaoyou"],moods:["beichuang"],conf:"B",refs:["《湖山类稿》","《文山先生全集》"],note:"系年据天祥系狱大都及二人交游考订。"},
      {id:"wyl13",year:1283,era:"至元二十年",place:"dadu",title:"文山就义，作歌招魂",hist:"文天祥就义柴市，元量作《浮丘道人招魂歌》哭之。",src:"《湖山类稿》",work:null,motifs:["daowang"],moods:["beichuang"],conf:"B",refs:["《湖山类稿》","《文山先生全集》"],note:"招魂歌存世，系年从就义年。"},
      {id:"wyl14",year:1288,era:"至元二十五年",place:"dadu",title:"乞为道士，南归得请",hist:"上书乞为黄冠，放归江南，遂南还钱塘。",src:"《湖山类稿》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《湖山类稿》","刘辰翁《湖山类稿序》"],note:"乞归年据诸家校考。"},
      {id:"wyl15",year:1290,era:"至元二十七年",place:"qiantang",title:"归隐钱塘，与遗民游湖山",hist:"南归后隐居钱塘湖山，与刘辰翁等故老遗民结社唱和。",src:"《湖山类稿》",work:null,motifs:["guiyin","jiaoyou"],moods:["guji"],conf:"B",refs:["《湖山类稿》","《水云集》"],note:"结社唱和据诸家考订，系年概括。"},
      {id:"wyl16",year:1297,era:"大德元年",place:"qiantang",title:"水云集湖山类稿行世",hist:"所撰《水云集》《湖山类稿》行世，以诗纪宋亡，时称诗史。",src:"《水云集》",work:null,motifs:[],moods:[],conf:"B",refs:["《水云集》","《湖山类稿》"],note:"结集行世年待考，系年推定。"}
    ]},
    { personId: "yuhaowen", events: [
      {id:"yhw10",year:1205,era:"泰和五年",place:"taiyuan_jin",title:"赴试并州，作雁丘词",hist:"赴试并州，道逢捕雁者，感雁殉情，为作雁丘词。",src:"《遗山乐府》词序",work:{t:"摸鱼儿·雁丘词",y:1205,text:"问世间，情是何物，直教生死相许。天南地北双飞客，老翅几回寒暑。",bg:"词前自序乙丑岁赴试并州事，咏殉情之雁，传诵千古。"},motifs:["daowang"],moods:["beichuang"],conf:"A",refs:["《遗山乐府》","《金史·元好问传》"],note:"词自序纪年，史明文。"},
      {id:"yhw11",year:1218,era:"兴定二年",place:"dengfeng",title:"南渡寓居嵩山，作论诗绝句",hist:"贞祐后避乱南渡，侨居登封嵩山之下，读书论诗。",src:"《遗山集》",work:{t:"论诗三十首（其四）",y:1218,text:"眼处心生句自神，暗中摸索总非真。画图临出秦川景，亲到长安有几人。",bg:"论诗绝句主张亲历真知，为文学批评名篇。"},motifs:[],moods:["guji"],conf:"C",refs:["《遗山集》","诸家年谱"],note:"论诗绝句系年有金末、金亡后诸说，取寓居嵩山一说，待考。"},
      {id:"yhw12",year:1221,era:"兴定五年",place:"bianjing_jin",title:"登进士第",hist:"登兴定五年进士第，为词坛所推重。",src:"《金史·元好问传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《金史·元好问传》"],note:"及第年史明文；史载其后因事被抑，未即授官。"},
      {id:"yhw13",year:1224,era:"正大元年",place:"bianjing_jin",title:"中博学宏词科，授国史院编修",hist:"中博学宏词科，授国史院编修，居南京汴京。",src:"《金史·元好问传》",work:null,motifs:[],moods:[],conf:"B",refs:["《金史·元好问传》","《遗山集》"],note:"宏词科在正大元年，史明文；入都居汴为金之南京。"},
      {id:"yhw14",year:1234,era:"天兴三年",place:"liaocheng",title:"金亡，羁管聊城",hist:"金亡，好问以金臣被羁管于聊城，志在存一代之史。",src:"《金史·元好问传》",work:null,motifs:["luanli"],moods:["beichuang"],conf:"A",refs:["《金史·元好问传》","《遗山集》"],note:"与 yhw02 汴京陷落节点相衔接；金亡年史明文。"},
      {id:"yhw15",year:1236,era:"元太宗八年",place:"liaocheng",title:"编中州集，以诗存史",hist:"辑金源诗人之作，编成《中州集》，以诗存史。",src:"《中州集》",work:null,motifs:[],moods:[],conf:"B",refs:["《中州集》","《金史·元好问传》"],note:"编成年据诸家校考，约在羁管期间。"},
      {id:"yhw16",year:1251,era:"元宪宗元年",place:"xinzhou",title:"筑野史亭，采金源故实",hist:"归秀容故里，筑野史亭，网罗金源君臣言行以备国史。",src:"《金史·元好问传》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《金史·元好问传》","《遗山集》"],note:"与 yhw03 卒年节点相衔接；时蒙古已据河朔，政区沿金旧称。"}
    ]},
    { personId: "zhaomengfu", events: [
      {id:"zmf10",year:1279,era:"至元十六年",place:"wuxing",title:"宋亡闲居故里",hist:"宋亡后闲居吴兴故里，潜心书画文史，声名渐起。",src:"《元史·赵孟頫传》",work:null,motifs:["guiyin"],moods:["guji"],conf:"B",refs:["《元史·赵孟頫传》","《松雪斋集》"],note:"系年从宋亡后居里通说。"},
      {id:"zmf11",year:1286,era:"至元二十三年",place:"wuxing",title:"程钜夫奉诏搜访，荐孟頫出仕",hist:"程钜夫奉诏搜访江南遗逸，以孟頫居首荐之，将赴京师。",src:"《元史·赵孟頫传》",work:null,motifs:[],moods:["changwang"],conf:"A",refs:["《元史·赵孟頫传》"],note:"荐举年史明文；以宋宗室出仕元朝，后世有贰臣之讥，亦有存续文脉、身不由己之说，学界评价并存，此从客观记事。"},
      {id:"zmf12",year:1287,era:"至元二十四年",place:"dadu",title:"至大都入见，授兵部郎中",hist:"至大都入见世祖，授兵部郎中，自此出仕元朝。",src:"《元史·赵孟頫传》",work:null,motifs:[],moods:[],conf:"A",refs:["《元史·赵孟頫传》"],note:"入见授官年史明文。"},
      {id:"zmf13",year:1295,era:"元贞元年",place:"wuxing",title:"南归，为周密作鹊华秋色图",hist:"乞归暂返吴兴，为友人周密作《鹊华秋色图》，写济南山水。",src:"《鹊华秋色图》题识",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"A",refs:["《鹊华秋色图》题识","《松雪斋集》"],note:"画卷题识纪年，明文。"},
      {id:"zmf14",year:1310,era:"至大三年",place:"dadu",title:"舟中题兰亭十三跋",hist:"奉召北上，舟中得独孤本兰亭序拓本，一路题跋。",src:"《兰亭十三跋》墨迹",work:{t:"兰亭十三跋（节录）",y:1310,text:"书法以用笔为上，而结字亦须用工。盖结字因时相传，用笔千古不易。",bg:"题跋论用笔结字之理，为书论名篇，墨迹后遭焚损。"},motifs:[],moods:[],conf:"B",refs:["《兰亭十三跋》墨迹","《松雪斋集》"],note:"至大三年北上史明文，题跋系年从舟行时间。"},
      {id:"zmf15",year:1316,era:"延祐三年",place:"dadu",title:"拜翰林学士承旨",hist:"进拜翰林学士承旨、荣禄大夫，世称赵承旨，荣际五朝。",src:"《元史·赵孟頫传》",work:null,motifs:[],moods:[],conf:"A",refs:["《元史·赵孟頫传》"],note:"拜承旨年史明文。"},
      {id:"zmf16",year:1319,era:"延祐六年",place:"wuxing",title:"护柩南还，暮年居吴",hist:"妻管道昇病卒，护柩南还吴兴，居里养病，书画益精。",src:"《元史·赵孟頫传》",work:null,motifs:["guiyin"],moods:["beichuang"],conf:"B",refs:["《元史·赵孟頫传》","《松雪斋集》"],note:"南还年史明文，与 zmf03 卒年节点相衔接。"}
    ]},
    { personId: "mazhiyuan", events: [
      {id:"mzy10",year:1275,era:"至元十二年",place:"dadu",title:"少慕功名，献诗上书",hist:"少时热衷功名，献诗上书，自言志在庙堂而不得志。",src:"《东篱乐府》",work:null,motifs:["zhuangyou"],moods:["changwang"],conf:"C",refs:["《东篱乐府》","诸家校订"],note:"据其散曲自述推考，系年待考。"},
      {id:"mzy11",year:1292,era:"至元二十九年",place:"jiangzhe",title:"出任江浙行省务官",hist:"出任江浙行省务官，宦游江南，与曲家文士相往来。",src:"《录鬼簿》",work:null,motifs:["zhuangyou"],moods:[],conf:"B",refs:["《录鬼簿》","贾仲明挽词"],note:"官职据贾仲明吊词，系年据仕历通例推系。"},
      {id:"mzy12",year:1297,era:"大德元年",place:"dadu",title:"与书会才人合撰黄粱梦",hist:"与李时中、花李郎、红字李二合撰《黄粱梦》杂剧，各折其一。",src:"《录鬼簿》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《录鬼簿》","《元曲选》"],note:"合撰事《录鬼簿》明文，系年约元贞大德间，地点从大都书会通说。"},
      {id:"mzy13",year:1305,era:"大德九年",place:"dadu",title:"作夜行船秋思",hist:"作《夜行船·秋思》诸曲，写百岁光阴如梦蝶之慨。",src:"《东篱乐府》",work:{t:"夜行船·秋思",y:1305,text:"百岁光阴如梦蝶，重回首往事堪嗟。今日春来，明朝花谢。急罚盏夜阑灯灭。",bg:"咏秋叹世，旷达中见苍凉，与天净沙同为散曲名篇。"},motifs:[],moods:["kuangda","changwang"],conf:"C",refs:["《东篱乐府》","《全元散曲》"],note:"作年学界推定，待考。"},
      {id:"mzy14",year:1310,era:"至大三年",place:"dadu",title:"汉宫秋行世",hist:"杂剧《破幽梦孤雁汉宫秋》行世，为元杂剧四大悲剧之一。",src:"《录鬼簿》",work:null,motifs:[],moods:[],conf:"B",refs:["《录鬼簿》","《元曲选》"],note:"剧存世明文，作年无确载，系年概括推定。"},
      {id:"mzy15",year:1314,era:"延祐元年",place:"dadu",title:"弃官归隐，自号东篱",hist:"弃官退隐，自号东篱，以神仙自况，专意散曲。",src:"《东篱乐府》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"C",refs:["《东篱乐府》","贾仲明挽词"],note:"归隐据散曲自述与吊词，系年地望待考。"},
      {id:"mzy16",year:1320,era:"延祐七年",place:"dadu",title:"卒前行迹",hist:"暮年居大都近郊，卒年有至治、泰定诸说，主数据从至治元年。",src:"《录鬼簿》",work:null,motifs:[],moods:["guji"],conf:"C",refs:["《录鬼簿》","诸家考订"],note:"与 mzy03 卒年节点互见，卒年异说待考。"}
    ]},
    { personId: "sadula", events: [
      {id:"sdl10",year:1300,era:"大德四年",place:"taiyuan",title:"早年家世，曾经商吴楚",hist:"色目人世居雁门，家道中落，早年曾经商往来吴楚。",src:"《雁门集》",work:null,motifs:["zhuangyou"],moods:[],conf:"C",refs:["《雁门集》","诸家年谱"],note:"从商据其自述诗推考，系年待考。"},
      {id:"sdl11",year:1327,era:"泰定四年",place:"dadu",title:"登进士第",hist:"登泰定四年进士第，释褐入仕。",src:"《雁门集》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《雁门集》","《元史》附"],note:"登第年主数据系至顺元年，学界另有泰定四年说，并存互见。"},
      {id:"sdl12",year:1329,era:"天历二年",place:"zhenjiang_yuan",title:"授镇江录事司达鲁花赤",hist:"授镇江录事司达鲁花赤，为官清正，有治绩。",src:"《至顺镇江志》",work:null,motifs:[],moods:[],conf:"B",refs:["《至顺镇江志》","《雁门集》"],note:"首任官职据志乘传记，系年从登第后推系。"},
      {id:"sdl13",year:1332,era:"至顺三年",place:"dadu",title:"入为翰林国史院应奉文字",hist:"入为翰林国史院应奉文字，居职京师。",src:"《雁门集》附传",work:null,motifs:[],moods:[],conf:"B",refs:["《雁门集》","诸家年谱"],note:"仕历据《雁门集》附传，系年推定。"},
      {id:"sdl14",year:1333,era:"元统元年",place:"jinling_yuan",title:"登石头城怀古，作诸词",hist:"宦游金陵，登石头城怀古，作《念奴娇》《满江红》诸阕。",src:"《雁门集》",work:{t:"念奴娇·登石头城",y:1333,text:"石头城上，望天低吴楚，眼空无物。指点六朝形胜地，惟有青山如壁。",bg:"登临怀古，写六朝兴废，豪放清丽兼擅。"},motifs:[],moods:["kuangda","guji"],conf:"B",refs:["《雁门集》","《元诗选》"],note:"作年推定于宦游江南时期。"},
      {id:"sdl15",year:1342,era:"至正二年",place:"jinling_yuan",title:"雁门集传世",hist:"所撰《雁门集》传世，诗风清丽豪放，为元代色目诗人之冠。",src:"《雁门集》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《雁门集》","《元诗选》"],note:"结集行世年无确载，系年推定。"},
      {id:"sdl16",year:1350,era:"至正十年",place:"jinling_yuan",title:"晚岁寓金陵，卒地异说",hist:"晚岁寓居金陵，卒地有金陵、杭州二说，卒年约至正十五年前後。",src:"《雁门集》",work:null,motifs:["guiyin"],moods:["guji"],conf:"C",refs:["《雁门集》","诸家年谱"],note:"卒地卒年异说并存，待考；与 sdl03 卒年节点互见。"}
    ]},
    { personId: "zhangkejiu", events: [
      {id:"zkj10",year:1302,era:"大德六年",place:"qiantang",title:"客游西湖，以曲鸣世",hist:"久客杭州，徜徉西湖，以散曲鸣于时。",src:"《小山乐府》",work:null,motifs:["zhuangyou"],moods:["changwang"],conf:"C",refs:["《小山乐府》","《录鬼簿》"],note:"早年行迹史料稀少，系年待考。"},
      {id:"zkj11",year:1312,era:"延祐元年",place:"qiantang",title:"与西湖曲家唱和",hist:"与西湖曲友文士唱和渐广，曲益清丽典雅。",src:"《小山乐府》",work:null,motifs:["jiaoyou"],moods:[],conf:"C",refs:["《小山乐府》","《录鬼簿》"],note:"交游据曲中题咏推考，系年待考。"},
      {id:"zkj12",year:1318,era:"延祐五年",place:"qiantang",title:"为路吏转首领官",hist:"以路吏转首领官，沉沦下僚，益专力于曲。",src:"《录鬼簿》",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["《录鬼簿》","《小山乐府》"],note:"官职《录鬼簿》明文，系年据仕历通例推系。"},
      {id:"zkj13",year:1330,era:"至顺元年",place:"qiantang",title:"作清江引秋怀",hist:"作《清江引·秋怀》，写羁旅思归之情。",src:"《小山乐府》",work:{t:"清江引·秋怀",y:1330,text:"西风信来家万里，问我归期未？雁啼红叶天，人醉黄花地，芭蕉雨声秋梦里。",bg:"写客中秋思，语淡情深，为小令名篇。"},motifs:["guiyin"],moods:["changwang","guji"],conf:"C",refs:["《小山乐府》","《全元散曲》"],note:"作年推定，待考。"},
      {id:"zkj14",year:1338,era:"后至元四年",place:"kunshan_yuan",title:"为昆山幕僚",hist:"为昆山幕僚，晚年仍奔波簿书之间，曲名愈重。",src:"《录鬼簿》",work:null,motifs:["bianzhe"],moods:[],conf:"B",refs:["《录鬼簿》","《小山乐府》"],note:"幕僚之职《录鬼簿》明文，系年据仕历推系。"},
      {id:"zkj15",year:1342,era:"至正二年",place:"qiantang",title:"今乐府盛行于世",hist:"所撰《今乐府》《苏堤渔唱》等曲集盛行于世，号词山曲海。",src:"《录鬼簿》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《录鬼簿》","《小山乐府》"],note:"曲集盛行《录鬼簿》明文，结集年无确载，系年推定。"},
      {id:"zkj16",year:1345,era:"至正五年",place:"qiantang",title:"卒前行迹，徜徉湖山",hist:"暮年犹徜徉湖山为曲，老而弥工，卒年诸说并存。",src:"《录鬼簿》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"C",refs:["《录鬼簿》","诸家考订"],note:"与 zkj03 卒年节点互见，卒年异说待考。"}
    ]},
    { personId: "gaoqi", events: [
      {id:"gq10",year:1353,era:"至正十三年",place:"pingjiang",title:"与吴中四杰以诗齐名",hist:"少有才名，与杨基、张羽、徐贲以诗齐名，号吴中四杰。",src:"《明史·高启传》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《明史·高启传》","《高太史集》"],note:"并称见明史文苑传，系年从少年时期推定。"},
      {id:"gq11",year:1358,era:"至正十八年",place:"pingjiang",title:"避聘隐居青丘",hist:"张士诚据吴，辟召不就，避居吴淞青丘，自号青丘子。",src:"《明史·高启传》",work:{t:"梅花九首（其一）",y:1358,text:"琼姿只合在瑶台，谁向江南处处栽。雪满山中高士卧，月明林下美人来。",bg:"咏梅名篇，雪满山中一联传诵后世；系年从青丘隐居时期一说。"},motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《明史·高启传》","《高太史集》"],note:"系年据诸家年谱。"},
      {id:"gq12",year:1361,era:"至正二十一年",place:"pingjiang",title:"与北郭十友结社唱和",hist:"与王行等北郭十友结社唱和，诗名播于吴中。",src:"《明史·高启传》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《明史·高启传》","诸家年谱"],note:"结社事见于时人记述，系年据诸家考订。"},
      {id:"gq13",year:1370,era:"洪武三年",place:"yingtian",title:"擢户部右侍郎，固辞放归",hist:"擢户部右侍郎，自陈年少不敢当，赐白金放归。",src:"《明史·高启传》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"A",refs:["《明史·高启传》"],note:"辞官年史明文。"},
      {id:"gq14",year:1372,era:"洪武五年",place:"suzhou_fu",title:"归居苏州，教授乡里",hist:"归居苏州，教授乡里，众体兼擅，时论推为明诗之冠。",src:"《明史·高启传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《明史·高启传》","《高太史集》"],note:"归居事迹史明文，系年从放归后推定。"},
      {id:"gq15",year:1373,era:"洪武六年",place:"suzhou_fu",title:"为魏观作府治上梁文",hist:"知府魏观改修府治，启为作上梁文，有龙蟠虎踞之语。",src:"《明史·高启传》",work:null,motifs:[],moods:[],conf:"B",refs:["《明史·高启传》"],note:"上梁文事发而致祸，事本传明文，系年从府治重建时。"},
      {id:"gq16",year:1374,era:"洪武七年",place:"yingtian",title:"魏观案发，腰斩于京师",hist:"魏观案发，启连坐腰斩于京师应天府，年三十九。",src:"《明史·高启传》",work:null,motifs:[],moods:["beichuang"],conf:"A",refs:["《明史·高启传》"],note:"与 gq03 案发节点同年互补充，史明文。"}
    ]},
    { personId: "yangshen", events: [
      {id:"yshen10",year:1511,era:"正德六年",place:"shuntian",title:"殿试第一，状元及第",hist:"殿试第一，状元及第，授翰林院修撰。",src:"《明史·杨慎传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《明史·杨慎传》"],note:"及第年史明文。"},
      {id:"yshen11",year:1521,era:"正德十六年",place:"shuntian",title:"世宗即位，充经筵讲官",hist:"武宗崩，世宗入立，慎充经筵讲官，预修武宗实录。",src:"《明史·杨慎传》",work:null,motifs:[],moods:[],conf:"B",refs:["《明史·杨慎传》"],note:"讲官实录事本传明文，系年从即位年。"},
      {id:"yshen12",year:1525,era:"嘉靖四年",place:"yongchang",title:"抵永昌卫戍所",hist:"杖创方愈，万里出关，抵永昌卫戍所安置。",src:"《明史·杨慎传》",work:null,motifs:["bianzhe"],moods:["beichuang"],conf:"B",refs:["《明史·杨慎传》","《升庵集》"],note:"谪戍在嘉靖三年，抵戍所系年据行役考订，与 yshen02 谪戍节点相衔接。"},
      {id:"yshen13",year:1529,era:"嘉靖八年",place:"xindu_ming",title:"父廷和卒，归新都营葬",hist:"父杨廷和卒，慎得归新都营葬，事毕即返戍所。",src:"《明史·杨廷和传》",work:null,motifs:["songbie"],moods:["beichuang"],conf:"B",refs:["《明史·杨廷和传》","《升庵集》"],note:"归葬据本传及年谱。"},
      {id:"yshen14",year:1535,era:"嘉靖十四年",place:"kunming",title:"谪滇著述，考据精博",hist:"谪滇永昌间往来昆明，著《丹铅录》诸书，考据精博。",src:"《升庵集》",work:null,motifs:[],moods:[],conf:"B",refs:["《升庵集》","《明史·杨慎传》"],note:"明史记诵之博、著作之富推慎为第一，系年概括。"},
      {id:"yshen15",year:1546,era:"嘉靖二十五年",place:"kunming",title:"与滇中文士讲学唱和",hist:"与李元阳等滇中文士讲学唱和，倡导滇中风雅。",src:"《升庵集》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《升庵集》","《明史·杨慎传》"],note:"交游据年谱与升庵集中题赠，系年概括。"},
      {id:"yshen16",year:1558,era:"嘉靖三十七年",place:"kunming",title:"老病滞滇，校书不辍",hist:"老病滞滇，犹校书著述不辍，逾年卒于戍所。",src:"《明史·杨慎传》",work:null,motifs:[],moods:["guji"],conf:"B",refs:["《明史·杨慎传》","《升庵集》"],note:"与 yshen03 卒年节点相衔接，系年概括。"}
    ]},
    { personId: "tangxianzu", events: [
      {id:"txz10",year:1570,era:"隆庆四年",place:"linchuan",title:"中江西乡试举人",hist:"中江西乡试举人，古文词名重一时。",src:"《明史·汤显祖传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《明史·汤显祖传》"],note:"中举年史明文。"},
      {id:"txz11",year:1580,era:"万历八年",place:"shuntian",title:"拒张居正结纳，会试落第",hist:"赴试会闱，拒权相张居正结纳之请，屡试不第。",src:"《明史·汤显祖传》",work:null,motifs:[],moods:["changwang"],conf:"B",refs:["《明史·汤显祖传》"],note:"延请事本传明文，系年一说万历五年、一说八年，取八年。"},
      {id:"txz12",year:1583,era:"万历十一年",place:"shuntian",title:"登进士第",hist:"张居正殁后，登万历十一年进士第。",src:"《明史·汤显祖传》",work:null,motifs:[],moods:["xinxi"],conf:"A",refs:["《明史·汤显祖传》"],note:"及第年史明文。"},
      {id:"txz13",year:1584,era:"万历十二年",place:"yingtian",title:"授南京太常寺博士",hist:"授南京太常寺博士，官闲地僻，得肆力于词曲。",src:"《明史·汤显祖传》",work:null,motifs:[],moods:[],conf:"B",refs:["《明史·汤显祖传》","《玉茗堂集》"],note:"授官年据本传与年谱。"},
      {id:"txz14",year:1591,era:"万历十九年",place:"yingtian",title:"上论辅臣科臣疏",hist:"上《论辅臣科臣疏》抨击时政，忤旨。",src:"《明史·汤显祖传》",work:null,motifs:[],moods:["fenmen"],conf:"A",refs:["《明史·汤显祖传》","《玉茗堂集》"],note:"上疏年史明文。"},
      {id:"txz15",year:1592,era:"万历二十年",place:"xuwen",title:"谪徐闻典史，创贵生书院",hist:"谪广东徐闻典史，倡贵生之说，创贵生书院。",src:"《明史·汤显祖传》",work:null,motifs:["bianzhe"],moods:["changwang"],conf:"B",refs:["《明史·汤显祖传》","《玉茗堂集》"],note:"贬谪年史明文，书院据地方记述。"},
      {id:"txz16",year:1593,era:"万历二十一年",place:"suichang",title:"量移遂昌知县",hist:"量移浙江遂昌知县，劝农兴教，政声籍籍。",src:"《明史·汤显祖传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《明史·汤显祖传》","《玉茗堂集》"],note:"调任年据本传与年谱。"}
    ]},
  ]
});
