const prisma = require('../prisma/client');
const { checkAndDeductCredits, refundCredits } = require('../services/creditService');

const VIEW_3D_COST = 15;

const view3d = async (req, res) => {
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

    // charge only the first time this design state is opened in 3D
    let charged = false;
    if (!design.view3dUnlocked) {
      try {
        await checkAndDeductCredits(req.userId, VIEW_3D_COST, 'view_3d');
      } catch (creditError) {
        return res.status(402).json({ message: creditError.message });
      }

      try {
        await prisma.design.update({
          where: { id: design.id },
          data: { view3dUnlocked: true },
        });
      } catch (updateError) {
        await refundCredits(req.userId, VIEW_3D_COST, 'view_3d_failed');
        throw updateError;
      }
      charged = true;
    }

    return res.status(200).json({
      designId: design.id,
      componentJson: design.componentJson,
      charged,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong loading the 3D view' });
  }
};

module.exports = { view3d };