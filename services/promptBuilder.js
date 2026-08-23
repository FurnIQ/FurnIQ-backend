const buildDesignPrompt = (project, furnitureType) => {
  const { furnitureType: type, material, roomWidth, roomHeight, roomDepth } = project;
  const { minWidth, maxWidth, minHeight, maxHeight, minDepth, maxDepth } = furnitureType;

  return `
You are a furniture design engine. You output ONLY valid JSON matching the exact structure below. Never include explanations, markdown formatting, or text outside the JSON object.

Design a ${type} for a room with these dimensions:
- Room width: ${roomWidth}cm
- Room height: ${roomHeight}cm
- Room depth: ${roomDepth}cm

The design's total dimensions must fit within these room dimensions.

Use only this material: ${material}

Component dimensions must fall within these realistic ranges for this furniture type:
- Width: ${minWidth}cm to ${maxWidth}cm
- Height: ${minHeight}cm to ${maxHeight}cm
- Depth: ${minDepth}cm to ${maxDepth}cm

Rules you must follow strictly:
1. All numeric values must be positive — never zero or negative
2. rotationY must be exactly one of: 0, 90, -90, 180
3. componentType must be one of the valid furniture component types (e.g. carcass, shelf, panel, door, drawer, top_panel, bottom_panel, divider)
4. Every component's position (positionX, positionY, positionZ) must place it within the room's boundaries
5. The sum of component dimensions must correctly add up to the total design dimensions
6. Components must not overlap in physical space — for example, a door's height plus its vertical position (positionY) must not exceed where the top panel begins, and must not go below where the base panel ends
7. Door and drawer components must sit BETWEEN the base panel and top panel vertically, never spanning across them

Return your response in exactly this JSON structure:
{
  "layoutName": "string — e.g. Full Wardrobe",
  "totalWidth": number,
  "totalHeight": number,
  "totalDepth": number,
  "components": [
    {
      "id": "string — unique identifier for this component",
      "name": "string — e.g. Left Side Panel",
      "width": number,
      "height": number,
      "depth": number,
      "qty": number,
      "material": "${material}",
      "positionX": number,
      "positionY": number,
      "positionZ": number,
      "rotationY": 0,
      "componentType": "string"
    }
  ]
}

Return only the JSON object. No explanation, no markdown code fences, no additional text.
`.trim();
};

module.exports = { buildDesignPrompt };