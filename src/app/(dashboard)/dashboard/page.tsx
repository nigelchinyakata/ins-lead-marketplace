'use client';

import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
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
  Call24Regular,
  CheckmarkCircle24Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  statRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px',
    marginBottom: '24px',
    '@media (max-width: 1024px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    '@media (max-width: 600px)': {
      gridTemplateColumns: '1fr',
    },
  },
  tablesGrid: {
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
});

const recentOrders = [
  { id: 'ORD-1042', date: 'Mar 28, 2026', states: 'CA, TX', status: 'fulfilled' },
  { id: 'ORD-1041', date: 'Mar 25, 2026', states: 'FL, GA', status: 'processing' },
  { id: 'ORD-1038', date: 'Mar 22, 2026', states: 'NY', status: 'fulfilled' },
  { id: 'ORD-1035', date: 'Mar 18, 2026', states: 'NY, FL, IL', status: 'pending' },
];

const recentLeads = [
  { name: 'Jordan Lee', email: 'jordan@email.com', state: 'CA', status: 'new', date: 'Apr 1, 2026' },
  { name: 'Sam Rivera', email: 'sam.r@email.com', state: 'TX', status: 'contacted', date: 'Mar 31, 2026' },
  { name: 'Alex Chen', email: 'alex.c@email.com', state: 'FL', status: 'qualified', date: 'Mar 30, 2026' },
  { name: 'Taylor Brooks', email: 'taylor@email.com', state: 'IL', status: 'converted', date: 'Mar 29, 2026' },
];

export default function AgentDashboardPage() {
  const styles = useStyles();

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your leads pipeline and recent activity."
      />

      <div className={styles.statRow}>
        <StatCard label="Total Leads" value={127} icon={<People24Regular />} change="+12% vs last month" positive />
        <StatCard label="New Leads" value={23} icon={<PersonAdd24Regular />} />
        <StatCard label="Contacted" value={45} icon={<Call24Regular />} />
        <StatCard label="Converted" value={18} icon={<CheckmarkCircle24Regular />} change="+3 this week" positive />
      </div>

      <div className={styles.tablesGrid}>
        <Card className={styles.tableCard}>
          <div className={styles.cardTitle}>Recent orders</div>
          <div className={styles.tableWrap}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHeaderCell>Order</TableHeaderCell>
                  <TableHeaderCell>Date</TableHeaderCell>
                  <TableHeaderCell>States</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell>{o.id}</TableCell>
                    <TableCell>{o.date}</TableCell>
                    <TableCell>{o.states}</TableCell>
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
          <div className={styles.cardTitle}>Recent leads</div>
          <div className={styles.tableWrap}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHeaderCell>Name</TableHeaderCell>
                  <TableHeaderCell>State</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell>Date</TableHeaderCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLeads.map((l) => (
                  <TableRow key={l.email}>
                    <TableCell>
                      <div>{l.name}</div>
                      <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 }}>
                        {l.email}
                      </div>
                    </TableCell>
                    <TableCell>{l.state}</TableCell>
                    <TableCell>
                      <StatusBadge status={l.status} />
                    </TableCell>
                    <TableCell>{l.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 24 }}>
        <EmptyState
          title="No scheduled follow-ups"
          description="When you add follow-up tasks, they will appear here."
        />
      </div>
    </div>
  );
}
