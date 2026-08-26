const prisma = require('../prisma/client');
const { calculateMaterials } = require('../services/materialCalculator');

const confirmDesign = async (req, res) => {
  try {
    const { id } = req.params; // projectId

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

    const breakdown = calculateMaterials(design.componentJson);

    const materialBreakdown = await prisma.materialBreakdown.create({
      data: {
        designId: design.id,
        breakdown,
      },
    });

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

const getMaterials = async (req, res) => {
  try {
    const { id } = req.params; // projectId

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

module.exports = { confirmDesign, getMaterials };