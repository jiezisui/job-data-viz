// ============ 毕业去向趋势数据 (2020-2024届) ============
export const destinationTrendData = {
  years: ['2020届', '2021届', '2022届', '2023届', '2024届'],
  overall: {
    employed: [67.7, 65.3, 62.2, 62, 60.6],
    freelance: [1.7, 1.7, 2, 2.2, 2.5],
    startup: [1.2, 1.2, 1.2, 1.4, 1.6],
    military: [0.3, 0.4, 0.5, 0.5, 0.5],
    postgraduate: [18, 19.2, 20.1, 20.3, 21.5],
    preparingExam: [5.7, 5.8, 6.5, 6.2, 5.4],
    unemployed: [5.2, 6.9, 7.1, 7.4, 7.9],
  },
  dualFirstClass: {
    employed: [53.9, 50.8, 48.1, 47.1, 44.3],
    freelance: [0.9, 0.9, 1.1, 1.2, 1.2],
    startup: [0.8, 0.6, 0.7, 0.7, 0.8],
    military: [0.4, 0.3, 0.2, 0.3, 0.2],
    postgraduate: [35.6, 39.3, 41, 42.3, 45.4],
    preparingExam: [5.7, 3.7, 5.4, 4.7, 4.1],
    unemployed: [3.2, 4.1, 3.2, 3.7, 4.0],
  },
  localCollege: {
    employed: [70.4, 68.2, 65.1, 65, 63.9],
    freelance: [1.9, 1.9, 2.2, 2.5, 2.7],
    startup: [1.4, 1.3, 1.3, 1.5, 1.7],
    military: [0.3, 0.4, 0.5, 0.6, 0.6],
    postgraduate: [14.5, 15.2, 15.9, 15.8, 16.7],
    preparingExam: [5.8, 6.7, 7.4, 6.5, 5.7],
    unemployed: [5.7, 6.3, 7.6, 8.1, 8.7],
  },
};

// ============ 去向落实率趋势 ============
export const employmentRateTrend = {
  years: ['2020届', '2021届', '2022届', '2023届', '2024届'],
  overall: [85.7, 86.0, 86.0, 86.4, 86.7],
  dualFirstClass: [91.4, 90.5, 90.1, 91.2, 91.9],
  localCollege: [84.4, 84.9, 85.1, 85.4, 85.6],
};

// ============ 区域落实率 ============
export const regionRateData = {
  regions: ['东部地区', '西部地区', '中部地区', '东北地区'],
  rates2024: [87.5, 86.9, 86.3, 84.2],
  rates2023: [87.2, 86.4, 86.1, 83.6],
  rates2022: [88.0, 85.9, 85.2, 84.4],
};

// ============ 经济圈数据 ============
export const economicZoneData = {
  zones: ['珠三角地区', '长三角地区', '京津冀地区'],
  rates2024: [90.3, 89.8, 86.8],
  rates2023: [90.3, 89.3, 86.6],
  rates2022: [90.7, 88.9, 86.0],
};

// ============ 区域就业分布 ============
export const regionEmploymentData = {
  regions: ['东部地区', '西部地区', '中部地区', '东北地区'],
  employmentRatio: [50.3, 25.3, 20.3, 4.1],
  graduateRatio: [37.5, 27.1, 26.5, 8.9],
  realizationRate: [87.5, 86.9, 86.3, 84.2],
};

// ============ 经济圈就业情况 ============
export const zoneEmploymentData = {
  zones: ['长三角地区', '珠三角地区', '京津冀地区'],
  employmentRatio: [22.2, 20.2, 8.2],
  graduateRatio: [15.0, 13.6, 9.2],
  realizationRate: [89.8, 90.3, 86.8],
};

// ============ 学科门类数据 ============
export const disciplineData = {
  disciplines: ['工学', '经济学', '理学', '管理学', '农学', '文学', '艺术学', '历史学', '医学', '法学', '教育学'],
  employmentRate2024: [89.6, 84.1, 86.6, 86.5, 88.7, 84.4, 83.8, 87.2, 85.2, 78.4, 86.9],
  salary2024: [6841, 6280, 6115, 6075, 5842, 5789, 5735, 5493, 5445, 5610, 5085],
  salaryGrowth5yr: [111, 101, 85, 96, 91, 78, 81, 70, 91, 89, 70],
};

// ============ 专业类落实率排名 Top 15 ============
export const majorRankingData = {
  majors: [
    '能源动力类', '电气类', '仪器类', '安全科学与工程类', '机械类',
    '矿业类', '公共卫生与预防医学类', '自动化类', '工业工程类', '材料类',
    '生物医学工程类', '化工与制药类', '土木类', '物流管理与工程类', '交通运输类'
  ],
  rates2024: [96.4, 95.8, 94.9, 94.7, 93.9, 93.6, 93.2, 93.2, 92.6, 92.3, 91.9, 91.5, 91.2, 91.1, 90.4],
};

// ============ 就业行业分布 ============
export const industryData = {
  industries: [
    '教育业', '信息传输、软件和信息技术服务业', '金融业', '建筑业',
    '电子电气设备制造业', '政府及公共管理', '医疗和社会护理服务业',
    '文化、体育和娱乐业', '零售业', '机械设备制造业'
  ],
  percentages2024: [13.9, 8.3, 7.6, 6.7, 6.6, 6.3, 6.0, 5.1, 4.1, 3.6],
};

// ============ 职业类分布 ============
export const occupationData = {
  occupations: [
    '中小学教育', '行政/后勤', '财务/审计/税务/统计', '销售',
    '计算机与数据处理', '医疗保健/紧急救助', '金融', '互联网开发及应用',
    '媒体/出版', '电气/电子'
  ],
  percentages2024: [9.4, 7.4, 7.2, 7.1, 5.6, 5.2, 5.1, 5.1, 5.0, 3.9],
};

// ============ 月收入趋势 ============
export const salaryTrendData = {
  years: ['2020届', '2021届', '2022届', '2023届', '2024届'],
  overall: [5471, 5833, 5990, 6050, 6199],
  dualFirstClass: [6567, 7058, 7379, 7371, 7783],
  localCollege: [5158, 5501, 5626, 5704, 5882],
};

// ============ 专业类月收入排名 ============
export const majorSalaryData = {
  majors: [
    '电子信息类', '机械类', '电气类', '仪器类', '自动化类',
    '生物医学工程类', '计算机类', '能源动力类', '安全科学与工程类', '材料类'
  ],
  salary2024: [7025, 7007, 6965, 6936, 6924, 6869, 6846, 6841, 6725, 6722],
};

// ============ 专业预警 ============
export const majorWarningData = {
  red: ['公共事业管理', '音乐表演', '绘画', '法学', '美术学'],
  yellow: ['投资学', '应用心理学', '广播电视学', '学前教育'],
  green: ['电气工程及其自动化', '微电子科学与工程', '机械电子工程', '新能源科学与工程', '车辆工程', '机器人工程'],
};

// ============ 未就业比例变化 ============
export const unemploymentTrendData = {
  years: ['2020届', '2021届', '2022届', '2023届', '2024届'],
  unemployed: [5.2, 6.9, 7.1, 7.4, 7.9],
  preparingExam: [5.7, 5.8, 6.5, 6.2, 5.4],
  total: [10.9, 12.7, 13.6, 13.6, 13.3],
};

// ============ 热门专业落实率 ============
export const hotMajorData = {
  majors: [
    '电气工程及其自动化', '机械电子工程', '机械设计制造及其自动化', '自动化', '车辆工程',
    '物流管理', '化学工程与工艺', '商务英语', '土木工程', '工程管理'
  ],
  rates: [95.7, 95.3, 94.7, 94.5, 93.6, 92.0, 91.9, 90.4, 90.4, 90.2],
};

// ============ 学科到行业流向数据 (桑基图) ============
export const sankeyData = {
  nodes: [
    { name: '工学' }, { name: '管理学' }, { name: '文学' },
    { name: '经济学' }, { name: '理学' }, { name: '教育学' },
    { name: '信息传输、软件和信息技术服务业' },
    { name: '教育业' }, { name: '金融业' },
    { name: '建筑业' }, { name: '制造业' },
    { name: '公共管理' }, { name: '医疗卫生' },
    { name: '文化体育娱乐' }, { name: '零售业' },
  ],
  links: [
    { source: '工学', target: '信息传输、软件和信息技术服务业', value: 25 },
    { source: '工学', target: '制造业', value: 22 },
    { source: '工学', target: '建筑业', value: 18 },
    { source: '管理学', target: '金融业', value: 15 },
    { source: '管理学', target: '零售业', value: 12 },
    { source: '管理学', target: '公共管理', value: 10 },
    { source: '文学', target: '教育业', value: 14 },
    { source: '文学', target: '文化体育娱乐', value: 11 },
    { source: '文学', target: '零售业', value: 8 },
    { source: '经济学', target: '金融业', value: 20 },
    { source: '经济学', target: '公共管理', value: 8 },
    { source: '经济学', target: '零售业', value: 7 },
    { source: '理学', target: '教育业', value: 12 },
    { source: '理学', target: '信息传输、软件和信息技术服务业', value: 10 },
    { source: '教育学', target: '教育业', value: 30 },
    { source: '教育学', target: '文化体育娱乐', value: 6 },
  ],
};

// ============================================================
// ============ 省份级数据（三个维度） ============
// ============================================================

// 维度1：就业倾向分布 —— 各省份就业人数占比（数值越大就业人数越多）
export const provinceEmploymentRatio = [
  { name: '广东', value: 14.2, desc: '制造业、IT业集中，深圳广州吸纳力强' },
  { name: '北京', value: 11.8, desc: '互联网、金融业发达，名校毕业生首选' },
  { name: '上海', value: 10.5, desc: '金融贸易中心，外企和国企机会丰富' },
  { name: '浙江', value: 8.6, desc: '杭州互联网经济、宁波制造业发达' },
  { name: '江苏', value: 8.3, desc: '苏州工业园区、南京高校资源丰富' },
  { name: '山东', value: 6.2, desc: '青岛、济南就业机会多，制造业基础好' },
  { name: '四川', value: 5.8, desc: '成都新一线龙头，西部人才回流明显' },
  { name: '河南', value: 5.1, desc: '郑州交通枢纽，毕业生基数大' },
  { name: '湖北', value: 4.9, desc: '武汉高校林立，光谷科技产业聚集' },
  { name: '福建', value: 4.2, desc: '厦门、福州数字经济蓬勃发展' },
  { name: '湖南', value: 3.8, desc: '长沙文娱产业+工程机械双轮驱动' },
  { name: '安徽', value: 3.5, desc: '合肥科技创新高地，新能源汽车崛起' },
  { name: '陕西', value: 3.3, desc: '西安航空航天、电子信息产业集聚' },
  { name: '河北', value: 3.1, desc: '京津冀协同，雄安新区带动就业' },
  { name: '重庆', value: 2.9, desc: '西南制造业重镇，汽车产业发达' },
  { name: '天津', value: 2.6, desc: '滨海新区制造业，紧邻北京辐射效应' },
  { name: '江西', value: 2.3, desc: '南昌VR产业、景德镇陶瓷文旅' },
  { name: '辽宁', value: 2.1, desc: '沈阳装备制造业，大连港口经济' },
  { name: '云南', value: 1.8, desc: '昆明南亚东南亚辐射中心' },
  { name: '广西', value: 1.7, desc: '南宁东盟合作前沿，北部湾经济区' },
  { name: '山西', value: 1.6, desc: '太原能源转型，煤炭产业升级' },
  { name: '黑龙江', value: 1.4, desc: '哈尔滨工业底蕴，冰雪文旅新兴' },
  { name: '吉林', value: 1.2, desc: '长春汽车产业，一汽集团总部' },
  { name: '贵州', value: 1.1, desc: '贵阳大数据产业，茅台镇文旅' },
  { name: '甘肃', value: 0.9, desc: '兰州西北枢纽，新能源光伏产业' },
  { name: '内蒙古', value: 0.8, desc: '鄂尔多斯能源基地，畜牧业现代化' },
  { name: '新疆', value: 0.7, desc: '乌鲁木齐中亚门户，棉花纺织业' },
  { name: '海南', value: 0.6, desc: '自贸港建设，旅游服务业蓬勃' },
  { name: '宁夏', value: 0.4, desc: '银川新材料、葡萄酒产业' },
  { name: '青海', value: 0.3, desc: '西宁高原特色产业，盐湖化工' },
  { name: '西藏', value: 0.2, desc: '拉萨文旅特色，高原农牧业' },
];

// 维度2：薪资水平分布 —— 各省份平均月薪
export const provinceSalaryData = [
  { name: '北京', value: 10500, desc: '互联网大厂总部、金融街高薪岗位密集' },
  { name: '上海', value: 10200, desc: '陆家嘴金融中心、张江科技园区薪资高' },
  { name: '广东', value: 8800, desc: '深圳南山科技园、广州天河高薪行业多' },
  { name: '浙江', value: 8600, desc: '杭州阿里系、宁波制造业薪资竞争力强' },
  { name: '江苏', value: 8200, desc: '苏州工业园区、南京IT产业薪资高' },
  { name: '天津', value: 7800, desc: '滨海新区制造业、滨海新区金融业' },
  { name: '福建', value: 7600, desc: '厦门软件园、福州数字经济产业' },
  { name: '山东', value: 7200, desc: '青岛海洋经济、济南省会薪资稳步提升' },
  { name: '湖北', value: 7000, desc: '武汉光谷科技、东湖高新区薪资增长快' },
  { name: '四川', value: 6800, desc: '成都高新区、天府新区薪资提升快' },
  { name: '重庆', value: 6600, desc: '两江新区汽车电子、渝中金融服务业' },
  { name: '陕西', value: 6500, desc: '西安高新区软件产业、航空航天' },
  { name: '安徽', value: 6400, desc: '合肥高新区科技创新、蔚来汽车总部' },
  { name: '湖南', value: 6300, desc: '长沙岳麓山科创、工程机械高薪岗位' },
  { name: '辽宁', value: 6100, desc: '沈阳装备制造业、大连软件外包' },
  { name: '河南', value: 5900, desc: '郑州航空港区、洛阳装备制造' },
  { name: '河北', value: 5800, desc: '雄安新区带动、石家庄医药产业' },
  { name: '江西', value: 5700, desc: '南昌VR产业、赣州稀土新材料' },
  { name: '云南', value: 5600, desc: '昆明南亚东南亚辐射、普洱茶产业' },
  { name: '广西', value: 5500, desc: '南宁东盟合作、柳州汽车产业' },
  { name: '山西', value: 5400, desc: '太原能源转型、晋城智能制造' },
  { name: '吉林', value: 5300, desc: '长春一汽集团、吉林石化产业' },
  { name: '黑龙江', value: 5200, desc: '哈尔滨装备制造、大庆能源转型' },
  { name: '贵州', value: 5100, desc: '贵阳大数据产业、遵义白酒经济' },
  { name: '甘肃', value: 5000, desc: '兰州石化产业、河西走廊新能源' },
  { name: '内蒙古', value: 5500, desc: '鄂尔多斯能源基地、呼和浩特乳业' },
  { name: '新疆', value: 5300, desc: '乌鲁木齐能源化工、喀什外贸' },
  { name: '海南', value: 5600, desc: '海口自贸港、三亚旅游服务业' },
  { name: '宁夏', value: 5200, desc: '银川新材料、中卫云计算产业' },
  { name: '青海', value: 5000, desc: '西宁盐湖化工、海东新能源' },
  { name: '西藏', value: 4800, desc: '拉萨特色文旅、山南高原农牧' },
];

// 维度3：毕业人数分布 —— 各省份高校毕业生输出总量（万人）
export const provinceGraduateCount = [
  { name: '河南', value: 87, desc: '百万级考生大省，郑州大学城毕业生众多', cities: [{ name: '郑州', ratio: 38 }, { name: '洛阳', ratio: 12 }, { name: '新乡', ratio: 10 }, { name: '开封', ratio: 8 }] },
  { name: '山东', value: 82, desc: '济南、青岛双核驱动，高校数量全国前列', cities: [{ name: '济南', ratio: 30 }, { name: '青岛', ratio: 25 }, { name: '烟台', ratio: 10 }, { name: '潍坊', ratio: 8 }] },
  { name: '广东', value: 78, desc: '广州大学城+深圳高校群，毕业生输出大省', cities: [{ name: '广州', ratio: 35 }, { name: '深圳', ratio: 28 }, { name: '佛山', ratio: 12 }, { name: '东莞', ratio: 10 }] },
  { name: '江苏', value: 62, desc: '南京高校资源密集，苏州工业园区人才汇聚', cities: [{ name: '南京', ratio: 40 }, { name: '苏州', ratio: 20 }, { name: '无锡', ratio: 12 }, { name: '徐州', ratio: 10 }] },
  { name: '四川', value: 58, desc: '成都高校资源丰富，西部教育高地', cities: [{ name: '成都', ratio: 55 }, { name: '绵阳', ratio: 15 }, { name: '南充', ratio: 10 }, { name: '泸州', ratio: 8 }] },
  { name: '河北', value: 55, desc: '石家庄+保定高校群，京津冀教育协同', cities: [{ name: '石家庄', ratio: 35 }, { name: '保定', ratio: 20 }, { name: '唐山', ratio: 15 }, { name: '邯郸', ratio: 10 }] },
  { name: '湖南', value: 52, desc: '长沙岳麓山大学城，中南湖大领衔', cities: [{ name: '长沙', ratio: 50 }, { name: '株洲', ratio: 12 }, { name: '湘潭', ratio: 12 }, { name: '衡阳', ratio: 10 }] },
  { name: '安徽', value: 50, desc: '合肥科教城，中科大带动效应显著', cities: [{ name: '合肥', ratio: 48 }, { name: '芜湖', ratio: 15 }, { name: '蚌埠', ratio: 12 }, { name: '淮南', ratio: 8 }] },
  { name: '湖北', value: 48, desc: '武汉七校联盟，华中地区教育中心', cities: [{ name: '武汉', ratio: 60 }, { name: '宜昌', ratio: 12 }, { name: '襄阳', ratio: 10 }, { name: '荆州', ratio: 8 }] },
  { name: '浙江', value: 42, desc: '杭州紫金港、下沙高教园区毕业生众多', cities: [{ name: '杭州', ratio: 45 }, { name: '宁波', ratio: 20 }, { name: '温州', ratio: 15 }, { name: '金华', ratio: 10 }] },
  { name: '广西', value: 40, desc: '南宁高校集中，北部湾经济区人才需求', cities: [{ name: '南宁', ratio: 45 }, { name: '桂林', ratio: 25 }, { name: '柳州', ratio: 15 }, { name: '北海', ratio: 5 }] },
  { name: '云南', value: 38, desc: '昆明呈贡大学城，西南边疆教育高地', cities: [{ name: '昆明', ratio: 50 }, { name: '大理', ratio: 15 }, { name: '曲靖', ratio: 12 }, { name: '玉溪', ratio: 8 }] },
  { name: '江西', value: 38, desc: '南昌瑶湖高校园区，昌九经济带人才输送', cities: [{ name: '南昌', ratio: 42 }, { name: '赣州', ratio: 18 }, { name: '九江', ratio: 15 }, { name: '上饶', ratio: 10 }] },
  { name: '贵州', value: 35, desc: '贵阳花溪大学城，大数据人才培养基地', cities: [{ name: '贵阳', ratio: 50 }, { name: '遵义', ratio: 20 }, { name: '六盘水', ratio: 10 }, { name: '安顺', ratio: 8 }] },
  { name: '陕西', value: 34, desc: '西安高校林立，长安大学城人才输出', cities: [{ name: '西安', ratio: 55 }, { name: '咸阳', ratio: 15 }, { name: '宝鸡', ratio: 12 }, { name: '渭南', ratio: 8 }] },
  { name: '山西', value: 32, desc: '太原高校集中，太原理工领衔', cities: [{ name: '太原', ratio: 40 }, { name: '大同', ratio: 15 }, { name: '晋中', ratio: 12 }, { name: '长治', ratio: 10 }] },
  { name: '福建', value: 30, desc: '福州+厦门双核，集美大学城毕业生众多', cities: [{ name: '福州', ratio: 35 }, { name: '厦门', ratio: 30 }, { name: '泉州', ratio: 18 }, { name: '漳州', ratio: 8 }] },
  { name: '辽宁', value: 28, desc: '沈阳+大连双核心，东北教育重镇', cities: [{ name: '沈阳', ratio: 40 }, { name: '大连', ratio: 35 }, { name: '鞍山', ratio: 10 }, { name: '抚顺', ratio: 8 }] },
  { name: '重庆', value: 27, desc: '重庆大学城，西部唯一直辖市教育高地', cities: [{ name: '重庆主城', ratio: 70 }, { name: '万州', ratio: 12 }, { name: '涪陵', ratio: 10 }, { name: '永川', ratio: 8 }] },
  { name: '黑龙江', value: 26, desc: '哈尔滨高校密集，哈工大哈工程领衔', cities: [{ name: '哈尔滨', ratio: 55 }, { name: '大庆', ratio: 15 }, { name: '齐齐哈尔', ratio: 12 }, { name: '牡丹江', ratio: 8 }] },
  { name: '甘肃', value: 24, desc: '兰州高校集中，西北师范大学等聚集', cities: [{ name: '兰州', ratio: 50 }, { name: '天水', ratio: 15 }, { name: '张掖', ratio: 10 }, { name: '酒泉', ratio: 8 }] },
  { name: '吉林', value: 22, desc: '长春高校密集，吉大东师领衔', cities: [{ name: '长春', ratio: 55 }, { name: '吉林', ratio: 20 }, { name: '延边', ratio: 12 }, { name: '四平', ratio: 8 }] },
  { name: '内蒙古', value: 20, desc: '呼和浩特高校集中，包头职业教育发达', cities: [{ name: '呼和浩特', ratio: 45 }, { name: '包头', ratio: 25 }, { name: '鄂尔多斯', ratio: 12 }, { name: '赤峰', ratio: 10 }] },
  { name: '新疆', value: 18, desc: '乌鲁木齐高校集中，石河子大学特色鲜明', cities: [{ name: '乌鲁木齐', ratio: 50 }, { name: '石河子', ratio: 18 }, { name: '喀什', ratio: 12 }, { name: '伊宁', ratio: 8 }] },
  { name: '上海', value: 16, desc: '松江大学城+临港高校，国际化教育高地', cities: [{ name: '松江', ratio: 35 }, { name: '浦东', ratio: 25 }, { name: '闵行', ratio: 20 }, { name: '临港', ratio: 15 }] },
  { name: '北京', value: 15, desc: '海淀高校密集区，全国教育资源最集中', cities: [{ name: '海淀', ratio: 45 }, { name: '朝阳', ratio: 20 }, { name: '昌平', ratio: 18 }, { name: '房山', ratio: 12 }] },
  { name: '天津', value: 14, desc: '津南高教园区，海河教育园区毕业生集中', cities: [{ name: '津南', ratio: 40 }, { name: '南开', ratio: 25 }, { name: '西青', ratio: 20 }, { name: '北辰', ratio: 10 }] },
  { name: '海南', value: 10, desc: '海口高校集中，自贸港建设吸引人才', cities: [{ name: '海口', ratio: 55 }, { name: '三亚', ratio: 25 }, { name: '儋州', ratio: 12 }, { name: '琼海', ratio: 8 }] },
  { name: '宁夏', value: 8, desc: '银川高校集中，西部小省教育特色', cities: [{ name: '银川', ratio: 60 }, { name: '石嘴山', ratio: 15 }, { name: '吴忠', ratio: 12 }, { name: '固原', ratio: 8 }] },
  { name: '青海', value: 6, desc: '西宁高校集中，高原特色教育', cities: [{ name: '西宁', ratio: 65 }, { name: '海东', ratio: 20 }, { name: '格尔木', ratio: 8 }, { name: '德令哈', ratio: 7 }] },
  { name: '西藏', value: 3, desc: '拉萨高校集中，民族教育特色鲜明', cities: [{ name: '拉萨', ratio: 70 }, { name: '日喀则', ratio: 15 }, { name: '林芝', ratio: 8 }, { name: '昌都', ratio: 7 }] },
];

// 下钻城市数据（点击省份后显示）
export const cityDrillData: Record<string, { name: string; salary: number; jobs: number; grads: number; topIndustry: string }[]> = {
  '广东': [
    { name: '广州', salary: 8500, jobs: 8900, grads: 27, topIndustry: '互联网/电商' },
    { name: '深圳', salary: 9500, jobs: 10200, grads: 22, topIndustry: '信息技术/金融' },
    { name: '东莞', salary: 7200, jobs: 5600, grads: 8, topIndustry: '制造业/电子' },
    { name: '佛山', salary: 7000, jobs: 4800, grads: 9, topIndustry: '家电/陶瓷' },
  ],
  '北京': [
    { name: '海淀区', salary: 12500, jobs: 15000, grads: 7, topIndustry: '互联网/科研' },
    { name: '朝阳区', salary: 11000, jobs: 12000, grads: 3, topIndustry: '金融/传媒' },
    { name: '昌平区', salary: 9500, jobs: 6500, grads: 3, topIndustry: '科技/教育' },
    { name: '通州区', salary: 8800, jobs: 4200, grads: 2, topIndustry: '文创/商务' },
  ],
  '上海': [
    { name: '浦东新区', salary: 11500, jobs: 13500, grads: 4, topIndustry: '金融/科技' },
    { name: '徐汇区', salary: 10500, jobs: 9800, grads: 3, topIndustry: '生物医药/AI' },
    { name: '闵行区', salary: 9800, jobs: 7600, grads: 3, topIndustry: '制造/航空' },
    { name: '松江区', salary: 8500, jobs: 5200, grads: 4, topIndustry: '教育/文创' },
  ],
  '浙江': [
    { name: '杭州', salary: 9200, jobs: 11200, grads: 19, topIndustry: '互联网/电商' },
    { name: '宁波', salary: 8200, jobs: 6800, grads: 8, topIndustry: '港口贸易/制造' },
    { name: '温州', salary: 7200, jobs: 4500, grads: 6, topIndustry: '轻工/商贸' },
    { name: '嘉兴', salary: 7500, jobs: 3800, grads: 4, topIndustry: '纺织/新能源' },
  ],
  '江苏': [
    { name: '南京', salary: 8800, jobs: 9500, grads: 25, topIndustry: '软件/教育' },
    { name: '苏州', salary: 9000, jobs: 10200, grads: 12, topIndustry: '制造/生物医药' },
    { name: '无锡', salary: 8200, jobs: 5800, grads: 7, topIndustry: '物联网/机械' },
    { name: '常州', salary: 7800, jobs: 4200, grads: 5, topIndustry: '新能源/装备' },
  ],
  '四川': [
    { name: '成都', salary: 7800, jobs: 8200, grads: 32, topIndustry: '游戏/软件' },
    { name: '绵阳', salary: 6500, jobs: 3200, grads: 9, topIndustry: '电子/军工' },
    { name: '德阳', salary: 6200, jobs: 2800, grads: 5, topIndustry: '装备/能源' },
    { name: '宜宾', salary: 5800, jobs: 2200, grads: 4, topIndustry: '白酒/化工' },
  ],
  '河南': [
    { name: '郑州', salary: 6800, jobs: 7200, grads: 33, topIndustry: '物流/商贸' },
    { name: '洛阳', salary: 6200, jobs: 3800, grads: 10, topIndustry: '制造/文旅' },
    { name: '新乡', salary: 5500, jobs: 2800, grads: 9, topIndustry: '电池/纺织' },
    { name: '南阳', salary: 5200, jobs: 2400, grads: 8, topIndustry: '农业/医药' },
  ],
  '湖北': [
    { name: '武汉', salary: 7500, jobs: 8500, grads: 29, topIndustry: '光电子/汽车' },
    { name: '宜昌', salary: 6200, jobs: 2800, grads: 6, topIndustry: '化工/水电' },
    { name: '襄阳', salary: 6000, jobs: 2600, grads: 5, topIndustry: '汽车/装备' },
    { name: '荆州', salary: 5500, jobs: 2200, grads: 4, topIndustry: '石化/农业' },
  ],
  '山东': [
    { name: '济南', salary: 7200, jobs: 6500, grads: 25, topIndustry: '软件/制造' },
    { name: '青岛', salary: 7500, jobs: 7200, grads: 20, topIndustry: '家电/港口' },
    { name: '烟台', salary: 6800, jobs: 4200, grads: 8, topIndustry: '食品/机械' },
    { name: '潍坊', salary: 6200, jobs: 3600, grads: 7, topIndustry: '农业/动力' },
  ],
  '陕西': [
    { name: '西安', salary: 7000, jobs: 6800, grads: 19, topIndustry: '航空航天/软件' },
    { name: '咸阳', salary: 5800, jobs: 2800, grads: 5, topIndustry: '能源/纺织' },
    { name: '宝鸡', salary: 5600, jobs: 2400, grads: 4, topIndustry: '钛业/装备' },
    { name: '榆林', salary: 6500, jobs: 2200, grads: 3, topIndustry: '能源/化工' },
  ],
};
