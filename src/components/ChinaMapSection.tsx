import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { provinceStatisticalData, cityDrillDataV2 } from '../data/statisticalYearbook2025';
import { X, ArrowLeft, Building2, Users, DollarSign, GraduationCap } from 'lucide-react';

// 去掉省份名称后缀用于简洁显示
function simplifyName(fullName: string): string {
  return fullName
    .replace('维吾尔自治区', '')
    .replace('回族自治区', '')
    .replace('自治区', '')
    .replace('特别行政区', '')
    .replace('省', '')
    .replace('市', '');
}

type MapDimension = 'employment' | 'salary' | 'graduates';

export default function ChinaMapSection() {
  const chartRef = useRef<any>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [dimension, setDimension] = useState<MapDimension>('employment');
  const [drillProvince, setDrillProvince] = useState<string | null>(null);

 useEffect(() => {
  const mapUrl = `${import.meta.env.BASE_URL}china.json`;
  fetch(mapUrl)
    .then((res) => res.json())
    .then((geoJSON) => {
      echarts.registerMap('china', geoJSON);
      setMapLoaded(true);
    })
    .catch((err) => console.error('Failed to load China map:', err));
}, []);

  const dimensions = [
    { key: 'employment' as MapDimension, label: '就业人员规模', icon: Users, color: '#FC5F7A', desc: '各省就业人员年底数（万人）' },
    { key: 'salary' as MapDimension, label: '平均工资水平', icon: DollarSign, color: '#22D3EE', desc: '城镇非私营+私营单位年平均工资（元）' },
    { key: 'graduates' as MapDimension, label: '高校毕业生数', icon: GraduationCap, color: '#FAA26F', desc: '各省高校毕业生人数（万人）' },
  ];

  const currentDim = dimensions.find(d => d.key === dimension)!;

  const getMapData = () => {
    const vals = provinceStatisticalData
      .map(p => dimension === 'employment' ? p.employment : dimension === 'salary' ? p.salaryAvg : p.graduates)
      .filter((v): v is number => v !== null);
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);

    const data = provinceStatisticalData.map(p => {
      const val = dimension === 'employment' ? p.employment : dimension === 'salary' ? p.salaryAvg : p.graduates;
      return {
        name: p.name,
        value: val === null ? -1 : val,
        hasData: val !== null,
      };
    });

    return { data, minV, maxV };
  };

  const { data: mapData, minV, maxV } = getMapData();

  const visualColors: Record<MapDimension, string[]> = {
    employment: ['#fee2e2', '#fecaca', '#f87171', '#ef4444', '#dc2626', '#b91c1c'],
    salary: ['#d1fae5', '#a7f3d0', '#34d399', '#10b981', '#059669', '#047857'],
    graduates: ['#fef3c7', '#fde68a', '#fbbf24', '#f59e0b', '#d97706', '#b45309'],
  };

  const mapOption: any = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255,255,255,0.98)',
      borderColor: currentDim.color,
      borderWidth: 1,
      padding: [14, 18],
      textStyle: { color: '#1e293b', fontSize: 13 },
      extraCssText: 'box-shadow: 0 12px 40px rgba(0,0,0,0.15); border-radius: 14px;',
      formatter: (params: any) => {
        const pd = provinceStatisticalData.find(p => p.name === params.name);
        const displayName = pd ? simplifyName(pd.name) : params.name;
        if (!pd) return `<div style="font-weight:700;color:#1e293b;">${displayName}</div><div style="color:#94a3b8;font-size:12px;">数据暂无</div>`;
        const hasData = dimension === 'employment' ? pd.employment !== null : dimension === 'salary' ? pd.salaryAvg !== null : pd.graduates !== null;
        if (!hasData) return `<div style="font-weight:700;font-size:15px;color:#1e293b;margin-bottom:6px;">${displayName}</div><div style="color:#94a3b8;font-size:12px;">数据暂无</div>`;

        let html = `<div style="font-weight:700;font-size:15px;color:#1e293b;margin-bottom:8px;">${displayName}</div>`;
        if (dimension === 'employment') {
          html += `<div style="color:#64748b;font-size:12px;margin:4px 0;">就业人员: <span style="color:#FC5F7A;font-weight:700;font-size:14px;">${pd.employment!.toLocaleString()} 万人</span></div>`;
          if (pd.salaryAvg) html += `<div style="color:#64748b;font-size:12px;margin:4px 0;">平均工资: <span style="color:#22D3EE;font-weight:700;">¥${pd.salaryAvg.toLocaleString()}</span></div>`;
          if (pd.graduates) html += `<div style="color:#64748b;font-size:12px;margin:4px 0;">毕业生: <span style="color:#FAA26F;font-weight:700;">${pd.graduates} 万人</span></div>`;
        } else if (dimension === 'salary') {
          html += `<div style="color:#64748b;font-size:12px;margin:4px 0;">平均工资: <span style="color:#22D3EE;font-weight:700;font-size:14px;">¥${pd.salaryAvg!.toLocaleString()}</span></div>`;
          if (pd.salaryPublic) html += `<div style="color:#94a3b8;font-size:11px;margin:2px 0;">非私营: ¥${pd.salaryPublic.toLocaleString()}</div>`;
          if (pd.salaryPrivate) html += `<div style="color:#94a3b8;font-size:11px;margin:2px 0;">私营: ¥${pd.salaryPrivate.toLocaleString()}</div>`;
          if (pd.employment) html += `<div style="color:#64748b;font-size:12px;margin:4px 0;">就业人员: <span style="color:#FC5F7A;font-weight:700;">${pd.employment.toLocaleString()} 万人</span></div>`;
        } else {
          html += `<div style="color:#64748b;font-size:12px;margin:4px 0;">高校毕业生: <span style="color:#FAA26F;font-weight:700;font-size:14px;">${pd.graduates!} 万人</span></div>`;
          if (pd.employment) html += `<div style="color:#64748b;font-size:12px;margin:4px 0;">就业人员: <span style="color:#FC5F7A;font-weight:700;">${pd.employment.toLocaleString()} 万人</span></div>`;
          if (pd.salaryAvg) html += `<div style="color:#64748b;font-size:12px;margin:4px 0;">平均工资: <span style="color:#22D3EE;font-weight:700;">¥${pd.salaryAvg.toLocaleString()}</span></div>`;
        }
        html += `<div style="color:#3b82f6;font-size:11px;margin-top:8px;font-weight:500;">点击查看重点城市数据 ↓</div>`;
        return html;
      },
    },
    geo: {
      map: 'china',
      roam: true,
      zoom: 1.15,
      label: { show: true, color: '#64748b', fontSize: 10 },
      itemStyle: {
        areaColor: '#f8fafc',
        borderColor: '#cbd5e1',
        borderWidth: 1,
      },
      emphasis: {
        label: { color: '#1e293b', fontWeight: 'bold' },
        itemStyle: {
          areaColor: '#f1f5f9',
          borderColor: currentDim.color,
          borderWidth: 2,
          shadowBlur: 15,
          shadowColor: currentDim.color + '30',
        },
      },
      select: {
        itemStyle: {
          areaColor: currentDim.color + '20',
          borderColor: currentDim.color,
          borderWidth: 2,
        },
      },
    },
    visualMap: {
      min: Math.round(minV),
      max: Math.round(maxV),
      left: 20,
      bottom: 20,
      text: [`${Math.round(maxV)}`, `${Math.round(minV)}`],
      textStyle: { color: '#64748b', fontSize: 11 },
      inRange: { color: visualColors[dimension] },
      calculable: true,
      itemWidth: 14,
      itemHeight: 120,
      orient: 'vertical' as const,
      seriesIndex: 0,
    },
    series: [
      {
        type: 'map',
        geoIndex: 0,
        name: currentDim.label,
        data: mapData,
        animationDurationUpdate: 500,
        animationEasingUpdate: 'cubicOut',
        select: {
          itemStyle: {
            areaColor: currentDim.color + '30',
          },
          label: {
            color: '#1e293b',
            fontWeight: 'bold',
          },
        },
      },
    ],
  };

  // Top 10 ranking bar chart
  const top10BarOption = () => {
    const sorted = [...provinceStatisticalData]
      .filter(p => (dimension === 'employment' ? p.employment : dimension === 'salary' ? p.salaryAvg : p.graduates) !== null)
      .sort((a, b) => {
        const av = dimension === 'employment' ? a.employment! : dimension === 'salary' ? a.salaryAvg! : a.graduates!;
        const bv = dimension === 'employment' ? b.employment! : dimension === 'salary' ? b.salaryAvg! : b.graduates!;
        return bv - av;
      })
      .slice(0, 10);

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(255,255,255,0.98)',
        borderColor: '#e2e8f0',
        textStyle: { color: '#1e293b' },
        extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
        formatter: (params: any[]) => {
          const p = params[0];
          return `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:4px;">${p.name}</div><div style="color:#64748b;font-size:12px;">${currentDim.label}: <span style="color:${currentDim.color};font-weight:700;font-size:14px;">${dimension === 'salary' ? '¥' : ''}${p.value.toLocaleString()}${dimension === 'salary' ? '' : dimension === 'employment' ? ' 万人' : ' 万人'}</span></div>`;
        },
      },
      grid: { left: '3%', right: '15%', bottom: '3%', top: '5%', containLabel: true },
      xAxis: {
        type: 'value',
        min: 0,
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#94a3b8', formatter: (v: number) => dimension === 'salary' ? `${(v / 10000).toFixed(0)}万` : `${v}` },
        splitLine: { lineStyle: { color: '#f1f5f9' } },
      },
      yAxis: {
        type: 'category',
        data: sorted.map(p => simplifyName(p.name)).reverse(),
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#64748b', fontSize: 11 },
      },
      series: [{
        type: 'bar',
        data: sorted.map(p => {
          const val = dimension === 'employment' ? p.employment! : dimension === 'salary' ? p.salaryAvg! : p.graduates!;
          return val;
        }).reverse(),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: currentDim.color },
            { offset: 1, color: currentDim.color + '80' },
          ]),
          borderRadius: [0, 6, 6, 0],
        },
        barWidth: 18,
        label: {
          show: true,
          position: 'right',
          formatter: (params: any) => dimension === 'salary' ? `¥${params.value.toLocaleString()}` : `${params.value}`,
          color: '#64748b',
          fontSize: 11,
          fontWeight: 600,
        },
      }],
    };
  };

  // Combined zone chart (from original)
  const zoneOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
    },
    legend: { textStyle: { color: '#64748b' }, top: 0, data: ['就业比例', '生源比例', '去向落实率'] },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '18%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['长三角地区', '珠三角地区', '京津冀地区'],
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b', fontSize: 12 },
    },
    yAxis: [
      {
        type: 'value',
        name: '比例(%)',
        nameTextStyle: { color: '#94a3b8', fontSize: 11 },
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#94a3b8', formatter: '{value}%' },
        splitLine: { lineStyle: { color: '#f1f5f9' } },
      },
      {
        type: 'value',
        name: '落实率(%)',
        nameTextStyle: { color: '#94a3b8', fontSize: 11 },
        min: 80, max: 95,
        axisLine: { show: false },
        axisLabel: { color: '#94a3b8', formatter: '{value}%' },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '就业比例', type: 'bar',
        data: [22.2, 20.2, 8.2],
        itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#22D3EE' }, { offset: 1, color: '#3B82F6' }]), borderRadius: [6, 6, 0, 0] },
        barWidth: 24,
      },
      {
        name: '生源比例', type: 'bar',
        data: [15.0, 13.6, 9.2],
        itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#FAA26F' }, { offset: 1, color: '#FEF08A' }]), borderRadius: [6, 6, 0, 0] },
        barWidth: 24,
      },
      {
        name: '去向落实率', type: 'line', yAxisIndex: 1,
        data: [89.8, 90.3, 86.8],
        itemStyle: { color: '#FC5F7A' }, lineStyle: { width: 3 },
        symbol: 'circle', symbolSize: 10,
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(252,95,122,0.15)' }, { offset: 1, color: 'rgba(252,95,122,0)' }]) },
      },
    ],
  };

  const onMapEvents = {
    click: (params: any) => {
      if (params.componentType === 'series') {
        const provinceName = params.name;
        if (cityDrillDataV2[provinceName]) {
          setDrillProvince(provinceName);
        }
      }
    },
  };

  const drillChartOption = (province: string) => {
    const cities = cityDrillDataV2[province] || [];
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(255,255,255,0.98)',
        borderColor: '#e2e8f0',
        textStyle: { color: '#1e293b' },
        extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      },
      legend: { textStyle: { color: '#64748b' }, top: 0 },
      grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
      xAxis: {
        type: 'category',
        data: cities.map(c => c.name),
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#64748b' },
      },
      yAxis: [
        {
          type: 'value',
          name: '薪资(元)',
          nameTextStyle: { color: '#94a3b8', fontSize: 11 },
          axisLine: { lineStyle: { color: '#e2e8f0' } },
          axisLabel: { color: '#94a3b8', formatter: (v: number) => v >= 10000 ? `${(v / 10000).toFixed(0)}万` : `${v}` },
          splitLine: { lineStyle: { color: '#f1f5f9' } },
        },
        {
          type: 'value',
          name: '就业(万人)',
          nameTextStyle: { color: '#94a3b8', fontSize: 11 },
          axisLine: { show: false },
          axisLabel: { color: '#94a3b8' },
          splitLine: { show: false },
        },
      ],
      series: [
        {
          name: '平均薪资', type: 'bar',
          data: cities.map(c => c.salaryAvg),
          itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#22D3EE' }, { offset: 1, color: '#3B82F6' }]), borderRadius: [6, 6, 0, 0] },
          barWidth: 28,
          label: { show: true, position: 'top', formatter: (params: any) => params.value ? `${(params.value / 10000).toFixed(0)}万` : '暂无', color: '#64748b', fontSize: 10 },
        },
        {
          name: '就业人员', type: 'line', yAxisIndex: 1,
          data: cities.map(c => c.employment),
          itemStyle: { color: '#FC5F7A' }, lineStyle: { width: 3 },
          symbol: 'circle', symbolSize: 8,
        },
      ],
    };
  };

  return (
    <section id="map" className="py-20 px-4 md:px-8 lg:px-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1e293b' }}>
          <span style={{ color: '#22D3EE' }}>中国</span> 就业流向地理图谱
        </h2>
        <p className="text-slate-500 text-lg mb-2">
          数据来源：《中国统计年鉴2025》— 拖拽平移、滚轮缩放、点击省份下钻城市数据
        </p>
        <p className="text-slate-400 text-sm mb-8">颜色深浅表示数据高低，hover查看详细数据，灰色表示数据暂无</p>

        {/* Dimension switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          {dimensions.map((d) => (
            <button
              key={d.key}
              onClick={() => { setDimension(d.key); setDrillProvince(null); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                dimension === d.key
                  ? 'text-white shadow-lg border-transparent'
                  : 'text-slate-500 hover:text-slate-700 bg-white border-slate-200'
              }`}
              style={dimension === d.key ? { background: `linear-gradient(135deg, ${d.color} 0%, ${d.color}dd 100%)` } : {}}
            >
              <d.icon size={15} />
              {d.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map - 2D choropleth */}
          <motion.div
            className="lg:col-span-2 rounded-2xl overflow-hidden bg-white shadow-lg border border-slate-100"
            style={{ height: '600px' }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-slate-800 font-semibold flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: currentDim.color }} />
                  {currentDim.label} — {currentDim.desc}
                </h3>
              </div>
              <div className="text-xs text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg">
                拖拽平移 · 滚轮缩放 · 点击下钻
              </div>
            </div>
            <div className="w-full" style={{ height: 'calc(100% - 58px)' }}>
              {mapLoaded && (
                <ReactECharts
                  ref={chartRef}
                  option={mapOption}
                  style={{ width: '100%', height: '100%' }}
                  opts={{ renderer: 'canvas' }}
                  onEvents={onMapEvents}
                  notMerge={true}
                />
              )}
            </div>
          </motion.div>

          {/* Side panels */}
          <div className="flex flex-col gap-6">
            {/* Top 10 ranking */}
            <motion.div
              className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100 flex-1"
              style={{ minHeight: '280px' }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-slate-800 font-semibold text-sm mb-1">{currentDim.label} Top 10</h3>
              <p className="text-slate-400 text-xs mb-3">数据来源：《中国统计年鉴2025》</p>
              <ReactECharts option={top10BarOption()} style={{ height: '260px' }} />
            </motion.div>

            {/* Zone comparison */}
            <motion.div
              className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100 flex-1"
              style={{ minHeight: '280px' }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-slate-800 font-semibold text-sm mb-1">三大经济圈综合对比</h3>
              <p className="text-slate-400 text-xs mb-3">就业比例 vs 生源比例 vs 去向落实率</p>
              <ReactECharts option={zoneOption} style={{ height: '260px' }} />
            </motion.div>
          </div>
        </div>

        {/* National stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {[
            { label: '就业人员(全国)', value: '73,439万人', color: '#FC5F7A', detail: '年底就业总人数' },
            { label: '非私营平均工资(全国)', value: '¥124,110', color: '#22D3EE', detail: '年平均工资' },
            { label: '高校毕业生(全国)', value: '1,179万人', color: '#FAA26F', detail: '2025届毕业生总数' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${stat.color}12` }}>
                <span className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value.charAt(0)}</span>
              </div>
              <div>
                <div className="text-slate-800 font-bold text-lg font-mono">{stat.value}</div>
                <div className="text-slate-400 text-xs">{stat.label} · {stat.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Drill-down Modal */}
      <AnimatePresence>
        {drillProvince && cityDrillDataV2[drillProvince] && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDrillProvince(null)} />
            <motion.div
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={() => setDrillProvince(null)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
                    <ArrowLeft size={16} className="text-slate-600" />
                  </button>
                  <div>
                    <h3 className="text-slate-800 font-bold text-lg flex items-center gap-2">
                      <Building2 size={18} className="text-[#22D3EE]" />
                      {simplifyName(drillProvince)} — 重点城市数据
                    </h3>
                    <p className="text-slate-400 text-xs mt-0.5">数据来源：《中国统计年鉴2025》</p>
                  </div>
                </div>
                <button onClick={() => setDrillProvince(null)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
                  <X size={16} className="text-slate-600" />
                </button>
              </div>

              <div className="p-5">
                <ReactECharts option={drillChartOption(drillProvince)} style={{ height: '280px' }} />
              </div>

              <div className="px-5 pb-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {cityDrillDataV2[drillProvince].map((city) => (
                    <div key={city.name} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-slate-800 font-semibold text-sm mb-2">{city.name}</div>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between"><span className="text-slate-400">就业</span><span className="text-[#FC5F7A] font-semibold">{city.employment}万人</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">薪资</span><span className="text-[#22D3EE] font-semibold">{city.salaryAvg ? `${(city.salaryAvg / 10000).toFixed(0)}万` : '暂无'}</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">毕业生</span><span className="text-[#FAA26F] font-semibold">{city.grads !== null ? `${city.grads}万` : '暂无'}</span></div>
                        <div className="pt-1 border-t border-slate-200"><span className="text-slate-400">主导:</span><span className="text-slate-600 ml-1">{city.topIndustry}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
