const { BOARD_SIZES } = require('../config/boardSizes');

const WASTE_FACTOR = 2.20; // 25% waste allowance

const calculateMaterials = (componentJson) => {
  // group components by material
  const groups = {};
  for (const component of componentJson.components) {
    const material = component.material;
    if (!groups[material]) groups[material] = [];
    groups[material].push(component);
  }

  const breakdown = {};

  for (const [material, components] of Object.entries(groups)) {
    const boardSize = BOARD_SIZES[material];
    if (!boardSize) {
      throw new Error(`No board size configured for material: ${material}`);
    }

    const totalArea = components.reduce((sum, c) => sum + (c.width * c.height * c.qty), 0);
    const boardArea = boardSize.width * boardSize.length;
    const rawBoards = totalArea / boardArea;
    const boardsNeeded = Math.ceil(rawBoards * WASTE_FACTOR);

    breakdown[material] = { boardsNeeded, totalArea };
  }

  return breakdown;
};

module.exports = { calculateMaterials };