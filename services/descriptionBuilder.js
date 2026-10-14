// // const PLURALS = {
// //   shelf: 'shelves',
// // };

// // const pluralize = (word, count) => {
// //   if (count === 1) return word;
// //   return PLURALS[word] || `${word}s`;
// // };

// // const MATERIAL_TONES = {
// //   Mahogany: ['deep espresso-brown lacquer with visible wood grain', 'rich walnut-toned matte finish', 'dark chocolate wood veneer with a soft sheen'],
// //   MDF: ['glossy off-white lacquer paired with a dark charcoal trim', 'matte taupe finish with black contrast accents', 'soft warm beige lacquer with bronze detailing'],
// //   Plywood: ['natural light oak veneer with a satin finish', 'Scandinavian blonde wood tone with visible grain', 'honey-toned wood finish with a subtle sheen'],
// //   Melamine: ['high-gloss white lacquer with gold trim accents', 'matte graphite finish with brushed metal handles', 'soft ivory lacquer with warm brass hardware'],
// //   Glass: ['smoked tempered glass paired with a rich walnut frame', 'crystal-clear glass top with a brushed steel and wood base', 'frosted glass panel framed in matte black metal'],
// //   Formica: ['deep bronze-toned laminate with a glossy finish', 'warm cream laminate with a dark wood base', 'matte black laminate with brass trim'],
// // };

// // const ROOM_STYLING = [
// //   'a luxurious walk-in closet with polished marble flooring, warm gold LED strip lighting tracing the ceiling edges, and soft ambient downlights',
// //   'an elegant modern bedroom with a backlit full-length mirror, plush stools upholstered in soft grey fabric, and warm recessed ceiling lighting',
// //   'a sophisticated living room with a large area rug, a low-profile beige sofa with tufted cushions, and a potted trailing plant in the corner',
// //   'a refined entryway with a floating bench seat, designer shopping bags and handbags styled nearby, and a slatted wood accent wall lit from above',
// //   'a chic family lounge with a large wall-mounted TV, floating display shelves holding curated decor pieces, and warm under-cabinet LED lighting',
// // ];

// // const pickTone = (material) => {
// //   const options = MATERIAL_TONES[material] || ['a premium two-tone lacquer finish with metallic accent trim'];
// //   return options[Math.floor(Math.random() * options.length)];
// // };

// // const pickRoomStyling = () => {
// //   return ROOM_STYLING[Math.floor(Math.random() * ROOM_STYLING.length)];
// // };

// // const buildDescription = (componentJson) => {
// //   const { layoutName, totalWidth, totalHeight, totalDepth, components } = componentJson;

// //   const typeCounts = {};
// //   const materialsUsed = new Set();

// //   for (const component of components) {
// //     typeCounts[component.componentType] = (typeCounts[component.componentType] || 0) + component.qty;
// //     materialsUsed.add(component.material);
// //   }

// //   const featureParts = Object.entries(typeCounts)
// //     .filter(([type]) => !['panel', 'back', 'top_panel', 'bottom_panel'].includes(type))
// //     .map(([type, count]) => `${count} ${pluralize(type, count)}`);

// //   const featuresText = featureParts.length > 0 ? featureParts.join(', ') : 'a simple structure';
// //   const primaryMaterial = Array.from(materialsUsed)[0];
// //   const styledTone = pickTone(primaryMaterial);
// //   const roomStyling = pickRoomStyling();

// //   return `A high-end, professionally manufactured ${layoutName.toLowerCase()}, custom-built with ${styledTone}, ` +
// //     `featuring ${featuresText}. ` +
// //     `Sleek, elongated bar-style handles in a matching or contrasting metallic tone (brushed gold, matte black, or chrome), ` +
// //     `precisely aligned seams, and a flawless factory-grade finish with no visible imperfections. ` +
// //     `Subtle integrated LED strip lighting along the edges or interior shelving, casting a warm, ` +
// //     `inviting glow that highlights the craftsmanship and depth of the piece. ` +
// //     `Dimensions: approximately ${totalWidth}cm wide, ${totalHeight}cm tall, ${totalDepth}cm deep. ` +
// //     `Photographed inside ${roomStyling}, set within a luxurious, architecturally striking modern apartment interior. ` +
// //     `Polished marble or high-gloss porcelain flooring reflecting soft ambient light. ` +
// //     `Large windows or recessed ceiling lighting casting dramatic, directional shadows across the space for a bold, editorial mood. ` +
// //     `Shot in the style of a premium furniture catalog or luxury interior design magazine cover — ` +
// //     `crisp, ultra-sharp detail, rich color depth, cinematic yet naturalistic lighting, ` +
// //     `flawless symmetry and proportion, high-end real estate showcase quality. ` +
// //     `The overall composition should feel aspirational, expensive, and meticulously curated — ` +
// //     `the kind of image that stops someone mid-scroll and makes them want this exact piece in their own home.`;
// // };

// // module.exports = { buildDescription };

// const PLURALS = {
//   shelf: 'shelves',
// };

// const pluralize = (word, count) => {
//   if (count === 1) return word;
//   return PLURALS[word] || `${word}s`;
// };

// const MATERIAL_TONES = {
//   Mahogany: ['deep espresso-brown lacquer with visible wood grain', 'rich walnut-toned matte finish', 'dark chocolate wood veneer with a soft sheen'],
//   MDF: ['glossy off-white lacquer paired with a dark charcoal trim', 'matte taupe finish with black contrast accents', 'soft warm beige lacquer with bronze detailing'],
//   Plywood: ['natural light oak veneer with a satin finish', 'Scandinavian blonde wood tone with visible grain', 'honey-toned wood finish with a subtle sheen'],
//   Melamine: ['high-gloss white lacquer with gold trim accents', 'matte graphite finish with brushed metal handles', 'soft ivory lacquer with warm brass hardware'],
//   Glass: ['smoked tempered glass paired with a rich walnut frame', 'crystal-clear glass top with a brushed steel and wood base', 'frosted glass panel framed in matte black metal'],
//   Formica: ['deep bronze-toned laminate with a glossy finish', 'warm cream laminate with a dark wood base', 'matte black laminate with brass trim'],
// };

// const ROOM_STYLING = [
//   'a luxurious walk-in closet with polished marble flooring, warm gold LED strip lighting tracing the ceiling edges, and soft ambient downlights',
//   'an elegant modern bedroom with a backlit full-length mirror, plush stools upholstered in soft grey fabric, and warm recessed ceiling lighting',
//   'a sophisticated living room with a large area rug, a low-profile beige sofa with tufted cushions, and a potted trailing plant in the corner',
//   'a refined entryway with a floating bench seat, designer shopping bags and handbags styled nearby, and a slatted wood accent wall lit from above',
//   'a chic family lounge with a large wall-mounted TV, floating display shelves holding curated decor pieces, and warm under-cabinet LED lighting',
// ];

// const pickTone = (material) => {
//   const options = MATERIAL_TONES[material] || ['a premium two-tone lacquer finish with metallic accent trim'];
//   return options[Math.floor(Math.random() * options.length)];
// };

// const pickRoomStyling = () => {
//   return ROOM_STYLING[Math.floor(Math.random() * ROOM_STYLING.length)];
// };

// // NEW — builds a genuinely specific structural description from real component data
// // const buildStructuralDescription = (components, totalWidth, totalHeight) => {
// //   const doors = components.filter((c) => c.componentType === 'door');
// //   const shelves = components.filter((c) => c.componentType === 'shelf');
// //   const dividers = components.filter((c) => c.componentType === 'divider');
// //   const drawers = components.filter((c) => c.componentType === 'drawer');

// //   const parts = [];

// //   // Door arrangement — genuinely different each time based on real count/positions
// //   if (doors.length > 0) {
// //     const doorPositions = doors.map((d) => d.positionX).sort((a, b) => a - b);
// //     const spread = doorPositions.length > 1 ? doorPositions[doorPositions.length - 1] - doorPositions[0] : 0;
// //     if (doors.length === 1) {
// //       parts.push('a single full-height hinged door');
// //     } else if (doors.length === 2) {
// //       parts.push(`${doors.length} symmetrical hinged doors mounted side by side`);
// //     } else {
// //       parts.push(`${doors.length} evenly spaced hinged doors spanning the full width`);
// //     }
// //   }

// //   // Shelf arrangement — describe actual visible layout, not just a count
// //   if (shelves.length > 0) {
// //     const totalShelfQty = shelves.reduce((sum, s) => sum + s.qty, 0);
// //     parts.push(`${totalShelfQty} open ${pluralize('shelf', totalShelfQty)} visible through the structure, evenly spaced`);
// //   }

// //   // Dividers — affects how segmented the piece looks
// //   if (dividers.length > 0) {
// //     const totalDividerQty = dividers.reduce((sum, d) => sum + d.qty, 0);
// //     parts.push(`${totalDividerQty + 1} distinct vertical compartments created by internal ${pluralize('divider', totalDividerQty)}`);
// //   }

// //   // Drawers, if present
// //   if (drawers.length > 0) {
// //     const totalDrawerQty = drawers.reduce((sum, d) => sum + d.qty, 0);
// //     parts.push(`${totalDrawerQty} pull-out ${pluralize('drawer', totalDrawerQty)} at the base`);
// //   }

// //   // Overall proportions — genuinely changes the silhouette description
// //   const aspectRatio = totalWidth / totalHeight;
// //   let proportionDescriptor;
// //   if (aspectRatio > 1.8) {
// //     proportionDescriptor = 'an expansive, wide horizontal silhouette';
// //   } else if (aspectRatio < 0.8) {
// //     proportionDescriptor = 'a tall, narrow vertical silhouette';
// //   } else {
// //     proportionDescriptor = 'a balanced, proportional silhouette';
// //   }

// //   return { layoutDescription: parts.join(', '), proportionDescriptor };
// // };
// // NEW — builds a genuinely specific structural description from real component data
// const buildStructuralDescription = (components, totalWidth, totalHeight) => {
//   const doors = components.filter((c) => c.componentType === 'door');
//   const shelves = components.filter((c) => c.componentType === 'shelf');
//   const dividers = components.filter((c) => c.componentType === 'divider');
//   const drawers = components.filter((c) => c.componentType === 'drawer');
//   const carcassPieces = components.filter((c) => c.componentType === 'carcass');
//   const panels = components.filter((c) => c.componentType === 'panel');

//   const parts = [];

//   // Carcass — the main structural body/frame, worth describing if present
//   if (carcassPieces.length > 0) {
//     parts.push('a solid, seamless carcass frame forming the main body');
//   }

//   // Doors
//   if (doors.length === 1) {
//     parts.push('a single full-height hinged door');
//   } else if (doors.length === 2) {
//     parts.push('2 symmetrical hinged doors mounted side by side');
//   } else if (doors.length > 2) {
//     parts.push(`${doors.length} evenly spaced hinged doors spanning the full width`);
//   }

//   // Shelves
//   if (shelves.length > 0) {
//     const totalShelfQty = shelves.reduce((sum, s) => sum + s.qty, 0);
//     parts.push(`${totalShelfQty} open ${pluralize('shelf', totalShelfQty)} visible through the structure, evenly spaced`);
//   }

//   // Dividers
//   if (dividers.length > 0) {
//     const totalDividerQty = dividers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDividerQty + 1} distinct vertical compartments created by internal ${pluralize('divider', totalDividerQty)}`);
//   }

//   // Drawers
//   if (drawers.length > 0) {
//     const totalDrawerQty = drawers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDrawerQty} pull-out ${pluralize('drawer', totalDrawerQty)} at the base`);
//   }

//   // Standalone flat panels (e.g. a desk's worktop, a cabinet's side panel) not otherwise described
//   if (panels.length > 0 && carcassPieces.length === 0) {
//     parts.push(`${panels.length} flat structural ${pluralize('panel', panels.length)} forming the visible surfaces`);
//   }

//   // Overall proportions
//   const aspectRatio = totalWidth / totalHeight;
//   let proportionDescriptor;
//   if (aspectRatio > 1.8) {
//     proportionDescriptor = 'an expansive, wide horizontal silhouette';
//   } else if (aspectRatio < 0.8) {
//     proportionDescriptor = 'a tall, narrow vertical silhouette';
//   } else {
//     proportionDescriptor = 'a balanced, proportional silhouette';
//   }

//   // Fallback if somehow nothing matched (shouldn't happen given the whitelist, but safe)
//   const layoutDescription = parts.length > 0 ? parts.join(', ') : 'a clean, minimalist structural design';

//   return { layoutDescription, proportionDescriptor };
// };

// const buildDescription = (componentJson) => {
//   const { layoutName, totalWidth, totalHeight, totalDepth, components } = componentJson;

//   const materialsUsed = new Set(components.map((c) => c.material));
//   const primaryMaterial = Array.from(materialsUsed)[0];
//   const styledTone = pickTone(primaryMaterial);
//   const roomStyling = pickRoomStyling();

//   const { layoutDescription, proportionDescriptor } = buildStructuralDescription(components, totalWidth, totalHeight);

//   return `A high-end, professionally manufactured ${layoutName.toLowerCase()} with ${proportionDescriptor}, exactly ${totalWidth}cm wide, ${totalHeight}cm tall, and ${totalDepth}cm deep. ` +
//     `The structure clearly shows: ${layoutDescription}. ` +
//     `Finished in ${styledTone}. ` +
//     `Sleek, elongated bar-style handles in a matching or contrasting metallic tone (brushed gold, matte black, or chrome), ` +
//     `precisely aligned seams, and a flawless factory-grade finish with no visible imperfections. ` +
//     `Subtle integrated LED strip lighting along the edges or interior shelving, casting a warm, inviting glow. ` +
//     `Photographed inside ${roomStyling}, set within a luxurious, architecturally striking modern apartment interior. ` +
//     `Shot in the style of a premium furniture catalog — crisp, ultra-sharp detail, rich color depth, ` +
//     `cinematic yet naturalistic lighting, flawless symmetry and proportion.`;
// };

// module.exports = { buildDescription };

// services/descriptionBuilder.js

// const PLURALS = {
//   shelf: 'shelves',
// };

// const pluralize = (word, count) => {
//   if (count === 1) return word;
//   return PLURALS[word] || `${word}s`;
// };

// const MATERIAL_TONES = {
//   Mahogany: ['deep espresso-brown wood with visible grain', 'rich walnut-toned matte finish', 'dark chocolate wood veneer with a soft sheen'],
//   MDF: ['warm natural oak-toned finish with a satin texture', 'matte taupe finish with black contrast accents', 'soft warm beige lacquer with bronze detailing'],
//   Plywood: ['natural light oak veneer with a satin finish', 'Scandinavian blonde wood tone with visible grain', 'honey-toned wood finish with a subtle sheen'],
//   Melamine: ['high-gloss white lacquer with gold trim accents', 'matte graphite finish with brushed metal handles', 'soft ivory lacquer with warm brass hardware'],
//   Glass: ['smoked tempered glass paired with a rich walnut frame', 'crystal-clear glass paired with a black metal frame', 'frosted glass panel framed in matte black metal'],
//   Formica: ['deep bronze-toned laminate with a glossy finish', 'warm cream laminate with a dark wood base', 'matte black laminate with brass trim'],
// };

// // Room context now keyed by furniture CATEGORY, not randomized across everything
// const ROOM_STYLING_BY_CATEGORY = {
//   Bedroom: [
//     'a calm, naturally lit bedroom with soft linen bedding visible nearby, light wood flooring, and a window letting in warm afternoon light',
//     'a serene bedroom corner with a woven rug underfoot, a small reading chair nearby, and soft daylight through sheer curtains',
//   ],
//   'Living Room': [
//     'a lived-in living room with a round dining or coffee table nearby, a woven pendant light overhead, and a potted plant in the corner',
//     'a cozy living space with a low sofa, a patterned area rug, and soft natural window light from one side',
//   ],
//   Storage: [
//     'a bright interior space with a herringbone wood floor, a small side table with a vase nearby, and an armchair just in frame',
//     'a minimal, airy room with exposed brick, soft daylight, and a side table styled with a single plant',
//   ],
//   Kitchen: [
//     'a warm, lived-in kitchen with natural stone or tile flooring, pendant lighting overhead, and soft daylight from a nearby window',
//     'a bright kitchen corner with open shelving nearby, a woven light fixture, and natural morning light',
//   ],
//   Office: [
//     'a calm home office with a wood desk nearby, a woven chair, and soft natural light from a large window',
//     'a quiet study space with a rug underfoot, warm daylight, and minimal styled decor on a nearby surface',
//   ],
// };

// const DEFAULT_ROOM_STYLING = [
//   'a bright, naturally lit interior space with light wood flooring and soft daylight from a nearby window',
// ];

// const pickTone = (material) => {
//   const options = MATERIAL_TONES[material] || ['a premium natural wood-toned finish'];
//   return options[Math.floor(Math.random() * options.length)];
// };

// const pickRoomStyling = (category) => {
//   const options = ROOM_STYLING_BY_CATEGORY[category] || DEFAULT_ROOM_STYLING;
//   return options[Math.floor(Math.random() * options.length)];
// };

// // Realistic styled objects to populate shelves/surfaces — the "lived-in" detail these references all share
// const STYLING_OBJECTS = [
//   'a few stacked hardcover books, a small ceramic vase, and a framed photo',
//   'neatly folded linens, a textured vase, and a small decorative bowl',
//   'a short stack of books, a pair of simple glasses, and a small plant in a pot',
//   'a ceramic vase, a woven basket, and a small stack of books',
// ];

// const pickStylingObjects = () => {
//   return STYLING_OBJECTS[Math.floor(Math.random() * STYLING_OBJECTS.length)];
// };

// const buildStructuralDescription = (components, totalWidth, totalHeight) => {
//   const doors = components.filter((c) => c.componentType === 'door');
//   const shelves = components.filter((c) => c.componentType === 'shelf');
//   const dividers = components.filter((c) => c.componentType === 'divider');
//   const drawers = components.filter((c) => c.componentType === 'drawer');
//   const carcassPieces = components.filter((c) => c.componentType === 'carcass');
//   const panels = components.filter((c) => c.componentType === 'panel');

//   const parts = [];
//   let hasGlassDoors = false;

//   if (carcassPieces.length > 0) {
//     parts.push('a solid, seamless carcass frame forming the main body');
//   }

//   if (doors.length > 0) {
//     hasGlassDoors = doors.some((d) => d.material === 'Glass');
//     const doorDescriptor = hasGlassDoors
//       ? 'glass-paneled doors framed in slim black metal, in the style of a steel-framed display cabinet'
//       : 'hinged doors';

//     if (doors.length === 1) {
//       parts.push(`a single full-height ${doorDescriptor.replace('doors', 'door')}`);
//     } else if (doors.length === 2) {
//       parts.push(`2 symmetrical ${doorDescriptor} mounted side by side`);
//     } else {
//       parts.push(`${doors.length} evenly spaced ${doorDescriptor} spanning the full width`);
//     }
//   }

//   if (shelves.length > 0) {
//     const totalShelfQty = shelves.reduce((sum, s) => sum + s.qty, 0);
//     parts.push(`${totalShelfQty} open ${pluralize('shelf', totalShelfQty)}, styled with ${pickStylingObjects()}`);
//   }

//   if (dividers.length > 0) {
//     const totalDividerQty = dividers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDividerQty + 1} distinct vertical compartments created by internal ${pluralize('divider', totalDividerQty)}`);
//   }

//   if (drawers.length > 0) {
//     const totalDrawerQty = drawers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDrawerQty} pull-out ${pluralize('drawer', totalDrawerQty)} at the base`);
//   }

//   if (panels.length > 0 && carcassPieces.length === 0) {
//     parts.push(`${panels.length} flat structural ${pluralize('panel', panels.length)} forming the visible surfaces`);
//   }

//   const aspectRatio = totalWidth / totalHeight;
//   let proportionDescriptor;
//   if (aspectRatio > 1.8) {
//     proportionDescriptor = 'an expansive, wide horizontal silhouette';
//   } else if (aspectRatio < 0.8) {
//     proportionDescriptor = 'a tall, narrow vertical silhouette';
//   } else {
//     proportionDescriptor = 'a balanced, proportional silhouette';
//   }

//   const layoutDescription = parts.length > 0 ? parts.join(', ') : 'a clean, minimalist structural design';

//   return { layoutDescription, proportionDescriptor };
// };

// // category is now a required second argument — e.g. "Bedroom", "Kitchen", "Living Room"
// const buildDescription = (componentJson, category) => {
//   const { layoutName, totalWidth, totalHeight, totalDepth, components } = componentJson;

//   const materialsUsed = new Set(components.map((c) => c.material));
//   const primaryMaterial = Array.from(materialsUsed)[0];
//   const styledTone = pickTone(primaryMaterial);
//   const roomStyling = pickRoomStyling(category);

//   const { layoutDescription, proportionDescriptor } = buildStructuralDescription(components, totalWidth, totalHeight);

//   return `A well-crafted, professionally made ${layoutName.toLowerCase()} with ${proportionDescriptor}, exactly ${totalWidth}cm wide, ${totalHeight}cm tall, and ${totalDepth}cm deep. ` +
//     `The structure clearly shows: ${layoutDescription}. ` +
//     `Finished in ${styledTone}. ` +
//     `Simple, understated hardware — slim metal handles or minimal pulls in black or brushed metal. ` +
//     `Photographed at a natural three-quarter angle showing both the front and side of the piece, inside ${roomStyling}. ` +
//     `Shot in the style of a realistic interior design lookbook — soft natural daylight, true-to-life colors, ` +
//     `a lived-in and inviting feel rather than a sterile studio shot. The piece should look like real, usable furniture ` +
//     `someone would actually have in their home, photographed in context, not floating on a blank background.`;
// };

// module.exports = { buildDescription };

// const PLURALS = {
//   shelf: 'shelves',
// };
 
// const pluralize = (word, count) => {
//   if (count === 1) return word;
//   return PLURALS[word] || `${word}s`;
// };
 
// const MATERIAL_TONES = {
//   Mahogany: ['deep espresso-brown mahogany with rich visible grain and a hand-polished satin sheen', 'dark walnut-toned veneer with a soft silk finish', 'dark chocolate wood with brass inlay accents'],
//   MDF: ['matte charcoal-black frame with warm cream lacquered panels', 'warm taupe lacquer with fine bronze detailing', 'soft ivory lacquer framed in dark espresso edging'],
//   Plywood: ['natural light oak veneer with a refined satin finish', 'Scandinavian blonde wood with visible grain and brushed brass trim', 'honey-toned oak with a subtle luxurious sheen'],
//   Melamine: ['high-gloss ivory lacquer with polished gold trim', 'matte graphite finish with brushed brass handles', 'soft pearl-white lacquer with warm brass hardware'],
//   Glass: ['smoked tempered glass in a slim black metal frame', 'crystal-clear glass with a champagne-gold metal frame', 'fluted glass panels framed in matte black steel'],
//   Formica: ['deep bronze-toned laminate with a glossy finish', 'warm cream laminate with a dark walnut base', 'matte black laminate with brass trim'],
// };
 
// // Room context keyed by furniture category
// const ROOM_STYLING_BY_CATEGORY = {
//   Bedroom: [
//     'a luxurious master bedroom with panelled taupe walls, a plush neutral rug, a velvet bench nearby, and warm ambient lamp glow',
//     'an elegant suite with fluted wall panelling, soft linen drapes, and warm recessed lighting',
//   ],
//   'Living Room': [
//     'an upscale living room with moulded wall panelling, a tufted beige leather armchair, a plush wool rug, and a warm low-lit evening mood',
//     'a refined lounge with a marble side table, a sculptural floor lamp, and rich textured walls in warm neutrals',
//   ],
//   Storage: [
//     'a high-end interior with moulded wall panelling in warm taupe, a tufted beige armchair partly in frame, a plush wool rug, and dark hardwood flooring',
//     'a sophisticated hallway with herringbone flooring, a marble console nearby, and soft warm sconce lighting',
//   ],
//   Kitchen: [
//     'a premium kitchen with natural stone flooring, brass pendant lights, and warm under-cabinet glow',
//     'a refined kitchen corner with marble surfaces, open brass-trimmed shelving nearby, and soft evening light',
//   ],
//   Office: [
//     'a distinguished home study with panelled walls, a leather chair, a plush rug, and warm desk-lamp light',
//     'an executive office corner with dark wood flooring, a brass floor lamp, and rich warm lighting',
//   ],
// };
 
// const DEFAULT_ROOM_STYLING = [
//   'a luxurious interior with moulded wall panelling, dark hardwood flooring, a plush rug, and warm ambient lighting',
// ];
 
// const pickTone = (material) => {
//   const options = MATERIAL_TONES[material] || ['a premium natural wood-toned finish'];
//   return options[Math.floor(Math.random() * options.length)];
// };
 
// const pickRoomStyling = (category) => {
//   const options = ROOM_STYLING_BY_CATEGORY[category] || DEFAULT_ROOM_STYLING;
//   return options[Math.floor(Math.random() * options.length)];
// };
 
// // Kept small so the scene doesn't overpower the furniture's shape
// const STYLING_OBJECTS = [
//   'a small ceramic vase and a few hardcover books',
//   'a sculptural brass object and a small plant',
//   'a textured vase and a framed photo',
// ];
 
// const pickStylingObjects = () => {
//   return STYLING_OBJECTS[Math.floor(Math.random() * STYLING_OBJECTS.length)];
// };
 
// const buildStructuralDescription = (components, totalWidth, totalHeight) => {
//   const doors = components.filter((c) => c.componentType === 'door');
//   const shelves = components.filter((c) => c.componentType === 'shelf');
//   const dividers = components.filter((c) => c.componentType === 'divider');
//   const drawers = components.filter((c) => c.componentType === 'drawer');
//   const carcassPieces = components.filter((c) => c.componentType === 'carcass');
//   const panels = components.filter((c) => c.componentType === 'panel');
 
//   const parts = [];
//   let hasGlassDoors = false;
 
//   if (carcassPieces.length > 0) {
//     parts.push('a solid, seamless carcass frame forming the main body');
//   }
 
//   if (doors.length > 0) {
//     hasGlassDoors = doors.some((d) => d.material === 'Glass');
//     const doorDescriptor = hasGlassDoors
//       ? 'glass-paneled doors framed in slim black metal, in the style of a steel-framed display cabinet'
//       : 'hinged doors';
 
//     if (doors.length === 1) {
//       parts.push(`a single full-height ${doorDescriptor.replace('doors', 'door')}`);
//     } else if (doors.length === 2) {
//       parts.push(`2 symmetrical ${doorDescriptor} mounted side by side`);
//     } else {
//       parts.push(`${doors.length} evenly spaced ${doorDescriptor} spanning the full width`);
//     }
//   }
 
//   if (shelves.length > 0) {
//     const totalShelfQty = shelves.reduce((sum, s) => sum + s.qty, 0);
//     parts.push(`${totalShelfQty} open ${pluralize('shelf', totalShelfQty)}, styled with ${pickStylingObjects()}`);
//   }
 
//   if (dividers.length > 0) {
//     const totalDividerQty = dividers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDividerQty + 1} distinct vertical compartments created by internal ${pluralize('divider', totalDividerQty)}`);
//   }
 
//   if (drawers.length > 0) {
//     const totalDrawerQty = drawers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDrawerQty} pull-out ${pluralize('drawer', totalDrawerQty)} at the base`);
//   }
 
//   if (panels.length > 0 && carcassPieces.length === 0) {
//     parts.push(`${panels.length} flat structural ${pluralize('panel', panels.length)} forming the visible surfaces`);
//   }
 
//   const aspectRatio = totalWidth / totalHeight;
//   let proportionDescriptor;
//   if (aspectRatio > 1.8) {
//     proportionDescriptor = 'an expansive, wide horizontal silhouette';
//   } else if (aspectRatio < 0.8) {
//     proportionDescriptor = 'a tall, narrow vertical silhouette';
//   } else {
//     proportionDescriptor = 'a balanced, proportional silhouette';
//   }
 
//   const layoutDescription = parts.length > 0 ? parts.join(', ') : 'a clean, minimalist structural design';
 
//   return { layoutDescription, proportionDescriptor };
// };
 
// // Turns raw cm values into ratios the image model can actually "see"
// const buildProportions = (w, h, d) => {
//   const ratio = (w / h).toFixed(2);
//   const depthPct = Math.round((d / w) * 100);
//   const wallPct = Math.round((h / 270) * 100); // assumes a 270cm ceiling
 
//   const shape =
//     w / h > 1.8 ? 'very wide and low'
//     : w / h < 0.8 ? 'tall and narrow'
//     : 'roughly balanced';
 
//   const depthWord = d < 40 ? 'a shallow' : d > 60 ? 'a deep' : 'a medium-depth';
 
//   return `Width is ${ratio} times the height (${shape}). ` +
//     `Depth is ${depthPct}% of the width, so it is ${depthWord} piece. ` +
//     `Height reaches about ${wallPct}% of the wall from floor to ceiling.`;
// };
 
// // Exact label strings + placement, matching the reference image
// `COMPOSITION: place the piece centred and filling about 60% of the image width, with plenty of empty plain wall above it and to its right. ` +
// `Absolutely no text, numbers, arrows, rods, labels or dimension lines anywhere in the image. ` 
 
// // category is a required second argument, e.g. "Bedroom", "Kitchen", "Living Room"
// const buildDescription = (componentJson, category) => {
//   const { layoutName, totalWidth: w, totalHeight: h, totalDepth: d, components } = componentJson;

//   const primaryMaterial = Array.from(new Set(components.map((c) => c.material)))[0];
//   const styledTone = pickTone(primaryMaterial);
//   const roomStyling = pickRoomStyling(category);

//   const { layoutDescription } = buildStructuralDescription(components, w, h);
//   const proportions = buildProportions(w, h, d);

//   return `A single ultra-luxury, bespoke ${layoutName.toLowerCase()}, ${w}cm wide, ${h}cm tall, ${d}cm deep, ` +
//     `crafted to a high-end designer standard. ` +
//     `PROPORTIONS (must be accurate): ${proportions} ` +
//     `STRUCTURE: ${layoutDescription}. Show exactly this many doors, shelves and compartments, no extras. ` +
//     `FINISH: ${styledTone}. Long slim brass bar handles, razor-precise seams, flawless factory-grade finish. ` +
//     `Warm integrated LED strip lighting along the interior edges and shelves, casting a soft golden glow. ` +
//     `CAMERA: slight three-quarter view of about 20 degrees from the left, so the front and the right side are both visible, ` +
//     `camera at mid-height, full piece in frame with floor and wall around it, no wide-angle distortion. ` +
//     `SETTING: ${roomStyling}. Keep the scene minimal and moody so the furniture is the clear subject. ` +
//     `COMPOSITION: place the piece centred and filling about 60% of the image width, with plenty of empty plain wall above it and to its right. ` +
//     `Absolutely no text, numbers, arrows, rods, labels or dimension lines anywhere in the image. ` +
//     `Style: premium architectural interior photography, soft cinematic natural light, rich colour depth, true-to-life realism, ` +
//     `real usable furniture photographed in context, never floating on a blank background. ` +
//     `Reminder: keep the width-to-height ratio at ${(w / h).toFixed(2)} and keep the counts of doors and shelves exact.`;
// };

// module.exports = { buildDescription };

// services/descriptionBuilder.js

// const PLURALS = {
//   shelf: 'shelves',
// };

// const pluralize = (word, count) => {
//   if (count === 1) return word;
//   return PLURALS[word] || `${word}s`;
// };

// const MATERIAL_TONES = {
//   Mahogany: ['deep espresso-brown wood with visible grain', 'rich walnut-toned matte finish', 'dark chocolate wood veneer with a soft sheen'],
//   MDF: ['warm natural oak-toned finish with a satin texture', 'matte taupe finish with black contrast accents', 'soft warm beige lacquer with bronze detailing'],
//   Plywood: ['natural light oak veneer with a satin finish', 'Scandinavian blonde wood tone with visible grain', 'honey-toned wood finish with a subtle sheen'],
//   Melamine: ['high-gloss white lacquer with gold trim accents', 'matte graphite finish with brushed metal handles', 'soft ivory lacquer with warm brass hardware'],
//   Glass: ['smoked tempered glass paired with a rich walnut frame', 'crystal-clear glass paired with a black metal frame', 'frosted glass panel framed in matte black metal'],
//   Formica: ['deep bronze-toned laminate with a glossy finish', 'warm cream laminate with a dark wood base', 'matte black laminate with brass trim'],
// };

// // Room context now keyed by furniture CATEGORY, not randomized across everything
// const ROOM_STYLING_BY_CATEGORY = {
//   Bedroom: [
//     'a calm, naturally lit bedroom with soft linen bedding visible nearby, light wood flooring, and a window letting in warm afternoon light',
//     'a serene bedroom corner with a woven rug underfoot, a small reading chair nearby, and soft daylight through sheer curtains',
//   ],
//   'Living Room': [
//     'a lived-in living room with a round dining or coffee table nearby, a woven pendant light overhead, and a potted plant in the corner',
//     'a cozy living space with a low sofa, a patterned area rug, and soft natural window light from one side',
//   ],
//   Storage: [
//     'a bright interior space with a herringbone wood floor, a small side table with a vase nearby, and an armchair just in frame',
//     'a minimal, airy room with exposed brick, soft daylight, and a side table styled with a single plant',
//   ],
//   Kitchen: [
//     'a warm, lived-in kitchen with natural stone or tile flooring, pendant lighting overhead, and soft daylight from a nearby window',
//     'a bright kitchen corner with open shelving nearby, a woven light fixture, and natural morning light',
//   ],
//   Office: [
//     'a calm home office with a wood desk nearby, a woven chair, and soft natural light from a large window',
//     'a quiet study space with a rug underfoot, warm daylight, and minimal styled decor on a nearby surface',
//   ],
// };

// const DEFAULT_ROOM_STYLING = [
//   'a bright, naturally lit interior space with light wood flooring and soft daylight from a nearby window',
// ];

// const pickTone = (material) => {
//   const options = MATERIAL_TONES[material] || ['a premium natural wood-toned finish'];
//   return options[Math.floor(Math.random() * options.length)];
// };

// const pickRoomStyling = (category) => {
//   const options = ROOM_STYLING_BY_CATEGORY[category] || DEFAULT_ROOM_STYLING;
//   return options[Math.floor(Math.random() * options.length)];
// };

// // Realistic styled objects to populate shelves/surfaces — the "lived-in" detail these references all share
// const STYLING_OBJECTS = [
//   'a few stacked hardcover books, a small ceramic vase, and a framed photo',
//   'neatly folded linens, a textured vase, and a small decorative bowl',
//   'a short stack of books, a pair of simple glasses, and a small plant in a pot',
//   'a ceramic vase, a woven basket, and a small stack of books',
// ];

// const pickStylingObjects = () => {
//   return STYLING_OBJECTS[Math.floor(Math.random() * STYLING_OBJECTS.length)];
// };

// const buildStructuralDescription = (components, totalWidth, totalHeight) => {
//   const doors = components.filter((c) => c.componentType === 'door');
//   const shelves = components.filter((c) => c.componentType === 'shelf');
//   const dividers = components.filter((c) => c.componentType === 'divider');
//   const drawers = components.filter((c) => c.componentType === 'drawer');
//   const carcassPieces = components.filter((c) => c.componentType === 'carcass');
//   const panels = components.filter((c) => c.componentType === 'panel');

//   const parts = [];
//   let hasGlassDoors = false;

//   if (carcassPieces.length > 0) {
//     parts.push('a solid, seamless carcass frame forming the main body');
//   }

//   if (doors.length > 0) {
//     hasGlassDoors = doors.some((d) => d.material === 'Glass');
//     const doorDescriptor = hasGlassDoors
//       ? 'glass-paneled doors framed in slim black metal, in the style of a steel-framed display cabinet'
//       : 'hinged doors';

//     if (doors.length === 1) {
//       parts.push(`a single full-height ${doorDescriptor.replace('doors', 'door')}`);
//     } else if (doors.length === 2) {
//       parts.push(`2 symmetrical ${doorDescriptor} mounted side by side`);
//     } else {
//       parts.push(`${doors.length} evenly spaced ${doorDescriptor} spanning the full width`);
//     }
//   }

//   if (shelves.length > 0) {
//     const totalShelfQty = shelves.reduce((sum, s) => sum + s.qty, 0);
//     parts.push(`${totalShelfQty} open ${pluralize('shelf', totalShelfQty)}, styled with ${pickStylingObjects()}`);
//   }

//   if (dividers.length > 0) {
//     const totalDividerQty = dividers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDividerQty + 1} distinct vertical compartments created by internal ${pluralize('divider', totalDividerQty)}`);
//   }

//   if (drawers.length > 0) {
//     const totalDrawerQty = drawers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDrawerQty} pull-out ${pluralize('drawer', totalDrawerQty)} at the base`);
//   }

//   if (panels.length > 0 && carcassPieces.length === 0) {
//     parts.push(`${panels.length} flat structural ${pluralize('panel', panels.length)} forming the visible surfaces`);
//   }

//   const aspectRatio = totalWidth / totalHeight;
//   let proportionDescriptor;
//   if (aspectRatio > 1.8) {
//     proportionDescriptor = 'an expansive, wide horizontal silhouette';
//   } else if (aspectRatio < 0.8) {
//     proportionDescriptor = 'a tall, narrow vertical silhouette';
//   } else {
//     proportionDescriptor = 'a balanced, proportional silhouette';
//   }

//   const layoutDescription = parts.length > 0 ? parts.join(', ') : 'a clean, minimalist structural design';

//   return { layoutDescription, proportionDescriptor };
// };

// // category is now a required second argument — e.g. "Bedroom", "Kitchen", "Living Room"
// const buildDescription = (componentJson, category) => {
//   const { layoutName, totalWidth, totalHeight, totalDepth, components } = componentJson;

//   const materialsUsed = new Set(components.map((c) => c.material));
//   const primaryMaterial = Array.from(materialsUsed)[0];
//   const styledTone = pickTone(primaryMaterial);
//   const roomStyling = pickRoomStyling(category);

//   const { layoutDescription, proportionDescriptor } = buildStructuralDescription(components, totalWidth, totalHeight);

//   return `A well-crafted, professionally made ${layoutName.toLowerCase()} with ${proportionDescriptor}, exactly ${totalWidth}cm wide, ${totalHeight}cm tall, and ${totalDepth}cm deep. ` +
//     `The structure clearly shows: ${layoutDescription}. ` +
//     `Finished in ${styledTone}. ` +
//     `Simple, understated hardware — slim metal handles or minimal pulls in black or brushed metal. ` +
//     `Photographed at a natural three-quarter angle showing both the front and side of the piece, inside ${roomStyling}. ` +
//     `Shot in the style of a realistic interior design lookbook — soft natural daylight, true-to-life colors, ` +
//     `a lived-in and inviting feel rather than a sterile studio shot. The piece should look like real, usable furniture ` +
//     `someone would actually have in their home, photographed in context, not floating on a blank background.`;
// };

// module.exports = { buildDescription };

// services/descriptionBuilder.js

// const PLURALS = {
//   shelf: 'shelves',
// };

// const pluralize = (word, count) => {
//   if (count === 1) return word;
//   return PLURALS[word] || `${word}s`;
// };

// const MATERIAL_TONES = {
//   Mahogany: ['deep espresso-brown wood with rich visible grain and a polished sheen', 'dark walnut-toned wood with a glossy lacquered finish', 'dark chocolate wood veneer with gold-veined inlay accents'],
//   MDF: ['glossy two-tone lacquer — warm beige paired with dark charcoal — with brushed gold trim', 'high-gloss off-white lacquer with bronze edge detailing', 'matte graphite finish with polished brass accents'],
//   Plywood: ['natural light oak veneer with a satin finish and subtle gold trim', 'Scandinavian blonde wood tone with a warm lacquered sheen', 'honey-toned wood finish with brushed metal inlay'],
//   Melamine: ['high-gloss white lacquer with brushed gold trim and integrated LED edging', 'matte graphite finish with polished chrome accents', 'soft ivory lacquer with warm brass hardware'],
//   Glass: ['smoked tempered glass framed in brushed gold metal', 'crystal-clear glass paired with a dark walnut and brass frame', 'bronze-tinted glass framed in matte black metal'],
//   Formica: ['deep bronze-toned laminate with a mirror-glossy finish', 'warm cream laminate with dark wood and gold trim', 'matte black laminate with polished brass edging'],
// };

// // One styling profile per furniture category — matched to real luxury interior references,
// // each with its own strong visual identity, not interchangeable with the others.
// const STYLE_PROFILES = {
//   Bedroom: {
//     hardware: ['sleek elongated vertical bar handles in brushed gold, running nearly the full height of the door', 'slim vertical bar handles in matte black with brass tips', 'fully integrated recessed handles with a continuous LED-lit groove instead of visible hardware'],
//     lighting: 'extensive warm gold LED strip lighting tracing every panel edge and interior shelf, creating a dramatic glowing outline across the entire piece, paired with soft recessed ceiling downlights',
//     roomContext: [
//       'an opulent modern bedroom with a plush neutral-toned bed, a thick designer area rug, and a backlit mirror nook built into the wardrobe itself',
//       'a dramatic luxury bedroom with layered warm lighting, a tufted bench seat at the foot of the bed, and polished marble-look flooring reflecting the glow',
//       'a high-end bedroom suite with a dressing nook, a small upholstered vanity stool, and warm ambient lighting spilling across a glossy floor',
//     ],
//     mood: 'dramatic, opulent, and architectural — exactly the standard of a luxury real estate showcase or a high-end custom wardrobe brand\'s hero shot, with rich layered gold lighting throughout',
//   },
//   'Living Room': {
//     hardware: ['sculptural integrated handles with a brushed gold or chrome inlay', 'fully recessed finger-pull edges lit with a thin LED line'],
//     lighting: 'warm layered ambient lighting with a glowing LED strip along the base and edges, reflected softly on a polished floor',
//     roomContext: [
//       'an opulent living room with a sculptural pendant light overhead, a plush area rug, and soft gold accent lighting along the walls',
//       'a dramatic contemporary lounge with marble-look flooring, warm layered lighting, and curated decor objects styled nearby',
//       'a high-end media lounge with ambient evening lighting, a low designer sofa, and reflective polished surfaces throughout',
//     ],
//     mood: 'polished, dramatic, and high-end — the kind of piece photographed for a luxury furniture brand\'s flagship collection',
//   },
//   Storage: {
//     hardware: ['slim black metal door frames in a glazed display-cabinet style', 'integrated brass-lined edges with no visible external hardware'],
//     lighting: 'strong warm LED backlighting built directly into every shelf cavity, making each compartment glow from within, with additional ambient lighting in the surrounding space',
//     roomContext: [
//       'a striking modern interior with a bold geometric shelf arrangement, each compartment individually backlit, curated with books, ceramics, and decor objects',
//       'a dramatic home library corner with warm glowing shelving, a reading chair nearby, and polished dark flooring',
//       'an architecturally bold room with sculptural shelving silhouettes, rich warm backlighting, and tastefully curated objects filling each lit compartment',
//     ],
//     mood: 'bold, sculptural, and dramatic — every shelf individually backlit like a luxury retail display or a high-end architectural feature wall',
//   },
//   Kitchen: {
//     hardware: ['slim brushed-gold bar handles', 'fully integrated finger-pull edges lined with a warm LED strip'],
//     lighting: 'bright gold-toned LED strips built into every cabinet edge and under each upper cabinet, paired with warm pendant lighting and reflective polished stone surfaces',
//     roomContext: [
//       'a opulent modern kitchen with a polished marble countertop and island, warm gold under-cabinet lighting, and a tiled or marble floor reflecting the glow',
//       'a high-end kitchen with a coffered gold-trimmed ceiling, layered warm lighting, and premium countertop styling with fresh produce and ceramics',
//       'a dramatic luxury kitchen with two-tone cabinetry, warm ambient and under-cabinet lighting, and a glossy marble backsplash',
//     ],
//     mood: 'bright, opulent, and polished — the standard of a high-end kitchen showroom or luxury home renovation showcase, with gold-trimmed lighting throughout',
//   },
//   Office: {
//     hardware: ['sculptural brushed-gold edge trim along the desk profile', 'integrated brass inlay lines along every seam, no visible external hardware'],
//     lighting: 'dramatic warm ambient lighting with a glowing LED strip beneath the desk silhouette and along any attached shelving, set against a moodier, low-lit backdrop',
//     roomContext: [
//       'a dramatic executive office with a sculptural curved desk silhouette, a backlit shelf wall behind it, and deep ambient lighting throughout',
//       'a high-end office with dark wood paneling, warm gold accent lighting, and a leather executive chair nearby',
//       'a moody, upscale workspace with polished dark flooring, warm layered lighting, and a floor-to-ceiling backlit shelving wall',
//     ],
//     mood: 'bold, executive, and dramatic — the standard of a CEO office or a high-end furniture brand\'s flagship desk campaign, with sculptural form and rich ambient gold lighting',
//   },
// };

// const DEFAULT_PROFILE = {
//   hardware: ['brushed gold bar handles'],
//   lighting: 'warm integrated LED edge lighting throughout',
//   roomContext: ['a dramatic, opulent interior space with polished flooring and warm ambient lighting'],
//   mood: 'dramatic, luxurious, and premium',
// };

// const STYLING_OBJECTS = [
//   'a few stacked hardcover books, a small ceramic vase, and a framed photo',
//   'neatly folded linens, a textured vase, and a small decorative bowl',
//   'a curated row of books, a pair of sculptural objects, and a small potted plant',
//   'a ceramic vase, a woven basket, and a small stack of designer books',
// ];

// const pickFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
// const pickTone = (material) => pickFrom(MATERIAL_TONES[material] || ['a premium gold-accented finish']);
// const getProfile = (category) => STYLE_PROFILES[category] || DEFAULT_PROFILE;

// const buildStructuralDescription = (components, totalWidth, totalHeight) => {
//   const doors = components.filter((c) => c.componentType === 'door');
//   const shelves = components.filter((c) => c.componentType === 'shelf');
//   const dividers = components.filter((c) => c.componentType === 'divider');
//   const drawers = components.filter((c) => c.componentType === 'drawer');
//   const carcassPieces = components.filter((c) => c.componentType === 'carcass');
//   const panels = components.filter((c) => c.componentType === 'panel');

//   const parts = [];

//   if (carcassPieces.length > 0) {
//     parts.push('a solid, seamless carcass frame forming the main body');
//   }

//   if (doors.length > 0) {
//     const hasGlassDoors = doors.some((d) => d.material === 'Glass');
//     const doorWord = hasGlassDoors ? 'glass-paneled doors framed in brushed gold metal' : 'doors';

//     if (doors.length === 1) {
//       parts.push(`a single full-height ${doorWord.replace('doors', 'door')}`);
//     } else if (doors.length === 2) {
//       parts.push(`2 symmetrical ${doorWord} mounted side by side`);
//     } else {
//       parts.push(`${doors.length} evenly spaced ${doorWord} spanning the full width`);
//     }
//   }

//   if (shelves.length > 0) {
//     const totalShelfQty = shelves.reduce((sum, s) => sum + s.qty, 0);
//     parts.push(`${totalShelfQty} individually backlit open ${pluralize('shelf', totalShelfQty)}, styled with ${pickFrom(STYLING_OBJECTS)}`);
//   }

//   if (dividers.length > 0) {
//     const totalDividerQty = dividers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDividerQty + 1} distinct vertical compartments created by internal ${pluralize('divider', totalDividerQty)}`);
//   }

//   if (drawers.length > 0) {
//     const totalDrawerQty = drawers.reduce((sum, d) => sum + d.qty, 0);
//     parts.push(`${totalDrawerQty} pull-out ${pluralize('drawer', totalDrawerQty)} at the base with brushed gold trim`);
//   }

//   if (panels.length > 0 && carcassPieces.length === 0) {
//     parts.push(`${panels.length} flat structural ${pluralize('panel', panels.length)} forming the visible surfaces`);
//   }

//   const aspectRatio = totalWidth / totalHeight;
//   let proportionDescriptor;
//   if (aspectRatio > 1.8) {
//     proportionDescriptor = 'an expansive, wide horizontal silhouette';
//   } else if (aspectRatio < 0.8) {
//     proportionDescriptor = 'a tall, narrow vertical silhouette';
//   } else {
//     proportionDescriptor = 'a balanced, proportional silhouette';
//   }

//   const layoutDescription = parts.length > 0 ? parts.join(', ') : 'a clean, sculptural structural design';

//   return { layoutDescription, proportionDescriptor };
// };

// // category comes from FurnitureType.category — "Bedroom", "Kitchen", etc.
// const buildDescription = (componentJson, category) => {
//   const { layoutName, totalWidth, totalHeight, totalDepth, components } = componentJson;

//   const materialsUsed = new Set(components.map((c) => c.material));
//   const primaryMaterial = Array.from(materialsUsed)[0];
//   const styledTone = pickTone(primaryMaterial);

//   const profile = getProfile(category);
//   const hardware = pickFrom(profile.hardware);
//   const roomContext = pickFrom(profile.roomContext);

//   const { layoutDescription, proportionDescriptor } = buildStructuralDescription(components, totalWidth, totalHeight);

//    return `A ${layoutName.toLowerCase()} with ${proportionDescriptor}, ${totalWidth}cm wide, ${totalHeight}cm tall and ${totalDepth}cm deep. ` +
//     `It contains exactly: ${layoutDescription}. ` +
//     `Do not add any extra doors, drawers, shelves, handles or compartments beyond these. ` +
//     `No text, labels, watermarks, dimension lines or people anywhere in the image. ` +
//     `Finished in ${styledTone}, with ${hardware}. ` +
//     `Lighting: ${profile.lighting}. ` +
//     `Photographed at a natural three-quarter angle showing the front and one side of the piece, inside ${roomContext}. ` +
//     `Mood: ${profile.mood}. ` +
//     `Sharp, realistic, professionally photographed, with clean, precisely aligned seams.`;
// };

// module.exports = { buildDescription };

const PLURALS = {
  shelf: 'shelves',
};
 
const pluralize = (word, count) => {
  if (count === 1) return word;
  return PLURALS[word] || `${word}s`;
};
 
const MATERIAL_TONES = {
  Mahogany: ['deep espresso-brown wood with rich visible grain and a polished sheen', 'dark walnut-toned wood with a glossy lacquered finish', 'dark chocolate wood veneer with gold-veined inlay accents'],
  MDF: ['glossy two-tone lacquer — warm beige paired with dark charcoal — with brushed gold trim', 'high-gloss off-white lacquer with bronze edge detailing', 'matte graphite finish with polished brass accents'],
  Plywood: ['natural light oak veneer with a satin finish and subtle gold trim', 'Scandinavian blonde wood tone with a warm lacquered sheen', 'honey-toned wood finish with brushed metal inlay'],
  Melamine: ['high-gloss white lacquer with brushed gold trim and integrated LED edging', 'matte graphite finish with polished chrome accents', 'soft ivory lacquer with warm brass hardware'],
  Glass: ['smoked tempered glass framed in brushed gold metal', 'crystal-clear glass paired with a dark walnut and brass frame', 'bronze-tinted glass framed in matte black metal'],
  Formica: ['deep bronze-toned laminate with a mirror-glossy finish', 'warm cream laminate with dark wood and gold trim', 'matte black laminate with polished brass edging'],
};
 
// Styling layer: one profile per furniture CATEGORY (lighting, hardware, room, mood).
const STYLE_PROFILES = {
  Bedroom: {
    hardware: ['sleek elongated vertical bar handles in brushed gold, running nearly the full height of the door', 'slim vertical bar handles in matte black with brass tips', 'fully integrated recessed handles with a continuous LED-lit groove instead of visible hardware'],
    lighting: 'extensive warm gold LED strip lighting tracing every panel edge and interior shelf, creating a dramatic glowing outline across the entire piece, paired with soft recessed ceiling downlights',
    roomContext: [
      'an opulent modern bedroom with a plush neutral-toned bed, a thick designer area rug, and a backlit mirror nook built into the wardrobe itself',
      'a dramatic luxury bedroom with layered warm lighting, a tufted bench seat at the foot of the bed, and polished marble-look flooring reflecting the glow',
      'a high-end bedroom suite with a dressing nook, a small upholstered vanity stool, and warm ambient lighting spilling across a glossy floor',
    ],
    mood: 'dramatic, opulent, and architectural — exactly the standard of a luxury real estate showcase or a high-end custom wardrobe brand\'s hero shot, with rich layered gold lighting throughout',
  },
  'Living Room': {
    hardware: ['sculptural integrated handles with a brushed gold or chrome inlay', 'fully recessed finger-pull edges lit with a thin LED line'],
    lighting: 'warm layered ambient lighting with a glowing LED strip along the base and edges, reflected softly on a polished floor',
    roomContext: [
      'an opulent living room with a sculptural pendant light overhead, a plush area rug, and soft gold accent lighting along the walls',
      'a dramatic contemporary lounge with marble-look flooring, warm layered lighting, and curated decor objects styled nearby',
      'a high-end media lounge with ambient evening lighting, a low designer sofa, and reflective polished surfaces throughout',
    ],
    mood: 'polished, dramatic, and high-end — the kind of piece photographed for a luxury furniture brand\'s flagship collection',
  },
  Storage: {
    hardware: ['slim black metal door frames in a glazed display-cabinet style', 'integrated brass-lined edges with no visible external hardware'],
    lighting: 'strong warm LED backlighting built directly into every shelf cavity, making each compartment glow from within, with additional ambient lighting in the surrounding space',
    roomContext: [
      'a striking modern interior with a bold geometric shelf arrangement, each compartment individually backlit, curated with books, ceramics, and decor objects',
      'a dramatic home library corner with warm glowing shelving, a reading chair nearby, and polished dark flooring',
      'an architecturally bold room with sculptural shelving silhouettes, rich warm backlighting, and tastefully curated objects filling each lit compartment',
    ],
    mood: 'bold, sculptural, and dramatic — every shelf individually backlit like a luxury retail display or a high-end architectural feature wall',
  },
  Kitchen: {
    hardware: ['slim brushed-gold bar handles', 'fully integrated finger-pull edges lined with a warm LED strip'],
    lighting: 'bright gold-toned LED strips built into every cabinet edge and under each upper cabinet, paired with warm pendant lighting and reflective polished stone surfaces',
    roomContext: [
      'an opulent modern kitchen with a polished marble countertop and island, warm gold under-cabinet lighting, and a tiled or marble floor reflecting the glow',
      'a high-end kitchen with a coffered gold-trimmed ceiling, layered warm lighting, and premium countertop styling with fresh produce and ceramics',
      'a dramatic luxury kitchen with two-tone cabinetry, warm ambient and under-cabinet lighting, and a glossy marble backsplash',
    ],
    mood: 'bright, opulent, and polished — the standard of a high-end kitchen showroom or luxury home renovation showcase, with gold-trimmed lighting throughout',
  },
  Office: {
    hardware: ['sculptural brushed-gold edge trim along the desk profile', 'integrated brass inlay lines along every seam, no visible external hardware'],
    lighting: 'dramatic warm ambient lighting with a glowing LED strip beneath the desk silhouette and along any attached shelving, set against a moodier, low-lit backdrop',
    roomContext: [
      'a dramatic executive office with a sculptural curved desk silhouette, a backlit shelf wall behind it, and deep ambient lighting throughout',
      'a high-end office with dark wood paneling, warm gold accent lighting, and a leather executive chair nearby',
      'a moody, upscale workspace with polished dark flooring, warm layered lighting, and a floor-to-ceiling backlit shelving wall',
    ],
    mood: 'bold, executive, and dramatic — the standard of a CEO office or a high-end furniture brand\'s flagship desk campaign, with sculptural form and rich ambient gold lighting',
  },
};
 
const DEFAULT_PROFILE = {
  hardware: ['brushed gold bar handles'],
  lighting: 'warm integrated LED edge lighting throughout',
  roomContext: ['a dramatic, opulent interior space with polished flooring and warm ambient lighting'],
  mood: 'dramatic, luxurious, and premium',
};
 
// Type layer: one rule set per furniture TYPE NAME (identity, camera, construction detail).
// This is what separates a Wardrobe from a Full Wall Wardrobe even though both are "Bedroom".
const TYPE_RULES = {
  Wardrobe: {
    identity: 'a freestanding bespoke wardrobe cabinet that keeps its own individual silhouette, shown complete from plinth to top and NOT extended across the wall',
    camera: 'a straight-on, very slightly angled view at standing eye height, with space visible on both sides of the piece',
    detail: 'Consistent panel gaps, a recessed plinth base, door handles all seated at one uniform height',
  },
  'Full Wall Wardrobe': {
    identity: 'a floor-to-ceiling fitted wardrobe that reads as an integrated architectural installation spanning the whole wall, not a freestanding cupboard',
    camera: 'a near front-on view at standing eye height that shows the entire wall installation and its relationship to the room',
    detail: 'Full-height doors aligned precisely, one continuous plinth, no visible gap at the ceiling, module widths distributed proportionally',
  },
  'TV Console': {
    identity: 'a low, horizontal media console or entertainment unit with balanced compartments; do not add a television',
    camera: 'a slightly angled front view at seated eye height that shows the top surface, the front, and the base clearly',
    detail: 'A credible base (recessed plinth, slim legs, or wall-mounted with visible clearance beneath), accurately aligned doors and drawer fronts, no floating components',
  },
  Bookshelf: {
    identity: 'a structurally credible bookshelf with carefully proportioned shelves and clean vertical supports',
    camera: 'a straight-on view at standing eye height with the complete unit, including base and top, inside the frame',
    detail: 'Shelf thickness and spans that look able to carry books, no unsupported long shelves or impossible cantilevers, realistic book proportions with varied spine colours',
  },
  'Kitchen Cabinet': {
    identity: 'custom-fitted kitchen cabinetry showing exactly the units described, not an invented full kitchen beyond them',
    camera: 'a slightly angled front view at standing eye height that shows the doors, drawers and worktop together',
    detail: 'Practical worktop height, realistic cabinet depth, consistent door and drawer alignment, a stone worktop with real thickness and a refined edge',
  },
  'Office Desk': {
    identity: 'a premium, ergonomic office desk with a stable, physically plausible base',
    camera: 'a three-quarter view from slightly above desk height that clearly shows the desktop surface, the leg or pedestal structure, and any storage',
    detail: 'A tabletop with believable thickness and a refined edge, a base that visibly supports the load, any chair kept secondary to the desk',
  },
};
 
const DEFAULT_TYPE_RULES = {
  identity: 'a premium bespoke furniture piece',
  camera: 'a natural three-quarter view at standing eye height showing the front and one side of the piece',
  detail: 'Consistent panel gaps and a credible base or support structure',
};
 
const REALISM =
  'Materials behave like the real thing: wood grain at a believable scale running along each panel, lacquer softly reflective rather than flat or plastic, metal with subtle highlights, glass with true transparency and visible depth. Uniform panel thickness, even door and drawer gaps, handles correctly seated, every component physically buildable.';
 
const STYLING_OBJECTS = [
  'a few stacked hardcover books, a small ceramic vase, and a framed photo',
  'neatly folded linens, a textured vase, and a small decorative bowl',
  'a curated row of books, a pair of sculptural objects, and a small potted plant',
  'a ceramic vase, a woven basket, and a small stack of designer books',
];
 
const pickFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pickTone = (material) => pickFrom(MATERIAL_TONES[material] || ['a premium gold-accented finish']);
const getProfile = (category) => STYLE_PROFILES[category] || DEFAULT_PROFILE;
const getTypeRules = (typeName) => TYPE_RULES[typeName] || DEFAULT_TYPE_RULES;
 
const buildStructuralDescription = (components, totalWidth, totalHeight) => {
  const doors = components.filter((c) => c.componentType === 'door');
  const shelves = components.filter((c) => c.componentType === 'shelf');
  const dividers = components.filter((c) => c.componentType === 'divider');
  const drawers = components.filter((c) => c.componentType === 'drawer');
  const carcassPieces = components.filter((c) => c.componentType === 'carcass');
  const panels = components.filter((c) => c.componentType === 'panel');
 
  const doorCount = doors.reduce((sum, d) => sum + (d.qty || 1), 0);
  const hasDoors = doorCount > 0;
  const hasGlassDoors = doors.some((d) => d.material === 'Glass');
  // Solid doors hide whatever is behind them; glass doors show it.
  const interiorHidden = hasDoors && !hasGlassDoors;
 
  const parts = [];
 
  if (carcassPieces.length > 0) {
    parts.push('a solid, seamless carcass frame forming the main body');
  }
 
  if (hasDoors) {
    const doorWord = hasGlassDoors ? 'glass-paneled doors framed in brushed gold metal' : 'doors';
 
    if (doorCount === 1) {
      parts.push(`a single full-height ${doorWord.replace('doors', 'door')}`);
    } else if (doorCount === 2) {
      parts.push(`2 symmetrical ${doorWord} mounted side by side`);
    } else {
      parts.push(`${doorCount} evenly spaced ${doorWord} spanning the full width`);
    }
  }
 
  if (shelves.length > 0) {
    const totalShelfQty = shelves.reduce((sum, s) => sum + s.qty, 0);
    const shelfWord = pluralize('shelf', totalShelfQty);
    if (interiorHidden) {
      parts.push(`${totalShelfQty} internal ${shelfWord} behind the doors (not visible from outside)`);
    } else if (hasGlassDoors) {
      parts.push(`${totalShelfQty} ${shelfWord} visible through the glass doors, softly lit from within`);
    } else {
      parts.push(`${totalShelfQty} open ${shelfWord} with warm backlighting, styled with ${pickFrom(STYLING_OBJECTS)}`);
    }
  }
 
  if (dividers.length > 0) {
    const totalDividerQty = dividers.reduce((sum, d) => sum + d.qty, 0);
    const dividerWord = pluralize('divider', totalDividerQty);
    if (interiorHidden) {
      parts.push(`${totalDividerQty + 1} internal compartments behind the doors, separated by ${dividerWord}`);
    } else {
      parts.push(`${totalDividerQty + 1} distinct vertical compartments created by internal ${dividerWord}`);
    }
  }
 
  if (drawers.length > 0) {
    const totalDrawerQty = drawers.reduce((sum, d) => sum + d.qty, 0);
    parts.push(`${totalDrawerQty} pull-out ${pluralize('drawer', totalDrawerQty)} with fronts matching the cabinet finish`);
  }
 
  if (panels.length > 0 && carcassPieces.length === 0) {
    parts.push(`${panels.length} flat structural ${pluralize('panel', panels.length)} forming the visible surfaces`);
  }
 
  const aspectRatio = totalWidth / totalHeight;
  let proportionDescriptor;
  if (aspectRatio > 1.8) {
    proportionDescriptor = 'an expansive, wide horizontal silhouette';
  } else if (aspectRatio < 0.8) {
    proportionDescriptor = 'a tall, narrow vertical silhouette';
  } else {
    proportionDescriptor = 'a balanced, proportional silhouette';
  }
 
  const layoutDescription = parts.length > 0 ? parts.join(', ') : 'a clean, sculptural structural design';
 
  const hasHandles = hasDoors || drawers.length > 0;
 
  return { layoutDescription, proportionDescriptor, hasHandles };
};
 
// category = FurnitureType.category ("Bedroom", "Kitchen", ...)
// furnitureTypeName = FurnitureType.name ("Wardrobe", "Full Wall Wardrobe", ...) — optional 3rd arg
const buildDescription = (componentJson, category, furnitureTypeName) => {
  const { layoutName, totalWidth, totalHeight, totalDepth, components } = componentJson;
 
  const materialsUsed = new Set(components.map((c) => c.material));
  const primaryMaterial = Array.from(materialsUsed)[0];
  const styledTone = pickTone(primaryMaterial);
 
  const profile = getProfile(category);
  const rules = getTypeRules(furnitureTypeName);
  const hardware = pickFrom(profile.hardware);
  const roomContext = pickFrom(profile.roomContext);
 
  const { layoutDescription, proportionDescriptor, hasHandles } = buildStructuralDescription(components, totalWidth, totalHeight);
  const hardwareClause = hasHandles ? `, with ${hardware}` : '';
 
  return (
    `Subject: ${rules.identity}. ` +
    `Layout: ${layoutName.toLowerCase()} with ${proportionDescriptor}, ${totalWidth}cm wide, ${totalHeight}cm tall and ${totalDepth}cm deep. ` +
    `It contains exactly: ${layoutDescription}. ` +
    `Do not add any extra doors, drawers, shelves, handles or compartments beyond these. ` +
    `Finish: ${styledTone}${hardwareClause}. ${rules.detail}. ` +
    `Lighting: ${profile.lighting}. ` +
    `Setting: ${roomContext}, kept secondary so the furniture stays the clear focal point and fills most of the frame. ` +
    `Camera: ${rules.camera}, 35mm lens, vertical lines kept straight, no fisheye distortion, the entire piece inside the frame. ` +
    `Mood: ${profile.mood}. ` +
    `${REALISM} ` +
    `No text, labels, watermarks, dimension lines, collage or people anywhere in the image. ` +
    `Photorealistic, high-end architectural photography, crisp edges and precisely aligned seams.`
  );
};
 
module.exports = { buildDescription };
 