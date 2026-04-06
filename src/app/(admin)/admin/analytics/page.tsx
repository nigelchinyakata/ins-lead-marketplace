'use client';

import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import {
  Button,
  Card,
  makeStyles,
  tokens,
} from '@fluentui/react-components';
import {
  ArrowDownload24Regular,
  DataTrending24Regular,
  People24Regular,
  Money24Regular,
  ChartMultiple24Regular,
} from '@fluentui/react-icons';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const useStyles = makeStyles({
  statRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px',
    marginBottom: '24px',
    '@media (max-width: 1024px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    '@media (max-width: 480px)': {
      gridTemplateColumns: '1fr',
    },
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    marginBottom: '24px',
    '@media (max-width: 1000px)': {
      gridTemplateColumns: '1fr',
    },
  },
  chartCard: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    minHeight: '360px',
  },
  chartTitle: {
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  chartArea: {
    width: '100%',
    height: '280px',
  },
  pieRow: {
    display: 'grid',
    gridTemplateColumns: '1fr',
  },
});

const revenueByMonth = [
  { month: 'Nov', revenue: 32400 },
  { month: 'Dec', revenue: 38100 },
  { month: 'Jan', revenue: 35600 },
  { month: 'Feb', revenue: 40200 },
  { month: 'Mar', revenue: 43800 },
  { month: 'Apr', revenue: 41200 },
];

/** Top 10 US states by life insurance leads sold (demo) */
const leadsByStateTop10 = [
  { state: 'CA', count: 412 },
  { state: 'TX', count: 356 },
  { state: 'FL', count: 298 },
  { state: 'NY', count: 241 },
  { state: 'PA', count: 198 },
  { state: 'IL', count: 176 },
  { state: 'OH', count: 162 },
  { state: 'GA', count: 149 },
  { state: 'NC', count: 134 },
  { state: 'MI', count: 118 },
];

const leadSources = [
  { name: 'Web', value: 38 },
  { name: 'Paid ads', value: 27 },
  { name: 'Referral', value: 18 },
  { name: 'Partner', value: 12 },
  { name: 'Other', value: 5 },
];

const PIE_COLORS = ['#0f6cbd', '#107c10', '#ca5010', '#8764b8', '#707070'];

const BRAND_STROKE = '#0f6cbd';
const BAR_FILL = '#0f6cbd';

export default function AdminAnalyticsPage() {
  const styles = useStyles();

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Revenue and life insurance lead performance by state."
        actions={
          <Button appearance="primary" icon={<ArrowDownload24Regular />}>
            Export
          </Button>
        }
      />

      <div className={styles.statRow}>
        <StatCard label="Revenue this month" value="$41,200" icon={<Money24Regular />} change="+8% vs prior month" positive />
        <StatCard label="Leads sold" value="1,823" icon={<People24Regular />} />
        <StatCard label="Conversion rate" value="3.2%" icon={<DataTrending24Regular />} change="+0.4 pts" positive />
        <StatCard label="Avg order value" value="$625" icon={<ChartMultiple24Regular />} />
      </div>

      <div className={styles.chartsGrid}>
        <Card className={styles.chartCard}>
          <div className={styles.chartTitle}>Revenue over time (last 6 months)</div>
          <div className={styles.chartArea}>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={revenueByMonth} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={tokens.colorNeutralStroke2} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: tokens.colorNeutralForeground3 }} />
                <YAxis
                  tick={{ fontSize: 12, fill: tokens.colorNeutralForeground3 }}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip
                  formatter={(value) => [
                    `$${Number(value ?? 0).toLocaleString()}`,
                    'Revenue',
                  ]}
                  contentStyle={{
                    borderRadius: 8,
                    border: `1px solid ${tokens.colorNeutralStroke2}`,
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="revenue" name="Revenue" stroke={BRAND_STROKE} strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className={styles.chartCard}>
          <div className={styles.chartTitle}>Leads by state (top 10)</div>
          <div className={styles.chartArea}>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={leadsByStateTop10} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={tokens.colorNeutralStroke2} />
                <XAxis dataKey="state" tick={{ fontSize: 12, fill: tokens.colorNeutralForeground3 }} />
                <YAxis tick={{ fontSize: 12, fill: tokens.colorNeutralForeground3 }} />
                <Tooltip
                  formatter={(value) => [Number(value ?? 0), 'Leads']}
                  contentStyle={{
                    borderRadius: 8,
                    border: `1px solid ${tokens.colorNeutralStroke2}`,
                  }}
                />
                <Bar dataKey="count" name="Leads" fill={BAR_FILL} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className={styles.pieRow}>
        <Card className={styles.chartCard}>
          <div className={styles.chartTitle}>Lead sources</div>
          <div className={styles.chartArea}>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={leadSources}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius="80%"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {leadSources.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Share']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
