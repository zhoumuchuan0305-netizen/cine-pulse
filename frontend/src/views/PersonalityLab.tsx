import React from 'react';
import { motion } from 'motion/react';
import { Share2, Download, Info, QrCode, Check } from 'lucide-react';

export default function PersonalityLab() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <p className="text-[10px] text-brand font-bold uppercase tracking-[.3em]">算法分析完成</p>
        <h2 className="text-5xl font-bold text-slate-900 font-display">你的影迷人格卡片</h2>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative aspect-[3/4] md:aspect-[1.6/1] bg-white rounded-[40px] shadow-2xl p-12 overflow-hidden border border-slate-100 group mx-auto"
      >
        {/* Card Background Decoration */}
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.03] bg-brand blur-[100px] rounded-full" />
        </div>

        <div className="relative h-full flex flex-col md:flex-row gap-16">
          <div className="flex-1 space-y-10">
             <div>
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">身份画像</p>
               <h3 className="text-5xl font-bold text-slate-900 leading-tight">浪漫现实主义造梦者</h3>
             </div>

             <div className="flex gap-2">
               <span className="px-4 py-1.5 bg-slate-50 border border-slate-100 text-[10px] font-bold rounded-xl text-slate-500 uppercase tracking-widest">INTJ-Film</span>
               <span className="px-4 py-1.5 bg-slate-50 border border-slate-100 text-[10px] font-bold rounded-xl text-slate-500 uppercase tracking-widest">Noir Adaptive</span>
             </div>

             <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-3xl w-fit border border-slate-100">
               <div className="w-14 h-14 rounded-2xl bg-slate-950 flex items-center justify-center overflow-hidden shadow-lg">
                 <img src="https://images.unsplash.com/photo-1542204172-3f1a675070be?q=80&w=200" alt="Avatar" className="w-full h-full object-cover" />
               </div>
               <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">灵魂导演</p>
                  <p className="font-bold text-slate-900 text-lg">王家卫</p>
               </div>
             </div>

             <p className="text-slate-500 text-base leading-relaxed max-w-md">
               你的电影视觉风格被浓郁的渴望、有节奏的忧郁以及在错失的联系中发现的美所定义。你透过 35mm 镜头和强烈的焦外虚化观察世界。
             </p>

             <div className="flex gap-4 pt-6">
               <button className="px-8 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-black transition-all shadow-xl shadow-black/10">
                 <Share2 className="w-4 h-4" /> 分享卡片
               </button>
               <button className="px-8 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl text-sm font-bold transition-all hover:bg-slate-50">
                 下载报告
               </button>
             </div>
          </div>

          <div className="w-full md:w-[400px] flex flex-col justify-between items-end bg-slate-50/50 rounded-[32px] p-8 border border-slate-100">
             <div className="w-full aspect-square relative flex items-center justify-center">
                {/* Abstract Visual Profile Representation */}
                <svg viewBox="0 0 100 100" className="w-full h-full p-8">
                  {[...Array(8)].map((_, i) => (
                    <motion.rect
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${30 + Math.random() * 50}%` }}
                      transition={{ delay: i * 0.1, duration: 1.5, ease: "circOut" }}
                      x={10 + i * 10}
                      y={10}
                      width={6}
                      rx={3}
                      fill={i % 2 === 0 ? "#0891b2" : "#2dd4bf"}
                    />
                  ))}
                  <motion.circle 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    cx="50" cy="50" r="15" fill="white" className="blur-[10px] opacity-50" 
                  />
                </svg>
             </div>

             <div className="w-full flex items-center justify-between border-t border-slate-200 pt-8 mt-8">
               <div className="flex items-center gap-2">
                 <span className="text-brand font-bold text-sm">Cine-Pulse</span>
                 <span className="text-[10px] text-slate-300">#CP-8821-LAB</span>
               </div>
               <div className="flex gap-3">
                 <Check className="w-5 h-5 text-slate-300" />
                 <QrCode className="w-5 h-5 text-slate-300" />
               </div>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
