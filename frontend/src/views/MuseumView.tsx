import React from 'react';
import { motion } from 'motion/react';
import { Star, Clock, Binary, ChevronRight, Play, LayoutGrid, Calendar, History, Eye, Search } from 'lucide-react';

export default function MuseumView() {
  const heatmapData = Array.from({ length: 50 }, () => Math.floor(Math.random() * 5));
  
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[10px] text-brand font-bold uppercase tracking-widest mb-2">个人档案库</p>
          <h2 className="text-5xl font-bold text-slate-900 font-display">数据博物馆</h2>
        </div>
        <div className="flex items-center gap-8">
           <div className="text-right">
             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">观影效率</p>
             <p className="text-2xl font-bold text-brand">94.2%</p>
           </div>
           <div className="text-right">
             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">已存档作品</p>
             <p className="text-2xl font-bold text-slate-900">1,482</p>
           </div>
        </div>
      </div>

      {/* Heatmap Section */}
      <section className="bg-white rounded-[32px] border border-slate-100 p-10 shadow-sm">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
             <LayoutGrid className="w-4 h-4 text-brand" /> 观影热力图
           </h3>
           <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium">
             <span>少</span>
             <div className="flex gap-1">
               <div className="w-3 h-3 rounded-sm bg-slate-100" />
               <div className="w-3 h-3 rounded-sm bg-brand/30" />
               <div className="w-3 h-3 rounded-sm bg-brand/60" />
               <div className="w-3 h-3 rounded-sm bg-brand" />
             </div>
             <span>多</span>
           </div>
        </div>
        <div className="grid grid-cols-10 grid-rows-3 gap-3">
          {heatmapData.map((val, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.01 }}
              className={`aspect-square rounded-md ${
                val === 0 ? 'bg-slate-50' : 
                val === 1 ? 'bg-brand/20' : 
                val === 2 ? 'bg-brand/40' : 
                val === 3 ? 'bg-brand/70' : 'bg-brand'
              } hover:ring-2 ring-brand/20 cursor-help transition-all`}
            />
          ))}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Featured Archive Card */}
        <div className="col-span-8 space-y-8">
           <div className="flex gap-6 border-b border-slate-100 pb-2">
             <button className="text-brand font-bold border-b-2 border-brand pb-2 text-sm">已看</button>
             <button className="text-slate-400 font-bold text-sm hover:text-slate-600">想看</button>
             <button className="text-slate-400 font-bold text-sm hover:text-slate-600">跟踪</button>
           </div>

           <div className="relative aspect-[16/9] rounded-[40px] overflow-hidden group shadow-2xl">
              <img src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1200" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Featured" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-12 flex flex-col justify-end">
                 <div className="flex gap-2 mb-4">
                    <span className="px-2 py-1 bg-brand/80 backdrop-blur-md text-[10px] font-bold text-white rounded">9.2 ||</span>
                    <span className="px-2 py-1 bg-white/20 backdrop-blur-md text-[10px] font-bold text-white rounded">科幻</span>
                 </div>
                 <h4 className="text-4xl font-bold text-white mb-2">霓虹地平线</h4>
                 <p className="text-slate-300 text-sm max-w-md mb-6">对新东京庞大巨型结合中数字意识的探索。采用高频率渐形式拍摄。</p>
                 <div className="flex gap-3">
                   <button className="px-6 py-2.5 bg-brand text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg"><Eye className="w-4 h-4" /> 观影日志</button>
                   <button className="px-6 py-2.5 bg-white/10 text-white border border-white/20 rounded-xl text-xs font-bold transition-all hover:bg-white/20">帧分析</button>
                 </div>
              </div>
           </div>
        </div>

        {/* Sidebar Cards */}
        <div className="col-span-4 space-y-8">
          {/* Ongoing Research Card */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-[32px] p-8 space-y-6">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-500 shadow-sm">
              <Binary className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800">色彩偏好研究</h4>
              <p className="text-xs text-slate-500 mt-1">自动分析您最近观看的 50 部作品的色彩一致性。</p>
            </div>
            <div className="flex items-end gap-1.5 h-16">
              {[0.4, 0.7, 0.3, 0.5, 0.6, 0.4, 0.8].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-indigo-500 to-indigo-300 rounded-full" style={{ height: `${h * 100}%` }} />
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-[32px] p-6 flex items-center gap-4 shadow-sm group cursor-pointer hover:border-brand transition-colors">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-900">
               <img src="https://images.unsplash.com/photo-1542204172-3f1a675070be?q=80&w=200" alt="Ongoing" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <p className="text-[10px] text-brand font-bold uppercase tracking-widest mb-1">正在跟踪</p>
              <h4 className="font-bold text-slate-800 text-sm">沙丘：救世主</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">发行时间：2026 第四季度</p>
              <div className="w-24 h-1 bg-slate-100 rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-brand w-1/3" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Annual Report Banner */}
      <section className="bg-slate-950 rounded-[40px] p-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,#0891b2_0%,transparent_50%)] opacity-30" />
        <div className="relative z-10 grid grid-cols-12 gap-12 items-center">
          <div className="col-span-12 lg:col-span-7 space-y-6">
            <p className="text-[10px] text-brand font-bold uppercase tracking-[.4em]">2024 年度影迷报告</p>
            <h2 className="text-6xl font-bold font-display leading-tight">技术流<br/><span className="text-brand">影迷</span></h2>
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
              您的策展模式显示出对高对比度摄影和非线性叙事结构的深度痴迷。您更重视视觉保真度而非对话密度。
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-white/10">
               <div>
                 <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">观影时长</p>
                 <p className="text-3xl font-bold">1,248.5 <span className="text-sm font-normal text-slate-500">h</span></p>
               </div>
               <div>
                 <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">年度最爱</p>
                 <p className="text-3xl font-bold">1970-1985</p>
               </div>
            </div>
            
            <button className="flex items-center gap-3 text-brand font-bold hover:gap-5 transition-all text-sm pt-4">
               导出影迷人格数据 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="col-span-12 lg:col-span-5 flex justify-center">
             {/* Radar Chart Placeholder */}
             <div className="relative w-80 h-80 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-white/10 animate-spin-slow" />
                <div className="w-64 h-64 border border-brand/40 rotate-45 flex items-center justify-center">
                   <div className="w-full h-[1px] bg-white/10" />
                   <div className="h-full w-[1px] bg-white/10 absolute" />
                </div>
                <div className="absolute w-full h-full p-12">
                   <div className="w-full h-full border-2 border-brand rounded-full relative">
                      <div className="absolute -top-1 -left-1 w-2 h-2 bg-brand rounded-full shadow-[0_0_10px_#0891b2]" />
                      <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white rounded-full" />
                   </div>
                </div>
                <div className="bg-slate-900 p-6 rounded-2xl border border-white/10 text-center shadow-2xl">
                   <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">类型</p>
                   <p className="font-bold">策展人</p>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
