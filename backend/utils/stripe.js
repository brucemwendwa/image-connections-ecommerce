import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

// Create payment intent
export const createPaymentIntent = async (amount, orderId) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        orderId: orderId.toString(),
      },
    });

    return paymentIntent;
  } catch (error) {
    console.error('Stripe error:', error);
    throw new Error(`Failed to create payment intent: ${error.message}`);
  }
};

// Retrieve payment intent
export const getPaymentIntent = async (paymentIntentId) => {
  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    return paymentIntent;
  } catch (error) {
    console.error('Stripe error:', error);
    throw new Error(`Failed to retrieve payment intent: ${error.message}`);
  }
};

// Verify webhook signature
export const verifyWebhookSignature = (body, signature) => {
  try {
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
    return event;
  } catch (error) {
    console.error('Webhook signature verification error:', error);
    throw new Error(`Failed to verify webhook: ${error.message}`);
  }
};

export default {
  createPaymentIntent,
  getPaymentIntent,
  verifyWebhookSignature,
};
