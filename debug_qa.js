require('dotenv').config({ path: '.env.local' });
const axios = require('axios');
const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

async function debugQA() {
  // 1. Check Gems
  try {
    const gemsRes = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/gems`,
      { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
    );
    console.log("Gems Type:", Array.isArray(gemsRes.data) ? "Array" : typeof gemsRes.data);
    if (Array.isArray(gemsRes.data)) {
        console.log("Gems Length:", gemsRes.data.length);
        if (gemsRes.data.length > 0) {
             console.log("First Gem:", JSON.stringify(gemsRes.data[0], null, 2));
        }
    } else {
        console.log("Gems Data:", JSON.stringify(gemsRes.data, null, 2));
    }
  } catch (e) { console.log("Gems Error:", e.message); }

  // 2. Check Ark Passive Tooltip for Image
  try {
    const arkRes = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/arkpassive`,
      { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
    );
    if (arkRes.data.Effects && arkRes.data.Effects.length > 0) {
        console.log("Ark Passive Effect 0 Tooltip:", arkRes.data.Effects[0].ToolTip);
        // Also check Points Tooltip just in case
        if (arkRes.data.Points && arkRes.data.Points.length > 0) {
             console.log("Ark Passive Point 0 Tooltip:", arkRes.data.Points[0].Tooltip);
        }
    } else {
        console.log("No Ark Passive Effects found.");
    }
  } catch (e) { console.log("Ark Error:", e.message); }
}
debugQA();
