'use client';

import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  Card,
  makeStyles,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  tokens,
} from '@fluentui/react-components';
import {
  People24Regular,
  PersonAdd24Regular,
  CheckmarkCircle24Regular,
  Money24Regular,
  Cart24Regular,
  Warning24Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  statRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '16px',
    marginBottom: '24px',
    '@media (max-width: 1200px)': {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
    '@media (max-width: 768px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    '@media (max-width: 480px)': {
      gridTemplateColumns: '1fr',
    },
  },
  sectionGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    '@media (max-width: 900px)': {
      gridTemplateColumns: '1fr',
    },
  },
  tableCard: {
    padding: '0',
    overflow: 'hidden',
  },
  cardTitle: {
    padding: '16px 20px',
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    color: tokens.colorNeutralForeground1,
  },
  tableWrap: {
    overflowX: 'auto' as const,
  },
  alertList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '16px 20px 20px',
  },
  alertRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '12px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorPaletteYellowBackground2,
    border: `1px solid ${tokens.colorPaletteYellowBorder1}`,
  },
  alertText: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground1,
  },
  alertMeta: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground3,
    marginTop: '4px',
  },
  iconWarn: {
    color: tokens.colorPaletteDarkOrangeForeground1,
    flexShrink: 0,
    marginTop: '2px',
  },
});

/** Life insurance leads sold by state; packs of 10 @ $25/lead */
const recentOrders = [
  { id: 'ORD-1042', agent: 'North Star Agency', date: 'Mar 28, 2026', states: ['CA', 'NV', 'AZ'] as string[], qty: 30, amount: '$750', status: 'fulfilled' },
  { id: 'ORD-1041', agent: 'Summit Insurance', date: 'Mar 25, 2026', states: ['TX', 'OK'] as string[], qty: 20, amount: '$500', status: 'processing' },
  { id: 'ORD-1038', agent: 'Coastal Brokers', date: 'Mar 22, 2026', states: ['FL', 'GA'] as string[], qty: 10, amount: '$250', status: 'fulfilled' },
  { id: 'ORD-1035', agent: 'Metro Leads Co.', date: 'Mar 18, 2026', states: ['NY', 'NJ', 'CT'] as string[], qty: 40, amount: '$1,000', status: 'pending' },
  { id: 'ORD-1032', agent: 'Prairie Group', date: 'Mar 15, 2026', states: ['IL', 'WI', 'MN'] as string[], qty: 30, amount: '$750', status: 'processing' },
];

const lowInventoryAlerts = [
  { state: 'CA', remaining: 18, threshold: 50 },
  { state: 'TX', remaining: 32, threshold: 60 },
  { state: 'FL', remaining: 24, threshold: 45 },
];

function formatStates(states: string[]) {
  return states.join(', ');
}

export default function AdminOverviewPage() {
  const styles = useStyles();

  return (
    <div>
      <PageHeader
        title="Admin Overview"
        subtitle="Platform-wide life insurance leads by state, orders, and revenue at a glance."
      />

      <div className={styles.statRow}>
        <StatCard label="Total Leads" value="2,450" icon={<People24Regular />} />
        <StatCard label="Sold Leads" value="1,823" icon={<PersonAdd24Regular />} />
        <StatCard label="Available" value="627" icon={<CheckmarkCircle24Regular />} />
        <StatCard label="Revenue" value="$45,680" icon={<Money24Regular />} />
        <StatCard label="Pending Orders" value={12} icon={<Cart24Regular />} />
      </div>

      <div className={styles.sectionGrid}>
        <Card className={styles.tableCard}>
          <div className={styles.cardTitle}>Recent orders</div>
          <div className={styles.tableWrap}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHeaderCell>Order</TableHeaderCell>
                  <TableHeaderCell>Agent</TableHeaderCell>
                  <TableHeaderCell>Date</TableHeaderCell>
                  <TableHeaderCell>States</TableHeaderCell>
                  <TableHeaderCell>Qty</TableHeaderCell>
                  <TableHeaderCell>Amount</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell style={{ fontWeight: tokens.fontWeightSemibold }}>{o.id}</TableCell>
                    <TableCell>{o.agent}</TableCell>
                    <TableCell>{o.date}</TableCell>
                    <TableCell>{formatStates(o.states)}</TableCell>
                    <TableCell>{o.qty}</TableCell>
                    <TableCell>{o.amount}</TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        <Card className={styles.tableCard}>
          <div className={styles.cardTitle}>Low inventory alerts</div>
          <div className={styles.alertList}>
            {lowInventoryAlerts.map((a) => (
              <div key={a.state} className={styles.alertRow}>
                <Warning24Regular className={styles.iconWarn} />
                <div>
                  <div className={styles.alertText}>
                    <strong>{a.state}</strong> life insurance leads are running low
                  </div>
                  <div className={styles.alertMeta}>
                    {a.remaining} available (threshold {a.threshold})
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
