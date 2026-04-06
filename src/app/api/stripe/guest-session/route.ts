import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';

function parseDemoSessionId(id: string): Record<string, string> | null {
  if (!id.startsWith('demo_')) return null;
  try {
    return JSON.parse(Buffer.from(id.slice(5), 'base64url').toString());
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('session_id');
  if (!sessionId) {
    return NextResponse.json({ error: 'Missing session_id' }, { status: 400 });
  }

  const demoData = parseDemoSessionId(sessionId);
  if (demoData) {
    let states: string[] = [];
    try { states = JSON.parse(demoData.states || '[]'); } catch { /* ignore */ }

    return NextResponse.json({
      fullName: demoData.full_name || '',
      email: demoData.email || '',
      states,
      quantity: parseInt(demoData.quantity || '0'),
      packs: parseInt(demoData.packs || '0'),
      amount: parseInt(demoData.total_amount || '0'),
      demo: true,
    });
  }

  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);

    if (session.metadata?.guest !== 'true') {
      return NextResponse.json({ error: 'Not a guest session' }, { status: 403 });
    }

    let states: string[] = [];
    try {
      states = JSON.parse(session.metadata?.states || '[]');
    } catch { /* ignore */ }

    return NextResponse.json({
      fullName: session.metadata?.full_name || '',
      email: session.metadata?.email || session.customer_email || '',
      states,
      quantity: parseInt(session.metadata?.quantity || '0'),
      packs: parseInt(session.metadata?.packs || '0'),
      amount: session.amount_total,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to retrieve session' },
      { status: 500 }
    );
  }
}
