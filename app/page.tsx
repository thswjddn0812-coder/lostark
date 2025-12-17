  import axios from 'axios';
import SearchForm from '@/components/SearchForm';

interface Character {
  ServerName: string;
  CharacterName: string;
  CharacterLevel: number;
  CharacterClassName: string;
  ItemAvgLevel: string;
  ItemMaxLevel: string;
  CharacterImage?: string; // Added for storing image URL
}

interface CharacterProfile {
  CharacterImage: string | null;
  CharacterName: string;
  CharacterClassName: string;
  ItemAvgLevel: string;
  ItemMaxLevel: string;
  ServerName: string;
}

const API_KEY =

async function getCharacterData(characterName: string) {

  try {
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/characters/${encodeURIComponent(characterName)}/siblings`,
      {
        headers: {
          accept: 'application/json',
          authorization: `bearer ${API_KEY}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('데이터 호출 실패:', error);
    return null;
  }
}

async function getCharacterProfile(characterName: string) {
  try {
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/profiles`,
      {
        headers: {
          accept: 'application/json',
          authorization: `bearer ${API_KEY}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('프로필 호출 실패:', error);
    return null;
  }
}

async function getAllCharactersData(characterName: string) {
  try {
    const siblings = await getCharacterData(characterName);
    if (!siblings) return null;

    // Fetch profile for each sibling to get the image
    const detailedSiblings = await Promise.all(
      siblings.map(async (char: Character) => {
        const profile = await getCharacterProfile(char.CharacterName);
        return {
          ...char,
          CharacterImage: profile?.CharacterImage || null,
        };
      })
    );
    
    // Sort logic? Maybe main character first? For now keep API order or sort by level
    // Sort logic: Sort by ItemAvgLevel descending, handle potential undefined values
    return detailedSiblings.sort((a, b) => {
      const levelA = a.ItemAvgLevel || '0';
      const levelB = b.ItemAvgLevel || '0';
      return levelB.localeCompare(levelA);
    });
  } catch (error) {
    console.error('전체 데이터 조회 실패:', error);
    return null;
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { name } = await searchParams;
  const characterName = typeof name === 'string' ? name : '아스나남친';
  
  // Use new function to get data with images
  const data: Character[] | null = await getAllCharactersData(characterName);
  
  const profile: CharacterProfile | null = await getCharacterProfile(characterName);

  // Group data by ServerName
  const groupedData = data?.reduce((acc, char) => {
    const server = char.ServerName;
    if (!acc[server]) {
      acc[server] = [];
    }
    acc[server].push(char);
    return acc;
  }, {} as Record<string, Character[]>);

  // Get server names (sorted alphabetically)
  const serverNames = groupedData ? Object.keys(groupedData).sort() : [];

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600">
            Lost Ark Characters
          </h1>
          <SearchForm />
          
          {profile && (
            <div className="flex flex-col items-center mb-8 bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 backdrop-blur-sm">
              <div className="relative mb-4">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-amber-600 shadow-lg shadow-amber-900/50">
                  {profile.CharacterImage ? (
                    <img 
                      src={profile.CharacterImage} 
                      alt={profile.CharacterName} 
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                      <svg className="w-12 h-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-2 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-slate-950">
                   Lv. {profile.ItemAvgLevel.replace(',', '')}
                </div>
              </div>
              
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-1 flex items-center justify-center gap-2">
                  <span className="text-amber-400">{profile.CharacterClassName}</span>
                  <span>{profile.CharacterName}</span>
                </h2>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-amber-500/80 border border-slate-700">
                    {profile.ServerName}
                  </span>
                </div>
              </div>
            </div>
          )}

          <p className="text-slate-400 text-lg">
            '{characterName}'님의 원정대 정보 조회 결과
          </p>
        </header>

        {groupedData ? (
          <div className="space-y-12">
            {serverNames.map((serverName) => (
              <div key={serverName} className="space-y-4">
                <h3 className="text-2xl font-bold text-amber-500 border-b border-slate-800 pb-2 flex items-center gap-2">
                  <span className="w-2 h-8 bg-amber-600 rounded-sm inline-block"></span>
                  {serverName} Server
                  <span className="text-sm font-normal text-slate-500 ml-2">
                    ({groupedData[serverName].length} Characters)
                  </span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {groupedData[serverName].map((char, index) => (
                    <div
                      key={index}
                      className="group relative bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 h-full w-full overflow-hidden opacity-20 group-hover:opacity-40 transition-opacity mask-image-gradient">
                        {char.CharacterImage ? (
                            <img 
                              src={char.CharacterImage} 
                              alt={char.CharacterName}
                              className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-500" 
                            />
                        ) : (
                            <svg
                              className="w-full h-full text-white/10"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.964-1.482L22 13l-10 5-10-5 7.036-3.518L12 11z" />
                            </svg>
                        )}
                      </div>
                      
                      <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                          <span className="bg-slate-800 text-xs font-semibold px-2.5 py-0.5 rounded border border-slate-700 text-slate-300">
                            {char.ServerName}
                          </span>
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-amber-400 transition-colors">
                          {char.CharacterName}
                        </h2>
                        <p className="text-amber-500 font-medium mb-6">
                          {char.CharacterClassName}
                        </p>

                        <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4">
                          <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">Item Level</p>
                            <p className="text-lg font-semibold text-slate-200">
                              {(char.ItemAvgLevel || '0').replace(',', '')}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-slate-500 uppercase tracking-wider">Combat Level</p>
                            <p className="text-lg font-semibold text-slate-200">
                              Lv. {char.CharacterLevel}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <details className="group bg-slate-900/50 rounded-lg p-4 border border-slate-800">
              <summary className="cursor-pointer text-slate-400 hover:text-amber-400 font-medium flex items-center justify-between">
                <span>Raw Data View</span>
                <span className="transform group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <pre className="mt-4 p-4 bg-black/50 rounded text-xs text-slate-500 overflow-x-auto">
                {JSON.stringify(data, null, 2)}
              </pre>
            </details>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-900/50 rounded-2xl border border-red-900/30">
            <div className="text-red-400 text-xl font-semibold mb-2">데이터 로드 실패</div>
            <p className="text-slate-500">API 키가 만료되었거나 캐릭터명을 찾을 수 없습니다.</p>
          </div>
        )}
      </div>
    </main>
  );
}