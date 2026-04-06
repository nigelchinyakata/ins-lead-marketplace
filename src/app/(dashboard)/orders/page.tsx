'use client';

import { Suspense, useState } from 'react';
import { PageHeader } from '@/components/ui/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
import {
  Button,
  Card,
  Divider,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  makeStyles,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  OverlayDrawer,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  tokens,
} from '@fluentui/react-components';
import {
  Cart24Regular,
  Dismiss24Regular,
  Dismiss20Regular,
  CheckmarkCircle24Filled,
  Circle24Regular,
  ArrowCircleRight24Filled,
  DismissCircle24Filled,
  Receipt24Regular,
  Location24Regular,
  People24Regular,
  Money24Regular,
  Clock24Regular,
  CalendarLtr24Regular,
} from '@fluentui/react-icons';
import { useRouter, useSearchParams } from 'next/navigation';

const useStyles = makeStyles({
  tableCard: {
    padding: '0',
    overflow: 'hidden',
    marginTop: '8px',
  },
  tableWrap: {
    overflowX: 'auto' as const,
  },
  clickableRow: {
    cursor: 'pointer',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  successBanner: {
    marginBottom: '16px',
  },
  drawerSection: {
    marginBottom: '24px',
  },
  drawerSectionTitle: {
    fontSize: '13px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground3,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
    marginBottom: '12px',
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  },
  detailItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  detailIcon: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
  },
  detailValue: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0px',
    position: 'relative' as const,
  },
  timelineStep: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    position: 'relative' as const,
    paddingBottom: '20px',
  },
  timelineStepLast: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    position: 'relative' as const,
    paddingBottom: '0px',
  },
  timelineLine: {
    position: 'absolute' as const,
    left: '11px',
    top: '28px',
    bottom: '0',
    width: '2px',
    backgroundColor: tokens.colorNeutralStroke2,
  },
  timelineLineDone: {
    position: 'absolute' as const,
    left: '11px',
    top: '28px',
    bottom: '0',
    width: '2px',
    backgroundColor: tokens.colorBrandBackground,
  },
  timelineContent: {
    flex: 1,
    paddingTop: '2px',
  },
  timelineTitle: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  timelineTitleMuted: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground4,
  },
  timelineDesc: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    marginTop: '2px',
    lineHeight: '1.4',
  },
  timelineDate: {
    fontSize: '11px',
    color: tokens.colorNeutralForeground4,
    marginTop: '4px',
  },
  leadsPreview: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  leadRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusMedium,
    fontSize: '13px',
  },
  leadName: {
    fontWeight: tokens.fontWeightSemibold,
  },
  leadInfo: {
    color: tokens.colorNeutralForeground3,
    fontSize: '12px',
  },
  progressBar: {
    marginTop: '4px',
    marginBottom: '8px',
  },
  progressTrack: {
    height: '6px',
    backgroundColor: tokens.colorNeutralStroke2,
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: '3px',
    transitionProperty: 'width',
    transitionDuration: '0.3s',
  },
  progressLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    marginTop: '4px',
  },
});

interface DemoOrder {
  id: string;
  date: string;
  states: string;
  quantity: number;
  amount: string;
  status: string;
  packs: number;
  fulfilledCount: number;
  paymentDate: string;
  processingDate?: string;
  fulfilledDate?: string;
  leads: { name: string; state: string; status: string }[];
}

const demoOrders: DemoOrder[] = [
  {
    id: 'ORD-1042',
    date: 'Mar 28, 2026',
    states: 'CA, TX',
    quantity: 20,
    packs: 2,
    amount: '$500.00',
    status: 'fulfilled',
    fulfilledCount: 20,
    paymentDate: 'Mar 28, 2026 10:15 AM',
    processingDate: 'Mar 28, 2026 10:16 AM',
    fulfilledDate: 'Mar 29, 2026 2:30 PM',
    leads: [
      { name: 'Maria Garcia', state: 'CA', status: 'new' },
      { name: 'James Wilson', state: 'TX', status: 'contacted' },
      { name: 'Linda Chen', state: 'CA', status: 'qualified' },
      { name: 'Robert Smith', state: 'TX', status: 'new' },
    ],
  },
  {
    id: 'ORD-1041',
    date: 'Mar 25, 2026',
    states: 'FL, GA',
    quantity: 20,
    packs: 2,
    amount: '$500.00',
    status: 'processing',
    fulfilledCount: 12,
    paymentDate: 'Mar 25, 2026 3:42 PM',
    processingDate: 'Mar 25, 2026 3:43 PM',
    leads: [
      { name: 'Sarah Johnson', state: 'FL', status: 'new' },
      { name: 'Mike Davis', state: 'GA', status: 'new' },
      { name: 'Emily Brown', state: 'FL', status: 'contacted' },
    ],
  },
  {
    id: 'ORD-1038',
    date: 'Mar 22, 2026',
    states: 'NY',
    quantity: 10,
    packs: 1,
    amount: '$250.00',
    status: 'fulfilled',
    fulfilledCount: 10,
    paymentDate: 'Mar 22, 2026 9:05 AM',
    processingDate: 'Mar 22, 2026 9:06 AM',
    fulfilledDate: 'Mar 23, 2026 11:20 AM',
    leads: [
      { name: 'David Lee', state: 'NY', status: 'converted' },
      { name: 'Anna Kowalski', state: 'NY', status: 'qualified' },
    ],
  },
  {
    id: 'ORD-1035',
    date: 'Mar 18, 2026',
    states: 'NY, FL, IL',
    quantity: 30,
    packs: 3,
    amount: '$750.00',
    status: 'pending',
    fulfilledCount: 0,
    paymentDate: 'Mar 18, 2026 1:22 PM',
    leads: [],
  },
  {
    id: 'ORD-1029',
    date: 'Mar 10, 2026',
    states: 'WA, OR',
    quantity: 20,
    packs: 2,
    amount: '$500.00',
    status: 'cancelled',
    fulfilledCount: 0,
    paymentDate: 'Mar 10, 2026 11:00 AM',
    leads: [],
  },
];

const STATUS_STEPS = ['pending', 'processing', 'fulfilled'] as const;

function getStepIndex(status: string): number {
  if (status === 'cancelled') return -1;
  return STATUS_STEPS.indexOf(status as typeof STATUS_STEPS[number]);
}

function getProgressColor(status: string): string {
  if (status === 'fulfilled') return '#2e7d32';
  if (status === 'processing') return tokens.colorBrandBackground;
  if (status === 'cancelled') return tokens.colorPaletteRedBackground3;
  return tokens.colorPaletteYellowBackground3;
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<Spinner label="Loading orders..." />}>
      <OrdersContent />
    </Suspense>
  );
}

function OrdersContent() {
  const styles = useStyles();
  const router = useRouter();
  const searchParams = useSearchParams();
  const showSuccess = searchParams.get('success') === 'true';
  const [dismissed, setDismissed] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<DemoOrder | null>(null);

  const currentStep = selectedOrder ? getStepIndex(selectedOrder.status) : -1;
  const isCancelled = selectedOrder?.status === 'cancelled';
  const progressPct = selectedOrder
    ? selectedOrder.quantity > 0
      ? Math.round((selectedOrder.fulfilledCount / selectedOrder.quantity) * 100)
      : 0
    : 0;

  return (
    <div>
      {showSuccess && !dismissed && (
        <MessageBar
          intent="success"
          className={styles.successBanner}
          layout="multiline"
        >
          <MessageBarBody>
            <MessageBarTitle>Order placed successfully!</MessageBarTitle>
            Your payment was processed and your order is now being fulfilled.
            Leads will appear in your dashboard within 24–48 hours.
          </MessageBarBody>
          <Button
            appearance="subtle"
            icon={<Dismiss24Regular />}
            size="small"
            onClick={() => setDismissed(true)}
          />
        </MessageBar>
      )}

      <PageHeader
        title="My Orders"
        subtitle="Track lead pack purchases and delivery status. Click any order for details."
        actions={
          <Button
            appearance="primary"
            onClick={() => router.push('/checkout')}
          >
            Buy leads
          </Button>
        }
      />

      <Card className={styles.tableCard}>
        <div className={styles.tableWrap}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Order ID</TableHeaderCell>
                <TableHeaderCell>Date</TableHeaderCell>
                <TableHeaderCell>States</TableHeaderCell>
                <TableHeaderCell>Quantity</TableHeaderCell>
                <TableHeaderCell>Amount</TableHeaderCell>
                <TableHeaderCell>Progress</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demoOrders.map((o) => {
                const pct =
                  o.quantity > 0
                    ? Math.round((o.fulfilledCount / o.quantity) * 100)
                    : 0;
                return (
                  <TableRow
                    key={o.id}
                    className={styles.clickableRow}
                    onClick={() => setSelectedOrder(o)}
                  >
                    <TableCell
                      style={{ fontWeight: tokens.fontWeightSemibold }}
                    >
                      {o.id}
                    </TableCell>
                    <TableCell>{o.date}</TableCell>
                    <TableCell>{o.states}</TableCell>
                    <TableCell>
                      {o.fulfilledCount}/{o.quantity}
                    </TableCell>
                    <TableCell>{o.amount}</TableCell>
                    <TableCell style={{ minWidth: 100 }}>
                      <div className={styles.progressTrack}>
                        <div
                          className={styles.progressFill}
                          style={{
                            width: `${pct}%`,
                            backgroundColor: getProgressColor(o.status),
                          }}
                        />
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: tokens.colorNeutralForeground4,
                          marginTop: 2,
                        }}
                      >
                        {pct}%
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>

      <div style={{ marginTop: tokens.spacingVerticalXXL }}>
        <EmptyState
          icon={<Cart24Regular style={{ fontSize: 48 }} />}
          title="Order support"
          description="Questions about a charge? Contact support with your order ID."
        />
      </div>

      {/* Order Detail Drawer */}
      <OverlayDrawer
        open={!!selectedOrder}
        onOpenChange={(_, { open }) => {
          if (!open) setSelectedOrder(null);
        }}
        position="end"
        size="medium"
      >
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <Button
                appearance="subtle"
                icon={<Dismiss20Regular />}
                onClick={() => setSelectedOrder(null)}
              />
            }
          >
            Order {selectedOrder?.id}
          </DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>
          {selectedOrder && (
            <>
              {/* Status + Progress */}
              <div className={styles.drawerSection}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                  }}
                >
                  <StatusBadge status={selectedOrder.status} />
                  <span
                    style={{
                      fontSize: 13,
                      color: tokens.colorNeutralForeground3,
                    }}
                  >
                    {selectedOrder.fulfilledCount} of {selectedOrder.quantity}{' '}
                    leads delivered
                  </span>
                </div>
                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressFill}
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: getProgressColor(selectedOrder.status),
                    }}
                  />
                </div>
                <div className={styles.progressLabel}>
                  <span>{progressPct}% complete</span>
                  <span>
                    {selectedOrder.fulfilledCount}/{selectedOrder.quantity}
                  </span>
                </div>
              </div>

              <Divider />

              {/* Order Details */}
              <div className={styles.drawerSection} style={{ marginTop: 24 }}>
                <div className={styles.drawerSectionTitle}>Order Details</div>
                <div className={styles.detailGrid}>
                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <CalendarLtr24Regular style={{ fontSize: 14 }} />
                      Order date
                    </div>
                    <div className={styles.detailValue}>
                      {selectedOrder.date}
                    </div>
                  </div>
                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <Receipt24Regular style={{ fontSize: 14 }} />
                      Order ID
                    </div>
                    <div className={styles.detailValue}>
                      {selectedOrder.id}
                    </div>
                  </div>
                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <Location24Regular style={{ fontSize: 14 }} />
                      Target states
                    </div>
                    <div className={styles.detailValue}>
                      {selectedOrder.states}
                    </div>
                  </div>
                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <People24Regular style={{ fontSize: 14 }} />
                      Quantity
                    </div>
                    <div className={styles.detailValue}>
                      {selectedOrder.quantity} leads ({selectedOrder.packs} pack
                      {selectedOrder.packs > 1 ? 's' : ''})
                    </div>
                  </div>
                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <Money24Regular style={{ fontSize: 14 }} />
                      Amount
                    </div>
                    <div className={styles.detailValue}>
                      {selectedOrder.amount}
                    </div>
                  </div>
                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <Clock24Regular style={{ fontSize: 14 }} />
                      Est. delivery
                    </div>
                    <div className={styles.detailValue}>24–48 hours</div>
                  </div>
                </div>
              </div>

              <Divider />

              {/* Status Timeline */}
              <div className={styles.drawerSection} style={{ marginTop: 24 }}>
                <div className={styles.drawerSectionTitle}>
                  Order Progress
                </div>
                <div className={styles.timeline}>
                  {/* Step: Payment Received */}
                  <div className={styles.timelineStep}>
                    {currentStep >= 0 || isCancelled ? (
                      <CheckmarkCircle24Filled
                        style={{ color: '#2e7d32', flexShrink: 0 }}
                      />
                    ) : (
                      <Circle24Regular
                        style={{
                          color: tokens.colorNeutralStroke2,
                          flexShrink: 0,
                        }}
                      />
                    )}
                    <div
                      className={
                        currentStep >= 0
                          ? styles.timelineLineDone
                          : styles.timelineLine
                      }
                    />
                    <div className={styles.timelineContent}>
                      <div className={styles.timelineTitle}>
                        Payment received
                      </div>
                      <div className={styles.timelineDesc}>
                        Your payment was confirmed and the order was created.
                      </div>
                      <div className={styles.timelineDate}>
                        {selectedOrder.paymentDate}
                      </div>
                    </div>
                  </div>

                  {/* Step: Processing */}
                  <div className={styles.timelineStep}>
                    {isCancelled ? (
                      <DismissCircle24Filled
                        style={{
                          color: tokens.colorPaletteRedForeground1,
                          flexShrink: 0,
                        }}
                      />
                    ) : currentStep >= 1 ? (
                      <CheckmarkCircle24Filled
                        style={{ color: '#2e7d32', flexShrink: 0 }}
                      />
                    ) : currentStep === 0 ? (
                      <ArrowCircleRight24Filled
                        style={{
                          color: tokens.colorBrandForeground1,
                          flexShrink: 0,
                        }}
                      />
                    ) : (
                      <Circle24Regular
                        style={{
                          color: tokens.colorNeutralStroke2,
                          flexShrink: 0,
                        }}
                      />
                    )}
                    <div
                      className={
                        currentStep >= 1
                          ? styles.timelineLineDone
                          : styles.timelineLine
                      }
                    />
                    <div className={styles.timelineContent}>
                      <div
                        className={
                          isCancelled
                            ? styles.timelineTitle
                            : currentStep >= 1
                              ? styles.timelineTitle
                              : currentStep === 0
                                ? styles.timelineTitle
                                : styles.timelineTitleMuted
                        }
                      >
                        {isCancelled
                          ? 'Order cancelled'
                          : 'Assigning leads'}
                      </div>
                      <div className={styles.timelineDesc}>
                        {isCancelled
                          ? 'This order was cancelled. Payment has been refunded.'
                          : 'Our team is matching verified leads from your target states.'}
                      </div>
                      {selectedOrder.processingDate && !isCancelled && (
                        <div className={styles.timelineDate}>
                          {selectedOrder.processingDate}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Step: Fulfilled */}
                  {!isCancelled && (
                    <div className={styles.timelineStepLast}>
                      {currentStep >= 2 ? (
                        <CheckmarkCircle24Filled
                          style={{ color: '#2e7d32', flexShrink: 0 }}
                        />
                      ) : currentStep === 1 ? (
                        <ArrowCircleRight24Filled
                          style={{
                            color: tokens.colorBrandForeground1,
                            flexShrink: 0,
                          }}
                        />
                      ) : (
                        <Circle24Regular
                          style={{
                            color: tokens.colorNeutralStroke2,
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <div className={styles.timelineContent}>
                        <div
                          className={
                            currentStep >= 2
                              ? styles.timelineTitle
                              : currentStep === 1
                                ? styles.timelineTitle
                                : styles.timelineTitleMuted
                          }
                        >
                          Leads delivered
                        </div>
                        <div className={styles.timelineDesc}>
                          {currentStep >= 2
                            ? 'All leads have been assigned and are available in your dashboard.'
                            : 'Leads will appear in your dashboard once assignment is complete.'}
                        </div>
                        {selectedOrder.fulfilledDate && (
                          <div className={styles.timelineDate}>
                            {selectedOrder.fulfilledDate}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Assigned Leads Preview */}
              {selectedOrder.leads.length > 0 && (
                <>
                  <Divider />
                  <div
                    className={styles.drawerSection}
                    style={{ marginTop: 24 }}
                  >
                    <div className={styles.drawerSectionTitle}>
                      Assigned Leads ({selectedOrder.leads.length} shown)
                    </div>
                    <div className={styles.leadsPreview}>
                      {selectedOrder.leads.map((lead, i) => (
                        <div key={i} className={styles.leadRow}>
                          <div>
                            <div className={styles.leadName}>{lead.name}</div>
                            <div className={styles.leadInfo}>
                              {lead.state} · Life Insurance
                            </div>
                          </div>
                          <StatusBadge status={lead.status} />
                        </div>
                      ))}
                    </div>
                    {selectedOrder.fulfilledCount >
                      selectedOrder.leads.length && (
                      <Button
                        appearance="subtle"
                        size="small"
                        style={{ marginTop: 8 }}
                        onClick={() => {
                          setSelectedOrder(null);
                          router.push('/leads');
                        }}
                      >
                        View all {selectedOrder.fulfilledCount} leads →
                      </Button>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </DrawerBody>
      </OverlayDrawer>
    </div>
  );
}
