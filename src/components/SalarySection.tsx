import { motion } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import {
  disciplineData,
  salaryTrendData,
  majorSalaryData,
} from '../data/employmentData';

export default function SalarySection() {
  // 学科门类薪资 - 修复所有列显示问题
  const disciplineBarOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any[]) => {
        const p = params[0];
        return `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:4px;">${p.name}</div><div style="color:#64748b;font-size:12px;">月收入: <span style="color:#FC5F7A;font-weight:700;font-size:14px;">¥${p.value.toLocaleString()}</span></div>`;
      },
    },
    grid: { left: '3%', right: '5%', bottom: '12%', top: '8%', containLabel: true },
    xAxis: {
      type: 'category',
      data: disciplineData.disciplines,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b', rotate: 35, fontSize: 11, interval: 0 },
    },
    yAxis: {
      type: 'value',
      min: 4500,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '¥{value}' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        type: 'bar',
        data: disciplineData.salary2024.map((v, i) => ({
          value: v,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: ['#FC5F7A', '#FAA26F', '#FEF08A', '#85E0A3', '#22D3EE', '#3B82F6', '#A78BFA', '#F472B6', '#FB923C', '#34D399', '#60A5FA'][i] },
              { offset: 1, color: '#fff' },
            ]),
            borderRadius: [6, 6, 0, 0],
          },
        })),
        barWidth: 28,
        label: {
          show: true,
          position: 'top',
          formatter: '¥{c}',
          color: '#64748b',
          fontSize: 10,
          fontWeight: 600,
        },
        animationDelay: (idx: number) => idx * 100,
      },
    ],
  };

  const salaryTrendOption = {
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
            <span style="color:#1e293b;font-weight:700;">¥${p.value.toLocaleString()}</span>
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
      data: salaryTrendData.years,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
    },
    yAxis: {
      type: 'value',
      min: 5000,
      max: 8500,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '¥{value}' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        name: '总体', type: 'line', data: salaryTrendData.overall, smooth: true,
        itemStyle: { color: '#FEF08A' }, lineStyle: { width: 3 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(254, 240, 138, 0.4)' }, { offset: 1, color: 'rgba(254, 240, 138, 0)' }]) },
      },
      {
        name: '双一流院校', type: 'line', data: salaryTrendData.dualFirstClass, smooth: true,
        itemStyle: { color: '#22D3EE' }, lineStyle: { width: 3 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(34, 211, 238, 0.4)' }, { offset: 1, color: 'rgba(34, 211, 238, 0)' }]) },
      },
      {
        name: '地方本科院校', type: 'line', data: salaryTrendData.localCollege, smooth: true,
        itemStyle: { color: '#FC5F7A' }, lineStyle: { width: 3 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(252, 95, 122, 0.4)' }, { offset: 1, color: 'rgba(252, 95, 122, 0)' }]) },
      },
    ],
  };

  const roseOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any) => `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:4px;">${params.name}</div><div style="color:#64748b;font-size:12px;">五年涨幅: <span style="color:#FC5F7A;font-weight:700;">${params.value}%</span></div>`,
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      textStyle: { color: '#64748b', fontSize: 11 },
      itemWidth: 10,
      itemHeight: 10,
    },
    series: [
      {
        type: 'pie',
        radius: [30, 120],
        center: ['55%', '50%'],
        roseType: 'area',
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
        label: { color: '#64748b', fontSize: 11, formatter: '{b}\n{c}%' },
        emphasis: { label: { fontSize: 13, fontWeight: 'bold', color: '#1e293b' } },
        data: disciplineData.disciplines.map((name, i) => ({
          name,
          value: disciplineData.salaryGrowth5yr[i],
          itemStyle: { color: ['#FC5F7A', '#FAA26F', '#FEF08A', '#85E0A3', '#22D3EE', '#3B82F6', '#A78BFA', '#F472B6', '#FB923C', '#34D399', '#60A5FA'][i] },
        })),
      },
    ],
  };

  const majorSalaryBarOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e2e8f0',
      textStyle: { color: '#1e293b' },
      extraCssText: 'box-shadow: 0 8px 32px rgba(0,0,0,0.12); border-radius: 12px;',
      formatter: (params: any[]) => {
        const p = params[0];
        return `<div style="font-weight:700;font-size:14px;color:#1e293b;margin-bottom:4px;">${p.name}</div><div style="color:#64748b;font-size:12px;">月收入: <span style="color:#22D3EE;font-weight:700;font-size:14px;">¥${p.value.toLocaleString()}</span></div>`;
      },
    },
    grid: { left: '3%', right: '10%', bottom: '3%', top: '5%', containLabel: true },
    xAxis: {
      type: 'value',
      min: 6000,
      max: 7500,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', formatter: '¥{value}' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    yAxis: {
      type: 'category',
      data: [...majorSalaryData.majors.slice(0, 10)].reverse(),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b', fontSize: 11 },
    },
    series: [
      {
        type: 'bar',
        data: [...majorSalaryData.salary2024.slice(0, 10)].reverse().map((v) => ({
          value: v,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#FAA26F' }, { offset: 1, color: '#FC5F7A' }]),
            borderRadius: [0, 6, 6, 0],
          },
        })),
        barWidth: 18,
        label: {
          show: true,
          position: 'right',
          formatter: '¥{c}',
          color: '#64748b',
          fontSize: 11,
          fontWeight: 600,
        },
      },
    ],
  };

  return (
    <section id="salary" className="py-20 px-4 md:px-8 lg:px-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1e293b' }}>
          <span style={{ color: '#FC5F7A' }}>薪资</span> 演变与学历对比
        </h2>
        <p className="text-slate-500 text-lg mb-12">
          工学类月收入以 ¥6,841 领跑，双一流与地方本科院校薪资剪刀差持续扩大至 ¥1,901
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">各学科门类毕业半年后月收入（2024届）</h3>
            <p className="text-slate-400 text-xs mb-4">工学类 ¥6,841 领先，教育学 ¥5,085 垫底</p>
            <ReactECharts option={disciplineBarOption} style={{ height: '380px' }} />
          </motion.div>

          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">近五年薪资趋势：双一流 vs 地方本科</h3>
            <p className="text-slate-400 text-xs mb-4">薪资差距从 ¥1,409 扩大至 ¥1,901</p>
            <ReactECharts option={salaryTrendOption} style={{ height: '380px' }} />
          </motion.div>

          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">五年后月收入涨幅排名（南丁格尔玫瑰图）</h3>
            <p className="text-slate-400 text-xs mb-4">工学涨幅111%居首，历史学涨幅70%垫底</p>
            <ReactECharts option={roseOption} style={{ height: '380px' }} />
          </motion.div>

          <motion.div
            className="rounded-2xl p-4 bg-white shadow-lg border border-slate-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-slate-800 font-semibold mb-1">专业类月收入排名 Top 10</h3>
            <p className="text-slate-400 text-xs mb-4">电子信息类 ¥7,025 位居专业类薪资榜首</p>
            <ReactECharts option={majorSalaryBarOption} style={{ height: '380px' }} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
