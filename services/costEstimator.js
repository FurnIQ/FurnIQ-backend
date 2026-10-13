const calculateCostEstimate = (materialBreakdown, pricingInputs) => {
  const { materialPrices, labourCost, deliveryCost, overheadPercent, profitMarginPercent } = pricingInputs;

  let materialCost = 0;
  for (const [material, data] of Object.entries(materialBreakdown)) {
    const pricePerBoard = materialPrices[material];
    if (pricePerBoard == null) {
      throw new Error(`No price provided for material: ${material}`);
    }
    materialCost += data.boardsNeeded * pricePerBoard;
  }

  const overhead = materialCost * (overheadPercent / 100);
  const subtotal = materialCost + labourCost + deliveryCost + overhead;
  const profitAmount = subtotal * (profitMarginPercent / 100);
  const grandTotal = subtotal + profitAmount;

  // round ONLY here, at the very end, on every output field — never mid-calculation
  return {
    materialCost: Math.round(materialCost),
    labourCost: Math.round(labourCost),
    deliveryCost: Math.round(deliveryCost),
    overhead: Math.round(overhead),
    subtotal: Math.round(subtotal),
    profitMarginPercent,
    profitAmount: Math.round(profitAmount),
    grandTotal: Math.round(grandTotal),
  };
};

module.exports = { calculateCostEstimate };