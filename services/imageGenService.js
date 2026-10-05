const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateImage = async (description) => {
  const response = await openai.images.generate({
    model: 'gpt-image-1-mini',
    prompt: description,
    size: '1024x1024',
     quality: "low"
  });

  return response.data[0].b64_json;
};

module.exports = { generateImage };

// const OpenAI = require('openai');
// const sharp = require('sharp');
// const { addDimensionOverlay } = require('./dimensionOverlay');

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// // Copy of the image with a numbered pixel grid, so the model can read coordinates off it
// const withGrid = async (buffer, W, H) => {
//   const step = 100;
//   let lines = '';
//   for (let x = step; x < W; x += step) {
//     lines += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="yellow" stroke-opacity="0.6" stroke-width="1"/>`;
//     lines += `<text x="${x + 3}" y="18" font-size="16" font-family="Arial" fill="yellow">${x}</text>`;
//   }
//   for (let y = step; y < H; y += step) {
//     lines += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="yellow" stroke-opacity="0.6" stroke-width="1"/>`;
//     lines += `<text x="4" y="${y - 4}" font-size="16" font-family="Arial" fill="yellow">${y}</text>`;
//   }
//   const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${lines}</svg>`;
//   const out = await sharp(buffer).composite([{ input: Buffer.from(svg) }]).png().toBuffer();
//   return out.toString('base64');
// };

// const detectFurnitureBox = async (buffer) => {
//   try {
//     const { width: W, height: H } = await sharp(buffer).metadata();
//     const gridB64 = await withGrid(buffer, W, H);

//     const res = await openai.chat.completions.create({
//       model: 'gpt-4.1',
//       temperature: 0,
//       response_format: { type: 'json_object' },
//       messages: [
//         {
//           role: 'user',
//           content: [
//             {
//               type: 'text',
//               text:
//                 `This ${W}x${H} image has a yellow pixel grid with a line every 100px, labeled with pixel values. ` +
//                 `Using the grid, find the bounding box of the main furniture piece only. ` +
//                 `Include its plinth or base and its side panel, but exclude the floor, shadows, reflections, lamps, plants and other objects. ` +
//                 `Reply with JSON only, in pixels: {"left":number,"top":number,"right":number,"bottom":number}`,
//             },
//             { type: 'image_url', image_url: { url: `data:image/png;base64,${gridB64}` } },
//           ],
//         },
//       ],
//     });

//     const b = JSON.parse(res.choices[0].message.content);
//     const valid =
//       [b.left, b.top, b.right, b.bottom].every((n) => typeof n === 'number') &&
//       b.left >= 0 && b.top >= 0 && b.right <= W && b.bottom <= H &&
//       b.right - b.left > W * 0.2 && b.bottom - b.top > H * 0.15 &&
//       b.right - b.left < W * 0.95;

//     if (!valid) return null;
//     return { left: b.left / W, right: b.right / W, top: b.top / H, bottom: b.bottom / H };
//   } catch (err) {
//     console.error('Box detection failed, using default:', err.message);
//     return null;
//   }
// };

// const generateImage = async (description, dims) => {
//   const response = await openai.images.generate({
//     model: 'gpt-image-1-mini',
//     prompt: description,
//     size: '1024x1024',
//     quality: 'medium',
//   });

//   const imageBuffer = Buffer.from(response.data[0].b64_json, 'base64');
//   const box = await detectFurnitureBox(imageBuffer);

//   const finalBuffer = await addDimensionOverlay(imageBuffer, dims, box || undefined);
//   return finalBuffer.toString('base64');
// };

// module.exports = { generateImage };