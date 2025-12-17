require('dotenv').config({ path: '.env.local' });
const axios = require('axios');

const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

async function checkAllData() {
  const endpoints = [
    'profiles',
    'equipment',
    'avatars',
    'combat-skills',
    'engravings',
    'cards',
    'gems',
    'collectibles'
  ];

  console.log(`Fetching data for ${characterName}...`);

  for (const endpoint of endpoints) {
    try {
      const response = await axios.get(
        `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/${endpoint}`,
        {
          headers: {
            accept: 'application/json',
            authorization: `bearer ${apiKey}`,
          },
        }
      );
      
      console.log(`\n--- ${endpoint.toUpperCase()} ---`);
      
      // Simplify output for readability
      let data = response.data;
      if (Array.isArray(data) && data.length > 3) {
        console.log(`(Found ${data.length} items. Showing first 2)`);
        data = data.slice(0, 2);
      }
      
      console.log(JSON.stringify(data, null, 2));
      
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error.message);
    }
  }
}

fetchAllData();
