import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';

export function TopHeader() {
  return (
    <header id="top-header" className="h-20 border-b border-slate-100 flex items-center justify-between px-8 bg-white/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="relative w-96 group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand transition-colors" />
        <input 
          type="text" 
          placeholder="搜索档案、演员、视觉参数..." 
          className="w-full bg-slate-100 border-none rounded-full py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-brand/20 outline-none transition-all"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors relative text-slate-600">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2.5 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
          <Settings className="w-5 h-5" />
        </button>
        <div className="h-8 w-[1px] bg-slate-200 mx-2" />
        <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1 pr-3 rounded-full transition-colors">
          <div className="w-8 h-8 rounded-full bg-brand/10 border border-brand/20 flex items-center justify-center text-xs font-bold text-brand">
            A
          </div>
          <span className="text-sm font-medium text-slate-700">Archivist</span>
        </div>
      </div>
    </header>
  );
}
