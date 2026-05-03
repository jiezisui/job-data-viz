import { motion } from 'framer-motion';
import { BarChart3, Github, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 px-4 md:px-8 lg:px-16 bg-slate-50 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FC5F7A] to-[#22D3EE] flex items-center justify-center shadow-md">
              <BarChart3 size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-slate-800 font-bold text-lg">大学生求职数据洞察</h3>
              <p className="text-slate-400 text-xs">数据照亮未来</p>
            </div>
          </div>

          <motion.button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #FC5F7A 0%, #22D3EE 100%)',
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={20} className="text-white" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-slate-800 font-semibold text-sm mb-3">数据来源</h4>
            <ul className="space-y-2">
              <li className="text-slate-500 text-sm">麦可思研究院《2025年中国本科生就业报告》</li>
              <li className="text-slate-500 text-sm">《中国统计年鉴2025》</li>
              <li className="text-slate-500 text-sm">全网招聘平台公开职位数据</li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-800 font-semibold text-sm mb-3">核心指标</h4>
            <ul className="space-y-2">
              <li className="text-slate-500 text-sm">毕业去向落实率 86.7%</li>
              <li className="text-slate-500 text-sm">平均月收入 ¥6,199</li>
              <li className="text-slate-500 text-sm">读研比例 21.5%</li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-800 font-semibold text-sm mb-3">关于本项目</h4>
            <p className="text-slate-500 text-sm leading-relaxed">
              基于真实就业统计数据构建的可视化分析平台，旨在为大学生、高校及用人单位提供数据驱动的就业决策参考。
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-xs">
            © 2025 大学生求职数据洞察 | 基于公开数据构建 | 仅供研究参考
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-400 hover:text-[#22D3EE] transition-colors">
              <Github size={16} />
            </a>
            <a href="#" className="text-slate-400 hover:text-[#22D3EE] transition-colors">
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
