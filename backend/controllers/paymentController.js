import Stripe from 'stripe';
import Order from '../models/Order.js';

let stripe;
if (process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.startsWith('mock_')) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
}

// Process card payments using Stripe or Mock Simulator
export const processPayment = async (req, res) => {
  const { amount, orderId } = req.body;

  try {
    if (!stripe) {
      // Mock payment flow
      console.log(`[PAYMENT SIMULATION] Processing mock payment of ₹${amount} for order: ${orderId}`);
      
      // Update order status if orderId was passed
      if (orderId) {
        await Order.findByIdAndUpdate(orderId, {
          paymentStatus: 'paid',
          paymentMethod: 'card',
          paymentDetails: {
            paymentId: `mock_pay_${Math.random().toString(36).substr(2, 9)}`,
            receiptUrl: 'https://stripe.com/receipt/mock'
          }
        });
      }

      return res.json({
        success: true,
        message: 'Mock Payment successful',
        clientSecret: 'mock_client_secret_xyz_123',
        transactionId: `mock_tx_${Date.now()}`
      });
    }

    // Live Stripe flow
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // convert to paise / cents
      currency: 'inr',
      metadata: { orderId }
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      id: paymentIntent.id
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
