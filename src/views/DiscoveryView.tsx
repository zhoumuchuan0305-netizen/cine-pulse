import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Play, Info, Star, Users, Award, ChevronRight } from 'lucide-react';

export default function DiscoveryView() {
  const trendingMovies = [
    { id: '1', title: '硅基之梦', category: '赛博朋克 / 纪录', img: 'https://images.unsplash.com/photo-1540206276207-3af23c080be8?q=80&w=600' },
    { id: '2', title: '虚空之门', category: '悬疑 / 剧情', img: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=600' },
    { id: '3', title: '浮动记忆', category: '实验电影', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600' },
    { id: '4', title: '轨迹坠落', category: '动作 / 科幻', img: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=600' }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section id="hero" className="relative h-[500px] rounded-[40px] overflow-hidden group shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1542204172-3f1a675070be?auto=format&fit=crop&q=80&w=2000" 
          alt="Featured movie"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-end p-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-brand text-white text-xs font-bold rounded-lg flex items-center gap-2 shadow-lg">
              <Star className="w-3 h-3 fill-white" /> 9.8
            </span>
            <span className="text-slate-300 text-sm font-medium">档案精选 | 科幻 · 黑色电影</span>
          </div>
          <h2 className="text-6xl font-bold text-white mb-6 font-display group-hover:tracking-wider transition-all duration-500">霓虹纪事</h2>
          <p className="max-w-2xl text-slate-300 text-lg leading-relaxed mb-8">
            一场深入后数字化巨型都市集体潜意识的超饱和探索。在这里，数据流与命运交织。
          </p>
          <div className="flex gap-4">
            <Link to="/works/neon-chronicles" className="px-8 py-3.5 bg-brand hover:bg-brand-light text-white rounded-2xl font-bold transition-all flex items-center gap-3 shadow-xl hover:shadow-brand/20 hover:-translate-y-1">
              <Play className="w-5 h-5 fill-white" /> 开启播放
            </Link>
            <button className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-2xl font-bold transition-all flex items-center gap-3 border border-white/20">
              查看详情
            </button>
          </div>
        </div>
      </section>

      {/* Trending Grid */}
      <section id="trending">
        <div className="flex items-center justify-between mb-8 cursor-default">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">实时热榜</h3>
            <p className="text-sm text-slate-400 mt-1">全球电影数据实时滚动</p>
          </div>
          <Link to="/collections" className="text-brand text-sm font-medium flex items-center gap-1 hover:underline">
            查看全部 <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {trendingMovies.map((movie, idx) => (
            <Link to={`/works/${movie.id}`} key={movie.id}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500"
              >
                <img src={movie.img} alt={movie.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent p-6 flex flex-col justify-end">
                  <p className="text-[10px] text-brand font-bold uppercase tracking-widest mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{movie.category}</p>
                  <h4 className="text-xl font-bold text-white group-hover:text-brand transition-colors">{movie.title}</h4>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Personalized Stream */}
      <section id="personalized" className="p-10 rounded-[40px] bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none bg-brand blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative z-10 grid grid-cols-12 gap-12 items-center">
          <div className="col-span-12 lg:col-span-4">
            <h3 className="text-3xl font-bold mb-4 font-display">个性化推荐流</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">您的 MBTI 标签 <span className="text-brand font-bold">INTJ-影迷</span> 表明您偏好复杂的结构和视觉对称性。</p>
            
            <div className="bg-white/5 border border-white/10 rounded-[24px] p-6">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-4">人格特质分析</p>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">分析型</span>
                    <span className="text-brand">92%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} className="h-full bg-brand" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">抽象型</span>
                    <span className="text-brand-light">78%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '78%' }} className="h-full bg-brand-light" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 group">
              <div className="aspect-video rounded-[24px] overflow-hidden shadow-xl border border-white/5 relative">
                <img src="https://images.unsplash.com/photo-1542204172-3f1a675070be?q=80&w=1200" alt="Rec 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-brand/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Info className="text-white w-8 h-8" />
                </div>
              </div>
              <div>
                <span className="text-xs text-brand font-bold flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand"></span> 高度匹配
                </span>
                <h4 className="text-lg font-bold">模拟信号</h4>
                <p className="text-xs text-slate-500 mt-1">一部设定在重建的 1980 年代伦敦的关于监视与怀旧的错综复杂之网。</p>
              </div>
            </div>
            <div className="space-y-4 group">
              <div className="aspect-video rounded-[24px] overflow-hidden shadow-xl border border-white/5 relative">
                <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200" alt="Rec 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-brand-light/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Info className="text-white w-8 h-8" />
                </div>
              </div>
              <div>
                <span className="text-xs text-brand-light font-bold flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-light"></span> 结构化匹配
                </span>
                <h4 className="text-lg font-bold">混凝土沉默</h4>
                <p className="text-xs text-slate-500 mt-1">一段对城市孤立与野兽派建筑的无对白探索。</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
