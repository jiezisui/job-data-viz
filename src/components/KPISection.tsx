import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, MapPin, DollarSign, Users, AlertTriangle } from 'lucide-react';

function AnimatedNumber({ value, suffix = '', prefix = '' }: { value: number; suffix?: string; prefix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="font-mono text-4xl md:text-5xl font-bold tabular-nums" style={{ color: '#1e293b' }}>
      {prefix}{display.toLocaleString()}{suffix}
    </div>
  );
}

const kpiCards = [
  {
    title: '毕业去向落实率',
    subtitle: '2024届本科毕业生',
    value: 86.7,
    suffix: '%',
    detail: '双一流 91.9% | 地方院校 85.6%',
    icon: Users,
    accent: '#85E0A3',
    trend: '+0.3% 同比',
    trendUp: true,
  },
  {
    title: '平均月收入',
    subtitle: '2024届本科毕业生',
    value: 6199,
    suffix: '',
    prefix: '¥',
    detail: '双一流 ¥7,783 | 地方院校 ¥5,882',
    icon: DollarSign,
    accent: '#FEF08A',
    trend: '+2.5% 同比',
    trendUp: true,
  },
  {
    title: '主要就业城市',
    subtitle: 'Top 3 去向城市',
    value: 3,
    suffix: '',
    prefix: '',
    detail: '北京 | 上海 | 深圳',
    icon: MapPin,
    accent: '#22D3EE',
    trend: '东部占 50.3%',
    trendUp: true,
  },
  {
    title: '待就业比例',
    subtitle: '2024届本科毕业生',
    value: 7.9,
    suffix: '%',
    detail: '准备考研 5.4%',
    icon: AlertTriangle,
    accent: '#FC5F7A',
    trend: '+0.5% 同比',
    trendUp: false,
  },
];

export default function KPISection() {
  return (
    <section id="kpi" className="py-20 px-4 md:px-8 lg:px-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1e293b' }}>
          <span style={{ color: '#FC5F7A' }}>2024届</span> 毕业生就业全景速览
        </h2>
        <p className="text-slate-500 text-lg mb-12">基于麦可思研究院《2025年中国本科生就业报告》核心指标</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative rounded-2xl p-6 overflow-hidden bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-100"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: card.accent }} />
              
              {/* Soft background tint */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5" style={{ backgroundColor: card.accent, transform: 'translate(30%, -30%)' }} />

              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${card.accent}15` }}
                >
                  <card.icon size={22} style={{ color: card.accent }} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${card.trendUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {card.trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  <span>{card.trend}</span>
                </div>
              </div>

              <div className="mb-2">
                <AnimatedNumber value={card.value} suffix={card.suffix} prefix={card.prefix} />
              </div>

              <h3 className="text-slate-800 font-semibold text-lg mb-1">{card.title}</h3>
              <p className="text-slate-400 text-sm mb-3">{card.subtitle}</p>
              <p className="text-slate-400 text-xs">{card.detail}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
