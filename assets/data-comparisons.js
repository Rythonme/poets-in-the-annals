// 四象限比较数据（样板批，仅收录 A/B 级节点）
window.COMPARISONS = [
  {
    id: "cmp_01", quadrant: "同途同世", year: 744, yearLabel: "天宝三载",
    place: "luoyang", motif: "交游", relation: "初逢",
    p1: { personId: "li_bai", eventId: "lb05", name: "李白", event: "赐金放还，初逢杜甫", work: "梦游天姥吟留别" },
    p2: { personId: "du_fu", eventId: "df03", name: "杜甫", event: "洛阳遇李白", work: "赠李白" },
    narrative: "李白被赐金放还后东游，与杜甫在洛阳相遇，随后同游梁宋。两条轨迹在同一年同一城交汇，是中国文学史上最著名的相逢之一。",
    confidence: "A", sources: ["《新唐书·李白传》", "《杜甫年谱》"]
  },
  {
    id: "cmp_02", quadrant: "同途异世", year: 759, yearLabel: "乾元二年 / 大历二年",
    place: "baidicheng", motif: "离乱", relation: "同一地点，两种漂泊",
    p1: { personId: "li_bai", eventId: "lb08", name: "李白", event: "夜郎途中遇赦", work: "早发白帝城" },
    p2: { personId: "du_fu", eventId: "df08", name: "杜甫", event: "夔州登高", work: "登高" },
    narrative: "同一座白帝城：八年前李白遇赦放舟，轻快如释重负；八年后杜甫多病独登台，满目萧瑟。地点不变，心境全然不同。",
    confidence: "B", sources: ["《新唐书·李白传》", "《杜甫年谱》"]
  },
  {
    id: "cmp_03", quadrant: "异途同世", year: 759, yearLabel: "乾元二年",
    place: null, motif: "离乱", relation: "同年分流",
    p1: { personId: "li_bai", eventId: "lb08", name: "李白", event: "白帝城遇赦东下", work: "早发白帝城", place: "重庆奉节" },
    p2: { personId: "du_fu", eventId: "df06", name: "杜甫", event: "弃官客秦州", work: "秦州杂诗二十首·其一", place: "甘肃天水" },
    narrative: "同一年，李白在长江边遇赦东归，杜甫在陇右山中负薪采橡。战乱年代，两个人的命运朝相反方向流去。",
    confidence: "A", sources: ["《新唐书·李白传》", "《新唐书·杜甫传》"]
  },
  {
    id: "cmp_04", quadrant: "异途异世", year: 1082, yearLabel: "元丰五年 / 乾元二年",
    place: null, motif: "贬谪", relation: "贬所与自宽",
    p1: { personId: "su_shi", eventId: "ss07", name: "苏轼", event: "贬黄州，筑室东坡", work: "念奴娇·赤壁怀古", place: "湖北黄冈" },
    p2: { personId: "li_bai", eventId: "lb08", name: "李白", event: "流夜郎遇赦", work: "早发白帝城", place: "重庆奉节" },
    narrative: "同属贬谪母题却相隔三百余年：一个在黄州把苦难酿成旷达，一个在白帝城把赦免写成轻舟。异途异世的比较必须有共同母题，否则只是并置。",
    confidence: "B", sources: ["《宋史·苏轼传》", "《新唐书·李白传》"]
  },
  {
    id: "cmp_05", quadrant: "异途异世", year: 1082, yearLabel: "元丰五年 / 永贞元年",
    place: null, motif: "贬谪", relation: "跨代贬谪",
    p1: { personId: "su_shi", eventId: "ss07", name: "苏轼", event: "贬黄州", work: "念奴娇·赤壁怀古", place: "湖北黄冈" },
    p2: { personId: "liu_zongyuan", eventId: "lzy02", name: "柳宗元", event: "贬永州司马", work: "永州八记", place: "湖南永州" },
    narrative: "柳宗元贬永州、苏轼贬黄州，相隔近三百年。两地皆非政治中心，却都成为文学史上的精神原乡。控制变量为「贬谪母题」，不以年份相近作牵合。",
    confidence: "A", sources: ["《宋史·苏轼传》", "《旧唐书·柳宗元传》"]
  },
  {
    id: "cmp_09", quadrant: "同途同世", year: 1057, yearLabel: "嘉祐二年",
    place: "bianjing", motif: "科第", relation: "同榜进士",
    p1: { personId: "su_shi", eventId: "ss02", name: "苏轼", event: "进士及第", work: "和子由渑池怀旧" },
    p2: { personId: "suzhe", eventId: "sz02", name: "苏辙", event: "与苏轼同榜进士", work: "怀渑池寄子瞻兄" },
    narrative: "嘉祐二年欧阳修知贡举，苏轼、苏辙兄弟同榜登第。同场同题的科第为控制变量，变量仅在长幼性情：苏轼纵横而苏辙谨厚，渑池一唱一和，已见二苏终身政文同进退的底色。",
    confidence: "A", sources: ["《宋史·苏轼传》", "《宋史·苏辙传》"]
  },
  {
    id: "cmp_10", quadrant: "同途同世", year: 806, yearLabel: "元和元年",
    place: "changan", motif: "讽喻", relation: "新乐府同调",
    p1: { personId: "bai_juyi", eventId: "bjy05", name: "白居易", event: "任翰林学士，作新乐府", work: "新乐府·卖炭翁" },
    p2: { personId: "lishen", eventId: "ls02", name: "李绅", event: "进士及第，作悯农", work: "悯农" },
    narrative: "同在元和元年长安：白居易任翰林学士，以《卖炭翁》刺宫市之弊；李绅新登第，以《悯农》悯耕者之劳。控制变量为新乐府讽喻母题，同写民生疾苦，锋芒一在朝政、一在田园。",
    confidence: "A", sources: ["《新唐书·白居易传》", "《旧唐书·李绅传》"]
  },
  {
    id: "cmp_11", quadrant: "同途同世", year: 744, yearLabel: "天宝三载",
    place: "liangyuan", motif: "交游", relation: "梁宋同游",
    p1: { personId: "li_bai", eventId: "lb06", name: "李白", event: "梁宋同游", work: "梁园吟" },
    p2: { personId: "gao_shi", eventId: "gs02", name: "高适", event: "与李白杜甫同游梁宋", work: "燕歌行" },
    narrative: "天宝三载李白赐金放还，与杜甫、高适同游梁宋。同一时段同一地域，三人此后分道：李白飘然求仙，高适入幕从戎终至封侯。交游母题之下，对照点在盛唐士人出路之歧。",
    confidence: "B", sources: ["《李白年谱》", "《高适年谱》"]
  },
  {
    id: "cmp_12", quadrant: "同途同世", year: 1034, yearLabel: "景祐元年",
    place: "bianjing", motif: "交游", relation: "京华俗雅两途",
    p1: { personId: "liu_yong", eventId: "lyong02", name: "柳永", event: "登进士第", work: "雨霖铃·寒蝉凄切" },
    p2: { personId: "yanshu", eventId: "ys13", name: "晏殊", event: "西风凋碧树，望尽天涯路", work: "蝶恋花" },
    narrative: "景祐元年汴京，柳永方登进士第，晏殊正作《蝶恋花》。同一年同一京华，词坛雅俗两途并行：柳词播于市井旗亭，晏词清雅近于庙堂。控制变量为时代与都城，对照点在词风之俗与雅。",
    confidence: "B", sources: ["《宋史·晏殊传》", "《乐章集》"]
  },
  {
    id: "cmp_13", quadrant: "同途同世", year: 800, yearLabel: "贞元十六年",
    place: "changan", motif: "科第", relation: "同榜进士",
    p1: { personId: "bai_juyi", eventId: "bjy04", name: "白居易", event: "进士及第，赋得古原草", work: "赋得古原草送别" },
    p2: { personId: "zhangji2", eventId: "zj202", name: "张籍", event: "进士及第，作节妇吟", work: "节妇吟" },
    narrative: "贞元十六年同榜进士，白居易与张籍同出长安贡院。此后一以讽谕诗领袖诗坛，一以乐府骨力自成一格。同科及第为控制变量，对照点在二人后来诗风之直与婉，兼及中唐乐府的两条路径。",
    confidence: "B", sources: ["《新唐书·张籍传》", "《白氏长庆集》"]
  },
  {
    id: "cmp_14", quadrant: "同途异世", year: 842, yearLabel: "会昌二年 / 元丰五年",
    place: "huangzhou", motif: "怀古", relation: "同一赤壁矶，两种怀古",
    p1: { personId: "du_mu", eventId: "dm08", name: "杜牧", event: "任黄州刺史，赋赤壁", work: "赤壁" },
    p2: { personId: "su_shi", eventId: "ss07", name: "苏轼", event: "黄州东坡", work: "念奴娇·赤壁怀古" },
    narrative: "同一黄州赤壁矶：杜牧会昌二年任刺史，以《赤壁》翻案论史；苏轼元丰五年贬居黄州，以《念奴娇》吊古伤怀。地点不变，一为刺史游宦，一为迁客失意，怀古的重量截然不同。",
    confidence: "A", sources: ["《新唐书·杜牧传》", "《宋史·苏轼传》"]
  },
  {
    id: "cmp_15", quadrant: "同途异世", year: 822, yearLabel: "长庆二年 / 熙宁六年",
    place: "hangzhou", motif: "湖山", relation: "白堤与苏堤",
    p1: { personId: "bai_juyi", eventId: "bjy06", name: "白居易", event: "出为杭州刺史", work: "钱塘湖春行" },
    p2: { personId: "su_shi", eventId: "ss03", name: "苏轼", event: "通判杭州", work: "饮湖上初晴后雨" },
    narrative: "同一西湖：白居易长庆二年出为杭州刺史，写《钱塘湖春行》；苏轼熙宁六年通判杭州，写《饮湖上初晴后雨》。相隔二百五十余年的两任湖山之官，白堤苏堤至今并称，湖山母题一脉相承。",
    confidence: "A", sources: ["《新唐书·白居易传》", "《宋史·苏轼传》"]
  },
  {
    id: "cmp_16", quadrant: "同途异世", year: 755, yearLabel: "天宝十四载 / 广明元年",
    place: "changan", motif: "离乱", relation: "长安两度兵燹",
    p1: { personId: "du_fu", eventId: "df04", name: "杜甫", event: "长安困守", work: "自京赴奉先县咏怀五百字" },
    p2: { personId: "weizhuang", eventId: "wz02", name: "韦庄", event: "秦妇吟", work: "秦妇吟" },
    narrative: "同是长安笔下的大乱：杜甫天宝十四载困守京华，已见朱门之腐；韦庄广明元年身陷黄巢围城，出城后赋《秦妇吟》。两劫相隔一百二十五年，长安两次被写成诗史现场。",
    confidence: "B", sources: ["《新唐书·杜甫传》", "《浣花集》"]
  },
  {
    id: "cmp_17", quadrant: "同途异世", year: 835, yearLabel: "大和九年 / 淳熙三年",
    place: "yangzhou", motif: "今昔", relation: "杜郎与白石",
    p1: { personId: "du_mu", eventId: "dm02", name: "杜牧", event: "入扬州幕府", work: "寄扬州韩绰判官" },
    p2: { personId: "jiang_kui", eventId: "jk02", name: "姜夔", event: "过扬州，作《扬州慢》", work: "扬州慢·淮左名都" },
    narrative: "扬州一城两副笔墨：杜牧大和九年入幕，遍留风流诗句；姜夔淳熙三年过扬州，见兵燹后萧条，自度《扬州慢》处处回应杜郎俊赏。地点与互文皆同，控制变量是绍兴末兵乱，今昔之悲由此显影。",
    confidence: "A", sources: ["《新唐书·杜牧传》", "《姜白石先生年谱》"]
  },
  {
    id: "cmp_18", quadrant: "异途同世", year: 1127, yearLabel: "靖康二年 / 建炎元年",
    place: null, motif: "离乱", relation: "同年南渡分流",
    p1: { personId: "chenyiyi", eventId: "cyy02", name: "陈与义", event: "南渡，临江仙感时", work: "临江仙·夜登小阁忆洛中旧游", place: "浙江杭州" },
    p2: { personId: "li_qingzhao", eventId: "lqz02", name: "李清照", event: "靖康之变，南渡", work: "声声慢·寻寻觅觅", place: "河南开封" },
    narrative: "靖康之变既成，陈与义自洛阳一路南奔，李清照自汴京载书南渡。同一年、同一场国变，一条是士大夫的流寓路线，一条是文物家庭的逃亡路线，对照点在《临江仙》与《声声慢》不同的时间感。",
    confidence: "A", sources: ["《宋史·陈与义传》", "《李清照年谱》"]
  },
  {
    id: "cmp_19", quadrant: "异途同世", year: 1097, yearLabel: "绍圣四年",
    place: null, motif: "贬谪", relation: "绍圣党祸两谪臣",
    p1: { personId: "su_shi", eventId: "ss09", name: "苏轼", event: "再贬儋州", work: "六月二十日夜渡海", place: "海南儋州" },
    p2: { personId: "qin_guan", eventId: "qg07", name: "秦观", event: "贬郴州，作千秋岁", work: "千秋岁·水边沙外", place: "湖南郴州" },
    narrative: "绍圣四年党祸再起：苏轼再贬儋州渡海，秦观贬郴州作《千秋岁》。同一年同一党争，贬所一在海南天涯、一在湖南瘴乡。对照点在苏轼的旷达与秦观的哀婉，苏门师友晚年境遇之分歧。",
    confidence: "A", sources: ["《宋史·苏轼传》", "《宋史·秦观传》"]
  },
  {
    id: "cmp_20", quadrant: "异途同世", year: 1279, yearLabel: "祥兴二年",
    place: null, motif: "离乱", relation: "宋亡之年的两副笔墨",
    p1: { personId: "wen_tianxiang", eventId: "wtx02", name: "文天祥", event: "过零丁洋，兵败被俘", work: "过零丁洋", place: "广东珠江口零丁洋" },
    p2: { personId: "zhangyan", eventId: "zy02", name: "张炎", event: "宋亡，流落江湖", work: "渡江云", place: "浙江杭州" },
    narrative: "祥兴二年宋亡：文天祥兵败被俘过零丁洋，誓以死节；张炎在临安国破家倾，以《渡江云》写亡国游子。同年亡国，一在战场以命践志，一在江湖以词存悲，对照点在气节与词心两种承担。",
    confidence: "B", sources: ["《宋史·文天祥传》", "《山中白云词》"]
  },
  {
    id: "cmp_21", quadrant: "异途同世", year: 815, yearLabel: "元和十年",
    place: null, motif: "贬谪", relation: "通江唱和",
    p1: { personId: "bai_juyi", eventId: "bjy02", name: "白居易", event: "贬江州司马", work: "琵琶行", place: "江西九江" },
    p2: { personId: "yuan_zhen", eventId: "yz02", name: "元稹", event: "贬通州司马", work: "离思五首·其四", place: "四川达州" },
    narrative: "元和十年白居易贬江州、元稹贬通州，一在浔阳江头，一在蜀东瘴地。两人道路赠答不绝，通江唱和遂成中唐最重要的诗人通信网络。同贬异地，对照点在《琵琶行》以歌妓自伤、《离思》以悼亡寄慨。",
    confidence: "A", sources: ["《新唐书·白居易传》", "《元氏长庆集》"]
  },
  {
    id: "cmp_22", quadrant: "异途异世", year: 818, yearLabel: "元和十三年 / 康熙十六年",
    place: null, motif: "悼亡", relation: "同为悼亡绝唱",
    p1: { personId: "yuan_zhen", eventId: "yz08", name: "元稹", event: "任夔州刺史，赋悼亡", work: "离思五首·其四", place: "重庆奉节" },
    p2: { personId: "nalan", eventId: "nl13", name: "纳兰性德", event: "卢氏病殁，悼亡之作累牍", work: "浣溪沙", place: "北京" },
    narrative: "悼亡母题异世对读：元稹元和十三年刺史夔州，追忆韦丛成《离思》；纳兰性德康熙十六年卢氏病殁，悼亡之作累牍。相隔八百五十九年，一以曾经沧海论至情，一以当时只道写平凡，皆由丧偶逼出词源。",
    confidence: "B", sources: ["《元氏长庆集》", "《纳兰性德年谱》"]
  },
  {
    id: "cmp_23", quadrant: "异途异世", year: 760, yearLabel: "上元元年 / 咸平三年",
    place: null, motif: "归隐", relation: "辋川与孤山",
    p1: { personId: "wang_wei", eventId: "ww09", name: "王维", event: "归辋川，营别业", work: "竹里馆", place: "陕西蓝田辋川" },
    p2: { personId: "linbu", eventId: "lbu02", name: "林逋", event: "隐居孤山，梅妻鹤子", work: "山园小梅", place: "浙江杭州孤山" },
    narrative: "归隐母题：王维上元元年归辋川，半官半隐，山水入禅；林逋咸平三年前后结庐孤山，梅妻鹤子，终身不仕。一为士大夫的园林退藏，一为处士的湖山终老，隐逸的两种范式相隔二百余年。",
    confidence: "A", sources: ["《旧唐书·王维传》", "《宋史·林逋传》"]
  }
];
