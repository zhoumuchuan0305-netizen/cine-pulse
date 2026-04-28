import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Network, Search, Zap, Star } from 'lucide-react';

export default function RelationshipLab() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth;
    const height = 600;

    const data = {
      nodes: [
        { id: 'C. Nolan', group: 1, type: 'Director' },
        { id: 'Greta Gerwig', group: 1, type: 'Director' },
        { id: 'M. Scorsese', group: 1, type: 'Director' },
        { id: 'Cillian Murphy', group: 2, type: 'Actor' },
        { id: 'Ryan Gosling', group: 2, type: 'Actor' },
        { id: 'Robert De Niro', group: 2, type: 'Actor' },
        { id: 'Hans Zimmer', group: 3, type: 'Composer' },
        { id: 'Ludwig Göransson', group: 3, type: 'Composer' },
      ],
      links: [
        { source: 'C. Nolan', target: 'Cillian Murphy', value: 10 },
        { source: 'C. Nolan', target: 'Hans Zimmer', value: 8 },
        { source: 'C. Nolan', target: 'Ludwig Göransson', value: 5 },
        { source: 'Greta Gerwig', target: 'Ryan Gosling', value: 7 },
        { source: 'M. Scorsese', target: 'Robert De Niro', value: 12 },
        { source: 'Hans Zimmer', target: 'Robert De Niro', value: 2 },
      ]
    };

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const simulation = d3.forceSimulation(data.nodes as any)
      .force('link', d3.forceLink(data.links).id((d: any) => d.id).distance(150))
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g')
      .selectAll('line')
      .data(data.links)
      .enter().append('line')
      .attr('stroke', '#e2e8f0')
      .attr('stroke-opacity', 0.6)
      .attr('stroke-width', (d: any) => Math.sqrt(d.value) * 1.5);

    const node = svg.append('g')
      .selectAll('g')
      .data(data.nodes)
      .enter().append('g')
      .call(d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as any);

    node.append('circle')
      .attr('r', 25)
      .attr('fill', (d: any) => d.group === 1 ? '#0891b2' : d.group === 2 ? '#2dd4bf' : '#94a3b8')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2);

    node.append('text')
      .text((d: any) => d.id)
      .attr('x', 32)
      .attr('y', 5)
      .style('font-size', '12px')
      .style('font-weight', '500')
      .style('fill', '#334155');

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      node.attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold text-slate-900">影坛人脉网</h2>
          <p className="text-slate-400 mt-2">全球人才网络的实时分析制图</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-1 flex gap-1 shadow-sm">
            <button className="px-4 py-2 bg-brand text-white rounded-xl text-xs font-bold">密度模型</button>
            <button className="px-4 py-2 hover:bg-slate-50 text-slate-500 rounded-xl text-xs font-bold transition-colors">合作权重</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 xl:col-span-8 bg-white rounded-[40px] border border-slate-200 overflow-hidden relative shadow-sm h-[600px]">
          <svg ref={svgRef} className="w-full h-full" />
          <div className="absolute top-6 right-6 flex flex-col gap-2">
            <button className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 border-brand"><Search className="w-4 h-4 text-brand" /></button>
            <button className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50"><Zap className="w-4 h-4 text-slate-500" /></button>
          </div>
          <div className="absolute bottom-6 left-6 flex bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200 p-4 gap-8">
             <div>
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">密度指数</p>
               <div className="flex items-center gap-3">
                 <div className="h-1 w-24 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand w-3/4" />
                 </div>
               </div>
             </div>
             <div>
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">地图缩放</p>
               <p className="text-sm font-bold text-slate-900">124% <span className="text-[10px] text-slate-400">S_01</span></p>
             </div>
          </div>
        </div>

        <div className="col-span-12 xl:col-span-4 space-y-6">
          <div className="bg-slate-900 rounded-[32px] p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand/30 blur-3xl" />
            <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Network className="w-5 h-5 text-brand" /> 动态路径搜索
            </h4>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2 block">起始人物</label>
                <input type="text" defaultValue="Greta Gerwig" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand outline-none" />
              </div>
              <div className="flex justify-center -my-2 relative z-10">
                <div className="bg-slate-800 p-2 rounded-full border border-white/10 text-slate-400">
                   <Search className="w-4 h-4 rotate-90" />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2 block">目标人物</label>
                <input type="text" placeholder="输入姓名..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand outline-none" />
              </div>
              <button className="w-full py-4 bg-brand rounded-2xl font-bold mt-4 shadow-xl shadow-brand/20 hover:scale-[1.02] active:scale-95 transition-all">
                计算路径
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[32px] border border-slate-200 p-8 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900 mb-6 flex items-center justify-between">
              黄金搭档 <span className="text-[10px] text-slate-400 font-medium">溢价指标</span>
            </h4>
            <div className="space-y-6">
              {[
                { pair: ['Nolan', 'Murphy'], score: '9.8', label: '6 个共研大项目' },
                { pair: ['Gerwig', 'Ronan'], score: '9.2', label: '3 个共研大项目' },
                { pair: ['Scorsese', 'De Niro'], score: '10.0', label: '10 个共研大项目' },
              ].map((p, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                      <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-300" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{p.pair[0]} & {p.pair[1]}</p>
                      <p className="text-[10px] text-slate-400">{p.label}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-brand">{p.score}</p>
                    <p className="text-[9px] text-slate-400">同步率</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
