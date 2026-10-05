// // services/editPromptBuilder.js

// const buildEditPrompt = (currentComponentJson, roomDimensions, furnitureType, instruction, recentEdits) => {
//   // recentEdits = array of past instruction strings, most recent last
//   const recentEditsText = recentEdits.length
//     ? `Recent edits already applied (do not undo these): ${recentEdits.join('; ')}`
//     : 'No prior edits on this design.';

//   return `
// You are editing an existing furniture design. Modify ONLY what the instruction below asks for — keep every other field exactly as it currently is.

// CURRENT DESIGN JSON:
// ${JSON.stringify(currentComponentJson)}

// ROOM CONSTRAINTS:
// Width: ${roomDimensions.roomWidth}cm, Height: ${roomDimensions.roomHeight}cm, Depth: ${roomDimensions.roomDepth}cm

// FURNITURE TYPE: ${furnitureType.name}
// Valid materials: ${furnitureType.validMaterials.join(', ')}

// ${recentEditsText}

// EDIT INSTRUCTION: ${instruction}

// Return the FULL updated design as valid JSON matching the same 17-field structure used for generation. Do not add commentary — JSON only.
//   `.trim();
// };

// module.exports = { buildEditPrompt };

// services/editPromptBuilder.js

const buildEditPrompt = (currentComponentJson, roomDimensions, furnitureType, instruction, recentEdits) => {
  const recentEditsText = recentEdits.length
    ? `Recent edits already applied (do not undo these): ${recentEdits.join('; ')}`
    : 'No prior edits on this design.';

  return `
You are a precise JSON editing tool, not a creative designer. Your ONLY job is to apply one small, targeted change to an existing design and return the result. You must NOT redesign, reimagine, or improve anything beyond what is explicitly instructed.

STRICT RULES — violating any of these is a failure:
1. Copy every field, every component, and every value from CURRENT DESIGN JSON exactly as-is, UNLESS it is directly and specifically targeted by the EDIT INSTRUCTION below.
2. Do NOT change positions, dimensions, rotations, componentType, qty, or material of any component that the instruction does not explicitly mention.
3. Do NOT add new components, remove components, or change the total number of components unless the instruction explicitly asks for an addition or removal.
4. Do NOT change layoutName, totalWidth, totalHeight, or totalDepth unless the instruction explicitly asks for a resize.
5. If the instruction says to change a material, change ONLY the material field on the relevant component(s) — leave every other field on that component untouched.
6. If the instruction says to add or remove a component, add or remove ONLY that component — leave every other existing component completely unchanged.

EXAMPLE OF CORRECT BEHAVIOR:
Instruction: "change the material to walnut"
Correct: every component's "material" field becomes walnut-appropriate; every id, position, dimension, and componentType stays byte-for-byte identical to the input.
Incorrect: changing shelf counts, moving components, resizing the piece, or altering anything not related to material.

CURRENT DESIGN JSON (copy this exactly except for the targeted change):
${JSON.stringify(currentComponentJson)}

ROOM CONSTRAINTS:
Width: ${roomDimensions.roomWidth}cm, Height: ${roomDimensions.roomHeight}cm, Depth: ${roomDimensions.roomDepth}cm

FURNITURE TYPE: ${furnitureType.name}
Valid materials: ${furnitureType.validMaterials.join(', ')}

${recentEditsText}

EDIT INSTRUCTION: ${instruction}

Return the FULL design as valid JSON matching the same 17-field structure. Every field not targeted by the instruction must be identical to CURRENT DESIGN JSON. Do not add commentary — JSON only.
  `.trim();
};

module.exports = { buildEditPrompt };