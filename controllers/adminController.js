const prisma = require('../prisma/client');

const getPendingTopups = async (req, res) => {
  try {
    const pending = await prisma.creditTransaction.findMany({
      where: { status: 'pending' },
      include: { user: { select: { email: true, fullName: true } } },
      orderBy: { createdAt: 'asc' },
    });

    return res.status(200).json({ pending });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong fetching pending topups' });
  }
};

const approveTopup = async (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = await prisma.creditTransaction.findUnique({ where: { id: transactionId } });
    if (!transaction || transaction.status !== 'pending') {
      return res.status(404).json({ message: 'Pending transaction not found' });
    }

    await prisma.user.update({
      where: { id: transaction.userId },
      data: { creditBalance: { increment: transaction.amount } },
    });

    const updatedTransaction = await prisma.creditTransaction.update({
      where: { id: transactionId },
      data: { status: 'completed', reason: 'manual_topup_approved' },
    });

    return res.status(200).json({
      message: `Approved and credited ${transaction.amount} credits`,
      transaction: updatedTransaction,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong approving the topup' });
  }
};

const rejectTopup = async (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = await prisma.creditTransaction.findUnique({ where: { id: transactionId } });
    if (!transaction || transaction.status !== 'pending') {
      return res.status(404).json({ message: 'Pending transaction not found' });
    }

    const updatedTransaction = await prisma.creditTransaction.update({
      where: { id: transactionId },
      data: { status: 'rejected' },
    });

    return res.status(200).json({ message: 'Request rejected', transaction: updatedTransaction });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong rejecting the topup' });
  }
};

module.exports = { getPendingTopups, approveTopup, rejectTopup };