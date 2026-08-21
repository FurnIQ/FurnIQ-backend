const prisma = require('../prisma/client');

const generateDesign = async (req, res) => {
  try {
    // Get the project ID from the URL — e.g. /projects/abc123/generate
    const { id } = req.params;

    // Look up the project in the database using that ID
    const project = await prisma.project.findUnique({
      where: { id },
    });

    // If no project exists with that ID, don't continue — nothing to work with
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // OWNERSHIP CHECK — same pattern as getProjectById.
    // req.userId comes from the JWT (set by verifyToken middleware).
    // If this project doesn't belong to the logged-in user, treat it as if
    // it doesn't exist (404), not 403 — this avoids leaking that the
    // project exists at all to someone who shouldn't see it.
    if (project.ownerId !== req.userId) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Now fetch the FurnitureType data tied to this project.
    // Remember: Project.furnitureType is stored as a plain string (the name),
    // so we look it up by name, not by a foreign key ID.
    const furnitureType = await prisma.furnitureType.findUnique({
      where: { name: project.furnitureType },
    });

    // If the project's furnitureType string doesn't match any seeded
    // FurnitureType, we can't proceed — there's no valid range/material
    // data to validate against later. This shouldn't normally happen if
    // the frontend only sends values from the /furniture-types dropdown,
    // but we guard against it anyway.
    if (!furnitureType) {
      return res.status(400).json({
        message: `No matching furniture type found for "${project.furnitureType}"`,
      });
    }

    // At this point we have everything Piece 2/3 will need later:
    // - project.roomWidth / roomHeight / roomDepth (all in cm)
    // - furnitureType.validMaterials
    // - furnitureType.minWidth / maxWidth / minHeight / maxHeight / minDepth / maxDepth
    //
    // For now, since there's no AI call yet, just confirm everything
    // was fetched correctly by sending it back in the response.
    return res.status(200).json({
      message: 'Ready to generate — project and furniture type data loaded',
      project,
      furnitureType,
    });

  } catch (error) {
    // Catch-all for anything unexpected (DB connection issue, etc.)
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong generating the design' });
  }
};

module.exports = { generateDesign };