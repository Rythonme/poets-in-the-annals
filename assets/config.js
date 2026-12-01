// 全局配置：母题、情绪、四象限、置信度
window.APP_CONFIG = {
  // 腾讯位置服务 Key（WebGL JavaScript API，已绑定域名白名单 rythonme.github.io）。
  // 公开站直连时自动拼入 GL JS URL；本地代理模式不使用此 Key。
  mapKey: "Q4HBZ-BQ7YT-4EBXZ-LV7Q5-2IASE-E4FMP",
  motifs: {
    zhuangyou: { label: "壮游", desc: "出蜀、漫游、登临" },
    bianzhe: { label: "贬谪", desc: "贬官、流放、外任" },
    jiaoyou: { label: "交游", desc: "相遇、唱和、师友" },
    luanli: { label: "离乱", desc: "战乱、避乱、流寓" },
    guiyin: { label: "归隐", desc: "隐居、求仙、退隐" },
    songbie: { label: "送别", desc: "赠别、怀人、相思" },
    biansai: { label: "边塞", desc: "从军、戍边、西域" },
    daowang: { label: "悼亡", desc: "丧亲、悼亡、哀思" }
  },
  moods: {
    kuangda: { label: "旷达" },
    guji: { label: "孤寂" },
    fenmen: { label: "愤懑" },
    beichuang: { label: "悲怆" },
    xinxi: { label: "欣喜" },
    changwang: { label: "怅惘" },
    tuotuo: { label: "超脱" }
  },
  quadrants: {
    "同途同世": { desc: "同地 + 同年：相遇与交游", axis: "时空重合" },
    "同途异世": { desc: "同地 + 异年：地点记忆层叠", axis: "地点锁定" },
    "异途同世": { desc: "异地 + 同年：时代横切面", axis: "年份锁定" },
    "异途异世": { desc: "异地 + 异年：须有共同母题", axis: "母题锁定" }
  },
  confidence: {
    A: "正史 + 年谱 + 作品题注三方互证",
    B: "两类文献互证，坐标据 CHGIS/Hartwell",
    C: "单一文献或坐标存疑，待考",
    "存疑": "文献冲突，地图上不落针"
  },
  notice: "历史政区与疆域为示意性复原，不替代严谨测绘成果；本样板仅以文字考据标注当年归属，未绘制未经查证的历史边界。"
};
