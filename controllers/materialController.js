const prisma = require('../prisma/client');
const { calculateMaterials } = require('../services/materialCalculator');
const { checkAndDeductCredits, refundCredits } = require('../services/creditService');
const { generateMaterialsPdf } = require('../services/materialsPdfService');

const CONFIRM_COST = 5;

const confirmDesign = async (req, res) => {
  try {
    const { id } = req.params;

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

    try {
      await checkAndDeductCredits(req.userId, CONFIRM_COST, 'confirm_design');
    } catch (creditError) {
      return res.status(402).json({ message: creditError.message });
    }

    let breakdown;
    try {
      breakdown = calculateMaterials(design.componentJson);
    } catch (calcError) {
      // refund — calculation itself failed (e.g. missing board size)
      await refundCredits(req.userId, CONFIRM_COST, 'confirm_design_failed');
      console.error(calcError);
      return res.status(400).json({ message: calcError.message });
    }

    // const materialBreakdown = await prisma.materialBreakdown.create({
    //   data: { designId: design.id, breakdown },
    // });
        // save the breakdown and move the project to "confirmed" together,
    // so both succeed or neither does
    const [materialBreakdown] = await prisma.$transaction([
      prisma.materialBreakdown.create({
        data: { designId: design.id, breakdown },
      }),
      prisma.project.update({
        where: { id },
        data: { status: 'confirmed' },
      }),
    ]);

    return res.status(201).json({
      message: 'Design confirmed and materials calculated',
      breakdownId: materialBreakdown.id,
      breakdown: materialBreakdown.breakdown,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong calculating materials' });
  }
};

// getMaterials stays exactly as before, unchanged — no credit cost, just a read
const getMaterials = async (req, res) => {
  try {
    const { id } = req.params;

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

    const materialBreakdown = await prisma.materialBreakdown.findFirst({
      where: { designId: design.id },
      orderBy: { createdAt: 'desc' },
    });
    if (!materialBreakdown) {
      return res.status(404).json({ message: 'No material breakdown yet — confirm the design first.' });
    }

    return res.status(200).json({
      breakdownId: materialBreakdown.id,
      breakdown: materialBreakdown.breakdown,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong fetching materials' });
  }
};

const getMaterialsPdf = async (req, res) => {
  try {
    const { id } = req.params;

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

    const materialBreakdown = await prisma.materialBreakdown.findFirst({
      where: { designId: design.id },
      orderBy: { createdAt: 'desc' },
    });
    if (!materialBreakdown) {
      return res.status(404).json({ message: 'No material breakdown found — confirm the design first.' });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=materials.pdf');

    const doc = generateMaterialsPdf(project, materialBreakdown.breakdown);
    doc.pipe(res);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong generating the materials PDF' });
  }
};

module.exports = { confirmDesign, getMaterials,getMaterialsPdf  };