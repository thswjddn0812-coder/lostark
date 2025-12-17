'use client';

import { CharacterGem } from '@/src/info';

export default function Gems({ gems }: { gems: CharacterGem[] }) {
  console.log('Gems Data:', gems);
  if (!gems || !Array.isArray(gems) || gems.length === 0) {
      return <div className="text-slate-500 text-sm">보석 정보가 없습니다.</div>;
  }

  // Sort gems by level desc
  const sortedGems = [...gems].sort((a, b) => b.Level - a.Level);

  return (
    <div className="w-full mb-8">
      <h2 className="text-lg font-bold text-slate-200 mb-3 flex items-center gap-2">
        <span className="w-1.5 h-5 bg-orange-500 rounded-full"></span>
        보석
      </h2>
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900/40">
        {sortedGems.map((gem, idx) => (
          <div key={idx} className="shrink-0 relative group w-14 h-14 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-center">
             <img src={gem.Icon} alt={gem.Name} className="w-11 h-11 object-contain" />
             <div className="absolute -bottom-1 -right-1 bg-slate-950 text-amber-400 text-[10px] font-bold px-1 rounded border border-slate-700">
                {gem.Level}
             </div>
             
             {/* Tooltip on Hover */}
             <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 bg-slate-900 border border-slate-700 p-2 rounded z-20 shadow-xl pointer-events-none">
                 <p className={`text-sm font-bold truncate ${gem.Name.includes('멸화') || gem.Name.includes('겁화') ? 'text-red-400' : 'text-cyan-400'}`}>
                    {gem.Name}
                 </p>
                 <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">
                    {/* Basic parsing or full tooltip? Just Name for now is cleanest unless parsed */}
                    {gem.Grade}
                 </p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
