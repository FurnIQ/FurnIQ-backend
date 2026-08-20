const prisma = require('../prisma/client');
const getMyProjects = async (req, res) => {
    try {
        const projects = await prisma.project.findMany({ where: { ownerId: req.userId } });
        return res.status(200).json({ projects });
    } catch(error) {
        console.error(error);
        return res.status(500).json({message: 'Something went wrong'})
    }
}

module.exports = {getMyProjects}