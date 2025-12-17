
const axios = require('axios');

const apiKey = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IktYMk40TkRDSTJ5NTA5NWpjTWk5TllqY2lyZyIsImtpZCI6IktYMk40TkRDSTJ5NTA5NWpjTWk5TllqY2lyZyJ9.eyJpc3MiOiJodHRwczovL2x1ZHkuZ2FtZS5vbnN0b3ZlLmNvbSIsImF1ZCI6Imh0dHBzOi8vbHVkeS5nYW1lLm9uc3RvdmUuY29tL3Jlc291cmNlcyIsImNsaWVudF9pZCI6IjEwMDAwMDAwMDA1ODgzMjkifQ.UHChA6ETKAVsQgMwwci7l2dCmqEzKEs8-U46oXB7Lqrgx-IdM-npu0NPmUwlN677FZRHAzaVvmgQbLEiA4xC383uwjPCG8K3UojG1l1yG3hx52kPI5i4gmRN_fmPbfN1Xf5KB5YO1oJtK13eZbfqPNUMpm2isBz-SrTodvl7ciu2aIDDMJO2n18tBRaYjDwGQd9xzn7nom63U7bh-ori2GSeA-_rhr5tVP4TghkCOQ9isecoQA1Bqd0c8lfJOOnB3qR7a7ZhtoN7O8og4AyLHA6Bq3fU_ieF2TmOoZZkoqOi5maI9fzFs3FlLZCDmp-JQkjqSBg6-hX8Y2noeDPTeg';
const characterName = '아스나남친';

async function test() {
  try {
    const response = await axios.get(
      `https://developer-lostark.game.onstove.com/armories/characters/${encodeURIComponent(characterName)}/profiles`,
      {
        headers: {
          accept: 'application/json',
          authorization: `bearer ${apiKey}`,
        },
      }
    );
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

test();
