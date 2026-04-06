import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { createServerSupabaseClient } from '@/lib/supabase/server';

function parseDemoSessionId(id: string): Record<string, string> | null {
  if (!id.startsWith('demo_')) return null;
  try {
    return JSON.parse(Buffer.from(id.slice(5), 'base64url').toString());
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const sessionId = request.nextUrl.searchParams.get('session_id');
  if (!sessionId) {
    return NextResponse.json({ error: 'Missing session_id' }, { status: 400 });
  }

  const demoData = parseDemoSessionId(sessionId);
  if (demoData) {
    if (demoData.agent_id !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    let states: string[] = [];
    try { states = JSON.parse(demoData.states || '[]'); } catch { /* ignore */ }

    return NextResponse.json({
      states,
      quantity: parseInt(demoData.quantity || '0'),
      packs: parseInt(demoData.packs || '0'),
      amount: parseInt(demoData.total_amount || '0'),
      status: 'paid',
      orderId: sessionId,
      demo: true,
    });
  }

  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);

    if (session.metadata?.agent_id !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    let states: string[] = [];
    try {
      states = JSON.parse(session.metadata?.states || '[]');
    } catch { /* ignore */ }

    return NextResponse.json({
      states,
      quantity: parseInt(session.metadata?.quantity || '0'),
      packs: parseInt(session.metadata?.packs || '0'),
      amount: session.amount_total,
      status: session.payment_status,
      orderId: session.id,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to retrieve session' },
      { status: 500 }
    );
  }
}
