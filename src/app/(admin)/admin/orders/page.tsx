'use client';

import { PageHeader } from '@/components/ui/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Divider,
  Dropdown,
  Field,
  Input,
  makeStyles,
  MessageBar,
  MessageBarBody,
  Option,
  OverlayDrawer,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  ProgressBar,
  Radio,
  RadioGroup,
  SearchBox,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  tokens,
  Tooltip,
} from '@fluentui/react-components';
import {
  Dismiss24Regular,
  CheckmarkCircle20Filled,
  Circle20Regular,
  Clock20Regular,
  ArrowSortDown20Regular,
  PersonAvailable20Regular,
  Database20Regular,
  Star20Regular,
  Info20Regular,
} from '@fluentui/react-icons';
import { useCallback, useMemo, useState } from 'react';

const useStyles = makeStyles({
  toolbar: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '12px',
    alignItems: 'flex-end',
    marginBottom: '20px',
  },
  search: {
    flex: '1',
    minWidth: '220px',
    maxWidth: '400px',
  },
  filterField: {
    minWidth: '160px',
  },
  dateRow: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap' as const,
  },
  tableCard: {
    padding: '0',
    overflow: 'hidden',
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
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
  progressCell: {
    minWidth: '120px',
  },
  drawerBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  sectionTitle: {
    fontSize: '15px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
  detailItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  detailLabel: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
  },
  detailValue: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  fullWidth: {
    gridColumn: '1 / -1',
  },
  stateTagRow: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '6px',
  },
  stateTag: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '3px 10px',
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
    borderRadius: '12px',
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0px',
    paddingLeft: '4px',
  },
  timelineStep: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    position: 'relative' as const,
    paddingBottom: '20px',
  },
  timelineConnector: {
    position: 'absolute' as const,
    left: '9px',
    top: '22px',
    bottom: '0',
    width: '2px',
    backgroundColor: tokens.colorNeutralStroke2,
  },
  timelineConnectorDone: {
    position: 'absolute' as const,
    left: '9px',
    top: '22px',
    bottom: '0',
    width: '2px',
    backgroundColor: '#4caf50',
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  timelineSub: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    marginTop: '2px',
  },
  assignCard: {
    padding: '20px',
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground3,
  },
  sourceOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    backgroundColor: tokens.colorNeutralBackground1,
    marginBottom: '8px',
    cursor: 'pointer',
  },
  sourceOptionSelected: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    borderRadius: tokens.borderRadiusMedium,
    border: `2px solid ${tokens.colorBrandStroke1}`,
    backgroundColor: tokens.colorBrandBackground2,
    marginBottom: '8px',
    cursor: 'pointer',
  },
  sourceIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  sourceInfo: {
    flex: 1,
  },
  sourceName: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  sourceDesc: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
  },
  sourceCount: {
    fontSize: '13px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorBrandForeground1,
  },
  assignActions: {
    display: 'flex',
    gap: '8px',
    marginTop: '16px',
  },
  leadTable: {
    marginTop: '8px',
    borderRadius: tokens.borderRadiusMedium,
    overflow: 'hidden',
    border: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  emptyLeads: {
    padding: '24px',
    textAlign: 'center' as const,
    color: tokens.colorNeutralForeground3,
    fontSize: '13px',
  },
  progressSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '8px',
  },
  progressLabel: {
    fontSize: '13px',
    color: tokens.colorNeutralForeground3,
    whiteSpace: 'nowrap' as const,
  },
  progressValue: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorBrandForeground1,
    whiteSpace: 'nowrap' as const,
  },
});

type OrderStatus = 'pending' | 'processing' | 'fulfilled' | 'cancelled';
type LeadSource = 'premium' | 'standard';

interface AssignedLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  state: string;
  source: LeadSource;
  assignedAt: string;
}

interface AdminOrder {
  id: string;
  agent: string;
  agentEmail: string;
  states: string[];
  qty: number;
  amount: string;
  status: OrderStatus;
  date: string;
  assignedLeads: AssignedLead[];
  stripeSessionId?: string;
}

const US_STATE_CODES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA',
  'KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT',
  'VA','WA','WV','WI','WY','DC',
] as const;

const demoLeadsPool: AssignedLead[] = [
  { id: 'L-001', name: 'Maria Gonzalez', email: 'maria.g@email.com', phone: '(213) 555-0142', state: 'CA', source: 'premium', assignedAt: '2026-03-28T10:30:00Z' },
  { id: 'L-002', name: 'James Chen', email: 'j.chen@email.com', phone: '(213) 555-0198', state: 'CA', source: 'premium', assignedAt: '2026-03-28T10:30:00Z' },
  { id: 'L-003', name: 'Robert Williams', email: 'rwilliams@email.com', phone: '(702) 555-0133', state: 'NV', source: 'standard', assignedAt: '2026-03-28T10:31:00Z' },
  { id: 'L-004', name: 'Patricia Johnson', email: 'pj@email.com', phone: '(602) 555-0177', state: 'AZ', source: 'premium', assignedAt: '2026-03-28T10:31:00Z' },
  { id: 'L-005', name: 'Michael Brown', email: 'mbrown@email.com', phone: '(213) 555-0201', state: 'CA', source: 'standard', assignedAt: '2026-03-28T10:32:00Z' },
  { id: 'L-006', name: 'Linda Davis', email: 'ldavis@email.com', phone: '(702) 555-0155', state: 'NV', source: 'premium', assignedAt: '2026-03-28T10:32:00Z' },
  { id: 'L-007', name: 'David Martinez', email: 'dmartinez@email.com', phone: '(602) 555-0188', state: 'AZ', source: 'standard', assignedAt: '2026-03-28T10:33:00Z' },
  { id: 'L-008', name: 'Susan Anderson', email: 'sanderson@email.com', phone: '(213) 555-0211', state: 'CA', source: 'premium', assignedAt: '2026-03-28T10:33:00Z' },
  { id: 'L-009', name: 'Daniel Taylor', email: 'dtaylor@email.com', phone: '(702) 555-0166', state: 'NV', source: 'standard', assignedAt: '2026-03-28T10:34:00Z' },
  { id: 'L-010', name: 'Jessica Thomas', email: 'jthomas@email.com', phone: '(602) 555-0199', state: 'AZ', source: 'premium', assignedAt: '2026-03-28T10:34:00Z' },
  { id: 'L-011', name: 'Sarah Wilson', email: 'swilson@email.com', phone: '(512) 555-0142', state: 'TX', source: 'premium', assignedAt: '2026-03-25T14:00:00Z' },
  { id: 'L-012', name: 'Christopher Lee', email: 'clee@email.com', phone: '(405) 555-0188', state: 'OK', source: 'standard', assignedAt: '2026-03-25T14:01:00Z' },
  { id: 'L-013', name: 'Karen Harris', email: 'kharris@email.com', phone: '(512) 555-0155', state: 'TX', source: 'premium', assignedAt: '2026-03-25T14:01:00Z' },
  { id: 'L-014', name: 'Matthew Clark', email: 'mclark@email.com', phone: '(405) 555-0199', state: 'OK', source: 'standard', assignedAt: '2026-03-25T14:02:00Z' },
];

const demoOrders: AdminOrder[] = [
  {
    id: 'ORD-1042', agent: 'North Star Agency', agentEmail: 'agent@northstar.com',
    states: ['CA', 'NV', 'AZ'], qty: 30, amount: '$750.00', status: 'fulfilled',
    date: '2026-03-28', stripeSessionId: 'cs_test_a1b2c3d4',
    assignedLeads: demoLeadsPool.slice(0, 10),
  },
  {
    id: 'ORD-1041', agent: 'Summit Insurance', agentEmail: 'orders@summit.com',
    states: ['TX', 'OK'], qty: 20, amount: '$500.00', status: 'processing',
    date: '2026-03-25', stripeSessionId: 'cs_test_e5f6g7h8',
    assignedLeads: demoLeadsPool.slice(10, 14),
  },
  {
    id: 'ORD-1038', agent: 'Coastal Brokers', agentEmail: 'leads@coastal.com',
    states: ['FL', 'GA'], qty: 10, amount: '$250.00', status: 'fulfilled',
    date: '2026-03-22',
    assignedLeads: [
      { id: 'L-020', name: 'Amanda Foster', email: 'afoster@email.com', phone: '(305) 555-0100', state: 'FL', source: 'premium', assignedAt: '2026-03-22T09:00:00Z' },
      { id: 'L-021', name: 'Brian Scott', email: 'bscott@email.com', phone: '(404) 555-0111', state: 'GA', source: 'standard', assignedAt: '2026-03-22T09:01:00Z' },
      { id: 'L-022', name: 'Catherine Reed', email: 'creed@email.com', phone: '(305) 555-0122', state: 'FL', source: 'premium', assignedAt: '2026-03-22T09:01:00Z' },
      { id: 'L-023', name: 'Derek Palmer', email: 'dpalmer@email.com', phone: '(404) 555-0133', state: 'GA', source: 'standard', assignedAt: '2026-03-22T09:02:00Z' },
      { id: 'L-024', name: 'Emily Brooks', email: 'ebrooks@email.com', phone: '(305) 555-0144', state: 'FL', source: 'premium', assignedAt: '2026-03-22T09:02:00Z' },
      { id: 'L-025', name: 'Frank Hughes', email: 'fhughes@email.com', phone: '(404) 555-0155', state: 'GA', source: 'standard', assignedAt: '2026-03-22T09:03:00Z' },
      { id: 'L-026', name: 'Grace Cooper', email: 'gcooper@email.com', phone: '(305) 555-0166', state: 'FL', source: 'premium', assignedAt: '2026-03-22T09:03:00Z' },
      { id: 'L-027', name: 'Henry Bell', email: 'hbell@email.com', phone: '(404) 555-0177', state: 'GA', source: 'standard', assignedAt: '2026-03-22T09:04:00Z' },
      { id: 'L-028', name: 'Isabel Murphy', email: 'imurphy@email.com', phone: '(305) 555-0188', state: 'FL', source: 'premium', assignedAt: '2026-03-22T09:04:00Z' },
      { id: 'L-029', name: 'Jack Rivera', email: 'jrivera@email.com', phone: '(404) 555-0199', state: 'GA', source: 'standard', assignedAt: '2026-03-22T09:05:00Z' },
    ],
  },
  {
    id: 'ORD-1035', agent: 'Metro Leads Co.', agentEmail: 'admin@metroleads.com',
    states: ['NY', 'NJ', 'CT'], qty: 40, amount: '$1,000.00', status: 'pending',
    date: '2026-03-18', assignedLeads: [],
  },
  {
    id: 'ORD-1032', agent: 'Prairie Group', agentEmail: 'team@prairie.com',
    states: ['IL', 'WI', 'MN'], qty: 30, amount: '$750.00', status: 'processing',
    date: '2026-03-15',
    assignedLeads: [
      { id: 'L-030', name: 'Kevin Wright', email: 'kwright@email.com', phone: '(312) 555-0100', state: 'IL', source: 'premium', assignedAt: '2026-03-16T11:00:00Z' },
      { id: 'L-031', name: 'Laura Young', email: 'lyoung@email.com', phone: '(414) 555-0111', state: 'WI', source: 'standard', assignedAt: '2026-03-16T11:01:00Z' },
    ],
  },
  {
    id: 'ORD-1029', agent: 'Harbor Financial', agentEmail: 'info@harbor.com',
    states: ['WA', 'OR'], qty: 20, amount: '$500.00', status: 'cancelled',
    date: '2026-03-10', assignedLeads: [],
  },
  {
    id: 'ORD-1024', agent: 'Summit Insurance', agentEmail: 'orders@summit.com',
    states: ['OH', 'PA', 'MI'], qty: 50, amount: '$1,250.00', status: 'pending',
    date: '2026-03-05', assignedLeads: [],
  },
  {
    id: 'ORD-1018', agent: 'North Star Agency', agentEmail: 'agent@northstar.com',
    states: ['NC', 'SC', 'VA'], qty: 60, amount: '$1,500.00', status: 'fulfilled',
    date: '2026-02-28',
    assignedLeads: Array.from({ length: 60 }, (_, i) => ({
      id: `L-${100 + i}`,
      name: `Lead ${100 + i}`,
      email: `lead${100 + i}@email.com`,
      phone: `(555) 555-${String(i).padStart(4, '0')}`,
      state: ['NC', 'SC', 'VA'][i % 3],
      source: (i % 2 === 0 ? 'premium' : 'standard') as LeadSource,
      assignedAt: `2026-02-28T${String(9 + Math.floor(i / 20)).padStart(2, '0')}:${String((i * 3) % 60).padStart(2, '0')}:00Z`,
    })),
  },
];

const demoInventory: Record<LeadSource, Record<string, number>> = {
  premium: { CA: 45, NV: 22, AZ: 18, TX: 67, OK: 12, FL: 38, GA: 25, NY: 89, NJ: 31, CT: 15, IL: 42, WI: 11, MN: 19, WA: 28, OR: 14, OH: 33, PA: 41, MI: 27, NC: 36, SC: 13, VA: 29 },
  standard: { CA: 82, NV: 34, AZ: 28, TX: 93, OK: 21, FL: 55, GA: 38, NY: 112, NJ: 44, CT: 22, IL: 63, WI: 18, MN: 25, WA: 37, OR: 20, OH: 48, PA: 56, MI: 35, NC: 47, SC: 19, VA: 40 },
};

function formatDisplayDate(iso: string) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function getAvailableCount(source: LeadSource, states: string[]): number {
  const inv = demoInventory[source];
  return states.reduce((sum, s) => sum + (inv[s] || 0), 0);
}

export default function AdminOrdersPage() {
  const styles = useStyles();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [stateFilter, setStateFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>(demoOrders);

  const [assignSource, setAssignSource] = useState<LeadSource>('premium');
  const [autoAssign, setAutoAssign] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [assignSuccess, setAssignSuccess] = useState('');

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const q = query.trim().toLowerCase();
      const statesStr = o.states.join(' ').toLowerCase();
      const matchesQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.agent.toLowerCase().includes(q) ||
        statesStr.includes(q);
      const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
      const matchesState = stateFilter === 'all' || o.states.includes(stateFilter);
      const tFrom = dateFrom ? new Date(dateFrom).getTime() : null;
      const tTo = dateTo ? new Date(dateTo + 'T23:59:59').getTime() : null;
      const orderT = new Date(o.date + 'T12:00:00').getTime();
      const matchesFrom = tFrom == null || orderT >= tFrom;
      const matchesTo = tTo == null || orderT <= tTo;
      return matchesQuery && matchesStatus && matchesState && matchesFrom && matchesTo;
    });
  }, [orders, query, statusFilter, stateFilter, dateFrom, dateTo]);

  const openOrderDetail = useCallback((order: AdminOrder) => {
    setSelectedOrder(order);
    setDrawerOpen(true);
    setAssignSuccess('');
    setAssignSource('premium');
    setAutoAssign(true);
  }, []);

  const getTimelineSteps = useCallback((order: AdminOrder) => {
    const fulfilled = order.assignedLeads.length;
    const progress = fulfilled / order.qty;

    const steps = [
      {
        label: 'Order placed',
        desc: `Received on ${formatDisplayDate(order.date)}`,
        done: true,
        time: order.date,
      },
      {
        label: 'Payment confirmed',
        desc: order.status === 'cancelled' ? 'Cancelled — payment refunded' : 'Payment processed via Stripe',
        done: order.status !== 'pending' && order.status !== 'cancelled',
        time: order.status !== 'pending' ? order.date : null,
      },
      {
        label: 'Lead assignment',
        desc: fulfilled > 0
          ? `${fulfilled} of ${order.qty} leads assigned (${Math.round(progress * 100)}%)`
          : 'Awaiting lead assignment',
        done: fulfilled >= order.qty,
        inProgress: fulfilled > 0 && fulfilled < order.qty,
        time: order.assignedLeads.length > 0 ? order.assignedLeads[0].assignedAt : null,
      },
      {
        label: 'Order fulfilled',
        desc: order.status === 'fulfilled' ? 'All leads delivered' : 'Pending fulfillment',
        done: order.status === 'fulfilled',
        time: order.status === 'fulfilled' ? order.assignedLeads[order.assignedLeads.length - 1]?.assignedAt || order.date : null,
      },
    ];
    return steps;
  }, []);

  const handleAssign = useCallback(() => {
    if (!selectedOrder) return;
    setAssigning(true);

    setTimeout(() => {
      const remaining = selectedOrder.qty - selectedOrder.assignedLeads.length;
      const newLeads: AssignedLead[] = Array.from({ length: remaining }, (_, i) => {
        const stateIdx = i % selectedOrder.states.length;
        const now = new Date();
        return {
          id: `L-NEW-${Date.now()}-${i}`,
          name: `New Lead ${i + 1}`,
          email: `newlead${i + 1}@email.com`,
          phone: `(555) ${String(Math.floor(Math.random() * 900) + 100).padStart(3, '0')}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
          state: selectedOrder.states[stateIdx],
          source: assignSource,
          assignedAt: new Date(now.getTime() + i * 1000).toISOString(),
        };
      });

      const updatedOrder: AdminOrder = {
        ...selectedOrder,
        assignedLeads: [...selectedOrder.assignedLeads, ...newLeads],
        status: 'fulfilled',
      };

      setOrders((prev) => prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o)));
      setSelectedOrder(updatedOrder);
      setAssigning(false);
      setAssignSuccess(
        `Successfully assigned ${remaining} ${assignSource} leads${autoAssign ? ' (auto-selected by timestamp)' : ''}.`
      );
    }, 1500);
  }, [selectedOrder, assignSource, autoAssign]);

  const selectedRemaining = selectedOrder
    ? selectedOrder.qty - selectedOrder.assignedLeads.length
    : 0;

  const premiumAvailable = selectedOrder ? getAvailableCount('premium', selectedOrder.states) : 0;
  const standardAvailable = selectedOrder ? getAvailableCount('standard', selectedOrder.states) : 0;

  return (
    <div>
      <PageHeader
        title="Order Management"
        subtitle="Search, filter, and fulfill agent orders for life insurance leads by state."
      />

      <div className={styles.toolbar}>
        <div className={styles.search}>
          <SearchBox
            placeholder="Search by order ID, agent, or state code"
            value={query}
            onChange={(_, d) => setQuery(d.value)}
          />
        </div>
        <Field label="State" className={styles.filterField}>
          <Dropdown
            placeholder="State"
            selectedOptions={[stateFilter]}
            onOptionSelect={(_, data) => setStateFilter(data.optionValue ?? 'all')}
          >
            <Option value="all">All states</Option>
            {US_STATE_CODES.map((code) => (
              <Option key={code} value={code}>{code}</Option>
            ))}
          </Dropdown>
        </Field>
        <Field label="Status" className={styles.filterField}>
          <Dropdown
            placeholder="Status"
            selectedOptions={[statusFilter]}
            onOptionSelect={(_, data) => setStatusFilter(data.optionValue ?? 'all')}
          >
            <Option value="all">All</Option>
            <Option value="pending">Pending</Option>
            <Option value="processing">Processing</Option>
            <Option value="fulfilled">Fulfilled</Option>
            <Option value="cancelled">Cancelled</Option>
          </Dropdown>
        </Field>
        <div className={styles.dateRow}>
          <Field label="From" className={styles.filterField}>
            <Input type="date" value={dateFrom} onChange={(_, d) => setDateFrom(d.value)} />
          </Field>
          <Field label="To" className={styles.filterField}>
            <Input type="date" value={dateTo} onChange={(_, d) => setDateTo(d.value)} />
          </Field>
        </div>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.tableWrap}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Order ID</TableHeaderCell>
                <TableHeaderCell>Agent</TableHeaderCell>
                <TableHeaderCell>States</TableHeaderCell>
                <TableHeaderCell>Qty</TableHeaderCell>
                <TableHeaderCell>Amount</TableHeaderCell>
                <TableHeaderCell>Progress</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Date</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((o) => {
                const pct = o.qty > 0 ? o.assignedLeads.length / o.qty : 0;
                return (
                  <TableRow
                    key={o.id}
                    className={styles.clickableRow}
                    onClick={() => openOrderDetail(o)}
                  >
                    <TableCell style={{ fontWeight: tokens.fontWeightSemibold }}>
                      {o.id}
                    </TableCell>
                    <TableCell>{o.agent}</TableCell>
                    <TableCell>{o.states.join(', ')}</TableCell>
                    <TableCell>{o.qty}</TableCell>
                    <TableCell>{o.amount}</TableCell>
                    <TableCell className={styles.progressCell}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <ProgressBar
                          value={pct}
                          style={{ flex: 1, minWidth: 60 }}
                          color={pct >= 1 ? 'success' : 'brand'}
                        />
                        <span style={{ fontSize: 12, color: tokens.colorNeutralForeground3, whiteSpace: 'nowrap' }}>
                          {o.assignedLeads.length}/{o.qty}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                    <TableCell>{formatDisplayDate(o.date)}</TableCell>
                  </TableRow>
                );
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} style={{ textAlign: 'center', padding: 32, color: tokens.colorNeutralForeground3 }}>
                    No orders match the current filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Order Detail Drawer */}
      <OverlayDrawer
        open={drawerOpen}
        onOpenChange={(_, d) => setDrawerOpen(d.open)}
        position="end"
        size="large"
      >
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <Button
                appearance="subtle"
                icon={<Dismiss24Regular />}
                onClick={() => setDrawerOpen(false)}
              />
            }
          >
            Order {selectedOrder?.id}
          </DrawerHeaderTitle>
        </DrawerHeader>

        <DrawerBody>
          {selectedOrder && (
            <div className={styles.drawerBody}>
              {/* Order Info */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>Order Details</div>
                <Card style={{ padding: 20 }}>
                  <div className={styles.detailGrid}>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Order ID</span>
                      <span className={styles.detailValue}>{selectedOrder.id}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Status</span>
                      <StatusBadge status={selectedOrder.status} />
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Agent</span>
                      <span className={styles.detailValue}>{selectedOrder.agent}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Agent Email</span>
                      <span className={styles.detailValue} style={{ fontSize: 13 }}>{selectedOrder.agentEmail}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Quantity</span>
                      <span className={styles.detailValue}>{selectedOrder.qty} leads</span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Amount</span>
                      <span className={styles.detailValue}>{selectedOrder.amount}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Order Date</span>
                      <span className={styles.detailValue}>{formatDisplayDate(selectedOrder.date)}</span>
                    </div>
                    {selectedOrder.stripeSessionId && (
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Stripe Session</span>
                        <span className={styles.detailValue} style={{ fontSize: 11, fontFamily: 'monospace' }}>
                          {selectedOrder.stripeSessionId}
                        </span>
                      </div>
                    )}
                    <div className={`${styles.detailItem} ${styles.fullWidth}`}>
                      <span className={styles.detailLabel}>Target States</span>
                      <div className={styles.stateTagRow}>
                        {selectedOrder.states.map((s) => (
                          <span key={s} className={styles.stateTag}>{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Fulfillment Progress */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>Fulfillment Progress</div>
                <Card style={{ padding: 20 }}>
                  <div className={styles.progressSection}>
                    <span className={styles.progressLabel}>Leads assigned:</span>
                    <span className={styles.progressValue}>
                      {selectedOrder.assignedLeads.length} / {selectedOrder.qty}
                    </span>
                  </div>
                  <ProgressBar
                    value={selectedOrder.qty > 0 ? selectedOrder.assignedLeads.length / selectedOrder.qty : 0}
                    color={selectedOrder.assignedLeads.length >= selectedOrder.qty ? 'success' : 'brand'}
                    style={{ marginBottom: 20 }}
                  />

                  <div className={styles.timeline}>
                    {getTimelineSteps(selectedOrder).map((step, i, arr) => (
                      <div key={i} className={styles.timelineStep}>
                        {i < arr.length - 1 && (
                          <div className={step.done ? styles.timelineConnectorDone : styles.timelineConnector} />
                        )}
                        {step.done ? (
                          <CheckmarkCircle20Filled style={{ color: '#4caf50', flexShrink: 0, marginTop: 1 }} />
                        ) : step.inProgress ? (
                          <Clock20Regular style={{ color: tokens.colorBrandForeground1, flexShrink: 0, marginTop: 1 }} />
                        ) : (
                          <Circle20Regular style={{ color: tokens.colorNeutralForeground3, flexShrink: 0, marginTop: 1 }} />
                        )}
                        <div className={styles.timelineContent}>
                          <div className={styles.timelineTitle}>{step.label}</div>
                          <div className={styles.timelineSub}>{step.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Assign Leads Section */}
              {selectedOrder.status !== 'cancelled' && selectedOrder.status !== 'fulfilled' && selectedRemaining > 0 && (
                <div className={styles.section}>
                  <div className={styles.sectionTitle}>
                    <PersonAvailable20Regular />
                    Assign Leads ({selectedRemaining} remaining)
                  </div>

                  {assignSuccess && (
                    <MessageBar intent="success">
                      <MessageBarBody>{assignSuccess}</MessageBarBody>
                    </MessageBar>
                  )}

                  <div className={styles.assignCard}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 14, fontWeight: tokens.fontWeightSemibold, marginBottom: 12 }}>
                        Select lead source
                      </div>

                      <div
                        className={assignSource === 'premium' ? styles.sourceOptionSelected : styles.sourceOption}
                        onClick={() => setAssignSource('premium')}
                      >
                        <div className={styles.sourceIcon} style={{ backgroundColor: '#fff3e0' }}>
                          <Star20Regular style={{ color: '#e65100' }} />
                        </div>
                        <div className={styles.sourceInfo}>
                          <div className={styles.sourceName}>Premium Leads</div>
                          <div className={styles.sourceDesc}>High-intent, verified contacts with recent inquiries</div>
                        </div>
                        <div className={styles.sourceCount}>
                          {premiumAvailable} available
                        </div>
                      </div>

                      <div
                        className={assignSource === 'standard' ? styles.sourceOptionSelected : styles.sourceOption}
                        onClick={() => setAssignSource('standard')}
                      >
                        <div className={styles.sourceIcon} style={{ backgroundColor: '#e3f2fd' }}>
                          <Database20Regular style={{ color: '#1565c0' }} />
                        </div>
                        <div className={styles.sourceInfo}>
                          <div className={styles.sourceName}>Standard Leads</div>
                          <div className={styles.sourceDesc}>Broad audience leads from multiple acquisition channels</div>
                        </div>
                        <div className={styles.sourceCount}>
                          {standardAvailable} available
                        </div>
                      </div>
                    </div>

                    <Divider style={{ margin: '16px 0' }} />

                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 14, fontWeight: tokens.fontWeightSemibold, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <ArrowSortDown20Regular />
                        Assignment method
                      </div>
                      <RadioGroup
                        value={autoAssign ? 'auto' : 'manual'}
                        onChange={(_, data) => setAutoAssign(data.value === 'auto')}
                      >
                        <Radio
                          value="auto"
                          label={
                            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              Auto-pick by timestamp (oldest first)
                              <Tooltip content="Automatically selects the oldest available leads matching the order's target states." relationship="description">
                                <Info20Regular style={{ color: tokens.colorNeutralForeground3 }} />
                              </Tooltip>
                            </span>
                          }
                        />
                        <Radio
                          value="manual"
                          label="Manual selection (admin reviews before assignment)"
                        />
                      </RadioGroup>
                    </div>

                    <Divider style={{ margin: '16px 0' }} />

                    <div style={{ fontSize: 13, color: tokens.colorNeutralForeground3, marginBottom: 12 }}>
                      This will assign <strong>{selectedRemaining}</strong> {assignSource} leads from states{' '}
                      <strong>{selectedOrder.states.join(', ')}</strong> to {selectedOrder.agent}.
                      {autoAssign && ' Leads will be selected by oldest creation date first.'}
                    </div>

                    <div className={styles.assignActions}>
                      <Button
                        appearance="primary"
                        disabled={
                          assigning ||
                          (assignSource === 'premium' ? premiumAvailable : standardAvailable) < selectedRemaining
                        }
                        onClick={handleAssign}
                        icon={assigning ? <Spinner size="tiny" /> : undefined}
                      >
                        {assigning ? 'Assigning leads...' : `Assign ${selectedRemaining} leads`}
                      </Button>
                      {(assignSource === 'premium' ? premiumAvailable : standardAvailable) < selectedRemaining && (
                        <span style={{ fontSize: 12, color: tokens.colorPaletteRedForeground1, alignSelf: 'center' }}>
                          Not enough {assignSource} leads available for these states.
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Assigned Leads Table */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>
                  Assigned Leads
                  {selectedOrder.assignedLeads.length > 0 && (
                    <Badge appearance="filled" color="informative">
                      {selectedOrder.assignedLeads.length}
                    </Badge>
                  )}
                </div>

                {selectedOrder.assignedLeads.length > 0 ? (
                  <div className={styles.leadTable}>
                    <Table size="small">
                      <TableHeader>
                        <TableRow>
                          <TableHeaderCell>Name</TableHeaderCell>
                          <TableHeaderCell>Email</TableHeaderCell>
                          <TableHeaderCell>Phone</TableHeaderCell>
                          <TableHeaderCell>State</TableHeaderCell>
                          <TableHeaderCell>Source</TableHeaderCell>
                          <TableHeaderCell>Assigned</TableHeaderCell>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedOrder.assignedLeads.slice(0, 20).map((lead) => (
                          <TableRow key={lead.id}>
                            <TableCell style={{ fontWeight: tokens.fontWeightSemibold }}>{lead.name}</TableCell>
                            <TableCell style={{ fontSize: 13 }}>{lead.email}</TableCell>
                            <TableCell style={{ fontSize: 13 }}>{lead.phone}</TableCell>
                            <TableCell>
                              <span className={styles.stateTag}>{lead.state}</span>
                            </TableCell>
                            <TableCell>
                              <Badge
                                appearance="filled"
                                color={lead.source === 'premium' ? 'warning' : 'informative'}
                                style={{ textTransform: 'capitalize' }}
                              >
                                {lead.source}
                              </Badge>
                            </TableCell>
                            <TableCell style={{ fontSize: 12, color: tokens.colorNeutralForeground3 }}>
                              {formatDateTime(lead.assignedAt)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    {selectedOrder.assignedLeads.length > 20 && (
                      <div style={{ padding: '12px 16px', fontSize: 13, color: tokens.colorNeutralForeground3, textAlign: 'center', borderTop: `1px solid ${tokens.colorNeutralStroke2}` }}>
                        Showing 20 of {selectedOrder.assignedLeads.length} assigned leads.
                      </div>
                    )}
                  </div>
                ) : (
                  <div className={styles.emptyLeads}>
                    No leads assigned to this order yet.
                    {selectedOrder.status === 'pending' && ' Confirm payment first, then assign leads.'}
                    {selectedOrder.status === 'cancelled' && ' This order was cancelled.'}
                  </div>
                )}
              </div>
            </div>
          )}
        </DrawerBody>
      </OverlayDrawer>
    </div>
  );
}
