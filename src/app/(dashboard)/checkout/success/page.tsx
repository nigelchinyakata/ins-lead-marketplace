'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Button,
  Card,
  Divider,
  makeStyles,
  MessageBar,
  MessageBarBody,
  Skeleton,
  SkeletonItem,
  tokens,
} from '@fluentui/react-components';
import {
  CheckmarkCircle48Regular,
  Receipt24Regular,
  People24Regular,
  Clock24Regular,
  ArrowRight24Regular,
  ErrorCircle48Regular,
  Location24Regular,
} from '@fluentui/react-icons';
import Link from 'next/link';

const useStyles = makeStyles({
  container: {
    maxWidth: '640px',
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingTop: '32px',
  },
  card: {
    padding: '48px 40px',
    textAlign: 'center' as const,
  },
  successIcon: {
    color: '#2e7d32',
    marginBottom: '16px',
  },
  errorIcon: {
    color: tokens.colorPaletteRedForeground1,
    marginBottom: '16px',
  },
  title: {
    fontSize: '28px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '15px',
    color: tokens.colorNeutralForeground3,
    lineHeight: '1.6',
    maxWidth: '440px',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: '32px',
  },
  detailsCard: {
    padding: '24px',
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusMedium,
    textAlign: 'left' as const,
    marginBottom: '32px',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
    fontSize: '14px',
  },
  detailLabel: {
    color: tokens.colorNeutralForeground3,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  detailValue: {
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    textAlign: 'right' as const,
    maxWidth: '240px',
  },
  stepsSection: {
    textAlign: 'left' as const,
    marginBottom: '32px',
  },
  stepsTitle: {
    fontSize: '15px',
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: '16px',
    color: tokens.colorNeutralForeground1,
  },
  step: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    marginBottom: '14px',
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
    lineHeight: '1.5',
  },
  stepNumber: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: tokens.fontWeightBold,
    flexShrink: 0,
    marginTop: '1px',
  },
  stepDone: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: '#e8f5e9',
    color: '#2e7d32',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: tokens.fontWeightBold,
    flexShrink: 0,
    marginTop: '1px',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    flexWrap: 'wrap' as const,
  },
  skeletonBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    alignItems: 'center',
    padding: '32px 0',
  },
});

interface SessionData {
  states: string[];
  quantity: number;
  packs: number;
  amount: number;
  status: string;
  orderId: string;
  demo?: boolean;
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: 64 }}>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}

function SuccessContent() {
  const styles = useStyles();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [data, setData] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!sessionId) {
      setLoading(false);
      return;
    }

    fetch(`/api/stripe/session?session_id=${sessionId}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((json) => setData(json))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [sessionId]);

  if (loading) {
    return (
      <div className={styles.container}>
        <Card className={styles.card}>
          <Skeleton>
            <div className={styles.skeletonBlock}>
              <SkeletonItem style={{ width: 64, height: 64, borderRadius: '50%' }} />
              <SkeletonItem style={{ width: 240, height: 28 }} />
              <SkeletonItem style={{ width: 360, height: 16 }} />
              <SkeletonItem style={{ width: '100%', height: 160, borderRadius: 8 }} />
              <SkeletonItem style={{ width: 200, height: 36, borderRadius: 6 }} />
            </div>
          </Skeleton>
        </Card>
      </div>
    );
  }

  if (error || !sessionId) {
    return (
      <div className={styles.container}>
        <Card className={styles.card}>
          <div className={styles.errorIcon}>
            <ErrorCircle48Regular style={{ fontSize: 64 }} />
          </div>
          <h1 className={styles.title}>Something went wrong</h1>
          <p className={styles.subtitle}>
            We couldn&apos;t retrieve your order details. If you were charged,
            your order is still being processed — check your orders page.
          </p>
          <div className={styles.actions}>
            <Link href="/orders">
              <Button appearance="primary">View My Orders</Button>
            </Link>
            <Link href="/checkout">
              <Button appearance="outline">Try Again</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const displayAmount = data?.amount
    ? `$${(data.amount / 100).toFixed(2)}`
    : null;
  const stateDisplay =
    data?.states && data.states.length > 5
      ? `${data.states.slice(0, 5).join(', ')} +${data.states.length - 5} more`
      : data?.states?.join(', ') || '—';

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        {data?.demo && (
          <MessageBar intent="warning" style={{ marginBottom: 16, textAlign: 'left' }}>
            <MessageBarBody>
              Demo Mode — No real payment was processed. This is a simulated checkout.
            </MessageBarBody>
          </MessageBar>
        )}

        <div className={styles.successIcon}>
          <CheckmarkCircle48Regular style={{ fontSize: 64 }} />
        </div>

        <h1 className={styles.title}>{data?.demo ? 'Order Placed (Demo)' : 'Payment Successful!'}</h1>
        <p className={styles.subtitle}>
          Your order for {data?.quantity || 0} life insurance leads has been
          placed and is now being processed.
        </p>

        <div className={styles.detailsCard}>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>
              <Receipt24Regular />
              Session
            </span>
            <span className={styles.detailValue} style={{ fontSize: 12, fontFamily: 'monospace' }}>
              {data?.orderId ? `${data.orderId.slice(0, 20)}...` : '—'}
            </span>
          </div>
          <Divider style={{ margin: '4px 0' }} />
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Product</span>
            <span className={styles.detailValue}>Life Insurance Leads</span>
          </div>
          <Divider style={{ margin: '4px 0' }} />
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>
              <Location24Regular />
              States
            </span>
            <span className={styles.detailValue}>{stateDisplay}</span>
          </div>
          <Divider style={{ margin: '4px 0' }} />
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Quantity</span>
            <span className={styles.detailValue}>
              {data?.quantity || 0} leads ({data?.packs || 0} pack{(data?.packs || 0) > 1 ? 's' : ''})
            </span>
          </div>
          {displayAmount && (
            <>
              <Divider style={{ margin: '4px 0' }} />
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Total charged</span>
                <span className={styles.detailValue}>{displayAmount}</span>
              </div>
            </>
          )}
          <Divider style={{ margin: '4px 0' }} />
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>
              <Clock24Regular />
              Status
            </span>
            <span
              className={styles.detailValue}
              style={{ color: tokens.colorBrandForeground1 }}
            >
              Processing
            </span>
          </div>
        </div>

        <div className={styles.stepsSection}>
          <div className={styles.stepsTitle}>What happens next</div>
          <div className={styles.step}>
            <span className={styles.stepDone}>&#10003;</span>
            <span>
              <strong>Payment received</strong> — Your payment has been confirmed
              and your order is in our system.
            </span>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNumber}>2</span>
            <span>
              <strong>Lead assignment</strong> — Our team will match verified life
              insurance leads from your target states to your order.
            </span>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNumber}>3</span>
            <span>
              <strong>Dashboard delivery</strong> — Leads will appear in your
              dashboard within 24–48 hours.
            </span>
          </div>
        </div>

        <div className={styles.actions}>
          <Link href="/orders">
            <Button appearance="primary" icon={<Receipt24Regular />}>
              View My Orders
            </Button>
          </Link>
          <Link href="/leads">
            <Button appearance="outline" icon={<People24Regular />}>
              Go to Leads
            </Button>
          </Link>
          <Link href="/checkout">
            <Button appearance="subtle" icon={<ArrowRight24Regular />}>
              Buy More Leads
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
