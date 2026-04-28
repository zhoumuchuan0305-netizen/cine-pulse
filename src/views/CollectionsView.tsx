import React from 'react';
import { motion } from 'motion/react';
import { Search, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CollectionsView() {
  const collections = [
    { title: '赛博朋克经典', count: 42, color: 'bg-cyan-500' },
    { title: '非线性叙事', count: 18, color: 'bg-indigo-500' },
    { title: '极简视觉主义', count: 24, color: 'bg-brand' },
    { title: '深度黑色电影', count: 31, color: 'bg-slate-800' },
  ];

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-4xl font-bold text-slate-900">电影集合</h2>
        <p className="text-slate-400 mt-2">按主题、视觉风格与叙事结构分类的私人馆藏</p>
      </div>

      <div className="grid grid-cols-4 gap-8">
        {collections.map((col, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm group cursor-pointer"
          >
            <div className={`w-12 h-12 ${col.color} rounded-2xl mb-6 shadow-lg shadow-black/5 flex items-center justify-center text-white`}>
               <Zap className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-slate-800 mb-1">{col.title}</h4>
            <p className="text-sm text-slate-400">{col.count} 部作品</p>
          </motion.div>
        ))}
      </div>

      <section>
        <h3 className="text-xl font-bold text-slate-900 mb-8">最新入库</h3>
        <div className="grid grid-cols-5 gap-6">
           {[...Array(5)].map((_, i) => (
             <div key={i} className="aspect-[2/3] rounded-2xl bg-slate-200 overflow-hidden relative group">
                <img src={`https://images.unsplash.com/photo-${1542204172 + i}-3f1a675070be?q=80&w=400`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Work" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                   <p className="text-white font-bold text-sm">作品单元 {i + 1}</p>
                   <Link to={`/works/${i}`} className="text-[10px] text-brand font-bold uppercase mt-1">查看分析</Link>
                </div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}
