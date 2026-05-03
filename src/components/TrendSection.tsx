import { motion } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import {
  destinationTrendData,
  employmentRateTrend,
  unemploymentTrendData,
} from '../data/employmentData';

export default function TrendSection() {
  const stackedAreaOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any[]) => {
        let html = `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:8px;">${params[0].axisValue}</div>`;
        params.forEach(p => {
          const color = typeof p.color === 'string' ? p.color : p.color;
          html += `<div style="display:flex;align-items:center;gap:6px;margin:3px 0;font-size:12px;">
            <span style="width:8px;height:8px;border-radius:50%;background:${color};"></span>
            <span style="color:#64748b;">${p.seriesName}:</span>
            <span style="color:#1e293b;font-weight:700;">${p.value}%</span>
          </div>`;
        });
        return html;
      },
    },
    legend: {
      data: ['受雇工作', '国内外读研', '待就业', '自由职业', '自主创业', '准备考研', '入伍'],
      textStyle: { color: '#64748b', fontSize: 11 },
      bottom: 0,
      itemWidth: 12,
      itemHeight: 8,
    },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: destinationTrendData.years,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      { name: '受雇工作', type: 'line', stack: 'Total', areaStyle: {}, emphasis: { focus: 'series' }, data: destinationTrendData.overall.employed, itemStyle: { color: '#3B82F6' } },
      { name: '国内外读研', type: 'line', stack: 'Total', areaStyle: {}, emphasis: { focus: 'series' }, data: destinationTrendData.overall.postgraduate, itemStyle: { color: '#22D3EE' } },
      { name: '待就业', type: 'line', stack: 'Total', areaStyle: {}, emphasis: { focus: 'series' }, data: destinationTrendData.overall.unemployed, itemStyle: { color: '#FC5F7A' } },
      { name: '自由职业', type: 'line', stack: 'Total', areaStyle: {}, emphasis: { focus: 'series' }, data: destinationTrendData.overall.freelance, itemStyle: { color: '#FAA26F' } },
      { name: '自主创业', type: 'line', stack: 'Total', areaStyle: {}, emphasis: { focus: 'series' }, data: destinationTrendData.overall.startup, itemStyle: { color: '#FEF08A' } },
      { name: '准备考研', type: 'line', stack: 'Total', areaStyle: {}, emphasis: { focus: 'series' }, data: destinationTrendData.overall.preparingExam, itemStyle: { color: '#85E0A3' } },
      { name: '入伍', type: 'line', stack: 'Total', areaStyle: {}, emphasis: { focus: 'series' }, data: destinationTrendData.overall.military, itemStyle: { color: '#94a3b8' } },
    ],
  };

  const rateLineOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any[]) => {
        let html = `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:8px;">${params[0].axisValue}</div>`;
        params.forEach(p => {
          html += `<div style="display:flex;align-items:center;gap:6px;margin:3px 0;font-size:12px;">
            <span style="width:8px;height:8px;border-radius:50%;background:${p.color};"></span>
            <span style="color:#64748b;">${p.seriesName}:</span>
            <span style="color:#1e293b;font-weight:700;">${p.value}%</span>
          </div>`;
        });
        return html;
      },
    },
    legend: {
      data: ['总体', '双一流院校', '地方本科院校'],
      textStyle: { color: '#64748b' },
      top: 0,
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: employmentRateTrend.years,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
    },
    yAxis: {
      type: 'value',
      min: 80,
      max: 95,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        name: '总体', type: 'line', data: employmentRateTrend.overall, smooth: true,
        itemStyle: { color: '#FEF08A' }, lineStyle: { width: 3 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(254, 240, 138, 0.4)' }, { offset: 1, color: 'rgba(254, 240, 138, 0)' }]) },
      },
      {
        name: '双一流院校', type: 'line', data: employmentRateTrend.dualFirstClass, smooth: true,
        itemStyle: { color: '#22D3EE' }, lineStyle: { width: 3 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(34, 211, 238, 0.4)' }, { offset: 1, color: 'rgba(34, 211, 238, 0)' }]) },
      },
      {
        name: '地方本科院校', type: 'line', data: employmentRateTrend.localCollege, smooth: true,
        itemStyle: { color: '#FC5F7A' }, lineStyle: { width: 3 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(252, 95, 122, 0.4)' }, { offset: 1, color: 'rgba(252, 95, 122, 0)' }]) },
      },
    ],
  };

  const unemploymentOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any[]) => {
        let html = `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:8px;">${params[0].axisValue}</div>`;
        params.forEach(p => {
          html += `<div style="display:flex;align-items:center;gap:6px;margin:3px 0;font-size:12px;">
            <span style="width:8px;height:8px;border-radius:50%;background:${p.color};"></span>
            <span style="color:#64748b;">${p.seriesName}:</span>
            <span style="color:#1e293b;font-weight:700;">${p.value}%</span>
          </div>`;
        });
        return html;
      },
    },
    legend: {
      data: ['待就业', '准备考研', '未就业总计'],
      textStyle: { color: '#64748b' },
      top: 0,
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: unemploymentTrendData.years,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        name: '待就业', type: 'bar',
        data: unemploymentTrendData.unemployed,
        itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#FC5F7A' }, { offset: 1, color: '#FAA26F' }]), borderRadius: [6, 6, 0, 0] },
        barWidth: 18,
      },
      {
        name: '准备考研', type: 'bar',
        data: unemploymentTrendData.preparingExam,
        itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#FAA26F' }, { offset: 1, color: '#FEF08A' }]), borderRadius: [6, 6, 0, 0] },
        barWidth: 18,
      },
      {
        name: '未就业总计', type: 'line',
        data: unemploymentTrendData.total,
        itemStyle: { color: '#FC5F7A' },
        lineStyle: { width: 3, type: 'dashed' },
        symbol: 'circle', symbolSize: 8,
      },
    ],
  };

  return (
    <section id="trend" className="py-20 px-4 md:px-8 lg:px-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1e293b' }}>
          <span style={{ color: '#FAA26F' }}>五年</span> 就业趋势演变
        </h2>
        <p className="text-slate-500 text-lg mb-12">
          从2020届到2024届，受雇比例持续下降，读研比例稳步上升，就业市场结构性变化显著
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">毕业去向分布趋势（2020-2024届）</h3>
            <p className="text-slate-400 text-xs mb-4">堆叠面积图展示各类去向占比变化</p>
            <ReactECharts option={stackedAreaOption} style={{ height: '380px' }} />
          </motion.div>

          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">去向落实率趋势对比</h3>
            <p className="text-slate-400 text-xs mb-4">双一流院校落实率持续领先地方本科6-7个百分点</p>
            <ReactECharts option={rateLineOption} style={{ height: '380px' }} />
          </motion.div>

          <motion.div
            className="lg:col-span-2 rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">未就业比例变化（2020-2024届）</h3>
            <p className="text-slate-400 text-xs mb-4">待就业比例从5.2%攀升至7.9%，结构性就业压力持续增大</p>
            <ReactECharts option={unemploymentOption} style={{ height: '300px' }} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
