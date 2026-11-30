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
  }
];
