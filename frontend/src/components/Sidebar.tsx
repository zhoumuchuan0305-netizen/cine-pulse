import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutGrid, Library, Network, Database, BrainCircuit, User } from 'lucide-react';
import { cn } from '../lib/utils';

export function Sidebar() {
  const items = [
    { id: 'discovery', label: '发现中心', icon: LayoutGrid, path: '/discovery' },
    { id: 'collections', label: '电影集合', icon: Library, path: '/collections' },
    { id: 'relationships', label: '关系实验室', icon: Network, path: '/relationships' },
    { id: 'museum', label: '数据博物馆', icon: Database, path: '/museum' },
    { id: 'personality', label: '性格实验室', icon: BrainCircuit, path: '/personality' },
  ];

  return (
    <aside id="sidebar" className="fixed left-0 top-0 h-screen w-64 border-r border-slate-200 bg-white/80 backdrop-blur-md z-50 flex flex-col pt-8">
      <div className="px-6 mb-12">
        <h1 className="text-2xl font-bold text-brand flex items-center gap-2">
          Cine-Pulse
        </h1>
        <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase mt-1">Archivist System</p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {items.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
              isActive
                ? "bg-brand/10 text-brand font-medium shadow-sm"
                : "text-slate-500 hover:bg-slate-50"
            )}
          >
            <item.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            <span className="text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 pb-8">
        <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center text-brand">
            <User className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900">档案管理员</p>
            <p className="text-[10px] text-slate-400">资深馆长</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
