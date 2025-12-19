import Stripe from 'stripe';

const stripe = new Stripe(import.meta.env.STRIPE_SECRET_KEY);

export async function POST({ request }) {
  const { account_id, origin } = await request.json();

  // In a real application, you would create a new Stripe account for the user first
  // using stripe.accounts.create. For this example, we'll assume an account ID is passed.
  
  try {
    const accountLink = await stripe.accountLinks.create({
      account: account_id, 
      refresh_url: `${origin}/reauth`, // URL to redirect to if the link expires
      return_url: `${origin}/return`,  // URL to redirect to after the user completes the flow
      type: 'account_onboarding',
    });

    return new Response(JSON.stringify({ url: accountLink.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error creating Stripe account link:', error);
    return new Response(JSON.stringify({ error: 'Failed to create account link' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
