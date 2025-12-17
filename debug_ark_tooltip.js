require('dotenv').config({ path: '.env.local' });
const axios = require('axios');
const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

async function debugArkTooltip() {
  try {
    const arkRes = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/arkpassive`,
      { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
    );
    if (arkRes.data.Effects && arkRes.data.Effects.length > 0) {
        console.log("ToolTip JSON:", arkRes.data.Effects[0].ToolTip);
    }
  } catch (e) { console.log("Error:", e.message); }
}
debugArkTooltip();
