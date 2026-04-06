import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import Stripe from 'stripe';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature');

  if (!sig) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const { agent_id, states, quantity } = session.metadata || {};

      if (session.payment_status === 'paid') {
        await supabase
          .from('orders')
          .update({
            status: 'processing',
            stripe_payment_intent: session.payment_intent as string,
          })
          .eq('stripe_session_id', session.id);

        await supabase.from('audit_logs').insert({
          user_id: agent_id,
          action: 'payment_completed',
          entity_type: 'order',
          entity_id: session.id,
          details: { states, quantity, amount: session.amount_total },
        });
      }
      break;
    }

    case 'checkout.session.expired': {
      const session = event.data.object as Stripe.Checkout.Session;
      await supabase
        .from('orders')
        .update({ status: 'cancelled' })
        .eq('stripe_session_id', session.id);
      break;
    }

    default:
      break;
  }

  return NextResponse.json({ received: true });
}
