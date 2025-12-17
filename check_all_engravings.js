require('dotenv').config({ path: '.env.local' });
const axios = require('axios');
const apiKey = process.env.API_KEY;
const characterName = '아스나남친';

async function checkEngravings() {
  try {
    // Try gamecontents/engravings
    try {
        console.log("Testing /gamecontents/engravings...");
        const response = await axios.get(
        `https://developer-lostark.game.onstove.com/gamecontents/engravings`, 
        { headers: { accept: 'application/json', authorization: `bearer ${apiKey}` } }
        );
        console.log("Success /gamecontents/engravings:", JSON.stringify(response.data[0], null, 2));
    } catch (e) {
        console.log("Failed /gamecontents/engravings:", e.response ? e.response.status : e.message);
    }

    // Try markets/items just to see if I can search
    try {
        console.log("Testing /markets/items search for Adrenaline...");
        // This is POST usually? Or GET?
        // Markets/Items is usually POST to search.
        // Let's stick to GET endpoints first.
        // Try /static/engravings?
    } catch (e) {}
  } catch (error) {
    console.error('Failed or endpoint does not exist:', error.response ? error.response.status : error);
    // Try singular?
  }
}
checkAllEngravings();
