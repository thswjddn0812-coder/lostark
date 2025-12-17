

import { lostArkApi } from '@/src/lib/api';
import Link from 'next/link';
import CharacterTabs from './Tabs';
import Gems from './Gems';

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const characterName = decodeURIComponent(name);

  // Color mapping helper
  const getColorClass = (hex: string) => {
    if (['FE9600', 'FFD200', 'E3C7A1'].includes(hex)) return 'text-yellow-500';
    if (['CE43FC', 'B040B0'].includes(hex)) return 'text-purple-400';
    if (['00B5FF'].includes(hex)) return 'text-blue-400';
    if (['91FE02', '99FE99', '99ff99'].includes(hex)) return 'text-green-400';
    return 'text-slate-200'; // Default text color
  };

  // Comprehensive Tooltip Parser
  const parseItemTooltip = (tooltip: string) => {
    try {
        const json = JSON.parse(tooltip);
        const result = {
            refineEffects: [] as { text: string, color: string }[],
            braceletOptions: [] as { text: string, color: string }[],
            arkPassive: '',
            stoneNodes: [] as { name: string, level: string, color: string }[],
        };

        for (const key in json) {
            const el = json[key];
            const title = el?.value?.Element_000;

            // 1. Refine Effects (Accessories)
            if (el?.type === 'ItemPartBox' && typeof title === 'string' && title.includes('연마 효과')) {
                const content = el.value.Element_001;
                const lines = content.split(/<br>|<BR>/i);
                lines.forEach((line: string) => {
                    const cleanLine = line.replace(/<img[^>]*>/g, '').trim();
                    // Fix Regex to handle optional #
                    const colorMatch = cleanLine.match(/COLOR=['"]?#?([A-Fa-f0-9]+)['"]?/i);
                    const color = colorMatch ? colorMatch[1] : '';
                    const text = cleanLine.replace(/<[^>]*>/g, '');
                    if (text) result.refineEffects.push({ text, color });
                });
            }

            // 2. Bracelet Effects
            // Bracelet often has multiple effects in one block or multiple blocks?
            // "Element_005" title "팔찌 효과"
            if (el?.type === 'ItemPartBox' && typeof title === 'string' && title.includes('팔찌 효과')) {
                 const content = el.value.Element_001;
                 const lines = content.split(/<br>|<BR>/i);
                 lines.forEach((line: string) => {
                    const cleanLine = line.replace(/<img[^>]*>/g, '').trim();
                    const colorMatch = cleanLine.match(/COLOR=['"]?#?([A-Fa-f0-9]+)['"]?/i);
                    const color = colorMatch ? colorMatch[1] : '';
                    const text = cleanLine.replace(/<[^>]*>/g, '');
                    if (text) result.braceletOptions.push({ text, color });
                 });
            }

            // 3. Ark Passive (Enlightenment/Leap)
            if (el?.type === 'ItemPartBox' && typeof title === 'string' && title.includes('아크 패시브')) {
                 const content = el.value.Element_001;
                 result.arkPassive = content;
            }

            // 4. Ability Stone Nodes
            if (el?.type === 'IndentStringGroup' && el?.value?.Element_000?.topStr?.includes('각인 효과')) {
                const contentObj = el.value.Element_000.contentStr;
                for (const subKey in contentObj) {
                    const subEl = contentObj[subKey];
                    const rawStr = subEl.contentStr;
                    if (rawStr && !rawStr.includes('레벨 보너스') && !rawStr.includes('공격력 감소') && !rawStr.includes('공격속도 감소') && !rawStr.includes('이동속도 감소') && !rawStr.includes('방어력 감소')) {
                        const nameMatch = rawStr.match(/\[<FONT.*?>(.*?)<\/FONT>\]/);
                        const name = nameMatch ? nameMatch[1] : '';
                        const lvlMatch = rawStr.match(/Lv\.(\d+)/);
                        const lvl = lvlMatch ? lvlMatch[1] : '';
                        
                        if (name && lvl) {
                             result.stoneNodes.push({ name, level: lvl, color: 'text-white' });
                        }
                    }
                }
            }
        }
        return result;
    } catch (e) { return null; }
  };

  const [profile, equipment, avatars, combatSkills, engravings, cards, arkPassive, gems] = await Promise.all([
    lostArkApi.getProfile(characterName),
    lostArkApi.getEquipment(characterName),
    lostArkApi.getAvatars(characterName),
    lostArkApi.getCombatSkills(characterName),
    lostArkApi.getEngravings(characterName),
    lostArkApi.getCards(characterName),
    lostArkApi.getArkPassive(characterName),
    lostArkApi.getGems(characterName),
  ]);

  if (!profile) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">캐릭터를 찾을 수 없습니다</h1>
          <Link href="/" className="text-amber-500 hover:underline">
            메인으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }


  const armors = equipment?.filter(item => 
    ['무기', '투구', '상의', '하의', '장갑', '어깨'].includes(item.Type)
  );

  const accessories = equipment?.filter(item => 
    ['목걸이', '귀걸이', '반지', '어빌리티 스톤', '팔찌'].includes(item.Type)
  );

  const specialEquipment = equipment?.filter(item => 
    ['나침반', '부적', '문장'].includes(item.Type)
  );

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4 md:p-8 font-sans">
      <div className="max-w-[1600px] mx-auto space-y-8">
        {/* Header / Profile Section */}
        <header className="relative bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 backdrop-blur-sm flex flex-col md:flex-row items-center gap-8">
          <div className="absolute top-4 left-0 z-10">
             <Link href="/" className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back
            </Link>
          </div>

          <div className="text-center md:text-left flex-1 md:ml-12">
            <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center md:justify-center gap-3">
              <span className="text-amber-400">{profile.CharacterClassName}</span>
              <span>{profile.CharacterName}</span>
            </h1>
             <div className="flex flex-wrap justify-center md:justify-center gap-3 text-sm text-slate-400 mb-4">
               <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                 {profile.ServerName}
               </span>
               <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                 원정대 Lv.{profile.ExpeditionLevel}
               </span>
               <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                 전투 Lv.{profile.CharacterLevel}
               </span>
               <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                 아이템 Lv.{profile.ItemAvgLevel}
               </span>
            </div>
            
            {/* Combat Power & Basic Stats */}
            <div className="flex flex-wrap justify-center md:justify-center gap-4 text-slate-200">
                 <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700/80">
                    <span className="text-slate-400 text-xs">전투력</span>
                    <span className="font-bold text-amber-400">{profile.CombatPower}</span>
                 </div>
                 {profile.Stats?.map((stat) => {
                    if (['공격력', '최대 생명력'].includes(stat.Type)) {
                        return (
                            <div key={stat.Type} className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700/80">
                                <span className="text-slate-400 text-xs">{stat.Type}</span>
                                <span className="font-bold">{stat.Value}</span>
                            </div>
                        );
                    }
                    return null;
                 })}
            </div>
          </div>
        </header>

    {/* Main 3-Column Layout */}
      {/* [수정 1] items-start 추가: 3개의 기둥(왼쪽, 가운데, 오른쪽) 자체가 위쪽 라인에 딱 붙도록 설정 */}
      <div className="grid grid-cols-1 lg:grid-cols-[400px_auto_400px] justify-center gap-10 items-start">
          
          {/* Left Column: Armors & Special Equipment (Right Aligned) */}
          {/* [수정 2] justify-center -> justify-start 변경: 장비들이 위에서부터 차곡차곡 쌓이게 변경 */}
          <div className="flex flex-col gap-6 items-end justify-start">
             {/* Armors */}
             <div className="flex flex-col gap-2 items-end w-full">
                {armors?.map((item) => (
                  <div key={item.Type + item.Name} className="flex flex-row-reverse items-center gap-3 p-2 bg-slate-900/50 rounded border border-slate-800/60 hover:border-amber-500/30 transition-colors w-full">
                    <img src={item.Icon} alt={item.Name} className={`w-11 h-11 rounded bg-slate-950 border border-slate-700`} />
                    <div className="flex-1 min-w-0 text-right">
                      <p className="text-xs text-slate-400">{item.Type}</p>
                      <p className="text-sm font-medium text-slate-200 truncate">{item.Name}</p>
                    </div>
                  </div>
                ))}
             </div>

             {/* Special Equipment */}
             {specialEquipment && specialEquipment.length > 0 && (
               <div className="flex flex-col gap-2 items-end w-full pt-4 border-t border-slate-800/50">
                  {specialEquipment.map((item) => (
                    <div key={item.Type} className="flex flex-row-reverse items-center gap-3 p-2 bg-slate-900/30 rounded border border-slate-800/40 w-full">
                       <img src={item.Icon} alt={item.Name} className="w-9 h-9 rounded bg-slate-950 border border-slate-700" />
                       <div className="flex-1 min-w-0 text-right">
                          <p className="text-xs text-slate-400">{item.Type}</p>
                          <p className="text-xs font-medium text-slate-300 truncate">{item.Name}</p>
                       </div>
                    </div>
                  ))}
               </div>
             )}
          </div>

          {/* Center Column: Large Image */}
          <div className="relative flex flex-col items-center justify-start z-0 w-[400px]">
             {/* 이미지는 이미 상단 정렬(object-top) 되어 있으므로 유지 */}
             <div className="relative w-full h-[700px] overflow-visible">
               {profile.CharacterImage ? (
                  <img 
                    src={profile.CharacterImage} 
                    alt={profile.CharacterName} 
                    className="w-full h-full object-contain object-top drop-shadow-2xl scale-[1] origin-top"
                  />
               ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600 border border-slate-800 rounded-2xl bg-slate-900/20">
                    No Image Available
                  </div>
               )}
             </div>
          </div>

          {/* Right Column: Accessories (Left Aligned) */}
          {/* [수정 3] justify-center -> justify-start 변경: 악세사리들도 위에서부터 시작 */}
          <div className="flex flex-col gap-6 items-start justify-start">
             {/* Accessories */}
             <div className="flex flex-col gap-2 items-start w-full">
                {accessories?.map((item, idx) => {
                  const details = parseItemTooltip(item.Tooltip);

                  const getGrade = (hex: string) => {
                      if (['FE9600', 'FFD200', 'E3C7A1'].includes(hex)) return '상';
                      if (['CE43FC', 'B040B0'].includes(hex)) return '중';
                      if (['00B5FF'].includes(hex)) return '하';
                      return '';
                  };

                  return (
                  <div key={item.Type + idx} className="flex items-start gap-2 p-3 bg-slate-900/50 rounded border border-slate-800/60 hover:border-cyan-500/30 transition-colors w-full">
                    {/* 1. Image */}
                    <img src={item.Icon} alt={item.Name} className={`w-11 h-11 rounded bg-slate-950 border border-slate-700 mt-1 shrink-0`} />
                    
                    {/* 2. Ark Passive (Between Image and Name/Options) */}
                    {details?.arkPassive && (
                        <div className="flex flex-col justify-center items-center mt-1 px-1 shrink-0">
                             <span className="text-[10px] text-amber-300 font-bold bg-amber-950/40 border border-amber-500/30 px-1.5 py-0.5 rounded leading-tight text-center">
                                {details.arkPassive.replace(' ', '\n')}
                             </span>
                        </div>
                    )}

                    {/* 3. Options (Name removed) */}
                    <div className="flex-1 min-w-0 text-left pt-1">
                      {/* Name removed as requested */}
                      
                      {/* Options List */}
                      {details && (
                        <div className="flex flex-col gap-0.5 text-left bg-slate-800/30 p-1.5 rounded">
                            {/* Refine Effects (Acc) */}
                            {details.refineEffects.map((eff, i) => {
                                const grade = getGrade(eff.color);
                                return (
                                    <p key={i} className={`text-[11px] ${getColorClass(eff.color)} leading-tight whitespace-nowrap`}>
                                        {eff.text} {grade && <span className="text-[10px] opacity-80">[{grade}]</span>}
                                    </p>
                                )
                            })}
                            
                            {/* Bracelet Options */}
                            {details.braceletOptions.map((opt, i) => {
                                const grade = getGrade(opt.color);
                                return (
                                    <p key={i} className={`text-[11px] ${getColorClass(opt.color)} leading-tight`}>
                                        {opt.text} {grade && <span className="text-[10px] opacity-80">[{grade}]</span>}
                                    </p>
                                )
                            })}

                            {/* Stone Nodes */}
                            {details.stoneNodes.length > 0 && (
                                <div className="flex flex-col gap-0.5">
                                    {details.stoneNodes.map((node, i) => (
                                        <span key={i} className="text-[11px] text-slate-300">
                                            {node.name} <span className="text-amber-400">+{node.level}</span>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                      )}
                    </div>
                  </div>
                )})}
             </div>
          </div>

        </div>

        {/* Tabs for Stats, Cards, Skills */}
        {/* Gems Section */}
        {gems && <Gems gems={gems} />}

        {/* Tabs Section (Stats, Cards, Skills) */}
        <CharacterTabs 
            profile={profile} 
            engravings={engravings} 
            cards={cards} 
            skills={combatSkills} 
            arkPassive={arkPassive}
        />
      </div>
    </main>
  );

}
