'use client';

import { PageHeader } from '@/components/ui/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
import {
  Body1,
  Card,
  Link as FluentLink,
  makeStyles,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  tokens,
} from '@fluentui/react-components';
import { Receipt24Regular } from '@fluentui/react-icons';

const useStyles = makeStyles({
  summaryRow: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 320px',
    gap: '24px',
    marginBottom: '24px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  summaryCard: {
    padding: '24px',
    backgroundColor: tokens.colorBrandBackground2,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  summaryLabel: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground3,
    marginBottom: '8px',
  },
  summaryValue: {
    fontSize: '32px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorBrandForeground1,
  },
  tableCard: {
    padding: '0',
    overflow: 'hidden',
  },
  tableWrap: {
    overflowX: 'auto' as const,
  },
});

const payments = [
  { date: 'Mar 28, 2026', description: 'Lead pack — Auto (25)', amount: '$1,240.00', status: 'paid', receipt: '#RCP-90012' },
  { date: 'Mar 25, 2026', description: 'Lead pack — Home (10)', amount: '$890.00', status: 'paid', receipt: '#RCP-90008' },
  { date: 'Mar 22, 2026', description: 'Subscription — Pro', amount: '$199.00', status: 'paid', receipt: '#RCP-90001' },
  { date: 'Mar 15, 2026', description: 'Lead pack — Life (5)', amount: '$450.00', status: 'failed', receipt: '—' },
  { date: 'Mar 01, 2026', description: 'Credit — refund', amount: '-$120.00', status: 'refunded', receipt: '#RCP-89977' },
];

const totalSpent = 2659;

export default function BillingPage() {
  const styles = useStyles();

  return (
    <div>
      <PageHeader
        title="Billing & payments"
        subtitle="Invoices, charges, and receipts for your account."
      />

      <div className={styles.summaryRow}>
        <Body1 style={{ color: tokens.colorNeutralForeground3, maxWidth: 560 }}>
          Payments are processed securely. Download receipts for your records anytime.
        </Body1>
        <Card className={styles.summaryCard}>
          <div className={styles.summaryLabel}>Total spent (demo)</div>
          <div className={styles.summaryValue}>
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalSpent)}
          </div>
        </Card>
      </div>

      <Card className={styles.tableCard}>
        {payments.length === 0 ? (
          <EmptyState
            icon={<Receipt24Regular style={{ fontSize: 48 }} />}
            title="No payment history"
            description="Your transactions will appear here after your first purchase."
          />
        ) : (
          <div className={styles.tableWrap}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHeaderCell>Date</TableHeaderCell>
                  <TableHeaderCell>Description</TableHeaderCell>
                  <TableHeaderCell>Amount</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell>Receipt</TableHeaderCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((p) => (
                  <TableRow key={`${p.date}-${p.description}`}>
                    <TableCell>{p.date}</TableCell>
                    <TableCell>{p.description}</TableCell>
                    <TableCell>{p.amount}</TableCell>
                    <TableCell>
                      <StatusBadge status={p.status} />
                    </TableCell>
                    <TableCell>
                      {p.receipt !== '—' ? (
                        <FluentLink href="#" inline>
                          {p.receipt}
                        </FluentLink>
                      ) : (
                        '—'
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>
    </div>
  );
}
