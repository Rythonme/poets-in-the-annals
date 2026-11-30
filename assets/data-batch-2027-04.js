// 深度补齐批次 2027-04：近代 2 人各补 7 节点，40 人全员达 10 节点
window.DATA_BATCHES = window.DATA_BATCHES || [];
window.DATA_BATCHES.push({
  id: "2027-04",
  label: "深度补齐 2027-04 · 近代",
  places: {
    nantong:{ancient:"南通州",modern:"江苏南通",regime:"清·江苏省通州直隶州",latlng:[32.02,120.89],confidence:"A",note:"王国维曾任教南通师范学堂。"},
    beijing:{ancient:"京师顺天府",modern:"北京",regime:"清·顺天府",latlng:[39.91,116.40],confidence:"A",note:"王国维任学部官职，坐标取北京内城。"},
    qinghua:{ancient:"清华园",modern:"北京海淀清华大学",regime:"民国·京兆地方",latlng:[40.00,116.33],confidence:"A",note:"清华研究院导师任所。"},
    tokyo:{ancient:"东京",modern:"日本东京",regime:"日本·东京府",latlng:[35.68,139.69],confidence:"B",note:"秋瑾1904年留学日本，境外节点仅作行迹示意。"}
  },
  patches: [
    {personId:"wang_guowei",events:[
      {id:"wgw04",year:1893,era:"光绪十九年",place:"haining",title:"应童子试，不终场而去",hist:"王国维少应童子试，以不喜制艺，遂弃举业。",src:"《王国维年谱》",work:null,motifs:[],moods:[],conf:"B",refs:["《王国维年谱》"],note:"弃举业为其学术转向起点。"},
      {id:"wgw05",year:1897,era:"光绪二十三年",place:"shanghai",title:"入时务报馆，接触新学",hist:"王国维入上海时务报馆工作，始广涉西学。",src:"《王国维年谱》",work:null,motifs:[],moods:[],conf:"B",refs:["《王国维年谱》"],note:"时务报为维新派重要刊物。"},
      {id:"wgw06",year:1901,era:"光绪二十七年",place:"shanghai",title:"译述西学，研究哲学",hist:"王国维译述西学著作，潜心哲学、美学。",src:"《王国维年谱》",work:null,motifs:[],moods:[],conf:"B",refs:["《王国维年谱》"],note:"其学术视野由此拓宽。"},
      {id:"wgw07",year:1903,era:"光绪二十九年",place:"nantong",title:"任教南通师范学堂",hist:"王国维任南通师范学堂教习。",src:"《王国维年谱》",work:null,motifs:[],moods:[],conf:"B",refs:["《王国维年谱》"],note:"南通师范为张謇创办。"},
      {id:"wgw08",year:1907,era:"光绪三十三年",place:"beijing",title:"任学部总务司行走",hist:"王国维入京，任学部总务司行走。",src:"《王国维年谱》",work:null,motifs:[],moods:[],conf:"A",refs:["《王国维年谱》"],note:"此后长期在京任职。"},
      {id:"wgw09",year:1911,era:"宣统三年",place:"beijing",title:"宋元戏曲考成，开戏曲史之学",hist:"王国维著宋元戏曲考，为戏曲史奠基之作。",src:"《王国维年谱》",work:null,motifs:[],moods:[],conf:"A",refs:["《王国维年谱》","《宋元戏曲考》"],note:"与《人间词话》同为学术里程碑。"},
      {id:"wgw10",year:1925,era:"民国十四年",place:"qinghua",title:"任清华研究院导师",hist:"王国维任清华学校研究院导师，与梁启超、陈寅恪、赵元任并称。",src:"《王国维年谱》",work:null,motifs:[],moods:[],conf:"A",refs:["《王国维年谱》"],note:"两年后自沉昆明湖。"}
    ]},
    {personId:"qiu_jin",events:[
      {id:"qj04",year:1890,era:"光绪十六年",place:"shanyin",title:"随父宦游，习诗文剑术",hist:"秋瑾幼随父宦游，性好习武，慕侠义。",src:"《秋瑾年谱》",work:null,motifs:[],moods:[],conf:"B",refs:["《秋瑾年谱》"],note:"少年事据年谱。"},
      {id:"qj05",year:1903,era:"光绪二十九年",place:"beijing",title:"随夫入京，目睹时局",hist:"秋瑾随夫王廷钧入京，目睹戊戌后政局。",src:"《秋瑾年谱》",work:null,motifs:[],moods:["愤懑"],conf:"B",refs:["《秋瑾年谱》"],note:"其革命思想渐成于此。"},
      {id:"qj06",year:1904,era:"光绪三十年",place:"tokyo",title:"东渡日本留学",hist:"秋瑾东渡日本，入青山实践女学校。",src:"《秋瑾年谱》",work:{t:"黄海舟中日人索句并见日俄战争地图",y:1905,text:"万里乘风去复来，只身东海挟春雷。",bg:"往返日本途中所作，感日俄战争而愤清廷。"},motifs:["壮游"],moods:["愤懑"],conf:"A",refs:["《秋瑾年谱》","《秋瑾集》"],note:"境外节点，仅作行迹示意。"},
      {id:"qj07",year:1905,era:"光绪三十一年",place:"shanghai",title:"加入光复会与同盟会",hist:"秋瑾归国后加入光复会，旋又入同盟会。",src:"《秋瑾年谱》",work:null,motifs:[],moods:[],conf:"A",refs:["《秋瑾年谱》"],note:"上海为革命联络中心。"},
      {id:"qj08",year:1906,era:"光绪三十二年",place:"shaoxing",title:"接任大通学堂，联络会党",hist:"秋瑾主持大通师范学堂，联络江浙会党，组织光复军。",src:"《秋瑾年谱》",work:null,motifs:[],moods:[],conf:"A",refs:["《秋瑾年谱》"],note:"大通学堂在绍兴城内。"},
      {id:"qj09",year:1907,era:"光绪三十三年",place:"shanghai",title:"与徐锡麟约定皖浙同时起义",hist:"秋瑾与徐锡麟密约，拟皖浙同时举事。",src:"《秋瑾年谱》",work:null,motifs:[],moods:[],conf:"B",refs:["《秋瑾年谱》"],note:"事泄后徐锡麟先期起事。"},
      {id:"qj10",year:1907,era:"光绪三十三年",place:"shaoxing",title:"被捕，就义前留下绝笔",hist:"瑾被捕，审讯中只书「秋风秋雨愁煞人」八字。",src:"《秋瑾年谱》",work:null,motifs:[],moods:["悲怆"],conf:"B",refs:["《秋瑾年谱》"],note:"绝笔文字流传有异文，待考。"}
    ]}
  ]
});
