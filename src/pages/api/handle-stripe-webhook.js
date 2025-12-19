
import Stripe from 'stripe';

// This is a serverless function that handles webhooks from Stripe.
// It listens for events and takes actions accordingly.

// IMPORTANT: Replace with your actual Stripe secret key and webhook signing secret
const stripe = new Stripe('sk_test_YOUR_SECRET_KEY');
const endpointSecret = 'whsec_YOUR_WEBHOOK_SIGNING_SECRET';

export async function post({ request }) {
    const sig = request.headers.get('stripe-signature');
    const rawBody = await request.text();

    let event;

    try {
        event = stripe.webhooks.constructEvent(rawBody, sig, endpointSecret);
    } catch (err) {
        console.log(`Webhook signature verification failed.`, err.message);
        return new Response(JSON.stringify({ error: { message: `Webhook Error: ${err.message}` } }), { status: 400 });
    }

    // Handle the event
    switch (event.type) {
        case 'payment_intent.succeeded':
            const paymentIntent = event.data.object;
            // Fulfill the purchase...
            console.log(`PaymentIntent for ${paymentIntent.amount} was successful!`);
            // Here you would typically update your database to reflect the successful payment.
            break;
        case 'account.updated':
            const account = event.data.object;
            // Handle account updates...
            console.log(`Stripe account ${account.id} was updated.`);
            // Here you would update the driver's status in your database.
            break;
        case 'payout.paid':
            const payout = event.data.object;
            // A payout has been sent to a driver...
            console.log(`Payout of ${payout.amount} to ${payout.destination} was successful!`);
            // Here you would update the driver's earnings record.
            break;
        // ... handle other event types
        default:
            console.log(`Unhandled event type ${event.type}`);
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 });
}
