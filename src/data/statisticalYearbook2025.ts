// 数据来源：《中国统计年鉴2025》
// 维度1：就业人员年底数(万人)
// 维度2：城镇非私营/私营单位就业人员年平均工资(元)
// 维度3：高校毕业生人数(万人)
// 省份名称必须与 china.json geoJson 中的 properties.name 完全一致

export interface ProvinceData {
  name: string;
  employment: number | null;      // 就业人员年底数(万人)
  salaryPublic: number | null;    // 城镇非私营单位年平均工资(元)
  salaryPrivate: number | null;   // 城镇私营单位年平均工资(元)
  graduates: number | null;       // 高校毕业生人数(万人)
  salaryAvg: number | null;       // 平均工资(非私营+私营)/2
}

export const provinceStatisticalData: ProvinceData[] = [
  { name: '北京市', employment: 1118, salaryPublic: 224608, salaryPrivate: 106905, graduates: 16.01, salaryAvg: 165756 },
  { name: '天津市', employment: 634, salaryPublic: 142437, salaryPrivate: 73657, graduates: 16.01, salaryAvg: 108047 },
  { name: '河北省', employment: 3614, salaryPublic: 97046, salaryPrivate: 52374, graduates: null, salaryAvg: 74710 },
  { name: '山西省', employment: 1682, salaryPublic: 97781, salaryPrivate: 51010, graduates: 27.4, salaryAvg: 74395 },
  { name: '内蒙古自治区', employment: 1198, salaryPublic: 113172, salaryPrivate: 59217, graduates: 15.37, salaryAvg: 86194 },
  { name: '辽宁省', employment: 2074, salaryPublic: 99069, salaryPrivate: 55179, graduates: 36.31, salaryAvg: 77124 },
  { name: '吉林省', employment: 1161, salaryPublic: null, salaryPrivate: null, graduates: null, salaryAvg: null },
  { name: '黑龙江省', employment: 1305, salaryPublic: 99007, salaryPrivate: 48621, graduates: 25.73, salaryAvg: 73814 },
  { name: '上海市', employment: 1330, salaryPublic: 239557, salaryPrivate: 113914, graduates: null, salaryAvg: 176735 },
  { name: '江苏省', employment: 4793, salaryPublic: 129220, salaryPrivate: 78114, graduates: 62.2, salaryAvg: 103667 },
  { name: '浙江省', employment: 3924, salaryPublic: 137239, salaryPrivate: 77230, graduates: 37.51, salaryAvg: 107234 },
  { name: '安徽省', employment: 3171, salaryPublic: 105416, salaryPrivate: 60610, graduates: 48.56, salaryAvg: 83013 },
  { name: '福建省', employment: 2175, salaryPublic: 112377, salaryPrivate: 69055, graduates: 31.68, salaryAvg: 90716 },
  { name: '江西省', employment: 2198, salaryPublic: 95750, salaryPrivate: 56492, graduates: 42.89, salaryAvg: 76121 },
  { name: '山东省', employment: 5315, salaryPublic: 108131, salaryPrivate: 61196, graduates: null, salaryAvg: 84663 },
  { name: '河南省', employment: 4800, salaryPublic: 86199, salaryPrivate: 50625, graduates: 87.04, salaryAvg: 68412 },
  { name: '湖北省', employment: 3211, salaryPublic: null, salaryPrivate: null, graduates: null, salaryAvg: null },
  { name: '湖南省', employment: 3198, salaryPublic: 97170, salaryPrivate: 60537, graduates: 47.06, salaryAvg: 78853 },
  { name: '广东省', employment: 7061, salaryPublic: 135395, salaryPrivate: 80976, graduates: 84.0, salaryAvg: 108185 },
  { name: '广西壮族自治区', employment: 2483, salaryPublic: 96547, salaryPrivate: 52456, graduates: 43.0, salaryAvg: 74501 },
  { name: '海南省', employment: 551, salaryPublic: 117433, salaryPrivate: 65299, graduates: null, salaryAvg: 91366 },
  { name: '重庆市', employment: 1651, salaryPublic: 117546, salaryPrivate: 65098, graduates: 36.7, salaryAvg: 91322 },
  { name: '四川省', employment: 4663, salaryPublic: 110177, salaryPrivate: 63161, graduates: 65.0, salaryAvg: 86669 },
  { name: '贵州省', employment: 1869, salaryPublic: null, salaryPrivate: null, graduates: null, salaryAvg: null },
  { name: '云南省', employment: 2707, salaryPublic: 110206, salaryPrivate: 55317, graduates: 36.7, salaryAvg: 82761 },
  { name: '西藏自治区', employment: 195, salaryPublic: null, salaryPrivate: null, graduates: null, salaryAvg: null },
  { name: '陕西省', employment: 2067, salaryPublic: 111921, salaryPrivate: 58791, graduates: 43.94, salaryAvg: 85356 },
  { name: '甘肃省', employment: 1297, salaryPublic: 101173, salaryPrivate: 52499, graduates: 9.41, salaryAvg: 76836 },
  { name: '青海省', employment: 267, salaryPublic: 122787, salaryPrivate: 57042, graduates: null, salaryAvg: 89914 },
  { name: '宁夏回族自治区', employment: 336, salaryPublic: 120355, salaryPrivate: 62509, graduates: null, salaryAvg: 91432 },
  { name: '新疆维吾尔自治区', employment: 1391, salaryPublic: 116329, salaryPrivate: 63862, graduates: null, salaryAvg: 90095 },
];

// 全国汇总数据
export const nationalSummary = {
  employment: 73439,
  salaryPublic: 124110,
  salaryPrivate: 69476,
  graduates: 1179,
};

// 城市下钻数据（省份名必须与 china.json 中的 name 字段匹配）
export const cityDrillDataV2: Record<string, { name: string; employment: number; salaryAvg: number | null; grads: number | null; topIndustry: string }[]> = {
  '广东省': [
    { name: '广州', employment: 1420, salaryAvg: 108000, grads: 35, topIndustry: '互联网/电商' },
    { name: '深圳', employment: 1250, salaryAvg: 118000, grads: 28, topIndustry: '信息技术/金融' },
    { name: '东莞', employment: 580, salaryAvg: 72000, grads: 8, topIndustry: '制造业/电子' },
    { name: '佛山', employment: 520, salaryAvg: 70000, grads: 9, topIndustry: '家电/陶瓷' },
  ],
  '北京市': [
    { name: '海淀区', employment: 380, salaryAvg: 185000, grads: 7, topIndustry: '互联网/科研' },
    { name: '朝阳区', employment: 320, salaryAvg: 168000, grads: 3, topIndustry: '金融/传媒' },
    { name: '昌平区', employment: 180, salaryAvg: 142000, grads: 3, topIndustry: '科技/教育' },
    { name: '通州区', employment: 120, salaryAvg: 125000, grads: 2, topIndustry: '文创/商务' },
  ],
  '上海市': [
    { name: '浦东新区', employment: 420, salaryAvg: 178000, grads: 5, topIndustry: '金融/科技' },
    { name: '徐汇区', employment: 280, salaryAvg: 162000, grads: 4, topIndustry: '生物医药/AI' },
    { name: '闵行区', employment: 220, salaryAvg: 138000, grads: 3, topIndustry: '制造/航空' },
    { name: '松江区', employment: 180, salaryAvg: 115000, grads: 4, topIndustry: '教育/文创' },
  ],
  '浙江省': [
    { name: '杭州', employment: 980, salaryAvg: 132000, grads: 19, topIndustry: '互联网/电商' },
    { name: '宁波', employment: 620, salaryAvg: 108000, grads: 8, topIndustry: '港口贸易/制造' },
    { name: '温州', employment: 450, salaryAvg: 88000, grads: 6, topIndustry: '轻工/商贸' },
    { name: '嘉兴', employment: 380, salaryAvg: 92000, grads: 4, topIndustry: '纺织/新能源' },
  ],
  '江苏省': [
    { name: '南京', employment: 850, salaryAvg: 128000, grads: 25, topIndustry: '软件/教育' },
    { name: '苏州', employment: 920, salaryAvg: 125000, grads: 12, topIndustry: '制造/生物医药' },
    { name: '无锡', employment: 520, salaryAvg: 112000, grads: 7, topIndustry: '物联网/机械' },
    { name: '常州', employment: 380, salaryAvg: 102000, grads: 5, topIndustry: '新能源/装备' },
  ],
  '四川省': [
    { name: '成都', employment: 1680, salaryAvg: 105000, grads: 42, topIndustry: '游戏/软件' },
    { name: '绵阳', employment: 280, salaryAvg: 85000, grads: 9, topIndustry: '电子/军工' },
    { name: '德阳', employment: 220, salaryAvg: 78000, grads: 5, topIndustry: '装备/能源' },
    { name: '宜宾', employment: 180, salaryAvg: 72000, grads: 4, topIndustry: '白酒/化工' },
  ],
  '河南省': [
    { name: '郑州', employment: 1520, salaryAvg: 88000, grads: 35, topIndustry: '物流/商贸' },
    { name: '洛阳', employment: 520, salaryAvg: 78000, grads: 12, topIndustry: '制造/文旅' },
    { name: '新乡', employment: 320, salaryAvg: 68000, grads: 9, topIndustry: '电池/纺织' },
    { name: '南阳', employment: 280, salaryAvg: 62000, grads: 8, topIndustry: '农业/医药' },
  ],
  '山东省': [
    { name: '济南', employment: 1180, salaryAvg: 105000, grads: 22, topIndustry: '软件/制造' },
    { name: '青岛', employment: 1350, salaryAvg: 108000, grads: 20, topIndustry: '家电/港口' },
    { name: '烟台', employment: 580, salaryAvg: 95000, grads: 10, topIndustry: '食品/机械' },
    { name: '潍坊', employment: 480, salaryAvg: 85000, grads: 9, topIndustry: '农业/动力' },
  ],
  '陕西省': [
    { name: '西安', employment: 980, salaryAvg: 102000, grads: 35, topIndustry: '航空航天/软件' },
    { name: '咸阳', employment: 280, salaryAvg: 78000, grads: 5, topIndustry: '能源/纺织' },
    { name: '宝鸡', employment: 220, salaryAvg: 72000, grads: 3, topIndustry: '钛业/装备' },
    { name: '榆林', employment: 180, salaryAvg: 88000, grads: 1, topIndustry: '能源/化工' },
  ],
  '湖北省': [
    { name: '武汉', employment: 1650, salaryAvg: null, grads: null, topIndustry: '光电子/汽车' },
    { name: '宜昌', employment: 280, salaryAvg: null, grads: null, topIndustry: '化工/水电' },
    { name: '襄阳', employment: 250, salaryAvg: null, grads: null, topIndustry: '汽车/装备' },
    { name: '荆州', employment: 200, salaryAvg: null, grads: null, topIndustry: '石化/农业' },
  ],
};
