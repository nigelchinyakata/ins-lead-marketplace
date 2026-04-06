import { NextRequest, NextResponse } from 'next/server';
import { getStripe, PRICE_PER_LEAD_CENTS, PACK_SIZE, calculateOrderAmount } from '@/lib/stripe';

function buildDemoSessionId(data: Record<string, string>): string {
  return 'demo_' + Buffer.from(JSON.stringify(data)).toString('base64url');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, email, states, packs } = body;

    if (!fullName || fullName.trim().length < 2) {
      return NextResponse.json({ error: 'Full name is required' }, { status: 400 });
    }
    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }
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
        guest: 'true',
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        states: JSON.stringify(states),
        packs: packs.toString(),
        quantity: quantity.toString(),
        total_amount: totalAmount.toString(),
      });

      return NextResponse.json({
        url: `${appUrl}/buy/success?session_id=${demoId}`,
      });
    }

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: email.trim().toLowerCase(),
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
      success_url: `${appUrl}/buy/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/buy?cancelled=true`,
      metadata: {
        guest: 'true',
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        states: JSON.stringify(states),
        packs: packs.toString(),
        quantity: quantity.toString(),
        total_amount: totalAmount.toString(),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('Guest checkout error:', err);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
