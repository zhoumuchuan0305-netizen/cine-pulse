import React from 'react';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Binary, ChevronLeft, ChevronRight, Play, LayoutGrid, Calendar, History, Eye, Search } from 'lucide-react';

export default function WorksView() {
  const { id } = useParams();

  return (
    <div className="space-y-12 pb-20">
      <Link to="/discovery" className="inline-flex items-center gap-2 text-slate-400 hover:text-brand transition-colors text-sm font-bold group">
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 返回搜索
      </Link>

      {/* Work Detail Header */}
      <section className="relative h-[650px] -mx-12 rounded-[50px] overflow-hidden mb-20 shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2000" 
          className="w-full h-full object-cover" 
          alt="Bg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex items-end p-16">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-12 gap-12 items-end">
            <div className="col-span-12 lg:col-span-8 space-y-8">
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-brand text-white text-[10px] font-bold rounded-lg uppercase tracking-widest shadow-lg">已入库作品</span>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold rounded-lg uppercase tracking-widest border border-white/20">#CP-SCAN-{id}</span>
              </div>
              <h1 className="text-8xl font-bold text-white font-display leading-tight">L'Horizon éthéré</h1>
              <div className="flex items-center gap-8 text-white/70 text-sm font-bold">
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-brand" /> 2024</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-brand" /> 142 分钟</span>
                <span className="flex items-center gap-2 text-brand"><Star className="w-5 h-5 fill-brand" /> 9.2</span>
              </div>
              <div className="bg-black/20 backdrop-blur-xl border border-white/10 p-10 rounded-[40px] max-w-2xl shadow-2xl">
                 <p className="text-white/90 leading-relaxed italic text-lg">
                   “这是一次关于人类记忆与数字永恒交织的漫长沉思。导演创造了一种既古老又充满未来感的视觉语言，挑战了传统的线性叙事边界。”
                 </p>
              </div>
              <div className="flex gap-4 pt-4">
                 <button className="px-10 py-4 bg-brand text-white rounded-2xl font-bold flex items-center gap-3 shadow-2xl hover:scale-105 active:scale-95 transition-all">
                   <Play className="w-6 h-6 fill-white" /> 开启深度解析
                 </button>
                 <button className="px-10 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-bold backdrop-blur-md hover:bg-white/20 transition-all">
                   查看完整演职员
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Fingerprint Analytics */}
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-5 space-y-10">
           <div>
             <p className="text-[10px] text-brand font-bold uppercase tracking-[.4em] mb-3">导演分析实验室</p>
             <h3 className="text-5xl font-bold text-slate-900 mb-6 font-display">视觉指纹</h3>
             <p className="text-slate-500 text-lg leading-relaxed">
               此条形图代表了从每 24 帧中采样的主要调色板。请注意，随着叙事弧线达到顶峰，色调从冰冷的青色转向了温暖的琥珀色，反映了主角内心世界的解冻。
             </p>
           </div>
           
           <div className="grid grid-cols-2 gap-6 bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">主色调</p>
                <p className="text-xl font-bold text-brand">#00D8FF</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">平均亮度</p>
                <p className="text-xl font-bold text-slate-700">64.2%</p>
              </div>
              <div className="space-y-1 col-span-2 pt-4 border-t border-slate-100">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">色彩饱和度（动态范围）</p>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} animate={{ width: '88%' }} className="h-full bg-gradient-to-r from-brand to-brand-light" />
                </div>
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-7 bg-slate-900 rounded-[40px] p-12 h-fit shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,#0891b2_0%,transparent_50%)]" />
           <div className="h-[400px] flex items-end gap-2 relative z-10">
             {[...Array(45)].map((_, i) => (
               <motion.div 
                 key={i}
                 initial={{ height: 0 }}
                 animate={{ height: `${15 + Math.sin(i * 0.2) * 20 + Math.random() * 65}%` }}
                 transition={{ delay: i * 0.015, duration: 1, ease: "easeOut" }}
                 className={`flex-1 rounded-full ${
                   i < 12 ? 'bg-cyan-500' : 
                   i < 24 ? 'bg-indigo-500' : 
                   i < 36 ? 'bg-brand' : 'bg-orange-500'
                 } opacity-80 hover:opacity-100 transition-opacity cursor-pointer relative group`}
               >
                 <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none text-slate-900 shadow-xl">
                   帧 {i * 100}
                 </div>
               </motion.div>
             ))}
           </div>
           <div className="flex justify-between mt-8 text-[10px] font-bold text-slate-500 uppercase tracking-[.5em]">
             <span className="flex items-center gap-2"><Binary className="w-3 h-3" /> 000001</span>
             <span className="flex items-center gap-2">SCAN_COMPLETE <History className="w-3 h-3" /></span>
             <span className="flex items-center gap-2">204,432 <LayoutGrid className="w-3 h-3" /></span>
           </div>
        </div>
      </div>

      {/* Cast Section */}
      <section className="space-y-10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-3xl font-bold text-slate-900 font-display">核心演职人员</h3>
            <p className="text-slate-400 text-sm mt-1">参与该作品深度视觉构建的核心团队</p>
          </div>
          <button className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
             查看完整名录 <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { name: 'Elias Thorne', role: '饰 档案管理员 (The Archivist)', img: 'https://images.unsplash.com/photo-1542206107-b72222222222?q=80&w=400' },
            { name: 'Clara Vance', role: '饰 记忆回声 (Memory Echo)', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400' },
            { name: 'Julian Moir', role: '饰 建筑师 (The Architect)', img: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400' },
          ].map((actor, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className="group bg-white rounded-[40px] overflow-hidden border border-slate-100 hover:shadow-2xl transition-all p-6 flex flex-col items-center text-center"
            >
              <div className="w-full aspect-square rounded-[32px] overflow-hidden mb-8 shadow-xl">
                <img src={actor.img} alt={actor.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-2">{actor.name}</h4>
              <p className="text-sm font-medium text-slate-400 mb-6">{actor.role}</p>
              <div className="flex items-center gap-4 text-[10px] text-brand font-bold uppercase tracking-[.2em] border-t border-slate-50 pt-6 w-full justify-center">
                <span>演艺生涯时间轴</span>
                <Binary className="w-4 h-4 opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
