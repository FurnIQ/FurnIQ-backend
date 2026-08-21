const prisma = require('../prisma/client');
const getMyProjects = async (req, res) => {
    try {
        const projects = await prisma.project.findMany({ where: { ownerId: req.userId } });
        return res.status(200).json({ projects });
    } catch(error) {
        console.error(error);
        return res.status(500).json({message: 'Something went wrong'})
    }
};

const createProject = async (req, res) => {
    try{
        const {clientName, furnitureType,material, roomWidth, roomHeight, roomDepth} = req.body;
        if (!furnitureType || !material) {
      return res.status(400).json({ message: 'furnitureType and material are required' });
    }
        const newProject = await prisma.project.create({
            data: {
                ownerId: req.userId,
                clientName,
                furnitureType,
                material,
                roomWidth,
                roomHeight,
                roomDepth,
            },
        });
        return res.status(201).json({project: newProject});
    } catch(error){
        console.error(error);
        return res.status(500).json({message: 'Something went wrong'})
    }
}

const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;

        const project = await prisma.project.findUnique({ where: { id } });

        if (!project || project.ownerId !== req.userId) {
            return res.status(404).json({ message: 'Project not found' });
        }

        return res.status(200).json({ project });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}

const updateProject = async (req, res) => {
    try {
        const { id } = req.params;

        const project = await prisma.project.findUnique({ where: { id } });

        if (!project || project.ownerId !== req.userId) {
            return res.status(404).json({ message: 'Project not found' });
        }

        const { clientName, furnitureType,material , roomWidth, roomHeight, roomDepth } = req.body;

        const updatedProject = await prisma.project.update({
            where: { id },
            data: { clientName, furnitureType, material, roomWidth, roomHeight, roomDepth },
        });

        return res.status(200).json({ project: updatedProject });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });
    }
}


module.exports = {getMyProjects, createProject, getProjectById,updateProject}