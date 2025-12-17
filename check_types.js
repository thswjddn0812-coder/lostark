require('dotenv').config({ path: '.env.local' });
const axios = require('axios');
const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

function findAdditionalDamage(obj, path = '') {
  if (!obj) return;
  if (typeof obj === 'string') {
    if (obj.includes('추가 피해')) {
      console.log(`FOUND at ${path}:`, obj);
    }
    return;
  }
  if (typeof obj === 'object') {
    for (const key in obj) {
      findAdditionalDamage(obj[key], `${path}.${key}`);
    }
  }
}

async function checkAccessoryTooltips() {
  try {
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/equipment`,
      { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
    );
    
    const accessories = response.data.filter(item => ['목걸이', '귀걸이', '반지'].includes(item.Type));

    accessories.forEach(acc => {
        console.log(`\n=== ${acc.Type}: ${acc.Name} ===`);
        try {
            const tooltip = JSON.parse(acc.Tooltip);
            // Search entirely
            findAdditionalDamage(tooltip);
            
            // Also print keys to see structure roughly
            Object.keys(tooltip).forEach(k => {
                 if(JSON.stringify(tooltip[k]).includes('추가 피해')) {
                     console.log(`Container Key: ${k}`);
                     console.log(JSON.stringify(tooltip[k], null, 2));
                 }
            });

        } catch (e) { console.log("Error", e); }
    });
  } catch (error) { console.error(error); }
}
checkAccessoryTooltips();
