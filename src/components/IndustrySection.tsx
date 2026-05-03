import { motion } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import {
  industryData,
  occupationData,
  sankeyData,
  majorRankingData,
  hotMajorData,
} from '../data/employmentData';

export default function IndustrySection() {
  const sankeyOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      triggerOn: 'mousemove',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
    },
    series: [
      {
        type: 'sankey',
        layout: 'none',
        emphasis: { focus: 'adjacency' },
        nodeAlign: 'left',
        data: sankeyData.nodes.map((n) => ({
          ...n,
          itemStyle: {
            color: n.name === '工学' ? '#3B82F6' : n.name === '管理学' ? '#FAA26F' : n.name === '文学' ? '#FC5F7A' : n.name === '经济学' ? '#FEF08A' : n.name === '理学' ? '#22D3EE' : n.name === '教育学' ? '#85E0A3' : '#94a3b8',
          },
        })),
        links: sankeyData.links,
        lineStyle: { color: 'gradient', curveness: 0.5, opacity: 0.3 },
        label: { color: '#1e293b', fontSize: 12, fontWeight: 500 },
      },
    ],
  };

  const pieOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any) => `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:4px;">${params.name}</div><div style="color:#64748b;font-size:12px;">占比: <span style="color:${params.color};font-weight:700;">${params.value}%</span> (${params.percent}%)</div>`,
    },
    legend: {
      orient: 'vertical',
      right: '2%',
      top: 'center',
      textStyle: { color: '#64748b', fontSize: 11 },
      itemWidth: 10,
      itemHeight: 10,
    },
    series: [
      {
        type: 'pie',
        radius: ['38%', '68%'],
        center: ['32%', '50%'],
        avoidLabelOverlap: true,
        itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
          itemStyle: { shadowBlur: 20, shadowColor: 'rgba(0,0,0,0.1)' },
        },
        data: industryData.industries.map((name, i) => ({
          name,
          value: industryData.percentages2024[i],
          itemStyle: { color: ['#FC5F7A', '#FAA26F', '#FEF08A', '#85E0A3', '#22D3EE', '#3B82F6', '#A78BFA', '#F472B6', '#FB923C', '#34D399'][i] },
        })),
      },
    ],
  };

  // 职业类分布 - x轴从0开始，让差异更明显
  const occupationBarOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any[]) => {
        const p = params[0];
        return `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:4px;">${p.name}</div><div style="color:#64748b;font-size:12px;">占比: <span style="color:#22D3EE;font-weight:700;">${p.value}%</span></div>`;
      },
    },
    grid: { left: '3%', right: '10%', bottom: '3%', top: '5%', containLabel: true },
    xAxis: {
      type: 'value',
      min: 0,
      max: 12,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    yAxis: {
      type: 'category',
      data: [...occupationData.occupations].reverse(),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b', fontSize: 11 },
    },
    series: [
      {
        type: 'bar',
        data: [...occupationData.percentages2024].reverse(),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#22D3EE' }, { offset: 1, color: '#3B82F6' }]),
          borderRadius: [0, 6, 6, 0],
        },
        barWidth: 18,
        label: {
          show: true,
          position: 'right',
          formatter: '{c}%',
          color: '#64748b',
          fontSize: 11,
          fontWeight: 600,
        },
      },
    ],
  };

  // 专业类落实率排名 - x轴从0开始，让差异放大
  const majorRankOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any[]) => {
        const p = params[0];
        return `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:4px;">${p.name}</div><div style="color:#64748b;font-size:12px;">落实率: <span style="color:#22D3EE;font-weight:700;">${p.value}%</span></div>`;
      },
    },
    grid: { left: '3%', right: '10%', bottom: '3%', top: '5%', containLabel: true },
    xAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    yAxis: {
      type: 'category',
      data: [...majorRankingData.majors.slice(0, 10)].reverse(),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b', fontSize: 11 },
    },
    series: [
      {
        type: 'bar',
        data: [...majorRankingData.rates2024.slice(0, 10)].reverse().map((v) => ({
          value: v,
          itemStyle: {
            color: v > 95
              ? new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#85E0A3' }, { offset: 1, color: '#22D3EE' }])
              : new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#FAA26F' }, { offset: 1, color: '#FEF08A' }]),
            borderRadius: [0, 6, 6, 0],
          },
        })),
        barWidth: 18,
        label: {
          show: true,
          position: 'right',
          formatter: '{c}%',
          color: '#64748b',
          fontSize: 11,
          fontWeight: 600,
        },
      },
    ],
  };

  return (
    <section id="industry" className="py-20 px-4 md:px-8 lg:px-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1e293b' }}>
          <span style={{ color: '#85E0A3' }}>行业与职业</span> 流向分析
        </h2>
        <p className="text-slate-500 text-lg mb-12">
          教育业吸纳最多毕业生，IT与金融紧随其后；工学类流向制造业与信息技术业最为显著
        </p>

        <motion.div
          className="rounded-2xl p-4 mb-6 bg-white shadow-lg border border-slate-100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-slate-800 font-semibold mb-1">学科门类 → 就业行业流向桑基图</h3>
          <p className="text-slate-400 text-xs mb-4">线条粗细代表流向人数比例，点击节点高亮关联路径</p>
          <ReactECharts option={sankeyOption} style={{ height: '400px' }} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">2024届毕业生就业行业分布</h3>
            <p className="text-slate-400 text-xs mb-4">教育业以13.9%位居首位，IT业8.3%紧随其后</p>
            <ReactECharts option={pieOption} style={{ height: '350px' }} />
          </motion.div>

          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">就业主要职业类分布</h3>
            <p className="text-slate-400 text-xs mb-4">中小学教育占比9.4%，行政后勤与财务审计位列前三</p>
            <ReactECharts option={occupationBarOption} style={{ height: '350px' }} />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">专业类毕业去向落实率 Top 10</h3>
            <p className="text-slate-400 text-xs mb-4">能源动力类以96.4%领跑，理工类专业占据前列</p>
            <ReactECharts option={majorRankOption} style={{ height: '350px' }} />
          </motion.div>

          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">热门专业（就业量前50位）落实率</h3>
            <p className="text-slate-400 text-xs mb-4">电气工程及其自动化以95.7%位居热门专业之首</p>
            <div className="space-y-3">
              {hotMajorData.majors.map((major, i) => (
                <div key={major} className="flex items-center gap-3">
                  <div className="w-24 text-slate-500 text-xs truncate">{major}</div>
                  <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${['#22D3EE', '#85E0A3', '#FEF08A', '#FAA26F', '#FC5F7A'][i % 5]}, ${['#85E0A3', '#FEF08A', '#FAA26F', '#FC5F7A', '#3B82F6'][i % 5]})`,
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${hotMajorData.rates[i]}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                    />
                  </div>
                  <div className="w-12 text-right text-slate-700 text-xs font-mono font-bold">
                    {hotMajorData.rates[i]}%
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
