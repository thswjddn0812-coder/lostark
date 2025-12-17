import axios from 'axios';

async function checkMyCharacter() {
  const apiKey = 
  const characterName = ''; // 확인하고 싶은 캐릭터명
  
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/characters/${encodeURIComponent(characterName)}/siblings`, 
      {
        headers: {
          accept: 'application/json',
          authorization: `bearer ${apiKey}`,
        },
      } 
    );

    console.log('--- API 응답 결과 ---');
    console.dir(response.data, { depth: null }); 
}

checkMyCharacter();