// 一期样板：李白、杜甫、苏轼各 10 个关键时刻
// 每条含史笔句、出处、当年政区、作品、母题、情绪与置信度
window.PERSONS = [
  {
    id: "li_bai", name: "李白", courtesy: "太白", dynasty: "唐", birth: 701, death: 762,
    birthplace: "绵州昌隆县青莲乡", intro: "唐代浪漫主义诗人，人称「诗仙」。一生壮游、入翰林、遭放还、陷永王案、流夜郎遇赦，终老当涂。",
    events: [
      {
        id: "lb01", year: 701, era: "长安元年", place: "jiangyou", title: "生于蜀中",
        historyQuote: "李白，字太白，兴圣皇帝九世孙。其先隋末以罪徙西域，神龙初，遁还，客巴西。",
        historySource: "《新唐书·李白传》",
        work: null,
        motifs: ["壮游"], moods: [],
        confidence: "B", sources: ["《新唐书·李白传》", "《旧唐书·李白传》"],
        note: "生地有蜀中昌隆与西域碎叶二说，此处取蜀中说，另一说并存待考。"
      },
      {
        id: "lb02", year: 725, era: "开元十三年", place: "jingmen", title: "仗剑出蜀",
        historyQuote: "开元十三年，白出蜀，舟行至楚地。",
        historySource: "《李白年谱》",
        work: {
          title: "渡荆门送别", year: 725,
          text: "渡远荆门外，来从楚国游。\n山随平野尽，江入大荒流。\n月下飞天镜，云生结海楼。\n仍怜故乡水，万里送行舟。",
          background: "出蜀舟行，过荆门山后进入楚地平原，视野顿开。"
        },
        motifs: ["壮游", "送别"], moods: ["欣喜", "怅惘"],
        confidence: "B", sources: ["《李白年谱》", "《李太白集》"],
        note: "荆门指宜昌长江边荆门山，非今荆门市。"
      },
      {
        id: "lb03", year: 730, era: "开元十八年", place: "anlu", title: "酒隐安陆",
        historyQuote: "开元十五年，娶许氏，居安陆，酒隐十年。",
        historySource: "《李白年谱》",
        work: {
          title: "山中问答", year: 730,
          text: "问余何意栖碧山，笑而不答心自闲。\n桃花流水窅然去，别有天地非人间。",
          background: "居安陆期间隐居读书、纵酒交游，诗中自况其避世心境。"
        },
        motifs: ["归隐"], moods: ["超脱"],
        confidence: "B", sources: ["《李白年谱》", "《李太白集》"],
        note: "年份据年谱推定，非正史明文。"
      },
      {
        id: "lb04", year: 742, era: "天宝元年", place: "changan", title: "供奉翰林",
        historyQuote: "天宝初，南入会稽，与吴筠善，筠被召，故白亦至长安。往见贺知章，知章见其文，叹曰：「子，谪仙人也！」",
        historySource: "《新唐书·李白传》",
        work: {
          title: "清平调词三首·其一", year: 742,
          text: "云想衣裳花想容，春风拂槛露华浓。\n若非群玉山头见，会向瑶台月下逢。",
          background: "供奉翰林期间为玄宗、贵妃赋诗，名动长安。"
        },
        motifs: ["壮游"], moods: ["欣喜"],
        confidence: "A", sources: ["《新唐书·李白传》", "《旧唐书·李白传》"],
        note: "长安坐标取唐宫城一带，与今西安城区范围不同。"
      },
      {
        id: "lb05", year: 744, era: "天宝三载", place: "luoyang", title: "赐金放还，初逢杜甫",
        historyQuote: "白自知不为亲近所容，益骜放不自修……恳求还山，帝赐金放还。",
        historySource: "《新唐书·李白传》",
        work: {
          title: "梦游天姥吟留别", year: 744,
          text: "安能摧眉折腰事权贵，使我不得开心颜！",
          background: "离长安后漫游齐鲁，借梦游名山抒发政治失意后的傲岸。"
        },
        motifs: ["交游", "归隐"], moods: ["愤懑", "超脱"],
        confidence: "A", sources: ["《新唐书·李白传》", "《李白年谱》", "《李太白集》"],
        note: "同年与杜甫初逢洛阳，构成「同途同世」比较节点。"
      },
      {
        id: "lb06", year: 744, era: "天宝三载", place: "liangyuan", title: "梁宋同游",
        historyQuote: "天宝三载，与杜甫、高适同游梁宋。",
        historySource: "《李白年谱》",
        work: {
          title: "梁园吟", year: 744,
          text: "人生达命岂暇愁，且饮美酒登高楼。",
          background: "与杜甫、高适游梁园，登高纵酒，慷慨抒怀。"
        },
        motifs: ["交游", "壮游"], moods: ["旷达"],
        confidence: "B", sources: ["《李白年谱》", "《李太白集》"],
        note: "梁园故址在今开封一带，坐标约。"
      },
      {
        id: "lb07", year: 756, era: "至德元载", place: "jinling", title: "入永王幕府",
        historyQuote: "永王璘起兵江东，白往见璘……璘败，白坐长流夜郎。",
        historySource: "《新唐书·李白传》",
        work: {
          title: "永王东巡歌十一首·其二", year: 756,
          text: "但用东山谢安石，为君谈笑静胡沙。",
          background: "入永王李璘幕府，自比谢安，望平定乱局；后永王败，因此获罪。"
        },
        motifs: ["离乱", "壮游"], moods: ["旷达", "愤懑"],
        confidence: "A", sources: ["《新唐书·李白传》", "《李太白集》"],
        note: "此节点是李白人生最大转折，直接导致流放夜郎。"
      },
      {
        id: "lb08", year: 759, era: "乾元二年", place: "baidicheng", title: "夜郎途中遇赦",
        historyQuote: "会赦，还寻阳。",
        historySource: "《新唐书·李白传》",
        work: {
          title: "早发白帝城", year: 759,
          text: "朝辞白帝彩云间，千里江陵一日还。\n两岸猿声啼不住，轻舟已过万重山。",
          background: "流放夜郎行至白帝城遇大赦，放舟东下，全诗轻快如释重负。"
        },
        motifs: ["贬谪", "离乱"], moods: ["欣喜", "超脱"],
        confidence: "A", sources: ["《新唐书·李白传》", "《李太白集》"],
        note: "遇赦年份据年谱系于乾元二年。"
      },
      {
        id: "lb09", year: 760, era: "上元元年", place: "lushan", title: "重游庐山",
        historyQuote: "这首诗作于公元760年，即诗人流放夜郎途中遇赦回来的次年，往浔阳游庐山时作。",
        historySource: "作品创作背景（古诗词网）",
        work: {
          title: "庐山谣寄卢侍御虚舟", year: 760,
          text: "我本楚狂人，凤歌笑孔丘。\n手持绿玉杖，朝别黄鹤楼。\n五岳寻仙不辞远，一生好入名山游。",
          background: "遇赦后游庐山，历经磨难而求仙学道之心愈切。"
        },
        motifs: ["归隐", "壮游"], moods: ["超脱", "愤懑"],
        confidence: "B", sources: ["古诗词网创作背景", "《李太白集》"],
        note: "创作背景来自整理本，非正史原文。"
      },
      {
        id: "lb10", year: 762, era: "宝应元年", place: "dangtu", title: "终老当涂",
        historyQuote: "以饮酒过度，醉死于宣城。",
        historySource: "《旧唐书·李白传》",
        work: {
          title: "临终歌", year: 762,
          text: "大鹏飞兮振八裔，中天摧兮力不济。\n余风激兮万世，游扶桑兮挂石袂。",
          background: "临终以大鹏自比，叹壮志未酬。"
        },
        motifs: ["归隐"], moods: ["悲怆"],
        confidence: "B", sources: ["《旧唐书·李白传》", "《新唐书·李白传》"],
        note: "史书写「宣城」，今多据李华墓志系于当涂，二说并存。"
      },
      {
        id: "lb11", year: 730, era: "开元十八年", place: "huanghelou", title: "黄鹤楼送孟浩然",
        historyQuote: "白游江夏，登黄鹤楼，送孟浩然之广陵。",
        historySource: "《李白年谱》",
        work: {
          title: "黄鹤楼送孟浩然之广陵", year: 730,
          text: "故人西辞黄鹤楼，烟花三月下扬州。\n孤帆远影碧空尽，唯见长江天际流。",
          background: "与崔颢题诗同一座楼，构成同途异世的地点层叠。"
        },
        motifs: ["送别", "交游"], moods: ["怅惘"],
        confidence: "B", sources: ["《李白年谱》", "《李太白集》"],
        note: "年谱系年约，与崔颢题楼相隔十余年。"
      }
    ]
  },
  {
    id: "du_fu", name: "杜甫", courtesy: "子美", dynasty: "唐", birth: 712, death: 770,
    birthplace: "河南府巩县", intro: "唐代现实主义诗人，人称「诗圣」。一生历经开元盛世与安史之乱，由长安流寓蜀中，晚岁漂泊湖湘，诗史相照。",
    events: [
      {
        id: "df01", year: 712, era: "先天元年", place: "gongyi", title: "生于巩县",
        historyQuote: "杜甫，字子美，自号少陵野老，唐宰相杜审言孙。",
        historySource: "《新唐书·杜甫传》",
        work: null,
        motifs: [], moods: [],
        confidence: "A", sources: ["《新唐书·杜甫传》"],
        note: "籍贯河南巩县，今河南巩义。"
      },
      {
        id: "df02", year: 735, era: "开元二十三年", place: "taishan", title: "漫游齐赵",
        historyQuote: "开元二十三年，自吴越归，漫游齐赵。",
        historySource: "《杜甫年谱》",
        work: {
          title: "望岳", year: 735,
          text: "岱宗夫如何？齐鲁青未了。\n……\n会当凌绝顶，一览众山小。",
          background: "青年漫游齐赵时登泰山，意气风发。"
        },
        motifs: ["壮游"], moods: ["旷达"],
        confidence: "B", sources: ["《杜甫年谱》", "《杜工部集》"],
        note: "登泰山年份据年谱推定。"
      },
      {
        id: "df03", year: 744, era: "天宝三载", place: "luoyang", title: "洛阳遇李白",
        historyQuote: "天宝三载，与李白游梁宋。",
        historySource: "《杜甫年谱》",
        work: {
          title: "赠李白", year: 744,
          text: "二年客东都，所历厌机巧。\n野人对腥膻，蔬食常不饱。",
          background: "与李白同游梁宋期间所作，写客居东都的失意。"
        },
        motifs: ["交游"], moods: ["怅惘"],
        confidence: "B", sources: ["《杜甫年谱》", "《杜工部集》"],
        note: "与李白同期的「同途同世」节点。"
      },
      {
        id: "df04", year: 755, era: "天宝十四载", place: "changan", title: "长安困守",
        historyQuote: "帝奇之，使待制集贤院，命宰相试文章，擢河西尉，不拜，改右卫率府胄曹参军。",
        historySource: "《新唐书·杜甫传》",
        work: {
          title: "自京赴奉先县咏怀五百字", year: 755,
          text: "朱门酒肉臭，路有冻死骨。\n荣枯咫尺异，惆怅难再述。",
          background: "赴奉先探家，途中写下长安十年困顿与贫富悬殊之感。"
        },
        motifs: ["离乱"], moods: ["悲怆", "愤懑"],
        confidence: "B", sources: ["《新唐书·杜甫传》", "《杜工部集》"],
        note: "本传系献赋于天宝十三载，诗作于十四载，节点取作品年。"
      },
      {
        id: "df05", year: 757, era: "至德二载", place: "fengxiang", title: "奔凤翔谒肃宗",
        historyQuote: "安禄山反，……甫避乱奔凤翔，……拜左拾遗。",
        historySource: "《新唐书·杜甫传》",
        work: {
          title: "春望", year: 757,
          text: "国破山河在，城春草木深。\n感时花溅泪，恨别鸟惊心。",
          background: "长安陷落后，诗人被困城中，感时伤乱而作。"
        },
        motifs: ["离乱"], moods: ["悲怆"],
        confidence: "A", sources: ["《新唐书·杜甫传》", "《杜工部集》"],
        note: "《春望》作于长安，节点落点取奔凤翔这一转折，作品与落点年代相近，展示时须说明。"
      },
      {
        id: "df06", year: 759, era: "乾元二年", place: "qinzhou", title: "弃官客秦州",
        historyQuote: "关辅饥，辄弃官去，客秦州，负薪采橡栗自给。",
        historySource: "《新唐书·杜甫传》",
        work: {
          title: "秦州杂诗二十首·其一", year: 759,
          text: "满目悲生事，因人作远游。\n迟回度陇怯，浩荡及关愁。",
          background: "关中大饥，弃官携家西行，生计艰难。"
        },
        motifs: ["离乱"], moods: ["悲怆", "孤寂"],
        confidence: "A", sources: ["《新唐书·杜甫传》", "《杜工部集》"],
        note: "由秦州转成都，开始西南流寓。"
      },
      {
        id: "df07", year: 760, era: "上元元年", place: "chengdu", title: "成都草堂",
        historyQuote: "流落剑南，结庐成都西郭。",
        historySource: "《新唐书·杜甫传》",
        work: {
          title: "春夜喜雨", year: 761,
          text: "好雨知时节，当春乃发生。\n随风潜入夜，润物细无声。",
          background: "定居成都草堂后，生活稍安，诗中见细雨润物之喜。"
        },
        motifs: ["归隐"], moods: ["欣喜"],
        confidence: "A", sources: ["《新唐书·杜甫传》", "《杜工部集》"],
        note: "节点取760年结庐，作品系于761年。"
      },
      {
        id: "df08", year: 767, era: "大历二年", place: "baidicheng", title: "夔州登高",
        historyQuote: "大历中，居夔州，……诗益工。",
        historySource: "《杜甫年谱》",
        work: {
          title: "登高", year: 767,
          text: "无边落木萧萧下，不尽长江滚滚来。\n万里悲秋常作客，百年多病独登台。",
          background: "夔州时期多病独登，萧瑟秋景中凝练身世之悲。"
        },
        motifs: ["离乱", "壮游"], moods: ["悲怆", "孤寂"],
        confidence: "B", sources: ["《杜甫年谱》", "《杜工部集》"],
        note: "与李白遇赦处同为白帝城区域，可构成同途异世比较。"
      },
      {
        id: "df09", year: 768, era: "大历三年", place: "yueyang", title: "登岳阳楼",
        historyQuote: "大历三年，出峡，泊岳阳。",
        historySource: "《杜甫年谱》",
        work: {
          title: "登岳阳楼", year: 768,
          text: "吴楚东南坼，乾坤日夜浮。\n亲朋无一字，老病有孤舟。",
          background: "出峡后泊岳阳登楼，壮阔景象反衬漂泊孤苦。"
        },
        motifs: ["壮游", "离乱"], moods: ["孤寂", "悲怆"],
        confidence: "B", sources: ["《杜甫年谱》", "《杜工部集》"],
        note: "晚年漂泊湖湘的起点。"
      },
      {
        id: "df10", year: 770, era: "大历五年", place: "leiyang", title: "卒于舟中",
        historyQuote: "大历中，……卒，年五十九。",
        historySource: "《新唐书·杜甫传》",
        work: {
          title: "江南逢李龟年", year: 770,
          text: "正是江南好风景，落花时节又逢君。",
          background: "晚年流寓江南与旧友重逢，繁华落尽的怅惘。"
        },
        motifs: ["交游", "离乱"], moods: ["怅惘"],
        confidence: "C", sources: ["《新唐书·杜甫传》", "《杜甫年谱》"],
        note: "卒地有耒阳舟中与长沙之说，置信度 C，待考。"
      }
    ]
  },
  {
    id: "su_shi", name: "苏轼", courtesy: "子瞻", dynasty: "宋", birth: 1037, death: 1101,
    birthplace: "眉州眉山县", intro: "北宋文学家，号东坡居士。一生屡经贬谪，由眉山出川，历杭州、密州、徐州、黄州、惠州、儋州，终北归卒于常州。",
    events: [
      {
        id: "ss01", year: 1037, era: "景祐四年", place: "meishan", title: "生于眉山",
        historyQuote: "苏轼，字子瞻，眉州眉山人。",
        historySource: "《宋史·苏轼传》",
        work: null,
        motifs: [], moods: [],
        confidence: "A", sources: ["《宋史·苏轼传》"],
        note: "父苏洵，弟苏辙，三苏并称。"
      },
      {
        id: "ss02", year: 1057, era: "嘉祐二年", place: "bianjing", title: "进士及第",
        historyQuote: "嘉祐二年，试礼部。主司欧阳修得其文，大惊，以为异人。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "和子由渑池怀旧", year: 1061,
          text: "人生到处知何似，应似飞鸿踏雪泥。\n泥上偶然留指爪，鸿飞那复计东西。",
          background: "与弟苏辙赴京途中经渑池，后追和旧作。"
        },
        motifs: ["壮游", "交游"], moods: ["怅惘"],
        confidence: "B", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "节点取1057年及第，作品系于1061年。"
      },
      {
        id: "ss03", year: 1073, era: "熙宁六年", place: "hangzhou", title: "通判杭州",
        historyQuote: "安石滋怒，使御史谢景温论奏其过，穷治无所得，轼遂请外，通判杭州。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "饮湖上初晴后雨", year: 1073,
          text: "水光潋滟晴方好，山色空蒙雨亦奇。\n欲把西湖比西子，淡妆浓抹总相宜。",
          background: "通判杭州期间游西湖，写下咏湖名篇。"
        },
        motifs: ["贬谪"], moods: ["旷达"],
        confidence: "A", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "因与王安石政见不合而请外任。"
      },
      {
        id: "ss04", year: 1076, era: "熙宁九年", place: "mizhou", title: "密州中秋",
        historyQuote: "徙密州。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "水调歌头·明月几时有", year: 1076,
          text: "人有悲欢离合，月有阴晴圆缺，此事古难全。\n但愿人长久，千里共婵娟。",
          background: "密州超然台中秋望月，怀念远在齐州的弟弟苏辙。"
        },
        motifs: ["送别"], moods: ["怅惘", "旷达"],
        confidence: "A", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "超然台为密州故城西北台。"
      },
      {
        id: "ss05", year: 1077, era: "熙宁十年", place: "xuzhou", title: "徐州抗洪",
        historyQuote: "会河决曹村，泛于梁山泊……轼庐于其上，过家不入，使官吏分堵以守，卒全其城。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "永遇乐·彭城夜宿燕子楼", year: 1078,
          text: "燕子楼空，佳人何在，空锁楼中燕。",
          background: "知徐州次年夜宿燕子楼，感怀古今。"
        },
        motifs: ["壮游"], moods: ["旷达"],
        confidence: "A", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "抗洪事迹为本传明载，可与诗文互证。"
      },
      {
        id: "ss06", year: 1079, era: "元丰二年", place: "huzhou", title: "乌台诗案",
        historyQuote: "以诗讪谤，逮赴台狱，欲置之死，锻炼久之不决。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "湖州谢上表", year: 1079,
          text: "陛下知其愚不适时，难以追陪新进；察其老不生事，或能牧养小民。",
          background: "知湖州上表自陈，被御史台指为讥讽新法，遂成诗案。"
        },
        motifs: ["贬谪", "离乱"], moods: ["愤懑", "悲怆"],
        confidence: "A", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "人生最大转折，此后一贬再贬。"
      },
      {
        id: "ss07", year: 1082, era: "元丰五年", place: "huangzhou", title: "黄州东坡",
        historyQuote: "神宗独怜之，以黄州团练副使安置。轼与田父野老，相从溪山间，筑室于东坡，自号东坡居士。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "念奴娇·赤壁怀古", year: 1082,
          text: "大江东去，浪淘尽，千古风流人物。\n……\n人生如梦，一尊还酹江月。",
          background: "贬黄州期间游赤壁，借古人成败抒自身旷达；《定风波》《寒食帖》亦作于此期。"
        },
        motifs: ["贬谪", "归隐"], moods: ["旷达", "孤寂"],
        confidence: "A", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "与柳宗元永州构成「异途异世」贬谪母题对照。"
      },
      {
        id: "ss08", year: 1094, era: "绍圣元年", place: "huizhou", title: "贬惠州",
        historyQuote: "绍圣元年，……贬宁远军节度副使，惠州安置。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "惠州一绝", year: 1095,
          text: "罗浮山下四时春，卢橘杨梅次第新。\n日啖荔枝三百颗，不辞长作岭南人。",
          background: "南贬岭南，于困顿中写出随遇而安的旷达。"
        },
        motifs: ["贬谪"], moods: ["旷达"],
        confidence: "A", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "节点取1094年贬谪，作品系于次年。"
      },
      {
        id: "ss09", year: 1097, era: "绍圣四年", place: "danzhou", title: "再贬儋州",
        historyQuote: "又贬琼州别驾，居昌化。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "六月二十日夜渡海", year: 1100,
          text: "九死南荒吾不恨，兹游奇绝冠平生。",
          background: "北归渡琼州海峡时作，回顾海南三年。"
        },
        motifs: ["贬谪", "离乱"], moods: ["超脱", "旷达"],
        confidence: "A", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "节点取1097年贬儋，作品系于1100年北归，展示时标明。"
      },
      {
        id: "ss10", year: 1101, era: "建中靖国元年", place: "changzhou", title: "北归卒于常州",
        historyQuote: "更三大赦，遂提举玉局观，复朝奉郎。……卒，年六十六。",
        historySource: "《宋史·苏轼传》",
        work: {
          title: "自题金山画像", year: 1101,
          text: "心似已灰之木，身如不系之舟。\n问汝平生功业，黄州惠州儋州。",
          background: "北归途中自题画像，以三处贬所概括一生。"
        },
        motifs: ["贬谪", "归隐"], moods: ["超脱", "怅惘"],
        confidence: "A", sources: ["《宋史·苏轼传》", "《东坡乐府》"],
        note: "「黄州惠州儋州」正是全项目四象限比较的最佳收束句。"
      }
    ]
  }
];
