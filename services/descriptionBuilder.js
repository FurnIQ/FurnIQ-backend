const PLURALS = {
  shelf: 'shelves',
};

const pluralize = (word, count) => {
  if (count === 1) return word;
  return PLURALS[word] || `${word}s`;
};

const MATERIAL_TONES = {
  Mahogany: ['deep espresso-brown lacquer with visible wood grain', 'rich walnut-toned matte finish', 'dark chocolate wood veneer with a soft sheen'],
  MDF: ['glossy off-white lacquer paired with a dark charcoal trim', 'matte taupe finish with black contrast accents', 'soft warm beige lacquer with bronze detailing'],
  Plywood: ['natural light oak veneer with a satin finish', 'Scandinavian blonde wood tone with visible grain', 'honey-toned wood finish with a subtle sheen'],
  Melamine: ['high-gloss white lacquer with gold trim accents', 'matte graphite finish with brushed metal handles', 'soft ivory lacquer with warm brass hardware'],
  Glass: ['smoked tempered glass paired with a rich walnut frame', 'crystal-clear glass top with a brushed steel and wood base', 'frosted glass panel framed in matte black metal'],
  Formica: ['deep bronze-toned laminate with a glossy finish', 'warm cream laminate with a dark wood base', 'matte black laminate with brass trim'],
};

const ROOM_STYLING = [
  'a luxurious walk-in closet with polished marble flooring, warm gold LED strip lighting tracing the ceiling edges, and soft ambient downlights',
  'an elegant modern bedroom with a backlit full-length mirror, plush stools upholstered in soft grey fabric, and warm recessed ceiling lighting',
  'a sophisticated living room with a large area rug, a low-profile beige sofa with tufted cushions, and a potted trailing plant in the corner',
  'a refined entryway with a floating bench seat, designer shopping bags and handbags styled nearby, and a slatted wood accent wall lit from above',
  'a chic family lounge with a large wall-mounted TV, floating display shelves holding curated decor pieces, and warm under-cabinet LED lighting',
];

const pickTone = (material) => {
  const options = MATERIAL_TONES[material] || ['a premium two-tone lacquer finish with metallic accent trim'];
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

  return `A high-end, professionally manufactured ${layoutName.toLowerCase()}, custom-built with ${styledTone}, ` +
    `featuring ${featuresText}. ` +
    `Sleek, elongated bar-style handles in a matching or contrasting metallic tone (brushed gold, matte black, or chrome), ` +
    `precisely aligned seams, and a flawless factory-grade finish with no visible imperfections. ` +
    `Subtle integrated LED strip lighting along the edges or interior shelving, casting a warm, ` +
    `inviting glow that highlights the craftsmanship and depth of the piece. ` +
    `Dimensions: approximately ${totalWidth}cm wide, ${totalHeight}cm tall, ${totalDepth}cm deep. ` +
    `Photographed inside ${roomStyling}, set within a luxurious, architecturally striking modern apartment interior. ` +
    `Polished marble or high-gloss porcelain flooring reflecting soft ambient light. ` +
    `Large windows or recessed ceiling lighting casting dramatic, directional shadows across the space for a bold, editorial mood. ` +
    `Shot in the style of a premium furniture catalog or luxury interior design magazine cover — ` +
    `crisp, ultra-sharp detail, rich color depth, cinematic yet naturalistic lighting, ` +
    `flawless symmetry and proportion, high-end real estate showcase quality. ` +
    `The overall composition should feel aspirational, expensive, and meticulously curated — ` +
    `the kind of image that stops someone mid-scroll and makes them want this exact piece in their own home.`;
};

module.exports = { buildDescription };