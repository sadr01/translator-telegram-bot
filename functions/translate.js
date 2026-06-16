const axios = require('axios');
require("dotenv").config();

exports.translate = async (from = "en", to = "fa", text = "Hello World!", motor = "google") => {
  let data = JSON.stringify({
    "source": from,
    "target": to,
    "text": text
  });
  let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: `https://api.one-api.ir/translate/v1/${motor}/`,
    headers: {
      'one-api-token': process.env.RAMZINEH,
      'Content-Type': 'application/json'
    },
    data: data
  };
  return await axios.request(config);
}