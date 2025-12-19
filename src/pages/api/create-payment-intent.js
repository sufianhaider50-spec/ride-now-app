import Stripe from 'stripe';

// This is a serverless function that creates and confirms a Stripe PaymentIntent.
// It is used to charge a customer's saved payment method for a completed ride.

// IMPORTANT: Replace with your actual Stripe secret key in a secure way (e.g., environment variables)
const stripe = new Stripe('sk_test_YOUR_SECRET_KEY');

export async function post({ request }) {
  try {
    const { amount, currency, customer, paymentMethod } = await request.json();

    // Create and confirm a PaymentIntent with the ride amount, currency, customer, and payment method.
    // Using `off_session: true` indicates that the customer is not in your checkout flow.
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: currency,
      customer: customer, // The ID of the Stripe Customer object for the passenger
      payment_method: paymentMethod, // The ID of the PaymentMethod to charge
      off_session: true,
      confirm: true,
    });

    return new Response(
      JSON.stringify({
        success: true,
        paymentIntentId: paymentIntent.id,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (err) {
    // Handle potential card errors
    if (err.code === 'card_error' || err.code === 'card_decline') {
        return new Response(
            JSON.stringify({ error: { message: "The payment was declined. Please ask the passenger to update their payment method." } }),
            { status: 402 } // Payment Required
        );
    }
    
    console.error('Stripe Error:', err.message);
    return new Response(
        JSON.stringify({ error: { message: `Stripe Error: ${err.message}` } }),
        { status: 500 }
    );
  }
}
