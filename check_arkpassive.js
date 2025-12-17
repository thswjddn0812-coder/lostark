require('dotenv').config({ path: '.env.local' });
const axios = require('axios');
const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

async function checkArkPassive() {
  try {
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/arkpassive`,
      { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
    );
    console.log("Effects Item 0:", JSON.stringify(response.data.Effects[0], null, 2));
    // Check if there is a category field?
    // console.log("Effects:", JSON.stringify(response.data.Effects, null, 2));
  } catch (error) {
    console.error('Failed /arkpassive:', error.response ? error.response.status : error.message);
  }
}
checkArkPassive();
