// services/editPromptBuilder.js

const buildEditPrompt = (currentComponentJson, roomDimensions, furnitureType, instruction, recentEdits) => {
  // recentEdits = array of past instruction strings, most recent last
  const recentEditsText = recentEdits.length
    ? `Recent edits already applied (do not undo these): ${recentEdits.join('; ')}`
    : 'No prior edits on this design.';

  return `
You are editing an existing furniture design. Modify ONLY what the instruction below asks for — keep every other field exactly as it currently is.

CURRENT DESIGN JSON:
${JSON.stringify(currentComponentJson)}

ROOM CONSTRAINTS:
Width: ${roomDimensions.roomWidth}cm, Height: ${roomDimensions.roomHeight}cm, Depth: ${roomDimensions.roomDepth}cm

FURNITURE TYPE: ${furnitureType.name}
Valid materials: ${furnitureType.validMaterials.join(', ')}

${recentEditsText}

EDIT INSTRUCTION: ${instruction}

Return the FULL updated design as valid JSON matching the same 17-field structure used for generation. Do not add commentary — JSON only.
  `.trim();
};

module.exports = { buildEditPrompt };