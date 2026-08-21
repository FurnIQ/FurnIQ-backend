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
        const {clientName, furnitureType, roomWidth, roomHeight, roomDepth} = req.body;
        const newProject = await prisma.project.create({
            data: {
                ownerId: req.userId,
                clientName,
                furnitureType,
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

module.exports = {getMyProjects, createProject}