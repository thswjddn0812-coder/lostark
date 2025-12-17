const axios = require('axios');
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

async function dumpTooltip() {
  try {
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/equipment`,
      { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
    );
    
    // Find Stone and Bracelet
    const stone = response.data.find(item => item.Type === '어빌리티 스톤');
    const bracelet = response.data.find(item => item.Type === '팔찌');
    
    if (stone) {
        const tooltip = JSON.parse(stone.Tooltip);
        fs.writeFileSync('tooltip_stone.json', JSON.stringify(tooltip, null, 2));
        console.log(`Dumped tooltip for ${stone.Name} to tooltip_stone.json`);
    } else {
        console.log("No stone found");
    }

    if (bracelet) {
        const tooltip = JSON.parse(bracelet.Tooltip);
        fs.writeFileSync('tooltip_bracelet.json', JSON.stringify(tooltip, null, 2));
        console.log(`Dumped tooltip for ${bracelet.Name} to tooltip_bracelet.json`);
    } else {
        console.log("No bracelet found");
    }

  } catch (error) {
    console.error(error);
  }
}
dumpTooltip();
