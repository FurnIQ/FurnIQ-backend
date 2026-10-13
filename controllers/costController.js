const prisma = require('../prisma/client');
const { calculateCostEstimate } = require('../services/costEstimator');
const { checkAndDeductCredits, refundCredits } = require('../services/creditService');
const { generateQuotePdf } = require('../services/quotePdfService');

const ESTIMATE_COST = 5;

const estimateCost = async (req, res) => {
  try {
    const { id } = req.params;
    const { materialPrices, labourCost, deliveryCost, overheadPercent, profitMarginPercent } = req.body;

    if (!materialPrices || labourCost == null || deliveryCost == null || overheadPercent == null || profitMarginPercent == null) {
      return res.status(400).json({ message: 'materialPrices, labourCost, deliveryCost, overheadPercent, and profitMarginPercent are all required' });
    }

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project || project.ownerId !== req.userId) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const design = await prisma.design.findFirst({
      where: { projectId: id },
      orderBy: { createdAt: 'desc' },
    });
    if (!design) {
      return res.status(404).json({ message: 'No design found for this project.' });
    }

    const materialBreakdownRow = await prisma.materialBreakdown.findFirst({
      where: { designId: design.id },
      orderBy: { createdAt: 'desc' },
    });
    if (!materialBreakdownRow) {
      return res.status(400).json({ message: 'No material breakdown found — confirm the design first.' });
    }

    try {
      await checkAndDeductCredits(req.userId, ESTIMATE_COST, 'cost_estimate');
    } catch (creditError) {
      return res.status(402).json({ message: creditError.message });
    }

    let result;
    try {
      result = calculateCostEstimate(materialBreakdownRow.breakdown, {
        materialPrices, labourCost, deliveryCost, overheadPercent, profitMarginPercent,
      });
    } catch (calcError) {
      await refundCredits(req.userId, ESTIMATE_COST, 'cost_estimate_failed');
      return res.status(400).json({ message: calcError.message });
    }

    // const costEstimate = await prisma.costEstimate.create({
    //   data: { projectId: id, ...result },
    // });
    const [costEstimate] = await prisma.$transaction([
  prisma.costEstimate.create({ data: { projectId: id, ...result } }),
  prisma.project.update({ where: { id }, data: { status: 'quoted' } }),
]);

    return res.status(201).json({
      message: 'Cost estimate calculated',
      estimateId: costEstimate.id,
      estimate: costEstimate,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong calculating the estimate' });
  }
};

const getQuotePdf = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project || project.ownerId !== req.userId) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const costEstimate = await prisma.costEstimate.findFirst({
      where: { projectId: id },
      orderBy: { createdAt: 'desc' },
    });
    if (!costEstimate) {
      return res.status(404).json({ message: 'No cost estimate found — run an estimate first.' });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=quote.pdf');

    const doc = generateQuotePdf(project, costEstimate);
    doc.pipe(res);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong generating the quote PDF' });
  }
};
module.exports = { estimateCost, getQuotePdf };