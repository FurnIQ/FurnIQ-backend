// const OpenAI = require('openai');

// // One shared client instance, same pattern as prisma/client.js
// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const generateComponentJson = async (prompt) => {
//   const response = await openai.chat.completions.create({
//     model: 'gpt-4o',
//     messages: [{ role: 'user', content: prompt }],
//   });

//   return response.choices[0].message.content;
// };

// module.exports = { generateComponentJson };

// const OpenAI = require('openai');

// // One shared client instance, same pattern as prisma/client.js
// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const generateComponentJson = async (prompt) => {
//   const response = await openai.chat.completions.create({
//     model: 'gpt-4.1-mini',
//     messages: [{ role: 'user', content: prompt }],
//   });

//   return response.choices[0].message.content;
// };

// module.exports = { generateComponentJson };

const OpenAI = require('openai');

// One shared client instance, same pattern as prisma/client.js
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateComponentJson = async (prompt, options = {}) => {
  const response = await openai.chat.completions.create({
    model: 'gpt-4.1-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: options.temperature ?? 1,
  });

  return response.choices[0].message.content;
};

module.exports = { generateComponentJson };