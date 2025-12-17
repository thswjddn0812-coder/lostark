require('dotenv').config({ path: '.env.local' });
const axios = require('axios');
const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

async function checkSiblings() {
  try {
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/characters/${encodeURIComponent(characterName)}/siblings`,
      { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
    );
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error(error);
  }
}
checkSiblings();
