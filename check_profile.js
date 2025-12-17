const axios = require('axios');
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

async function checkProfile() {
  try {
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/profiles`,
      { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
    );
    console.log(JSON.stringify(response.data.Stats, null, 2));
  } catch (error) {
    console.error(error);
  }
}
checkProfile();
