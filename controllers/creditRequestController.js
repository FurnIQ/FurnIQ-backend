const prisma = require('../prisma/client');

const requestTopup = async (req, res) => {
  try {
    const { amountPaid, note } = req.body;

    if (!amountPaid) {
      return res.status(400).json({ message: 'amountPaid is required' });
    }

    const creditsClaimed = Math.floor(amountPaid / 15); // ₦15 per credit

    const request = await prisma.creditTransaction.create({
      data: {
        userId: req.userId,
        amount: creditsClaimed,
        reason: 'manual_topup_pending',
        status: 'pending',
        note: note || `Claims to have paid ₦${amountPaid}`,
      },
    });

    return res.status(201).json({
      message: 'Top-up request submitted. It will be reviewed shortly.',
      requestId: request.id,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong submitting your request' });
  }
};

module.exports = { requestTopup };