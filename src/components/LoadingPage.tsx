import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, BarChart3, MapPin, TrendingUp, Users } from 'lucide-react';

interface LoadingPageProps {
  onEnter: () => void;
}

export default function LoadingPage({ onEnter }: LoadingPageProps) {
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(0);
  const targetCount = 4872931;
  const countRef = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase(1), 100);
    const timer2 = setTimeout(() => setPhase(2), 3500);
    const timer3 = setTimeout(() => setPhase(3), 6500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  useEffect(() => {
    if (phase < 1) return;
    const duration = 3000;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      countRef.current = Math.floor(eased * targetCount);
      setCount(countRef.current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [phase]);

  const formatNumber = (n: number) => n.toLocaleString('en-US');

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 30% 20%, rgba(252,95,122,0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(34,211,238,0.08) 0%, transparent 50%)'
      }} />

      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: ['#FC5F7A', '#FAA26F', '#FEF08A', '#85E0A3', '#22D3EE', '#3B82F6'][i % 6],
              opacity: 0.4,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {phase === 1 && (
          <motion.div
            key="phase1"
            className="relative z-10 flex flex-col items-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="absolute top-[-200px] left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, transparent, #22D3EE, transparent)' }}
              animate={{ opacity: [0.3, 1, 0.3], scaleX: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-[-200px] left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, transparent, #FC5F7A, transparent)' }}
              animate={{ opacity: [0.3, 1, 0.3], scaleX: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />

            <motion.div
              className="text-[#22D3EE] text-sm tracking-[0.3em] uppercase mb-8 font-mono font-semibold"
              initial={{ opacity: 0, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, letterSpacing: '0.3em' }}
              transition={{ duration: 1.5 }}
            >
              数据解析中
            </motion.div>

            <div className="text-slate-800 font-mono text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center">
              <span className="text-slate-400">正在解析 </span>
              <span className="tabular-nums" style={{ color: '#FC5F7A' }}>
                {formatNumber(count)}
              </span>
              <span className="text-slate-400"> 条就业样本</span>
            </div>

            <div className="mt-12 flex gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: ['#FC5F7A', '#FAA26F', '#FEF08A', '#85E0A3', '#22D3EE'][i] }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {phase === 2 && (
          <motion.div
            key="phase2"
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1 }}
          >
            <div className="relative w-[500px] h-[420px] md:w-[700px] md:h-[520px]">
              <svg viewBox="0 0 800 600" className="w-full h-full opacity-40">
                <defs>
                  <linearGradient id="mapGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FC5F7A" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <path
                  d="M 380 120 L 420 100 L 460 90 L 500 80 L 540 70 L 580 60 L 620 55 L 660 50 L 700 45 L 720 40 L 750 35 L 770 30 L 780 40 L 775 50 L 770 60 L 765 70 L 760 80 L 755 90 L 750 100 L 745 110 L 740 120 L 735 130 L 730 140 L 725 150 L 720 160 L 715 170 L 710 180 L 705 190 L 700 200 L 695 210 L 690 220 L 685 230 L 680 240 L 675 250 L 670 260 L 665 270 L 660 280 L 655 290 L 650 300 L 645 310 L 640 320 L 635 330 L 630 340 L 625 350 L 620 360 L 615 370 L 610 380 L 605 390 L 600 400 L 595 410 L 590 420 L 585 430 L 580 440 L 575 450 L 570 460 L 565 470 L 560 480 L 555 490 L 550 500 L 545 510 L 540 520 L 535 530 L 530 540 L 525 550 L 520 560 L 515 570 L 510 580 L 500 585 L 490 580 L 480 575 L 470 570 L 460 565 L 450 560 L 440 555 L 430 550 L 420 545 L 410 540 L 400 535 L 390 530 L 380 525 L 370 520 L 360 515 L 350 510 L 340 505 L 330 500 L 320 495 L 310 490 L 300 485 L 290 480 L 280 475 L 270 470 L 260 465 L 250 460 L 240 455 L 230 450 L 220 445 L 210 440 L 200 435 L 190 430 L 180 425 L 170 420 L 160 415 L 150 410 L 140 405 L 130 400 L 120 395 L 110 390 L 100 385 L 90 380 L 80 375 L 70 370 L 60 365 L 50 360 L 40 355 L 30 350 L 20 345 L 10 340 L 5 330 L 10 320 L 15 310 L 20 300 L 25 290 L 30 280 L 35 270 L 40 260 L 45 250 L 50 240 L 55 230 L 60 220 L 65 210 L 70 200 L 75 190 L 80 180 L 85 170 L 90 160 L 95 150 L 100 140 L 105 130 L 110 120 L 115 110 L 120 100 L 125 90 L 130 80 L 135 70 L 140 60 L 145 50 L 150 40 L 155 30 L 160 20 L 170 15 L 180 10 L 190 5 L 200 0 L 210 5 L 220 10 L 230 15 L 240 20 L 250 25 L 260 30 L 270 35 L 280 40 L 290 45 L 300 50 L 310 55 L 320 60 L 330 65 L 340 70 L 350 75 L 360 80 L 370 85 L 380 90 L 390 95 L 400 100 L 410 105 L 420 110 L 430 115 Z"
                  fill="url(#mapGrad2)"
                  stroke="#22D3EE"
                  strokeWidth="1.5"
                />
              </svg>

              {[
                { x: 520, y: 220, color: '#FC5F7A', name: '北京', size: 18 },
                { x: 560, y: 280, color: '#FC5F7A', name: '上海', size: 16 },
                { x: 510, y: 380, color: '#FAA26F', name: '深圳', size: 14 },
                { x: 460, y: 330, color: '#22D3EE', name: '成都', size: 12 },
                { x: 480, y: 300, color: '#22D3EE', name: '武汉', size: 12 },
                { x: 540, y: 260, color: '#FEF08A', name: '杭州', size: 13 },
              ].map((city, i) => (
                <motion.div
                  key={city.name}
                  className="absolute rounded-full"
                  style={{
                    left: `${(city.x / 800) * 100}%`,
                    top: `${(city.y / 600) * 100}%`,
                    width: city.size,
                    height: city.size,
                    backgroundColor: city.color,
                    boxShadow: `0 0 ${city.size * 1.5}px ${city.color}60`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: [1, 1.3, 1] }}
                  transition={{
                    opacity: { duration: 0.5, delay: i * 0.4 },
                    scale: { duration: 2.5, repeat: Infinity, delay: i * 0.4 },
                  }}
                />
              ))}
            </div>

            <motion.div
              className="mt-8 text-slate-500 text-lg tracking-wider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              正在定位 6 大核心城市就业热力...
            </motion.div>
          </motion.div>
        )}

        {phase === 3 && (
          <motion.div
            key="phase3"
            className="relative z-10 flex flex-col items-center text-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="flex gap-8 mb-10">
              {[BarChart3, MapPin, TrendingUp, Users].map((Icon, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.2 }}
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${['#FC5F7A20', '#FAA26F20', '#85E0A320', '#22D3EE20'][i]} 0%, ${['#FC5F7A10', '#FAA26F10', '#85E0A310', '#22D3EE10'][i]} 100%)`, border: `1px solid ${['#FC5F7A30', '#FAA26F30', '#85E0A330', '#22D3EE30'][i]}` }}
                >
                  <Icon
                    size={24}
                    style={{ color: ['#FC5F7A', '#FAA26F', '#85E0A3', '#22D3EE'][i] }}
                  />
                </motion.div>
              ))}
            </div>

            <motion.h1
              className="text-slate-800 text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span style={{ color: '#FC5F7A' }}>2025</span>
              <span className="text-slate-800">中国大学生</span>
              <br />
              <span style={{ color: '#22D3EE' }}>就业与职业发展</span>
              <span className="text-slate-800">洞察</span>
            </motion.h1>

            <motion.p
              className="text-slate-500 text-lg md:text-xl mb-12 max-w-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              基于麦可思研究院《2025年中国本科生就业报告》
              <br />
              及全网招聘平台大数据分析
            </motion.p>

            <motion.button
              onClick={onEnter}
              className="group relative px-12 py-4 rounded-full text-white font-semibold text-lg overflow-hidden shadow-xl shadow-[#FC5F7A]/30"
              style={{
                background: 'linear-gradient(135deg, #FC5F7A 0%, #FAA26F 50%, #22D3EE 100%)',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(252, 95, 122, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                进入数据看板 <ChevronRight size={20} />
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
