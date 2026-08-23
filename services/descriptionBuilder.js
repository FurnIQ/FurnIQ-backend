const PLURALS = {
  shelf: 'shelves',
};

const pluralize = (word, count) => {
  if (count === 1) return word;
  return PLURALS[word] || `${word}s`;
};

const MATERIAL_TONES = {
  Mahogany: ['deep rich mahogany brown', 'warm walnut-toned', 'espresso-dark wood finish'],
  MDF: ['matte charcoal grey', 'soft sage green lacquer', 'warm terracotta finish'],
  Plywood: ['natural light oak tone', 'Scandinavian blonde wood finish', 'honey-toned wood grain'],
  Melamine: ['glossy white finish', 'deep navy blue lacquer', 'soft blush pink finish'],
  Glass: ['smoked tempered glass', 'crystal-clear glass with brushed steel frame', 'frosted glass with matte black accents'],
  Formica: ['bold black gloss finish', 'warm cream laminate', 'deep forest green finish'],
};

const ROOM_STYLING = [
  'a cozy reading nook with a plush accent chair, a warm throw blanket, and a small potted fern beside it',
  'a stylish living room corner with a woven area rug, a stack of coffee table books, and a trailing pothos plant',
  'an elegant bedroom setting with soft linen curtains, a folded throw blanket, and a scented candle on top',
  'a chic home office corner with a small desk lamp, a neatly arranged stack of books, and a framed art print on the wall behind it',
  'a warm dining area with a vase of fresh flowers nearby, woven wall art, and a patterned area rug underfoot',
];

const pickTone = (material) => {
  const options = MATERIAL_TONES[material] || ['a tasteful, on-trend finish'];
  return options[Math.floor(Math.random() * options.length)];
};

const pickRoomStyling = () => {
  return ROOM_STYLING[Math.floor(Math.random() * ROOM_STYLING.length)];
};

const buildDescription = (componentJson) => {
  const { layoutName, totalWidth, totalHeight, totalDepth, components } = componentJson;

  const typeCounts = {};
  const materialsUsed = new Set();

  for (const component of components) {
    typeCounts[component.componentType] = (typeCounts[component.componentType] || 0) + component.qty;
    materialsUsed.add(component.material);
  }

  const featureParts = Object.entries(typeCounts)
    .filter(([type]) => !['panel', 'back', 'top_panel', 'bottom_panel'].includes(type))
    .map(([type, count]) => `${count} ${pluralize(type, count)}`);

  const featuresText = featureParts.length > 0 ? featureParts.join(', ') : 'a simple structure';
  const primaryMaterial = Array.from(materialsUsed)[0];
  const styledTone = pickTone(primaryMaterial);
  const roomStyling = pickRoomStyling();

  return `A stunning, premium ${layoutName.toLowerCase()} finished in ${styledTone}, with ${featuresText}. ` +
    `Dimensions: approximately ${totalWidth}cm wide, ${totalHeight}cm tall, ${totalDepth}cm deep. ` +
    `Styled within ${roomStyling}, set inside a luxurious, beautifully designed modern apartment. ` +
    `Large windows let in dramatic golden-hour sunlight, casting deep, striking directional shadows across the floor for a bold, editorial look. ` +
    `High-end interior design magazine cover photography, ultra-sharp detail, cinematic lighting, ` +
    `luxury real estate showcase quality, absolutely eye-catching and impossible to ignore.`;
};

module.exports = { buildDescription };