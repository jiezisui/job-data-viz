import { motion } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { Briefcase, Building2, GraduationCap, TrendingUp, TrendingDown, Database } from 'lucide-react';

const jobMarketStats = [
  { label: '互联网/IT', count: 154, avgSalary: 8500, growth: 12 },
  { label: '金融/投资', count: 89, avgSalary: 7800, growth: 8 },
  { label: '教育培训', count: 76, avgSalary: 5200, growth: -3 },
  { label: '医疗健康', count: 63, avgSalary: 6500, growth: 15 },
  { label: '制造业', count: 58, avgSalary: 6000, growth: 5 },
  { label: '房地产/建筑', count: 45, avgSalary: 5500, growth: -8 },
  { label: '新能源/环保', count: 42, avgSalary: 7200, growth: 22 },
  { label: '文化传媒', count: 38, avgSalary: 4800, growth: 2 },
];

const cityJobData = [
  { city: '北京', jobs: 312, avgSalary: 9200, demand: 95 },
  { city: '上海', jobs: 278, avgSalary: 8900, demand: 92 },
  { city: '深圳', jobs: 245, avgSalary: 8600, demand: 90 },
  { city: '杭州', jobs: 198, avgSalary: 7800, demand: 88 },
  { city: '广州', jobs: 176, avgSalary: 7200, demand: 82 },
  { city: '成都', jobs: 134, avgSalary: 6200, demand: 75 },
  { city: '武汉', jobs: 112, avgSalary: 5800, demand: 70 },
  { city: '西安', jobs: 98, avgSalary: 5500, demand: 65 },
];

export default function JobMarketSection() {

  const scatterOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any) => {
        const g = params.data[4];
        return `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:6px;">${params.data[3]}</div>
                <div style="color:#64748b;font-size:12px;">平均薪资: <span style="color:#FC5F7A;font-weight:700;">¥${params.data[1].toLocaleString()}</span></div>
                <div style="color:#64748b;font-size:12px;">岗位数量: <span style="color:#22D3EE;font-weight:700;">${params.data[2]}个</span></div>
                <div style="color:#64748b;font-size:12px;">同比增长: <span style="color:${g > 0 ? '#85E0A3' : '#FC5F7A'};font-weight:700;">${g > 0 ? '+' : ''}${g}%</span></div>`;
      },
    },
    grid: { left: '8%', right: '8%', bottom: '12%', top: '10%' },
    xAxis: {
      type: 'value',
      name: '岗位数量（个）',
      nameTextStyle: { color: '#94a3b8', fontSize: 11 },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    yAxis: {
      type: 'value',
      name: '平均月薪（元）',
      nameTextStyle: { color: '#94a3b8', fontSize: 11 },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '¥{value}' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        type: 'scatter',
        symbolSize: (data: any) => Math.sqrt(data[2]) * 3,
        data: jobMarketStats.map((j) => [j.count, j.avgSalary, j.count, j.label, j.growth]),
        itemStyle: {
          color: (params: any) => {
            const g = params.data[4];
            if (g > 15) return '#85E0A3';
            if (g > 5) return '#22D3EE';
            if (g > 0) return '#FEF08A';
            return '#FC5F7A';
          },
          shadowBlur: 10,
          shadowColor: 'rgba(0,0,0,0.1)',
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 20,
            shadowColor: 'rgba(0,0,0,0.15)',
            borderColor: '#fff',
            borderWidth: 2,
          },
        },
      },
    ],
  };

  const cityBarOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
    },
    legend: { textStyle: { color: '#64748b' }, top: 0 },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: cityJobData.map((c) => c.city),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
    },
    yAxis: [
      {
        type: 'value',
        name: '岗位数',
        nameTextStyle: { color: '#94a3b8', fontSize: 11 },
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#94a3b8' },
        splitLine: { lineStyle: { color: '#f1f5f9' } },
      },
      {
        type: 'value',
        name: '需求指数',
        nameTextStyle: { color: '#94a3b8', fontSize: 11 },
        min: 50,
        max: 100,
        axisLine: { show: false },
        axisLabel: { color: '#94a3b8' },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '岗位数量',
        type: 'bar',
        data: cityJobData.map((c) => c.jobs),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#22D3EE' }, { offset: 1, color: '#3B82F6' }]),
          borderRadius: [6, 6, 0, 0],
        },
        barWidth: 20,
      },
      {
        name: '需求热度指数',
        type: 'line',
        yAxisIndex: 1,
        data: cityJobData.map((c) => c.demand),
        itemStyle: { color: '#FC5F7A' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(252,95,122,0.2)' }, { offset: 1, color: 'rgba(252,95,122,0)' }]),
        },
      },
    ],
  };



  return (
    <section id="jobmarket" className="py-20 px-4 md:px-8 lg:px-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1e293b' }}>
          <span style={{ color: '#3B82F6' }}>市场需求</span> 与岗位画像
        </h2>
        <p className="text-slate-500 text-lg mb-12">
          互联网/IT 岗位数量最多且薪资领先，新能源行业增速最快达 22%
        </p>

        {/* Data source badge */}
        <div className="flex items-center gap-2 mb-8 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 w-fit">
          <Database size={14} className="text-slate-400" />
          <span className="text-slate-400 text-xs">数据来源：全网招聘平台公开职位数据（样本量 847+ 岗位条目）</span>
        </div>



        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">行业岗位数量 vs 平均薪资气泡图</h3>
            <p className="text-slate-400 text-xs mb-4">气泡大小表示岗位数量，颜色表示同比增速</p>
            <ReactECharts option={scatterOption} style={{ height: '380px' }} />
            <div className="flex gap-4 mt-2 text-xs">
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-[#85E0A3]" /><span className="text-slate-400">高增长 &gt;15%</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-[#22D3EE]" /><span className="text-slate-400">增长 5-15%</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-[#FC5F7A]" /><span className="text-slate-400">下滑 &lt;0%</span></div>
            </div>
          </motion.div>

          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">主要城市岗位数量与需求热度</h3>
            <p className="text-slate-400 text-xs mb-4">北京以312个岗位和95%需求指数领先</p>
            <ReactECharts option={cityBarOption} style={{ height: '380px' }} />
          </motion.div>
        </div>

        {/* Job cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {jobMarketStats.map((job, i) => (
            <motion.div
              key={job.label}
              className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100 hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="flex items-center justify-between mb-3">
                <Briefcase size={18} style={{ color: '#22D3EE' }} />
                <div className={`flex items-center gap-1 text-xs font-medium ${job.growth > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {job.growth > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  <span>{job.growth > 0 ? '+' : ''}{job.growth}%</span>
                </div>
              </div>
              <h4 className="text-slate-800 font-semibold text-sm mb-2">{job.label}</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <Building2 size={12} className="text-slate-400" />
                  <span className="text-slate-400">{job.count} 个岗位</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <GraduationCap size={12} className="text-slate-400" />
                  <span className="text-slate-400">本科起薪 ¥{job.avgSalary.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: job.growth > 10
                      ? 'linear-gradient(90deg, #85E0A3, #22D3EE)'
                      : job.growth > 0
                      ? 'linear-gradient(90deg, #FEF08A, #FAA26F)'
                      : 'linear-gradient(90deg, #FC5F7A, #FAA26F)',
                  }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.min(Math.abs(job.growth) * 4, 100)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
