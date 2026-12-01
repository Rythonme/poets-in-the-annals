// 2027-09 批次：后 60 人补齐 · 第三批（晚唐五代—北宋 10 人，每人补 7 节点至 10 节点）
// 鱼玄机、韦庄、林逋、张先、晏殊、梅尧臣、苏舜钦、曾巩、晏几道、苏辙。
// 韦庄历经黄巢之乱与仕前蜀，政区按当年实际政权注记；鱼玄机笞毙绿翘案据《唐才子传》及皇甫枚《三水小牍》。
window.DATA_BATCHES = window.DATA_BATCHES || [];
window.DATA_BATCHES.push({
  label: "2027-09",
  places: {
    xiangcheng:{ancient:"许州襄城县",modern:"河南许昌襄城县",regime:"宋·京西北路许州",latlng:[33.85,113.47],confidence:"B",note:"梅尧臣知襄城县，作《田家语》《汝坟贫女》。"},
    gushan:{ancient:"杭州孤山",modern:"浙江杭州西湖孤山",regime:"宋·两浙路杭州",latlng:[30.26,120.14],confidence:"A",note:"林逋结庐隐居处，梅妻鹤子之地，西湖孤山位置明确。"},
    canglangting:{ancient:"苏州沧浪亭",modern:"江苏苏州沧浪亭",regime:"宋·两浙路苏州",latlng:[31.30,120.62],confidence:"B",note:"苏舜钦以四万钱市孙氏废园所筑，今存，为苏州现存最古园林。"},
    taipingzhou:{ancient:"太平州",modern:"安徽马鞍山当涂县",regime:"宋·江南东路太平州",latlng:[31.56,118.50],confidence:"B",note:"曾巩及第后首任太平州司法参军；宋太平州治当涂，与唐宣州当涂同城而政区名异。"},
    fuzhou:{ancient:"福州闽县",modern:"福建福州",regime:"宋·福建路福州",latlng:[26.08,119.30],confidence:"B",note:"曾巩知福州，作《道山亭记》，道山亭在福州城内乌石山。"},
    yingchang:{ancient:"颍昌府",modern:"河南许昌",regime:"宋·京西北路颍昌府",latlng:[34.04,113.86],confidence:"B",note:"苏辙晚年退居颍昌，自号颍滨遗老；晏几道监许田镇亦在颍昌府境。"},
    junzhou:{ancient:"筠州",modern:"江西宜春高安市",regime:"宋·江南西路筠州",latlng:[28.42,115.38],confidence:"B",note:"苏辙坐乌台诗案牵连，贬监筠州盐酒税。"},
    yingtianfu:{ancient:"应天府（宋州）",modern:"河南商丘",regime:"宋·京东路应天府",latlng:[34.41,115.65],confidence:"B",note:"晏殊知应天府，延范仲淹教生徒，兴学自殊始。"},
    huanhuaxi:{ancient:"成都浣花溪杜甫草堂旧址",modern:"四川成都青羊区浣花溪",regime:"唐·剑南道西川（后为前蜀都城）",latlng:[30.66,104.04],confidence:"B",note:"韦庄寻得杜甫草堂旧址，结茅重居；天复间王建实际自立，907 年建前蜀以此为都。"}
  },
  patches: [
    { personId: "yuxuanji", events: [
      {id:"yxj10",year:854,era:"大中八年",place:"changan",title:"幼慧能诗，为温庭筠所知",hist:"玄机幼慧，喜读书属文，为温庭筠所知，从其游。",src:"《唐才子传》卷八",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《唐才子传》","鱼玄机年谱诸说"],note:"从温庭筠游为通行推定，系年从学界通行结论。"},
      {id:"yxj11",year:858,era:"大中十二年",place:"changan",title:"嫁补阙李亿为妾",hist:"玄机及笄，嫁补阙李亿为妾，情好甚笃。",src:"《唐才子传》卷八",work:null,motifs:["luanli"],moods:["xinxi"],conf:"B",refs:["《唐才子传》","鱼玄机年谱"],note:"李亿纳妾系年从通行推定。"},
      {id:"yxj12",year:862,era:"咸通三年",place:"changan",title:"为李亿妻所不容，被弃",hist:"为李亿妻裴氏所不容，遂见弃，遣居咸宜观侧。",src:"《唐才子传》卷八",work:{t:"赠邻女",y:865,text:"羞日遮罗袖，愁春懒起妆。易求无价宝，难得有心郎。",bg:"被弃后所作，怨愤之情溢于言表，为玄机传世名句。"},motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《唐才子传》","《全唐诗》"],note:"被弃与入道系年诸谱微异，此取通行一说；赠邻女作年约数。"},
      {id:"yxj13",year:863,era:"咸通四年",place:"changan",title:"入咸宜观为女冠",hist:"玄机遂入长安咸宜观为女冠，易服修道，而情思未泯。",src:"《唐才子传》卷八",work:null,motifs:["guiyin"],moods:["guji"],conf:"B",refs:["《唐才子传》","皇甫枚《三水小牍》"],note:"入道为史传明文，系年从通行推定。"},
      {id:"yxj14",year:865,era:"咸通六年",place:"changan",title:"女冠交游，诗名渐起",hist:"玄机居观中，与文士游宴酬唱，以诗名于时。",src:"皇甫枚《三水小牍》",work:null,motifs:["jiaoyou"],moods:["changwang"],conf:"B",refs:["《三水小牍》","《唐才子传》"],note:"三水小牍称其色既倾国、思乃入神，喜读书属文。"},
      {id:"yxj15",year:866,era:"咸通七年",place:"changan",title:"崇真观睹新及第题名",hist:"春日游崇真观，睹新及第进士题名，慨叹罗衣掩诗，空羡榜名。",src:"《全唐诗》卷八〇四",work:{t:"游崇真观南楼睹新及第题名处",y:866,text:"云峰满目放春晴，历历银钩指下生。自恨罗衣掩诗句，举头空羡榜中名。",bg:"女冠不得科名，自恨生为女儿身，为唐代女性意识之名篇。"},motifs:["zhuangyou"],moods:["fenmen"],conf:"B",refs:["《全唐诗》","《唐才子传》"],note:"观题名系年从通行推定，取咸通七年。"},
      {id:"yxj16",year:869,era:"咸通十年",place:"changan",title:"诗名动京师，交游无虚日",hist:"玄机诗名动京师，与诸文士游宴酬唱无虚日。",src:"《唐才子传》卷八",work:null,motifs:["jiaoyou"],moods:["kuangda"],conf:"C",refs:["《唐才子传》"],note:"卒前交游系年无考，待考；次年即有绿翘之祸。"}
    ]},
    { personId: "weizhuang", events: [
      {id:"wz10",year:866,era:"咸通七年",place:"changan",title:"少孤贫力学，屡困场屋",hist:"庄少孤贫，力学，才敏过人，屡试不第。",src:"《唐才子传》卷十",work:null,motifs:["zhuangyou"],moods:["changwang"],conf:"C",refs:["《唐才子传》"],note:"早年行迹系年从生年推算，待考。"},
      {id:"wz11",year:883,era:"中和三年",place:"changan",title:"逃出长安，秦妇吟成",hist:"庄陷围城中，既而逃出，乱后追述所见，作《秦妇吟》。",src:"《唐才子传》卷十",work:null,motifs:["luanli"],moods:["beichuang"],conf:"B",refs:["《唐才子传》","《浣花集》"],note:"诗全文见 wz02 节点，此处系逃难成诗之迹；内库烧为锦绣灰、天街踏尽公卿骨即出此篇。"},
      {id:"wz12",year:883,era:"中和三年",place:"changan",title:"进士及第",hist:"是年庄登进士第，时年四十八，人称秦妇吟秀才。",src:"《唐才子传》卷十",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《唐才子传》","韦庄年谱（夏承焘）"],note:"乱中贡举行放之地文献略，借长安示意。"},
      {id:"wz13",year:887,era:"光启三年",place:"jinling",title:"客游江南，作菩萨蛮",hist:"庄客游江南，感流离而思故国，作菩萨蛮诸阕。",src:"韦庄年谱（夏承焘）",work:{t:"菩萨蛮",y:887,text:"人人尽说江南好，游人只合江南老。春水碧于天，画船听雨眠。",bg:"乱后羁旅江南之作，语淡而情深，为花间清丽之宗。"},motifs:["luanli","zhuangyou"],moods:["changwang"],conf:"B",refs:["《浣花集》","韦庄年谱"],note:"江南之行与词作系年据夏谱推定。"},
      {id:"wz14",year:891,era:"大顺二年",place:"chengdu",title:"入蜀为王建掌书记",hist:"庄入蜀依西川节度使王建，掌书记，遂为建所倚重。",src:"《旧五代史·韦庄传》",work:null,motifs:[],moods:[],conf:"B",refs:["《旧五代史》","韦庄年谱"],note:"时西川尚奉唐正朔，政区仍唐制。"},
      {id:"wz15",year:902,era:"天复二年",place:"huanhuaxi",title:"寻得杜甫草堂旧址，结茅重居",hist:"庄居成都，寻得浣花溪杜甫草堂旧址，结茅重居，以寄慕焉。",src:"《浣花集》及诸谱",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《浣花集》","韦庄年谱"],note:"重结草堂事据年谱，系年或作天复元二年，取天复二年。"},
      {id:"wz16",year:907,era:"天复七年",place:"chengdu",title:"王建称帝建前蜀，庄拜相",hist:"王建称帝，国号蜀，以庄为左散骑常侍、判中书门下事，遂为前蜀宰相。",src:"《十国春秋·韦庄传》",work:null,motifs:["luanli"],moods:[],conf:"B",refs:["《十国春秋》","《蜀梼杌》"],note:"是年唐亡，蜀中犹纪天复七年；地点词典成都政区沿唐名，当年实为前蜀都城。"}
    ]},
    { personId: "linbu", events: [
      {id:"lbu10",year:984,era:"雍熙元年",place:"hangzhou",title:"少孤力学，恬淡好古",hist:"逋少孤，力学，恬淡好古，弗趋荣利。",src:"《宋史·林逋传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·林逋传》"],note:"少孤力学史传明文，系年从生年推算。"},
      {id:"lbu11",year:1002,era:"咸平五年",place:"hangzhou",title:"咏草词传唱，格高情远",hist:"逋咏草之词清丽高远，一时传唱。",src:"《林和靖诗集》附词",work:{t:"点绛唇",y:1002,text:"金谷年年，乱生春色谁为主。余花落处，满地和烟雨。",bg:"咏草而寄托遥深，与梅尧臣、欧阳修咏草之作并称，时人谓三家咏草各擅胜场。"},motifs:[],moods:["changwang"],conf:"B",refs:["《林和靖诗集》","诸家词话"],note:"作年约数，从归隐前后取。"},
      {id:"lbu12",year:1008,era:"大中祥符元年",place:"gushan",title:"结庐孤山，足不及城市",hist:"逋结庐西湖孤山，二十年足不及城市。",src:"《宋史·林逋传》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《宋史·林逋传》"],note:"与 lb02 隐居孤山节点互补充，此系足不及城市之迹。"},
      {id:"lbu13",year:1012,era:"大中祥符五年",place:"hangzhou",title:"真宗闻其名，赐粟帛",hist:"真宗闻其名，赐粟帛，诏长吏岁时劳问。",src:"《宋史·林逋传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·林逋传》"],note:"史传明文，赐劳系年从诸谱约推。"},
      {id:"lbu14",year:1019,era:"天禧三年",place:"hangzhou",title:"郡守造门，清谈终日",hist:"薛映、李及相继守杭州，每造其门，清谈终日而去。",src:"《宋史·林逋传》",work:null,motifs:["jiaoyou"],moods:["tuotuo"],conf:"B",refs:["《宋史·林逋传》"],note:"郡守造门史传明文，系年约数。"},
      {id:"lbu15",year:1021,era:"天禧五年",place:"gushan",title:"善行书，诗多奇句",hist:"逋善行书，喜为诗，其词澄浃峭特，多奇句。",src:"《宋史·林逋传》",work:null,motifs:[],moods:["tuotuo"],conf:"B",refs:["《宋史·林逋传》"],note:"系年约数。"},
      {id:"lbu16",year:1027,era:"天圣五年",place:"gushan",title:"自作寿堂，赋诗志之",hist:"逋晚年自作寿堂于庐侧，赋一绝以志之，明年卒。",src:"《林和靖诗集》",work:{t:"自作寿堂因书一绝以志之",y:1027,text:"湖上青山对结庐，坟前修竹亦萧疏。茂陵他日求遗草，犹喜曾无封禅书。",bg:"临终自志之诗，以司马相如遗草言封禅为反照，见其高节。"},motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《林和靖诗集》","《宋史·林逋传》"],note:"卒前行迹，系年推定，与 lb03 卒年节点相接。"}
    ]},
    { personId: "zhangxian", events: [
      {id:"zxian10",year:1044,era:"庆历四年",place:"jiaxing",title:"病眠嘉禾小倅，赋天仙子",hist:"先为嘉禾小倅，以病眠不赴府会，赋天仙子以遣怀。",src:"《张子野词》",work:{t:"天仙子",y:1044,text:"水调数声持酒听，午醉醒来愁未醒。送春春去几时回？临晚镜，伤流景，往事后期空记省。",bg:"自注时为嘉禾小倅，以病眠不赴府会；下阕沙上并禽池上暝，云破月来花弄影，为其三影名句之一。"},motifs:["bianzhe"],moods:["guji"],conf:"B",refs:["《张子野词》","夏承焘《张子野年谱》"],note:"任嘉禾判官系年据夏谱；词自注为嘉禾小倅，地点嘉兴确凿。"},
      {id:"zxian11",year:1053,era:"皇祐五年",place:"bianjing",title:"宋祁谑称云破月来郎中",hist:"宋祁奇其天仙子句，往见曰莫是云破月来花弄影郎中乎，先应曰莫不即足下红杏枝头春意闹尚书乎。",src:"宋人诗话（《苕溪渔隐丛话》所引）",work:null,motifs:["jiaoyou"],moods:["kuangda"],conf:"C",refs:["《苕溪渔隐丛话》"],note:"相谑之事传为佳话，系年无考，待考。"},
      {id:"zxian12",year:1058,era:"嘉祐三年",place:"bianjing",title:"欧阳修呼为桃杏嫁东风郎中",hist:"先作一丛花令，沉恨细思，不如桃杏，犹解嫁东风；欧阳修深爱之，呼为桃杏嫁东风郎中。",src:"宋人词话（《古今诗话》所引）",work:{t:"一丛花令",y:1058,text:"沉恨细思，不如桃杏，犹解嫁东风。",bg:"写闺怨而语意翻新，欧阳修读之激赏，欲见其人而不得，此传为词林佳话。"},motifs:["jiaoyou"],moods:["changwang"],conf:"C",refs:["《古今诗话》"],note:"欧阳修激赏事系年无考，待考；作年随事约系。"},
      {id:"zxian13",year:1066,era:"治平三年",place:"bianjing",title:"以尚书都官郎中致仕",hist:"先累迁至尚书都官郎中，年逾七十，致仕。",src:"夏承焘《张子野年谱》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"C",refs:["《张子野年谱》"],note:"致仕系年诸谱推断，待考；与 zxian03 卒年节点所称致仕官衔互证。"},
      {id:"zxian14",year:1072,era:"熙宁五年",place:"hangzhou",title:"与苏轼唱和西湖，年逾八十",hist:"轼倅杭州，与先唱和甚多，先年逾八十而诗笔不衰。",src:"苏轼诗集及年谱",work:null,motifs:["jiaoyou"],moods:["kuangda"],conf:"B",refs:["苏轼年谱","《张子野词》"],note:"苏张交游见于苏轼杭倅时期诸诗，系年取熙宁五年。"},
      {id:"zxian15",year:1069,era:"熙宁二年",place:"huzhou",title:"千秋岁抒怀，情难绝",hist:"先晚年填千秋岁，天不老，情难绝，传唱四方。",src:"《张子野词》",work:{t:"千秋岁",y:1069,text:"天不老，情难绝。心似双丝网，中有千千结。",bg:"写情坚不渝，语意峻峭，为子野词中骨力最健之作。"},motifs:[],moods:["changwang"],conf:"B",refs:["《张子野词》"],note:"作年约数。"},
      {id:"zxian16",year:1075,era:"熙宁八年",place:"huzhou",title:"乙卯吴兴寒食词",hist:"乙卯寒食，先在吴兴观民间竞渡踏青，作木兰花纪之。",src:"《张子野词》",work:{t:"木兰花·乙卯吴兴寒食",y:1075,text:"龙头舴艋吴儿竞，笋柱秋千游女并。芳洲拾翠暮忘归，秀野踏青来不定。",bg:"词题自系乙卯，纪吴兴寒食风俗，欢景如画，为纪年确凿之作。"},motifs:["zhuangyou"],moods:["xinxi"],conf:"A",refs:["《张子野词》"],note:"乙卯即熙宁八年，纪年明文，系年确凿。"}
    ]},
    { personId: "yanshu", events: [
      {id:"ys10",year:1008,era:"大中祥符元年",place:"bianjing",title:"直言家贫，不赴宴游",hist:"殊为馆职，真宗闻其不赴燕游，召问之，对曰非不乐燕游，直以贫无可为之具，帝益嘉其诚实。",src:"《宋史·晏殊传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·晏殊传》"],note:"史传明文，系年约数。"},
      {id:"ys11",year:1027,era:"天圣五年",place:"yingtianfu",title:"知应天府，延范仲淹教生徒",hist:"殊知应天府，延范仲淹以教生徒；自五代以来天下学校废，兴学自殊始。",src:"《宋史·晏殊传》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《宋史·晏殊传》","范仲淹年谱"],note:"知应天府系年据范仲淹行状推定，或作天圣三年。"},
      {id:"ys12",year:1030,era:"天圣八年",place:"bianjing",title:"知贡举，欧阳修出其门",hist:"殊知礼部贡举，欧阳修中省元，自此为门下士。",src:"欧阳修年谱",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["欧阳修年谱","《宋史·欧阳修传》"],note:"天圣八年贡举知举系年从欧阳修年谱。"},
      {id:"ys13",year:1034,era:"景祐元年",place:"bianjing",title:"西风凋碧树，望尽天涯路",hist:"殊居京师，填蝶恋花，写秋日怀远之情。",src:"《珠玉词》",work:{t:"蝶恋花",y:1034,text:"昨夜西风凋碧树，独上高楼，望尽天涯路。欲寄彩笺兼尺素，山长水阔知何处。",bg:"王国维人间词话引昨夜西风三句为古今成大事业大学问者第一境。"},motifs:[],moods:["changwang"],conf:"B",refs:["《珠玉词》","《人间词话》"],note:"作年约数。"},
      {id:"ys14",year:1040,era:"康定元年",place:"bianjing",title:"春社词成，闲雅有致",hist:"殊填破阵子，写春社儿童斗草之乐，风调闲雅。",src:"《珠玉词》",work:{t:"破阵子",y:1040,text:"燕子来时新社，梨花落后清明。池上碧苔三四点，叶底黄鹂一两声。",bg:"写清明春景与少女娇憨，笔致清丽，见承平气象。"},motifs:[],moods:["xinxi"],conf:"B",refs:["《珠玉词》"],note:"作年约数。"},
      {id:"ys15",year:1043,era:"庆历三年",place:"bianjing",title:"拜相，兼领枢密",hist:"殊拜同中书门下平章事兼枢密使，当国柄用，范仲淹、韩琦、富弼皆进用。",src:"《宋史·宰辅表》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·宰辅表》","《宋史·晏殊传》"],note:"拜相系年或作庆历二年，此取庆历三年通行说。"},
      {id:"ys16",year:1044,era:"庆历四年",place:"yingzhou",title:"罢相，出知颍州",hist:"殊罢相，以工部尚书出知颍州，再历陈州、许州诸任。",src:"《宋史·晏殊传》",work:null,motifs:["bianzhe"],moods:["changwang"],conf:"B",refs:["《宋史·晏殊传》","《宋史·宰辅表》"],note:"罢相系年从通行年表；颍州地点已见于既往批次。"}
    ]},
    { personId: "meiyaochen", events: [
      {id:"myc10",year:1023,era:"天圣元年",place:"xuancheng",title:"早岁咏陶者，悯窑户之劳",hist:"尧臣早岁作陶者诗，悯陶者劳而屋人享其成。",src:"《宛陵集》",work:{t:"陶者",y:1023,text:"陶尽门前土，屋上无片瓦。寸指不沾泥，鳞鳞居大厦。",bg:"以窑户与居者对照，语浅而讽深，为梅诗悯世之代表。"},motifs:[],moods:["beichuang"],conf:"C",refs:["《宛陵集》"],note:"早岁之作，作年无考，待考。"},
      {id:"myc11",year:1031,era:"天圣九年",place:"luoyang",title:"佐西京留守幕，与欧阳修定交",hist:"尧臣为河南主簿，佐西京留守钱惟演幕，与欧阳修、尹洙定交，唱和甚欢。",src:"朱东润《梅尧臣集编年校注》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《梅尧臣集编年校注》","欧阳修年谱"],note:"欧梅定交为宋诗发端要事，系年据编年。"},
      {id:"myc12",year:1041,era:"庆历元年",place:"xiangcheng",title:"知襄城，作汝坟贫女",hist:"尧臣知襄城县，值点弓手之扰，作田家语、汝坟贫女，写赋役之苦。",src:"《宛陵集》",work:{t:"汝坟贫女",y:1041,text:"汝坟贫家女，行哭音凄怆。自言有老父，孤独无丁壮。",bg:"写贫女哭送老父应点，老父僵死河下，直录苛政之惨，与田家语为姊妹篇。"},motifs:["bianzhe"],moods:["beichuang"],conf:"B",refs:["《宛陵集》","《梅尧臣集编年校注》"],note:"庚辰诏书后点弓手，系年取庆历元年，或作康定元年。"},
      {id:"myc13",year:1044,era:"庆历四年",place:"bianjing",title:"与欧阳修倡和，力矫西昆",hist:"尧臣在汴京，与欧阳修、苏舜钦以诗相倡和，力矫西昆浮靡，开宋诗新貌。",src:"《宋史·梅尧臣传》",work:null,motifs:["jiaoyou"],moods:[],conf:"B",refs:["《宋史·梅尧臣传》","《梅尧臣集编年校注》"],note:"庆历间诗文革新为通行概括，系年约数。"},
      {id:"myc14",year:1051,era:"皇祐三年",place:"bianjing",title:"仁宗赐同进士出身",hist:"尧臣屡试不第，仁宗召试，赐同进士出身。",src:"《宋史·梅尧臣传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《宋史·梅尧臣传》"],note:"赐出身系年据年谱。"},
      {id:"myc15",year:1057,era:"嘉祐二年",place:"bianjing",title:"点检试卷，识拔苏轼",hist:"欧阳修知嘉祐二年贡举，尧臣为点检试卷官，见苏轼刑赏忠厚之至论，惊为有孟轲之风。",src:"欧阳修年谱及苏谱",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["苏轼年谱","《梅尧臣集编年校注》"],note:"与 sz02、zg02 同科互证。"},
      {id:"myc16",year:1059,era:"嘉祐四年",place:"bianjing",title:"唐书垂成，疾笃在即",hist:"尧臣与修唐书，书垂成而疾笃，明年书成未奏而卒。",src:"《宋史·梅尧臣传》",work:null,motifs:[],moods:["beichuang"],conf:"C",refs:["《宋史·梅尧臣传》"],note:"系年从书成时间倒推，待考；与 myc03 卒年节点相接。"}
    ]},
    { personId: "susunqin", events: [
      {id:"ssq10",year:1027,era:"天圣五年",place:"bianjing",title:"以门荫补太庙斋郎",hist:"舜钦少慷慨有大志，工古文歌诗，以门荫补太庙斋郎。",src:"《宋史·苏舜钦传》",work:null,motifs:[],moods:[],conf:"C",refs:["《宋史·苏舜钦传》"],note:"荫补系年推定，待考。"},
      {id:"ssq11",year:1034,era:"景祐元年",place:"bianjing",title:"进士及第",hist:"舜钦登景祐元年进士第，由荫入而由科进，志气益锐。",src:"《宋史·苏舜钦传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《宋史·苏舜钦传》","苏舜钦年谱"],note:"及第系年史传明文。"},
      {id:"ssq12",year:1043,era:"庆历三年",place:"bianjing",title:"杜衍范仲淹当国，授集贤校理",hist:"庆历三年，杜衍、范仲淹当国，舜钦召试学士院，授集贤殿校理，监进奏院。",src:"《宋史·苏舜钦传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《宋史·苏舜钦传》","苏舜钦年谱"],note:"杜衍其岳父，岳丈荐婿为庆历党议张本。"},
      {id:"ssq13",year:1045,era:"庆历五年",place:"canglangting",title:"削籍后南游，市地筑沧浪亭",hist:"舜钦削籍为民，南游苏州，以四万钱市孙氏废园，筑亭曰沧浪，日与鱼鸟山水相对。",src:"苏舜钦《沧浪亭记》",work:null,motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《沧浪亭记》","《宋史·苏舜钦传》"],note:"进奏院案与 ssq02 相接，此系放废后自适之迹。"},
      {id:"ssq14",year:1046,era:"庆历六年",place:"canglangting",title:"作沧浪亭记，自道渔父之志",hist:"舜钦作沧浪亭记，自谓形骸既适则神不烦，追忆沧浪之水，见渔父遗意。",src:"苏舜钦《沧浪亭记》",work:{t:"沧浪亭记",y:1046,text:"予爱而徘徊，遂以钱四万得之，构亭北碕，号沧浪焉。",bg:"放废之余托迹园林，文章疏朗自得，为宋代亭台记之名篇。"},motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《沧浪亭记》","《苏学士文集》"],note:"记作年约数，从筑亭次年取。"},
      {id:"ssq15",year:1046,era:"庆历六年",place:"canglangting",title:"初晴游沧浪亭",hist:"舜钦居沧浪亭，春水初生，赋诗纪园中清景。",src:"《苏学士文集》",work:{t:"初晴游沧浪亭",y:1046,text:"夜雨连明春水生，娇云浓暖弄阴晴。帘虚日薄花竹静，时有乳鸠相对鸣。",bg:"写雨后初晴园居之静，闲淡中有生机，见其贬后心境渐平。"},motifs:["guiyin"],moods:["tuotuo"],conf:"B",refs:["《苏学士文集》"],note:"作年约数。"},
      {id:"ssq16",year:1047,era:"庆历七年",place:"suzhou",title:"得湖州长史，未赴而卒在即",hist:"舜钦居苏州数年，得湖州长史，未及赴任，明年卒，年四十一。",src:"《宋史·苏舜钦传》",work:null,motifs:[],moods:["guji"],conf:"B",refs:["《宋史·苏舜钦传》","苏舜钦年谱"],note:"卒前行迹，与 ssq03 卒年节点相接。"}
    ]},
    { personId: "zenggong", events: [
      {id:"zg10",year:1031,era:"天圣九年",place:"linchuan",title:"十二岁能文，语已惊人",hist:"巩生而警敏，读书数百言，脱口辄诵，十二岁能文，语已惊人。",src:"《宋史·曾巩传》",work:null,motifs:[],moods:["xinxi"],conf:"B",refs:["《宋史·曾巩传》"],note:"史传明文，系年从生年推算。"},
      {id:"zg11",year:1041,era:"庆历元年",place:"bianjing",title:"上书欧阳修，得列门下",hist:"巩上书欧阳修并献时务策，修深赏之，曰过吾门者百千人，独于得生为喜。",src:"曾巩《上欧阳内翰书》",work:null,motifs:["jiaoyou"],moods:["xinxi"],conf:"B",refs:["《上欧阳内翰书》","欧阳修年谱"],note:"曾巩入欧阳门下为其文运之始，系年据年谱。"},
      {id:"zg12",year:1058,era:"嘉祐三年",place:"taipingzhou",title:"释褐太平州司法参军",hist:"巩嘉祐二年及第，次年授太平州司法参军。",src:"《宋史·曾巩传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·曾巩传》","曾巩年谱"],note:"与 zg02 及第节点相接，系年从及第次年。"},
      {id:"zg13",year:1061,era:"嘉祐六年",place:"bianjing",title:"召为馆阁校勘，校理群书",hist:"巩召为馆阁校勘，寻为集贤校理，兼判馆阁，校雠典籍。",src:"《宋史·曾巩传》",work:null,motifs:[],moods:[],conf:"C",refs:["《宋史·曾巩传》"],note:"馆职系年诸谱推定，待考。"},
      {id:"zg14",year:1071,era:"熙宁四年",place:"jinan",title:"知齐州，兴水利除豪猾",hist:"巩出知齐州，浚齐水故渠，建北水门，民得灌溉之利，又痛绳豪猾，齐人大悦。",src:"《宋史·曾巩传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·曾巩传》","曾巩年谱"],note:"济南地点已见于既往批次。"},
      {id:"zg15",year:1078,era:"元丰元年",place:"fuzhou",title:"知福州，作道山亭记",hist:"巩知福州，为道山亭作记，极写闽中山水之险而叹居者之难。",src:"曾巩《道山亭记》",work:{t:"道山亭记",y:1078,text:"闽，故隶周者也。至秦，开其地，列于郡县，始并为闽中郡。",bg:"记福州道山亭，由山川形势论及治闽之难，笔力醇厚，为元丰名文。"},motifs:[],moods:[],conf:"B",refs:["《道山亭记》","《元丰类稿》"],note:"知福州系年或作熙宁十年，此取元丰元年说。"},
      {id:"zg16",year:1082,era:"元丰五年",place:"bianjing",title:"拜中书舍人",hist:"巩召还京师，拜中书舍人，掌制诰，逾年而卒。",src:"《宋史·曾巩传》",work:null,motifs:[],moods:[],conf:"A",refs:["《宋史·曾巩传》"],note:"史传明文，与 zg03 卒年节点相接。"}
    ]},
    { personId: "yanjidao", events: [
      {id:"yjd10",year:1055,era:"至和二年",place:"bianjing",title:"父殊卒，贵公子渐落魄",hist:"殊卒，几道自贵公子渐就落魄，不履贵人之门。",src:"《宋史·晏殊传》",work:null,motifs:["luanli"],moods:["changwang"],conf:"B",refs:["《宋史·晏殊传》","黄庭坚《小山词序》"],note:"父卒年为史传明文，家道之落据小山词序。"},
      {id:"yjd11",year:1074,era:"熙宁七年",place:"bianjing",title:"坐郑侠诗案系狱",hist:"郑侠以流民图忤时相获罪，其家检得几道赠诗，几道坐系狱，寻得释。",src:"《宋史·郑侠传》并宋人笔记",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"C",refs:["《宋史·郑侠传》","宋人笔记"],note:"系狱详情见于笔记，待考。"},
      {id:"yjd12",year:1077,era:"熙宁十年",place:"bianjing",title:"彩袖殷勤，梦中相逢",hist:"几道落魄京华，填鹧鸪天，追忆欢筵与梦中相逢之喜。",src:"《小山词》",work:{t:"鹧鸪天",y:1077,text:"彩袖殷勤捧玉钟，当年拚却醉颜红。舞低杨柳楼心月，歌尽桃花扇底风。",bg:"下阕今宵剩把银釭照，犹恐相逢是梦中，写久别重逢疑真疑梦，为小山词压卷。"},motifs:["jiaoyou"],moods:["changwang"],conf:"B",refs:["《小山词》"],note:"作年约数。"},
      {id:"yjd13",year:1085,era:"元丰八年",place:"yingchang",title:"监颍昌许田镇",hist:"几道尝监颍昌府许田镇，以贵介而就小官，沉沦下僚。",src:"晏几道词序及诸谱",work:null,motifs:["bianzhe"],moods:["guji"],conf:"C",refs:["《小山词》","晏几道年谱"],note:"监镇系年据年谱推定，待考。"},
      {id:"yjd14",year:1089,era:"元祐四年",place:"bianjing",title:"小山词编成，黄庭坚为序",hist:"几道自集小山词，黄庭坚为序，称其仕宦连蹇而不能一傍贵人之门。",src:"黄庭坚《小山词序》",work:null,motifs:[],moods:["guji"],conf:"C",refs:["黄庭坚《小山词序》"],note:"编集系年诸说不一，待考。"},
      {id:"yjd15",year:1094,era:"绍圣元年",place:"bianjing",title:"留人不住，画楼云雨无凭",hist:"几道填清平乐，写离情之无可奈何。",src:"《小山词》",work:{t:"清平乐",y:1094,text:"留人不住，醉解兰舟去。一棹碧涛春水路，过尽晓莺啼处。",bg:"结句此后锦书休寄，画楼云雨无凭，怨而不怒，哀感顽艳。"},motifs:["songbie"],moods:["changwang"],conf:"B",refs:["《小山词》"],note:"作年约数。"},
      {id:"yjd16",year:1107,era:"大观元年",place:"bianjing",title:"仕宦连蹇，终老下僚",hist:"几道仕宦连蹇，不肯一作新进士语，终老于开封府佐官，卒前词集行世如故。",src:"黄庭坚《小山词序》",work:null,motifs:[],moods:["guji"],conf:"B",refs:["黄庭坚《小山词序》","《宋史·晏殊传》附"],note:"卒前行迹，系年约数，与 yjd03 卒年节点相接。"}
    ]},
    { personId: "suzhe", events: [
      {id:"sz10",year:1061,era:"嘉祐六年",place:"bianjing",title:"应制科直言，入四等",hist:"辙应直言极谏科，对策极言得失，论宫禁时政无所避，入第四等。",src:"《宋史·苏辙传》",work:null,motifs:["zhuangyou"],moods:["fenmen"],conf:"B",refs:["《宋史·苏辙传》","苏辙年谱"],note:"与 sz02 及第节点相接。"},
      {id:"sz11",year:1066,era:"治平三年",place:"bianjing",title:"父洵卒，与轼扶柩还蜀",hist:"洵卒于京师，辙与兄轼扶柩归蜀，守丧居眉山。",src:"《宋史·苏洵传》",work:null,motifs:["daowang"],moods:["beichuang"],conf:"B",refs:["《宋史·苏洵传》","苏轼年谱"],note:"父卒年为史传明文。"},
      {id:"sz12",year:1069,era:"熙宁二年",place:"bianjing",title:"入条例司议法，寻论青苗不便",hist:"王安石创制置三司条例司，引辙为属；辙论青苗法不便，遂罢出。",src:"《宋史·苏辙传》",work:null,motifs:["bianzhe"],moods:["fenmen"],conf:"B",refs:["《宋史·苏辙传》","苏辙年谱"],note:"入司与罢出相寻，系年取熙宁二年。"},
      {id:"sz13",year:1079,era:"元丰二年",place:"bianjing",title:"乌台诗案，上书乞官赎兄",hist:"轼下御史狱，辙上书乞纳在身官以赎兄罪，不报，坐贬。",src:"《宋史·苏辙传》",work:null,motifs:["bianzhe","daowang"],moods:["beichuang"],conf:"A",refs:["《宋史·苏辙传》","苏轼年谱"],note:"史传明文，兄弟患难之谊见于国史。"},
      {id:"sz14",year:1080,era:"元丰三年",place:"junzhou",title:"贬监筠州盐酒税",hist:"辙坐诗案牵连，责监筠州盐酒税，凡五年不得调。",src:"《宋史·苏辙传》",work:null,motifs:["bianzhe"],moods:["guji"],conf:"B",refs:["《宋史·苏辙传》","苏辙年谱"],note:"贬筠州系年从年谱。"},
      {id:"sz15",year:1093,era:"元祐八年",place:"bianjing",title:"拜门下侍郎，位至执政",hist:"辙历右司谏、御史中丞、尚书右丞，至是拜门下侍郎，位执政。",src:"《宋史·苏辙传》",work:null,motifs:[],moods:[],conf:"B",refs:["《宋史·苏辙传》","《宋史·宰辅表》"],note:"仕至门下侍郎史传明文，拜年从宰辅表。"},
      {id:"sz16",year:1097,era:"绍圣四年",place:"leizhou",title:"绍圣党祸，贬雷州安置",hist:"绍圣绍述，辙落职，责授化州别驾，雷州安置，与兄轼贬所相望而不得聚。",src:"《宋史·苏辙传》",work:null,motifs:["bianzhe"],moods:["beichuang"],conf:"B",refs:["《宋史·苏辙传》","苏辙年谱"],note:"贬雷州系年从年谱；其后移循州，徽宗立北归，与 sz03 退居颍昌相接。"}
    ]}
  ]
});
