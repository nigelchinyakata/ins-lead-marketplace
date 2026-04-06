import { NextRequest, NextResponse } from 'next/server';
import { getStripe, PRICE_PER_LEAD_CENTS, PACK_SIZE, calculateOrderAmount } from '@/lib/stripe';
import { createServerSupabaseClient } from '@/lib/supabase/server';

function buildDemoSessionId(data: Record<string, string>): string {
  return 'demo_' + Buffer.from(JSON.stringify(data)).toString('base64url');
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { states, packs } = body;

    if (!states || !Array.isArray(states) || states.length === 0) {
      return NextResponse.json({ error: 'At least one state is required' }, { status: 400 });
    }
    if (!packs || packs < 1) {
      return NextResponse.json({ error: 'At least one pack is required' }, { status: 400 });
    }

    const quantity = packs * PACK_SIZE;
    const totalAmount = calculateOrderAmount(packs);
    const stateList = states.join(', ');
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const useDemo = process.env.DEMO_MODE === 'true';

    if (useDemo) {
      const demoId = buildDemoSessionId({
        agent_id: user.id,
        states: JSON.stringify(states),
        packs: packs.toString(),
        quantity: quantity.toString(),
        total_amount: totalAmount.toString(),
      });

      await supabase.from('orders').insert({
        agent_id: user.id,
        states,
        quantity,
        amount: totalAmount,
        status: 'pending',
        stripe_session_id: demoId,
      });

      return NextResponse.json({
        url: `${appUrl}/checkout/success?session_id=${demoId}`,
      });
    }

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Life Insurance Leads — ${stateList}`,
              description: `${quantity} verified life insurance leads (${packs} pack${packs > 1 ? 's' : ''} of ${PACK_SIZE}) for ${stateList}`,
            },
            unit_amount: PRICE_PER_LEAD_CENTS,
          },
          quantity,
        },
      ],
      mode: 'payment',
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/checkout?cancelled=true`,
      metadata: {
        agent_id: user.id,
        states: JSON.stringify(states),
        packs: packs.toString(),
        quantity: quantity.toString(),
        total_amount: totalAmount.toString(),
      },
    });

    await supabase.from('orders').insert({
      agent_id: user.id,
      states,
      quantity,
      amount: totalAmount,
      status: 'pending',
      stripe_session_id: session.id,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('Stripe checkout error:', err);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
