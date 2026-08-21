const prisma = require('../prisma/client');

const getFurnitureTypes = async (req, res) => {
  try {
    const furnitureTypes = await prisma.furnitureType.findMany();
    res.status(200).json(furnitureTypes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch furniture types' });
  }
};

module.exports = { getFurnitureTypes };