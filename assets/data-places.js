// 地点字典：古地名 / 当年政区 / 今地名 / GCJ-02 近似坐标 / 置信度
window.PLACES = {
  jiangyou: {
    ancient: "绵州昌隆县青莲乡", modern: "四川绵阳江油市青莲镇", regime: "唐·剑南道绵州",
    latlng: [31.78, 104.75], confidence: "B",
    note: "李白出生地有蜀中与碎叶二说，此处取蜀中说；坐标约。"
  },
  jingmen: {
    ancient: "荆门山", modern: "湖北宜昌猇亭区长江南岸", regime: "唐·峡州夷陵县",
    latlng: [30.30, 111.30], confidence: "B",
    note: "非今荆门市，乃宜昌长江边荆门山，《渡荆门送别》所指。"
  },
  anlu: {
    ancient: "安州安陆县", modern: "湖北孝感安陆市", regime: "唐·淮南道安州",
    latlng: [31.26, 113.68], confidence: "A", note: "李白酒隐安陆，娶许氏。"
  },
  changan: {
    ancient: "京兆府长安县", modern: "陕西西安", regime: "唐·京兆府 / 宋·永兴军路",
    latlng: [34.27, 108.95], confidence: "A", note: "唐长安城与今西安城墙范围不同，坐标取宫城一带。"
  },
  luoyang: {
    ancient: "东都洛阳", modern: "河南洛阳", regime: "唐·河南府",
    latlng: [34.62, 112.45], confidence: "A", note: "天宝三载李白与杜甫初逢于此。"
  },
  liangyuan: {
    ancient: "梁园（汴州浚仪）", modern: "河南开封", regime: "唐·河南道汴州",
    latlng: [34.80, 114.31], confidence: "B", note: "李白杜甫高适同游梁宋，坐标约。"
  },
  jinling: {
    ancient: "昇州江宁县", modern: "江苏南京", regime: "唐·江南道昇州",
    latlng: [32.06, 118.80], confidence: "A", note: "六朝故都，李白多次往来。"
  },
  baidicheng: {
    ancient: "夔州白帝城", modern: "重庆奉节县白帝镇", regime: "唐·夔州奉节县",
    latlng: [31.02, 109.57], confidence: "A", note: "759 年李白遇赦放舟处；杜甫夔州时期亦在此区域。"
  },
  lushan: {
    ancient: "江州浔阳县庐山", modern: "江西九江庐山", regime: "唐·江州浔阳县",
    latlng: [29.55, 115.98], confidence: "A", note: "760 年李白游庐山作《庐山谣寄卢侍御虚舟》。"
  },
  dangtu: {
    ancient: "宣州当涂县", modern: "安徽马鞍山当涂县", regime: "唐·宣州当涂县",
    latlng: [31.56, 118.50], confidence: "B", note: "李白卒于当涂，史书有作宣城之说，并存。"
  },
  gongyi: {
    ancient: "河南府巩县", modern: "河南郑州巩义市", regime: "唐·河南府巩县",
    latlng: [34.75, 112.98], confidence: "A", note: "杜甫出生地。"
  },
  taishan: {
    ancient: "兖州泰山", modern: "山东泰安泰山", regime: "唐·兖州奉符县",
    latlng: [36.25, 117.10], confidence: "A", note: "《望岳》所在，开元年间漫游齐赵。"
  },
  fengxiang: {
    ancient: "凤翔府", modern: "陕西宝鸡凤翔区", regime: "唐·凤翔府",
    latlng: [34.52, 107.40], confidence: "A", note: "安史之乱中杜甫奔凤翔谒肃宗。"
  },
  qinzhou: {
    ancient: "秦州成纪县", modern: "甘肃天水秦州区", regime: "唐·秦州",
    latlng: [34.58, 105.72], confidence: "B", note: "759 年杜甫弃官客秦州。"
  },
  chengdu: {
    ancient: "成都府", modern: "四川成都", regime: "唐·成都府",
    latlng: [30.66, 104.07], confidence: "A", note: "杜甫结庐成都西郭草堂。"
  },
  yueyang: {
    ancient: "岳州巴陵县岳阳楼", modern: "湖南岳阳岳阳楼", regime: "唐·岳州巴陵县",
    latlng: [29.37, 113.13], confidence: "A", note: "768 年杜甫登岳阳楼。"
  },
  leiyang: {
    ancient: "衡州耒阳县", modern: "湖南衡阳耒阳市", regime: "唐·衡州耒阳县",
    latlng: [26.42, 112.85], confidence: "C", note: "杜甫卒于耒阳舟中之说，异说较多，待考。"
  },
  meishan: {
    ancient: "眉州眉山县", modern: "四川眉山", regime: "宋·成都府路眉州",
    latlng: [30.05, 103.85], confidence: "A", note: "苏轼出生地。"
  },
  bianjing: {
    ancient: "东京开封府", modern: "河南开封", regime: "宋·东京开封府",
    latlng: [34.80, 114.31], confidence: "A", note: "北宋都城汴京，与唐汴州同城。"
  },
  hangzhou: {
    ancient: "杭州钱塘县", modern: "浙江杭州", regime: "宋·两浙路杭州",
    latlng: [30.27, 120.15], confidence: "A", note: "苏轼通判杭州、后知杭州。"
  },
  mizhou: {
    ancient: "密州诸城县超然台", modern: "山东潍坊诸城市", regime: "宋·京东东路密州",
    latlng: [35.99, 119.41], confidence: "A", note: "《水调歌头·明月几时有》作于密州超然台。"
  },
  xuzhou: {
    ancient: "徐州彭城县", modern: "江苏徐州", regime: "宋·京东西路徐州",
    latlng: [34.26, 117.18], confidence: "A", note: "1077 年苏轼知徐州，抗洪护城。"
  },
  huzhou: {
    ancient: "湖州乌程县", modern: "浙江湖州", regime: "宋·两浙路湖州",
    latlng: [30.89, 120.09], confidence: "A", note: "1079 年苏轼知湖州，乌台诗案发于此。"
  },
  huangzhou: {
    ancient: "黄州黄冈县东坡", modern: "湖北黄冈", regime: "宋·荆湖北路黄州",
    latlng: [30.45, 114.87], confidence: "A", note: "1080–1084 年贬黄州，筑室东坡。"
  },
  huizhou: {
    ancient: "惠州归善县", modern: "广东惠州", regime: "宋·广南东路惠州",
    latlng: [23.11, 114.42], confidence: "A", note: "1094 年贬惠州。"
  },
  danzhou: {
    ancient: "昌化军儋耳县", modern: "海南儋州", regime: "宋·广南西路昌化军",
    latlng: [19.52, 109.58], confidence: "A", note: "1097 年再贬儋州。"
  },
  changzhou: {
    ancient: "常州晋陵县", modern: "江苏常州", regime: "宋·两浙路常州",
    latlng: [31.77, 119.95], confidence: "A", note: "1101 年苏轼北归卒于常州。"
  },
  huanghelou: {
    ancient: "江夏黄鹤楼", modern: "湖北武汉武昌黄鹤楼", regime: "唐·鄂州江夏县",
    latlng: [30.55, 114.30], confidence: "A", note: "崔颢题诗在前，李白登临在后，同途异世典型案例。"
  },
  yongzhou: {
    ancient: "永州零陵县", modern: "湖南永州", regime: "唐·永州",
    latlng: [26.42, 111.61], confidence: "A", note: "柳宗元贬永州，与苏轼黄州构成贬谪母题的异途异世对照。"
  }
};
