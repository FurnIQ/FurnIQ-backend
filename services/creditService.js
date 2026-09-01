const prisma = require('../prisma/client');

const checkAndDeductCredits = async (userId, amount, reason) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user || user.creditBalance < amount) {
    throw new Error(`Insufficient credits. You need ${amount} credits for this action.`);
  }

  await prisma.user.update({
    where: { id: userId },
    data: { creditBalance: { decrement: amount } },
  });

  await prisma.creditTransaction.create({
    data: { userId, amount: -amount, reason },
  });
};

const refundCredits = async (userId, amount, reason) => {
  await prisma.user.update({
    where: { id: userId },
    data: { creditBalance: { increment: amount } },
  });

  await prisma.creditTransaction.create({
    data: { userId, amount, reason },
  });
};

module.exports = { checkAndDeductCredits, refundCredits };