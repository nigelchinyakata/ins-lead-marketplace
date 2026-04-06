'use client';

import { Suspense, useCallback, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Button,
  Card,
  Checkbox,
  Divider,
  Input,
  makeStyles,
  MessageBar,
  MessageBarBody,
  SearchBox,
  Spinner,
  tokens,
} from '@fluentui/react-components';
import {
  Cart24Regular,
  Shield24Regular,
  LockClosed24Regular,
  ArrowLeft24Regular,
  Checkmark20Regular,
  Location24Regular,
  Search24Regular,
} from '@fluentui/react-icons';
import { PageHeader } from '@/components/ui/page-header';
import { US_STATES } from '@/types/database';
import Link from 'next/link';

const PRICE_PER_LEAD = 25;
const PACK_SIZE = 10;

const useStyles = makeStyles({
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 400px',
    gap: '32px',
    alignItems: 'start',
    '@media (max-width: 900px)': {
      gridTemplateColumns: '1fr',
    },
  },
  formCard: {
    padding: '32px',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  sectionNumber: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: tokens.colorBrandBackground,
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: tokens.fontWeightBold,
    flexShrink: 0,
  },
  stateSearch: {
    marginBottom: '12px',
  },
  stateGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '4px',
    maxHeight: '320px',
    overflowY: 'auto' as const,
    marginBottom: '12px',
    padding: '4px',
  },
  stateActions: {
    display: 'flex',
    gap: '8px',
    marginBottom: '24px',
  },
  selectedStates: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '6px',
    marginBottom: '24px',
  },
  stateTag: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '4px 10px',
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
    borderRadius: '12px',
  },
  quantitySection: {
    marginBottom: '16px',
  },
  packRow: {
    display: 'flex',
    gap: '8px',
    marginTop: '12px',
    flexWrap: 'wrap' as const,
  },
  packBtn: {
    minWidth: '64px',
  },
  packInfo: {
    marginTop: '10px',
    fontSize: '13px',
    color: tokens.colorNeutralForeground3,
    lineHeight: '1.5',
  },
  summaryCard: {
    padding: '28px',
    position: 'sticky' as const,
    top: '80px',
  },
  summaryTitle: {
    fontSize: '18px',
    fontWeight: tokens.fontWeightBold,
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
    fontSize: '14px',
  },
  summaryLabel: {
    color: tokens.colorNeutralForeground3,
  },
  summaryValue: {
    fontWeight: tokens.fontWeightSemibold,
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0 4px',
  },
  totalLabel: {
    fontSize: '16px',
    fontWeight: tokens.fontWeightBold,
  },
  totalValue: {
    fontSize: '24px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorBrandForeground1,
  },
  features: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '20px',
    padding: '16px',
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusMedium,
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    color: tokens.colorNeutralForeground2,
  },
  securityNote: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '16px',
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '14px',
    color: tokens.colorNeutralForeground3,
    marginBottom: '8px',
  },
  emptyPrompt: {
    textAlign: 'center' as const,
    padding: '32px 16px',
    color: tokens.colorNeutralForeground3,
    fontSize: '14px',
  },
});

const packPresets = [1, 2, 3, 5, 10];

export default function CheckoutPage() {
  return (
    <Suspense fallback={<Spinner label="Loading checkout..." />}>
      <CheckoutContent />
    </Suspense>
  );
}

function CheckoutContent() {
  const styles = useStyles();
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedState = searchParams.get('state') || '';
  const wasCancelled = searchParams.get('cancelled') === 'true';

  const [selectedStates, setSelectedStates] = useState<string[]>(
    preselectedState ? [preselectedState] : []
  );
  const [stateSearch, setStateSearch] = useState('');
  const [packs, setPacks] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(
    wasCancelled ? 'Checkout was cancelled. You can try again when you\'re ready.' : ''
  );
  const [errorIntent, setErrorIntent] = useState<'error' | 'warning'>(
    wasCancelled ? 'warning' : 'error'
  );

  const quantity = packs * PACK_SIZE;
  const total = PRICE_PER_LEAD * quantity;

  const filteredStates = useMemo(() => {
    if (!stateSearch) return US_STATES;
    const q = stateSearch.toLowerCase();
    return US_STATES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q)
    );
  }, [stateSearch]);

  const toggleState = (code: string) => {
    setSelectedStates((prev) =>
      prev.includes(code) ? prev.filter((s) => s !== code) : [...prev, code]
    );
  };

  const selectAll = () => setSelectedStates(US_STATES.map((s) => s.code));
  const clearAll = () => setSelectedStates([]);

  const canCheckout = selectedStates.length > 0 && packs >= 1;

  const handleCheckout = useCallback(async () => {
    if (!canCheckout) return;
    setLoading(true);
    setError('');
    setErrorIntent('error');

    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          states: selectedStates,
          packs,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401) {
          router.push('/login?redirect=/checkout');
          return;
        }
        throw new Error(data.error || 'Checkout failed');
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [canCheckout, selectedStates, packs, router]);

  const stateNames = selectedStates.map(
    (code) => US_STATES.find((s) => s.code === code)?.name || code
  );

  return (
    <div>
      <Link href="/pricing" className={styles.backLink}>
        <ArrowLeft24Regular style={{ fontSize: 16 }} />
        Back to pricing
      </Link>

      <PageHeader
        title="Buy Life Insurance Leads"
        subtitle="Choose your target states and how many packs of 10 leads you need."
      />

      {error && (
        <MessageBar intent={errorIntent} style={{ marginBottom: 16 }}>
          <MessageBarBody>{error}</MessageBarBody>
        </MessageBar>
      )}

      <div className={styles.layout}>
        <div>
          {/* Step 1: States */}
          <Card className={styles.formCard} style={{ marginBottom: 24 }}>
            <div className={styles.sectionTitle}>
              <span className={styles.sectionNumber}>1</span>
              <Location24Regular />
              Select target states
            </div>

            {selectedStates.length > 0 && (
              <div className={styles.selectedStates}>
                {stateNames.map((name, i) => (
                  <span key={selectedStates[i]} className={styles.stateTag}>
                    {name}
                    <span
                      style={{ cursor: 'pointer', marginLeft: 2 }}
                      onClick={() => toggleState(selectedStates[i])}
                    >
                      &times;
                    </span>
                  </span>
                ))}
              </div>
            )}

            <div className={styles.stateSearch}>
              <SearchBox
                placeholder="Search states..."
                value={stateSearch}
                onChange={(_, data) => setStateSearch(data.value)}
                style={{ maxWidth: 300 }}
              />
            </div>

            <div className={styles.stateActions}>
              <Button appearance="subtle" size="small" onClick={selectAll}>
                Select all
              </Button>
              <Button appearance="subtle" size="small" onClick={clearAll}>
                Clear all
              </Button>
              <span style={{ fontSize: 12, color: tokens.colorNeutralForeground3, alignSelf: 'center' }}>
                {selectedStates.length} of {US_STATES.length} selected
              </span>
            </div>

            <div className={styles.stateGrid}>
              {filteredStates.map((state) => (
                <Checkbox
                  key={state.code}
                  label={`${state.name} (${state.code})`}
                  checked={selectedStates.includes(state.code)}
                  onChange={() => toggleState(state.code)}
                />
              ))}
            </div>
          </Card>

          {/* Step 2: Quantity */}
          <Card className={styles.formCard}>
            <div className={styles.sectionTitle}>
              <span className={styles.sectionNumber}>2</span>
              Choose number of packs
            </div>
            <div className={styles.quantitySection}>
              <p className={styles.packInfo} style={{ marginTop: 0, marginBottom: 12 }}>
                Each pack contains <strong>{PACK_SIZE} verified life insurance leads</strong> at ${PRICE_PER_LEAD} per lead.
              </p>

              <div className={styles.packRow}>
                {packPresets.map((p) => (
                  <Button
                    key={p}
                    className={styles.packBtn}
                    appearance={packs === p ? 'primary' : 'outline'}
                    size="medium"
                    onClick={() => setPacks(p)}
                  >
                    {p} {p === 1 ? 'pack' : 'packs'}
                  </Button>
                ))}
              </div>

              <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 14 }}>Custom:</span>
                <Input
                  type="number"
                  min={1}
                  max={100}
                  value={String(packs)}
                  onChange={(_, data) => {
                    const v = parseInt(data.value);
                    if (v >= 1) setPacks(v);
                    else if (!data.value) setPacks(1);
                  }}
                  style={{ width: 80 }}
                />
                <span style={{ fontSize: 13, color: tokens.colorNeutralForeground3 }}>
                  = {quantity} leads
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right — Order Summary */}
        <Card className={styles.summaryCard}>
          <div className={styles.summaryTitle}>
            <Cart24Regular />
            Order Summary
          </div>

          {canCheckout ? (
            <>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Product</span>
                <span className={styles.summaryValue}>Life Insurance Leads</span>
              </div>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>States</span>
                <span className={styles.summaryValue}>
                  {selectedStates.length === US_STATES.length
                    ? 'All 50 states + DC'
                    : `${selectedStates.length} state${selectedStates.length > 1 ? 's' : ''}`}
                </span>
              </div>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Packs</span>
                <span className={styles.summaryValue}>
                  {packs} &times; {PACK_SIZE} leads
                </span>
              </div>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Price per lead</span>
                <span className={styles.summaryValue}>
                  ${PRICE_PER_LEAD.toFixed(2)}
                </span>
              </div>

              <Divider style={{ margin: '8px 0' }} />

              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Total leads</span>
                <span className={styles.summaryValue}>{quantity}</span>
              </div>

              <Divider style={{ margin: '8px 0' }} />

              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Total</span>
                <span className={styles.totalValue}>${total.toFixed(2)}</span>
              </div>

              <Button
                appearance="primary"
                size="large"
                style={{ width: '100%', marginTop: 20 }}
                disabled={!canCheckout || loading}
                onClick={handleCheckout}
                icon={loading ? <Spinner size="tiny" /> : <LockClosed24Regular />}
              >
                {loading ? 'Redirecting to payment...' : 'Proceed to Checkout'}
              </Button>
            </>
          ) : (
            <div className={styles.emptyPrompt}>
              Select at least one state to see your order total.
            </div>
          )}

          <div className={styles.features}>
            <div className={styles.featureItem}>
              <Checkmark20Regular style={{ color: tokens.colorBrandForeground1, flexShrink: 0 }} />
              Verified life insurance leads
            </div>
            <div className={styles.featureItem}>
              <Checkmark20Regular style={{ color: tokens.colorBrandForeground1, flexShrink: 0 }} />
              State-targeted for your market
            </div>
            <div className={styles.featureItem}>
              <Checkmark20Regular style={{ color: tokens.colorBrandForeground1, flexShrink: 0 }} />
              Delivered to your dashboard
            </div>
            <div className={styles.featureItem}>
              <Checkmark20Regular style={{ color: tokens.colorBrandForeground1, flexShrink: 0 }} />
              Replacement guarantee for bad leads
            </div>
          </div>

          <div className={styles.securityNote}>
            <Shield24Regular style={{ flexShrink: 0 }} />
            Secure checkout powered by Stripe.
          </div>
        </Card>
      </div>
    </div>
  );
}
