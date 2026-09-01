const prisma = require('../prisma/client');

const getMyProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({ where: { id: req.userId } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json({
            user: {
                id: user.id,
                email: user.email,
                fullname: user.fullName,
                businessName: user.businessName,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' })
    }
};

const updateMyProfile = async (req, res) => {
    try {
        const { fullName, businessName } = req.body;
        const updatedUser = await prisma.user.update({
            where: { id: req.userId },
            data: { fullName, businessName }
        });

        return res.status(200).json({
            message: 'Profile updated successfully',
            user: {
                id: updatedUser.id,
                email: updatedUser.email,
                fullName: updatedUser.fullName,
                businessName: updatedUser.businessName
            }
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: 'Something went wrong'})
    }
}

const getMyCredits = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { creditBalance: true },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ creditBalance: user.creditBalance });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong fetching credits' });
  }
};

module.exports = { getMyProfile,updateMyProfile, getMyCredits };
