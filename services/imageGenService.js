const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateImage = async (description) => {
  const response = await openai.images.generate({
    model: 'gpt-image-1',
    prompt: description,
    size: '1024x1024',
  });

  return response.data[0].b64_json;
};

module.exports = { generateImage };