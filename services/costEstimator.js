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

  return {
    materialCost,
    labourCost,
    deliveryCost,
    overhead,
    subtotal,
    profitMarginPercent,
    profitAmount,
    grandTotal,
  };
};

module.exports = { calculateCostEstimate };