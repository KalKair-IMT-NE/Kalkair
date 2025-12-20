import { Router } from 'express';
import { generatePaymentQRCode, getTransactionStatus } from '../controllers/payment.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.post('/generate', generatePaymentQRCode);
router.get('/:id', getTransactionStatus);

export default router;
