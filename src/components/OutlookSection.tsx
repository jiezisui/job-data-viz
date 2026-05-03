import { motion } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import { majorWarningData } from '../data/employmentData';
import { AlertTriangle, TrendingDown, TrendingUp, AlertCircle, ShieldCheck } from 'lucide-react';

export default function OutlookSection() {
  const warningCards = [
    {
      type: 'red',
      title: '红牌专业',
      subtitle: '就业形势严峻，需谨慎选择',
      icon: AlertTriangle,
      color: '#FC5F7A',
      bgColor: '#fef2f2',
      borderColor: '#FC5F7A',
      data: majorWarningData.red,
      description: '就业率、月收入和就业满意度综合较低',
    },
    {
      type: 'yellow',
      title: '黄牌专业',
      subtitle: '就业存在结构性风险',
      icon: AlertCircle,
      color: '#d97706',
      bgColor: '#fffbeb',
      borderColor: '#FEF08A',
      data: majorWarningData.yellow,
      description: '除就业率外的综合指数处于预警状态',
    },
    {
      type: 'green',
      title: '绿牌专业',
      subtitle: '就业前景优秀，市场需求旺盛',
      icon: ShieldCheck,
      color: '#059669',
      bgColor: '#ecfdf5',
      borderColor: '#85E0A3',
      data: majorWarningData.green,
      description: '就业率、月收入和就业满意度综合较高',
    },
  ];

  const educationPieOption = {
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
      right: '5%',
      top: 'center',
      textStyle: { color: '#64748b' },
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: true,
        itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 3 },
        label: { show: true, color: '#64748b', formatter: '{b}\n{d}%' },
        emphasis: { label: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' } },
        data: [
          { name: '本科毕业生', value: 62, itemStyle: { color: '#22D3EE' } },
          { name: '硕士及以上', value: 22, itemStyle: { color: '#FEF08A' } },
          { name: '专科毕业生', value: 16, itemStyle: { color: '#FAA26F' } },
        ],
      },
    ],
  };

  const satisfactionData = {
    categories: ['专业匹配度', '薪资满意度', '发展空间', '工作环境', '地理位置'],
    values: [72, 68, 65, 78, 70],
  };

  const satisfactionOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
    },
    radar: {
      indicator: satisfactionData.categories.map((name) => ({ name, max: 100 })),
      axisName: { color: '#64748b', fontSize: 12 },
      splitArea: { areaStyle: { color: ['#f8fafc', '#f1f5f9'] } },
      splitLine: { lineStyle: { color: '#e2e8f0' } },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: satisfactionData.values,
            name: '2024届毕业生满意度',
            itemStyle: { color: '#FAA26F' },
            areaStyle: { color: 'rgba(250, 162, 111, 0.25)' },
            lineStyle: { width: 2 },
          },
        ],
      },
    ],
  };

  return (
    <section id="outlook" className="py-20 px-4 md:px-8 lg:px-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1e293b' }}>
          <span style={{ color: '#FEF08A', textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>趋势</span> 预测与专业预警
        </h2>
        <p className="text-slate-500 text-lg mb-12">
          2025年专业预警发布：电气工程蝉联绿牌，公共事业管理连续红牌
        </p>

        {/* Warning cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {warningCards.map((card, index) => (
            <motion.div
              key={card.type}
              className="rounded-2xl overflow-hidden bg-white shadow-lg border border-slate-100"
              style={{ borderLeft: `4px solid ${card.borderColor}` }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: card.bgColor }}>
                    <card.icon size={20} style={{ color: card.color }} />
                  </div>
                  <div>
                    <h3 className="text-slate-800 font-bold text-lg">{card.title}</h3>
                    <p className="text-slate-400 text-xs">{card.subtitle}</p>
                  </div>
                </div>

                <p className="text-slate-500 text-sm mb-4">{card.description}</p>

                <div className="space-y-2">
                  {card.data.map((major) => (
                    <div key={major} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50">
                      <span className="text-slate-700 text-sm font-medium">{major}</span>
                      {card.type === 'green' ? (
                        <TrendingUp size={14} style={{ color: card.color }} />
                      ) : card.type === 'red' ? (
                        <TrendingDown size={14} style={{ color: card.color }} />
                      ) : (
                        <AlertCircle size={14} style={{ color: card.color }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">求职群体学历结构</h3>
            <p className="text-slate-400 text-xs mb-4">本科毕业生占求职群体六成以上</p>
            <ReactECharts option={educationPieOption} style={{ height: '300px' }} />
          </motion.div>

          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">2024届毕业生就业满意度多维雷达</h3>
            <p className="text-slate-400 text-xs mb-4">工作环境满意度最高(78%)，发展空间满意度偏低(65%)</p>
            <ReactECharts option={satisfactionOption} style={{ height: '300px' }} />
          </motion.div>
        </div>

        {/* Key insights banner */}
        <motion.div
          className="mt-8 rounded-2xl p-6 bg-white shadow-lg border border-slate-100"
          style={{
            background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.06) 0%, rgba(252, 95, 122, 0.06) 100%)',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-slate-800 font-semibold mb-4 flex items-center gap-2">
            <ShieldCheck size={20} style={{ color: '#22D3EE' }} />
            2025年就业市场核心洞察
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: '读研比例', value: '21.5%', desc: '创历史新高', color: '#22D3EE' },
              { label: '薪资中位数', value: '¥6,199', desc: '同比增长2.5%', color: '#FEF08A' },
              { label: 'IT行业占比', value: '8.3%', desc: '仅次于教育业', color: '#85E0A3' },
              { label: '东部就业', value: '50.3%', desc: '人才持续东移', color: '#FC5F7A' },
            ].map((item) => (
              <div key={item.label} className="p-3 rounded-xl bg-white border border-slate-100">
                <div className="text-slate-400 text-xs mb-1">{item.label}</div>
                <div className="font-bold text-xl font-mono" style={{ color: item.color }}>
                  {item.value}
                </div>
                <div className="text-slate-400 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
