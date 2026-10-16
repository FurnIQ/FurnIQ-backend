const prisma = require('../prisma/client');
const getMyProjects = async (req, res) => {
    try {
        const projects = await prisma.project.findMany({ where: { ownerId: req.userId } });

        const formattedProjects = projects.map((project) => ({
            ...project,
            projectNumber: String(project.projectNumber).padStart(3, '0'),
        }));

        return res.status(200).json({ projects: formattedProjects });
    } catch(error) {
        console.error(error);
        return res.status(500).json({message: 'Something went wrong'})
    }
};

// const createProject = async (req, res) => {
//     try{
//         const {clientName,projectName, furnitureType,material, roomWidth, roomHeight, roomDepth} = req.body;
//         if (!furnitureType || !material) {
//       return res.status(400).json({ message: 'furnitureType and material are required' });
//     }
//     const matchedFurnitureType = await prisma.furnitureType.findUnique({
//       where: { name: furnitureType },
//     });

//     if (!matchedFurnitureType) {
//       return res.status(400).json({ message: `"${furnitureType}" is not a valid furniture type` });
//     }

//     if (!matchedFurnitureType.validMaterials.includes(material)) {
//       return res.status(400).json({
//         message: `"${material}" is not a valid material for "${furnitureType}"`,
//       });
//     }

//     const lastProject = await prisma.project.findFirst({
//       where: { ownerId: req.userId },
//       orderBy: { projectNumber: 'desc' },
//     });
//     const nextNumber = lastProject ? lastProject.projectNumber + 1 : 1;
//         const newProject = await prisma.project.create({
//             data: {
//                 ownerId: req.userId,
//                 clientName,
//                 projectName,
//                 furnitureType,
//                 material,
//                 projectNumber: nextNumber,
//                 roomWidth,
//                 roomHeight,
//                 roomDepth,
//             },
//         });
//         return res.status(201).json({project: newProject});
//     } catch(error){
//         console.error(error);
//         return res.status(500).json({message: 'Something went wrong'})
//     }
// }
const createProject = async (req, res) => {
  try {
    const { projectName, clientName, furnitureType, material, roomWidth, roomHeight, roomDepth } = req.body;

    if (!furnitureType || !material) {
      return res.status(400).json({ message: 'furnitureType and material are required' });
    }

    const matchedFurnitureType = await prisma.furnitureType.findUnique({
      where: { name: furnitureType },
    });

    if (!matchedFurnitureType) {
      return res.status(400).json({ message: `"${furnitureType}" is not a valid furniture type` });
    }

    if (!matchedFurnitureType.validMaterials.includes(material)) {
      return res.status(400).json({
        message: `"${material}" is not a valid material for "${furnitureType}"`,
      });
    }

    const lastProject = await prisma.project.findFirst({
      where: { ownerId: req.userId },
      orderBy: { projectNumber: 'desc' },
    });
    const nextNumber = lastProject ? lastProject.projectNumber + 1 : 1;

    const newProject = await prisma.project.create({
      data: {
        ownerId: req.userId,
        projectName,
        clientName,
        projectNumber: nextNumber,
        furnitureType,
        material,
        roomWidth,
        roomHeight,
        roomDepth,
      },
    });

    // format for display — pads to 3 digits, e.g. 1 -> "001", 42 -> "042", 100 -> "100"
    const formattedProject = {
      ...newProject,
      projectNumber: String(newProject.projectNumber).padStart(3, '0'),
    };

    return res.status(201).json({ project: formattedProject });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong' });
  }
};
// in controllers/projectController.js — replace getProjectById

const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        designs: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          include: {
            materialBreakdown: {
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
          },
        },
        costEstimates: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    if (!project || project.ownerId !== req.userId) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const formattedProject = {
      ...project,
      projectNumber: String(project.projectNumber).padStart(3, '0'),
    };

    return res.status(200).json({ project: formattedProject });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong fetching the project' });
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({ where: { id } });

    if (!project || project.ownerId !== req.userId) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const { projectName, clientName, furnitureType, material, roomWidth, roomHeight, roomDepth } = req.body;

    // spec fields can only change before the project is confirmed/quoted,
    // otherwise the saved breakdown and quote no longer match the project
    const changingSpecs = [furnitureType, material, roomWidth, roomHeight, roomDepth]
      .some((value) => value !== undefined);
    if (changingSpecs && project.status !== 'in_progress') {
      return res.status(400).json({
        message: 'Furniture type, material and room size can only be changed while the project is in progress.',
      });
    }

    for (const [name, value] of Object.entries({ furnitureType, material })) {
  if (value !== undefined && (typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: `${name} must be a non-empty string` });
  }
}

    // dimensions must be positive numbers
    for (const [name, value] of Object.entries({ roomWidth, roomHeight, roomDepth })) {
      if (value !== undefined && (typeof value !== 'number' || value <= 0)) {
        return res.status(400).json({ message: `${name} must be a positive number` });
      }
    }

    // Only run furnitureType/material validation if the request is actually
    // trying to change one of them — no point checking fields that weren't sent
    if (furnitureType) {
      const matchedFurnitureType = await prisma.furnitureType.findUnique({
        where: { name: furnitureType },
      });

      if (!matchedFurnitureType) {
        return res.status(400).json({ message: `"${furnitureType}" is not a valid furniture type` });
      }

      // If material is also being updated, check it against the NEW furnitureType
      // If material is NOT being updated, check it against the EXISTING furnitureType on the project
      const materialToCheck = material || project.material;
      if (materialToCheck && !matchedFurnitureType.validMaterials.includes(materialToCheck)) {
        return res.status(400).json({
          message: `"${materialToCheck}" is not a valid material for "${furnitureType}"`,
        });
      }
    } else if (material) {
      // furnitureType isn't changing, but material is — validate against the EXISTING furnitureType
      const existingFurnitureType = await prisma.furnitureType.findUnique({
        where: { name: project.furnitureType },
      });

      if (existingFurnitureType && !existingFurnitureType.validMaterials.includes(material)) {
        return res.status(400).json({
          message: `"${material}" is not a valid material for "${project.furnitureType}"`,
        });
      }
    }

    const updatedProject = await prisma.project.update({
      where: { id },
      data: { projectName, clientName, furnitureType, material, roomWidth, roomHeight, roomDepth },
    });

    return res.status(200).json({
      ...updatedProject,
      projectNumber: String(updatedProject.projectNumber).padStart(3, '0'),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to update project' });
  }
};

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({ where: { id } });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.ownerId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this project' });
    }

    await prisma.project.delete({ where: { id } });

    return res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('deleteProject error:', error);
    return res.status(500).json({ message: 'Failed to delete project' });
  }
};

module.exports = {getMyProjects, createProject, getProjectById,updateProject, deleteProject}