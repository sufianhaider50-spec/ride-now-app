
import Stripe from 'stripe';

// This is a serverless function that creates a Stripe Connected Account for a driver.
// This is the first step in onboarding a driver for payouts.

// IMPORTANT: Replace with your actual Stripe secret key in a secure way (e.g., environment variables)
const stripe = new Stripe('sk_test_YOUR_SECRET_KEY');

export async function post({ request }) {
    try {
        const { email } = await request.json();

        // Create a Connected Account for the driver
        const account = await stripe.accounts.create({
            type: 'express',
            country: 'GB', // Great Britain
            email: email,
            capabilities: {
                card_payments: { requested: true },
                transfers: { requested: true },
            },
        });

        // Create an account link to redirect the driver to the Stripe onboarding flow
        const accountLink = await stripe.accountLinks.create({
            account: account.id,
            refresh_url: `https://YOUR_DOMAIN/driver-profile?stripe_reauth=true`,
            return_url: `https://YOUR_DOMAIN/driver-profile?stripe_return=true`,
            type: 'account_onboarding',
        });

        return new Response(
            JSON.stringify({
                url: accountLink.url,
            }),
            {
                status: 200,
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    } catch (err) {
        return new Response(
            JSON.stringify({ error: { message: err.message } }),
            { status: 500 }
        );
    }
}
