'use client';

import { useState } from 'react';
import { 
  CharacterProfile, 
  CharacterEngravings, 
  CharacterCards, 
  CharacterCombatSkill,
  CharacterArkPassive
} from '@/src/info';

interface TabsProps {
  profile: CharacterProfile;
  engravings: CharacterEngravings | null;
  cards: CharacterCards | null;
  skills: CharacterCombatSkill[] | null;
  arkPassive: CharacterArkPassive | null;
}

type TabType = 'stats' | 'cards' | 'skills';

// Helper to strip HTML tags
const stripHtml = (html: string) => {
    return html.replace(/<[^>]*>?/gm, '');
};

// Helper to extract Ark Passive Info
const parseArkPassiveEffect = (tooltip: string) => {
    try {
        const json = JSON.parse(tooltip);
        const str = JSON.stringify(json);
        
        // Extract Image
        // Sometimes matches src='http...' or src="http..."
        // Also handling emoticons if necessary, map them?
        // For now, only HTTP.
        const imgMatch = str.match(/src=['"](http[^'"]+)['"]/);
        let icon = imgMatch ? imgMatch[1] : '';

        // Determine Category/Color based on Name (Evolution, Enlightenment, Leap)
        // This is a heuristic.
        let type: 'evolution' | 'enlightenment' | 'leap' | 'other' = 'other';
        if (str.includes('진화') || str.includes('evolution')) type = 'evolution';
        else if (str.includes('깨달음') || str.includes('enlightenment')) type = 'enlightenment';
        else if (str.includes('도약') || str.includes('leap')) type = 'leap';

        return { icon, type };
    } catch (e) {
        return { icon: '', type: 'other' as const };
    }
};

export default function CharacterTabs({ profile, engravings, cards, skills, arkPassive }: TabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('stats');

  return (
    <div className="mt-8">
       {/* Tab Navigation */}
       <div className="flex border-b border-slate-700/50 mb-6">
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-6 py-3 text-sm font-bold transition-colors relative ${
                activeTab === 'stats' 
                ? 'text-amber-400 bg-slate-800/50 rounded-t-lg border-t border-x border-slate-700/50' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            특성 · 각인
            {activeTab === 'stats' && (
                <div className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-slate-900 z-10"></div>
            )}
          </button>
          <button
             onClick={() => setActiveTab('cards')}
             className={`px-6 py-3 text-sm font-bold transition-colors relative ${
                 activeTab === 'cards' 
                 ? 'text-amber-400 bg-slate-800/50 rounded-t-lg border-t border-x border-slate-700/50' 
                 : 'text-slate-500 hover:text-slate-300'
             }`}
           >
             카드
             {activeTab === 'cards' && (
                 <div className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-slate-900 z-10"></div>
             )}
           </button>
           <button
             onClick={() => setActiveTab('skills')}
             className={`px-6 py-3 text-sm font-bold transition-colors relative ${
                 activeTab === 'skills' 
                 ? 'text-amber-400 bg-slate-800/50 rounded-t-lg border-t border-x border-slate-700/50' 
                 : 'text-slate-500 hover:text-slate-300'
             }`}
           >
             스킬
             {activeTab === 'skills' && (
                 <div className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-slate-900 z-10"></div>
             )}
           </button>
       </div>

       {/* Tab Content */}
       <div className="bg-slate-900/30 p-6 rounded-lg min-h-[300px]">
          
          {/* 1. Stats & Engravings */}
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Stats (Compact) */}
                <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-400">기본 특성</h3>
                    <div className="bg-slate-800/40 p-3 rounded-lg grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4">
                        {profile.Stats.map((stat) => {
                             if (['치명', '특화', '제압', '신속', '인내', '숙련'].includes(stat.Type)) {
                                 return (
                                     <div key={stat.Type} className="flex justify-between items-center text-xs">
                                         <span className="text-slate-500">{stat.Type}</span>
                                         <span className="text-slate-200 font-bold">{stat.Value}</span>
                                     </div>
                                 )
                             }
                             return null;
                        })}
                    </div>
                </div>

                {/* Ark Passive (Detailed) */}
                {arkPassive && arkPassive.IsArkPassive && (
                    <div className="space-y-3 md:col-span-2">
                        <h3 className="text-lg font-bold text-slate-200 border-l-4 border-cyan-500 pl-3">아크 패시브</h3>
                         
                         {/* Points Summary */}
                         <div className="flex gap-4 mb-4">
                            {arkPassive.Points.map((point) => (
                                <div key={point.Name} className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded border border-slate-800">
                                    <span className="text-slate-400 text-xs">{point.Name}</span>
                                    <span className="text-cyan-400 font-bold text-sm">{point.Value}</span>
                                </div>
                            ))}
                         </div>

                         {/* Effects (Nodes) - Grouped by Type */}
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                            {/* Evolution Column */}
                            <div className="space-y-3">
                                <h4 className="text-orange-400 font-bold border-b border-orange-500/30 pb-2 mb-2 flex items-center justify-between">
                                    진화 (Evolution)
                                    <span className="text-xs bg-orange-950/50 px-2 py-0.5 rounded text-orange-300">
                                        {arkPassive.Effects?.filter(e => parseArkPassiveEffect(e.ToolTip).type === 'evolution').length || 0}
                                    </span>
                                </h4>
                                {arkPassive.Effects?.filter(e => parseArkPassiveEffect(e.ToolTip).type === 'evolution').map((effect, idx) => {
                                    const { icon } = parseArkPassiveEffect(effect.ToolTip);
                                    const description = stripHtml(effect.Description);
                                    
                                    return (
                                        <div key={idx} className="bg-slate-800/40 p-3 rounded-lg border border-orange-500/30 flex gap-3 items-start group hover:bg-slate-800/60 transition-colors">
                                             {/* Icon / Placeholder */}
                                             {icon ? (
                                                <img src={icon} alt={effect.Name} className="w-10 h-10 rounded border border-orange-500/50 bg-slate-900 object-cover" />
                                            ) : (
                                                 <div className="w-10 h-10 shrink-0 rounded border border-orange-500/50 bg-orange-950/30 flex items-center justify-center text-orange-400 font-bold text-lg">
                                                    {effect.Name[0]}
                                                 </div>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-center mb-0.5">
                                                    <p className="text-orange-400 font-bold text-sm truncate">{effect.Name}</p>
                                                    {description.match(/Lv\.?(\d+)/i) && (
                                                        <span className="text-[10px] bg-slate-950 text-orange-300/80 px-1.5 py-0.5 rounded border border-orange-500/30 shrink-0 ml-1">
                                                            {description.match(/Lv\.?(\d+)/i)![0]}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{description}</p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* Enlightenment Column */}
                            <div className="space-y-3">
                                <h4 className="text-cyan-400 font-bold border-b border-cyan-500/30 pb-2 mb-2 flex items-center justify-between">
                                    깨달음 (Enlightenment)
                                    <span className="text-xs bg-cyan-950/50 px-2 py-0.5 rounded text-cyan-300">
                                        {arkPassive.Effects?.filter(e => parseArkPassiveEffect(e.ToolTip).type === 'enlightenment').length || 0}
                                    </span>
                                </h4>
                                {arkPassive.Effects?.filter(e => parseArkPassiveEffect(e.ToolTip).type === 'enlightenment').map((effect, idx) => {
                                    const { icon } = parseArkPassiveEffect(effect.ToolTip);
                                    const description = stripHtml(effect.Description);
                                    
                                    return (
                                        <div key={idx} className="bg-slate-800/40 p-3 rounded-lg border border-cyan-500/30 flex gap-3 items-start group hover:bg-slate-800/60 transition-colors">
                                             {icon ? (
                                                <img src={icon} alt={effect.Name} className="w-10 h-10 rounded border border-cyan-500/50 bg-slate-900 object-cover" />
                                            ) : (
                                                 <div className="w-10 h-10 shrink-0 rounded border border-cyan-500/50 bg-cyan-950/30 flex items-center justify-center text-cyan-400 font-bold text-lg">
                                                    {effect.Name[0]}
                                                 </div>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-center mb-0.5">
                                                    <p className="text-cyan-400 font-bold text-sm truncate">{effect.Name}</p>
                                                    {description.match(/Lv\.?(\d+)/i) && (
                                                        <span className="text-[10px] bg-slate-950 text-cyan-300/80 px-1.5 py-0.5 rounded border border-cyan-500/30 shrink-0 ml-1">
                                                            {description.match(/Lv\.?(\d+)/i)![0]}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{description}</p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                             {/* Leap Column */}
                            <div className="space-y-3">
                                <h4 className="text-green-400 font-bold border-b border-green-500/30 pb-2 mb-2 flex items-center justify-between">
                                    도약 (Leap)
                                    <span className="text-xs bg-green-950/50 px-2 py-0.5 rounded text-green-300">
                                        {arkPassive.Effects?.filter(e => parseArkPassiveEffect(e.ToolTip).type === 'leap').length || 0}
                                    </span>
                                </h4>
                                {arkPassive.Effects?.filter(e => parseArkPassiveEffect(e.ToolTip).type === 'leap').map((effect, idx) => {
                                    const { icon } = parseArkPassiveEffect(effect.ToolTip);
                                    const description = stripHtml(effect.Description);
                                    
                                    return (
                                        <div key={idx} className="bg-slate-800/40 p-3 rounded-lg border border-green-500/30 flex gap-3 items-start group hover:bg-slate-800/60 transition-colors">
                                             {icon ? (
                                                <img src={icon} alt={effect.Name} className="w-10 h-10 rounded border border-green-500/50 bg-slate-900 object-cover" />
                                            ) : (
                                                 <div className="w-10 h-10 shrink-0 rounded border border-green-500/50 bg-green-950/30 flex items-center justify-center text-green-400 font-bold text-lg">
                                                    {effect.Name[0]}
                                                 </div>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-center mb-0.5">
                                                    <p className="text-green-400 font-bold text-sm truncate">{effect.Name}</p>
                                                    {description.match(/Lv\.?(\d+)/i) && (
                                                        <span className="text-[10px] bg-slate-950 text-green-300/80 px-1.5 py-0.5 rounded border border-green-500/30 shrink-0 ml-1">
                                                            {description.match(/Lv\.?(\d+)/i)![0]}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{description}</p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                         </div>
                    </div>
                )}

                {/* Engravings */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-200 border-l-4 border-amber-500 pl-3">각인 효과</h3>
                    <div className="space-y-3">
                        {/* 1. Standard Engravings */}
                        {engravings?.Effects?.map((effect, idx) => (
                            <div key={idx} className="bg-slate-800/40 p-3 rounded-lg flex items-start gap-3">
                                <img src={effect.Icon} alt={effect.Name} className="w-10 h-10 rounded border border-slate-600 bg-slate-900" />
                                <div>
                                    <p className="text-amber-400 font-bold text-sm">{effect.Name}</p>
                                    <p className="text-slate-400 text-xs leading-relaxed">{effect.Description}</p>
                                </div>
                            </div>
                        ))}


                        {/* 2. Ark Passive Effects */}
                        {engravings?.ArkPassiveEffects?.map((effect, idx) => {
                             const simpleDesc = effect.Description.replace(/<[^>]*>/g, '').trim();
                             
                             return (
                                <div key={`ark-${idx}`} className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50 flex items-start gap-3">
                                    {/* Placeholder Icon using First Char */}
                                    <div className="w-10 h-10 shrink-0 rounded border border-slate-600 bg-slate-900 flex items-center justify-center text-amber-500 font-bold text-lg">
                                        {effect.Name[0]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-center mb-0.5">
                                            <p className="text-amber-400 font-bold text-sm">{effect.Name}</p>
                                            <span className="text-[10px] bg-slate-950 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800 shrink-0 ml-2">
                                                Lv.{effect.Level}
                                            </span>
                                        </div>
                                        <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{simpleDesc}</p>
                                    </div>
                                </div>
                             )
                        })}

                         {(!engravings?.Effects || engravings.Effects.length === 0) && (!engravings?.ArkPassiveEffects || engravings.ArkPassiveEffects.length === 0) && (
                            <p className="text-slate-500 text-sm">적용된 각인이 없습니다.</p>
                         )}
                    </div>
                </div>
            </div>
          )}

          {/* 2. Cards */}
          {activeTab === 'cards' && (
             <div className="space-y-8">
                 {/* Card Deck */}
                 <div>
                    <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                        <span className="text-amber-500">#</span> 장착 카드
                    </h3>
                    <div className="flex flex-wrap gap-4">
                        {cards?.Cards?.map((card) => (
                             <div key={card.Slot} className="relative w-32 group">
                                  <div className="aspect-[3/4] rounded-lg overflow-hidden border border-slate-700 bg-slate-950 relative">
                                      <img src={card.Icon} alt={card.Name} className="w-full h-full object-cover" />
                                      {/* Grade Border Overlay can be added here based on card.Grade */}
                                      <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 to-transparent p-2 pt-6">
                                         <p className="text-white text-xs font-semibold text-center truncate">{card.Name}</p>
                                         <p className="text-[10px] text-amber-400 text-center">{card.AwakeCount}각 / {card.AwakeTotal}각</p>
                                      </div>
                                  </div>
                             </div>
                        ))}
                    </div>
                 </div>

                 {/* Set Effects */}
                 {cards?.Effects && cards.Effects.length > 0 && (
                     <div>
                         <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                            <span className="text-green-400">#</span> 세트 효과
                         </h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             {cards.Effects.map((eff, i) => (
                                 <div key={i} className="bg-slate-800/40 p-4 rounded-lg border border-slate-700/50">
                                     {eff.Items.map((item, j) => (
                                         <div key={j} className="mb-2 last:mb-0">
                                             <p className="text-amber-200 font-bold text-sm mb-0.5">{item.Name}</p>
                                             <p className="text-slate-400 text-xs">{item.Description}</p>
                                         </div>
                                     ))}
                                 </div>
                             ))}
                         </div>
                     </div>
                 )}
             </div>
          )}

          {/* 3. Skills */}
          {activeTab === 'skills' && (
             <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {skills?.map((skill) => {
                       if (skill.Level === 1 && !skill.Rune && skill.Tripods.length === 0) return null; 
                       
                       return (
                           <div key={skill.Name} className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50 hover:border-amber-500/30 transition-colors flex gap-3">
                               <div className="relative shrink-0">
                                   <img src={skill.Icon} alt={skill.Name} className="w-11 h-11 rounded border border-slate-600 bg-slate-900" />
                                   <span className="absolute -bottom-1 -right-1 bg-slate-950 text-amber-400 text-[10px] px-1 rounded border border-slate-700 font-bold">
                                       Lv.{skill.Level}
                                   </span>
                               </div>
                               <div className="flex-1 min-w-0">
                                   <div className="flex justify-between items-start">
                                       <h4 className="text-slate-200 font-bold text-sm truncate">{skill.Name}</h4>
                                       {skill.Rune && (
                                            <div className="relative w-5 h-5 group/rune">
                                                 <img src={skill.Rune.Icon} alt={skill.Rune.Name} className="w-full h-full object-contain" />
                                                 {/* Simple Tooltip for Rune */}
                                            </div>
                                       )}
                                   </div>
                                   
                                   {/* Tripods */}
                                   <div className="flex flex-wrap gap-1 mt-1.5">
                                       {skill.Tripods.filter(t => t.IsSelected).map((tripod) => (
                                           <span key={tripod.Name} className="text-[10px] bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800/50">
                                               {tripod.Name}
                                           </span>
                                       ))}
                                   </div>
                               </div>
                           </div>
                       );
                    })}
                </div>
             </div>
          )}
       </div>
    </div>
  );
}
