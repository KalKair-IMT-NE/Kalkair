import type { Request, Response } from 'express';
import QRCode from 'qrcode';
import prisma from '../config/prisma.js';
import { z } from 'zod';
import type { AuthRequest } from '../middlewares/auth.middleware.js';

const generatePaymentSchema = z.object({
  amount: z.number().positive(),
});

export const generatePaymentQRCode = async (req: AuthRequest, res: Response) => {
  try {
    const { amount } = generatePaymentSchema.parse(req.body);
    const userId = req.user!.userId;

    // Create a transaction record PENDING
    const transaction = await prisma.transaction.create({
      data: {
        amount,
        userId,
        status: 'PENDING',
      },
    });

    // Generate QR Code containing transaction ID and Amount
    const qrData = JSON.stringify({
      transactionId: transaction.id,
      amount: transaction.amount,
      userId: transaction.userId,
    });

    const qrCodeImage = await QRCode.toDataURL(qrData);

    // Update transaction with QR info (optional, or just return it)
    await prisma.transaction.update({
      where: { id: transaction.id },
      data: { qrCode: qrCodeImage }, // Storing base64 might be heavy, storing ID is better usually.
      // But for this MVP we store base64 or just the ID. The prompt asked for "Gestion QR".
      // Let's return the image.
    });

    res.json({
      transactionId: transaction.id,
      qrCode: qrCodeImage,
      status: 'PENDING',
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.issues });
    }
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getTransactionStatus = async (req: AuthRequest, res: Response) => {
  try {
      const id = req.params.id as string;
      const transaction = await prisma.transaction.findUnique({
          where: { id }
      });
      
      if (!transaction) {
          return res.status(404).json({ error: 'Transaction not found' });
      }

      // Check if user is owner or admin
      if (transaction.userId !== req.user!.userId && req.user!.role !== 'ADMIN') {
          return res.status(403).json({ error: 'Forbidden' });
      }

      res.json(transaction);
  } catch(error) {
      res.status(500).json({ error: 'Internal Server Error' });
  }
}
