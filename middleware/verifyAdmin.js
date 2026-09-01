const prisma = require('../prisma/client');

const verifyAdmin = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user || !user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }
    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong verifying admin access' });
  }
};

module.exports = verifyAdmin;