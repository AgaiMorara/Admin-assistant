
import express, { Router, Request, Response } from 'express';

const router: Router = express.Router();

// Webhook endpoint to process transactions
router.post('/', (req: Request, res: Response) => {
  console.log('🔗 Webhook called');
  console.log('Transaction Details:', JSON.stringify(req.body, null, 2));
  
  // Here you would typically process the transaction,
  // e.g., save it to a database, notify other systems, etc.
  
  res.status(200).json({
    status: 'success',
    message: 'Webhook received successfully',
    data: req.body
  });
});

export default router;
