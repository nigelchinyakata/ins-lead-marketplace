'use client';

import { PageHeader } from '@/components/ui/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  Badge,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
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
  SearchBox,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Textarea,
  tokens,
} from '@fluentui/react-components';
import {
  Dismiss24Regular,
  Person24Regular,
  Mail24Regular,
  Building24Regular,
  Phone24Regular,
  Calendar24Regular,
  ShieldCheckmark20Regular,
  Cart20Regular,
  People20Regular,
  ArrowTrending20Regular,
  Edit20Regular,
  PersonDelete20Regular,
  PersonAvailable20Regular,
  Send20Regular,
  NoteAdd20Regular,
  CheckmarkCircle20Filled,
  DismissCircle20Filled,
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
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
  },
  statCard: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  statValue: {
    fontSize: '28px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
  },
  statLabel: {
    fontSize: '13px',
    color: tokens.colorNeutralForeground3,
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
  agentNameCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: tokens.fontWeightBold,
    fontSize: '14px',
    color: '#fff',
    flexShrink: 0,
  },
  nameGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  nameText: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: '14px',
  },
  emailText: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
  },
  drawerBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '8px 0',
  },
  profileAvatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: tokens.fontWeightBold,
    fontSize: '24px',
    color: '#fff',
    flexShrink: 0,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: '22px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
  },
  profileEmail: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground3,
  },
  profileActions: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap' as const,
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
    gap: '16px',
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
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
  },
  metricCard: {
    padding: '16px',
    textAlign: 'center' as const,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground3,
  },
  metricValue: {
    fontSize: '22px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorBrandForeground1,
  },
  metricLabel: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    marginTop: '2px',
  },
  orderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 0',
  },
  orderLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  orderId: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
  },
  orderMeta: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
  },
  orderRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  orderAmount: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
  },
  notesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    maxHeight: '200px',
    overflowY: 'auto' as const,
  },
  noteItem: {
    padding: '10px 14px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground3,
    fontSize: '13px',
    color: tokens.colorNeutralForeground2,
    lineHeight: '1.5',
  },
  noteDate: {
    fontSize: '11px',
    color: tokens.colorNeutralForeground3,
    marginTop: '4px',
  },
  addNoteRow: {
    display: 'flex',
    gap: '8px',
    alignItems: 'flex-end',
  },
  emptyText: {
    textAlign: 'center' as const,
    padding: '20px',
    color: tokens.colorNeutralForeground3,
    fontSize: '13px',
  },
  editGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
    '@media (max-width: 500px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

interface AgentOrder {
  id: string;
  states: string[];
  qty: number;
  amount: string;
  status: 'pending' | 'processing' | 'fulfilled' | 'cancelled';
  date: string;
  fulfilledCount: number;
}

interface AgentNote {
  id: string;
  text: string;
  date: string;
  author: string;
}

interface AgentRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  role: 'agent' | 'team_member';
  orders: number;
  leadsPurchased: number;
  totalSpent: string;
  conversionRate: number;
  active: boolean;
  joined: string;
  lastActive: string;
  recentOrders: AgentOrder[];
  notes: AgentNote[];
}

const AVATAR_COLORS = ['#0078d4', '#107c10', '#ca5010', '#8764b8', '#008272', '#d83b01', '#004e8c', '#8e562e'];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function getInitials(name: string): string {
  return name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
}

function formatDate(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function daysAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso + 'T12:00:00').getTime()) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return `${diff} days ago`;
}

const initialAgents: AgentRow[] = [
  {
    id: '1', name: 'Alex Rivera', email: 'alex@northstar.example', phone: '(415) 555-0102',
    company: 'North Star Agency', role: 'agent', orders: 34, leadsPurchased: 820,
    totalSpent: '$20,500.00', conversionRate: 18.5, active: true, joined: '2024-06-12', lastActive: '2026-04-01',
    recentOrders: [
      { id: 'ORD-1042', states: ['CA', 'NV', 'AZ'], qty: 30, amount: '$750.00', status: 'fulfilled', date: '2026-03-28', fulfilledCount: 30 },
      { id: 'ORD-1018', states: ['NC', 'SC', 'VA'], qty: 60, amount: '$1,500.00', status: 'fulfilled', date: '2026-02-28', fulfilledCount: 60 },
      { id: 'ORD-0998', states: ['TX'], qty: 20, amount: '$500.00', status: 'fulfilled', date: '2026-01-15', fulfilledCount: 20 },
    ],
    notes: [
      { id: 'n1', text: 'Premium client — high volume buyer. Prefers CA and TX leads.', date: '2026-03-20', author: 'Admin' },
      { id: 'n2', text: 'Requested priority fulfillment on future orders.', date: '2026-02-10', author: 'Admin' },
    ],
  },
  {
    id: '2', name: 'Sam Okonkwo', email: 'sam@summit.example', phone: '(512) 555-0188',
    company: 'Summit Insurance', role: 'agent', orders: 28, leadsPurchased: 540,
    totalSpent: '$13,500.00', conversionRate: 22.1, active: true, joined: '2024-08-01', lastActive: '2026-03-30',
    recentOrders: [
      { id: 'ORD-1041', states: ['TX', 'OK'], qty: 20, amount: '$500.00', status: 'processing', date: '2026-03-25', fulfilledCount: 4 },
      { id: 'ORD-1024', states: ['OH', 'PA', 'MI'], qty: 50, amount: '$1,250.00', status: 'pending', date: '2026-03-05', fulfilledCount: 0 },
    ],
    notes: [
      { id: 'n3', text: 'Growing agency — doubled order volume in Q1.', date: '2026-03-15', author: 'Admin' },
    ],
  },
  {
    id: '3', name: 'Jordan Lee', email: 'jordan@coastal.example', phone: '(305) 555-0144',
    company: 'Coastal Brokers', role: 'agent', orders: 19, leadsPurchased: 310,
    totalSpent: '$7,750.00', conversionRate: 14.2, active: false, joined: '2025-01-20', lastActive: '2026-02-18',
    recentOrders: [
      { id: 'ORD-1038', states: ['FL', 'GA'], qty: 10, amount: '$250.00', status: 'fulfilled', date: '2026-03-22', fulfilledCount: 10 },
    ],
    notes: [
      { id: 'n4', text: 'Account deactivated — agent requested pause on purchases.', date: '2026-02-20', author: 'Admin' },
    ],
  },
  {
    id: '4', name: 'Taylor Chen', email: 'taylor@metro.example', phone: '(212) 555-0199',
    company: 'Metro Leads Co.', role: 'agent', orders: 42, leadsPurchased: 960,
    totalSpent: '$24,000.00', conversionRate: 25.8, active: true, joined: '2023-11-05', lastActive: '2026-04-02',
    recentOrders: [
      { id: 'ORD-1035', states: ['NY', 'NJ', 'CT'], qty: 40, amount: '$1,000.00', status: 'pending', date: '2026-03-18', fulfilledCount: 0 },
      { id: 'ORD-1010', states: ['NY'], qty: 30, amount: '$750.00', status: 'fulfilled', date: '2026-02-01', fulfilledCount: 30 },
      { id: 'ORD-0985', states: ['NJ', 'CT'], qty: 20, amount: '$500.00', status: 'fulfilled', date: '2025-12-20', fulfilledCount: 20 },
    ],
    notes: [
      { id: 'n5', text: 'Top performer — highest conversion rate. Consider for partnership program.', date: '2026-03-01', author: 'Admin' },
    ],
  },
  {
    id: '5', name: 'Riley Brooks', email: 'riley@prairie.example', phone: '(312) 555-0166',
    company: 'Prairie Group', role: 'agent', orders: 12, leadsPurchased: 180,
    totalSpent: '$4,500.00', conversionRate: 11.7, active: true, joined: '2025-09-14', lastActive: '2026-03-28',
    recentOrders: [
      { id: 'ORD-1032', states: ['IL', 'WI', 'MN'], qty: 30, amount: '$750.00', status: 'processing', date: '2026-03-15', fulfilledCount: 2 },
    ],
    notes: [],
  },
  {
    id: '6', name: 'Morgan Patel', email: 'morgan@shield.example', phone: '(404) 555-0133',
    company: 'Shield Coverage LLC', role: 'agent', orders: 8, leadsPurchased: 90,
    totalSpent: '$2,250.00', conversionRate: 8.9, active: true, joined: '2025-12-01', lastActive: '2026-03-22',
    recentOrders: [
      { id: 'ORD-1020', states: ['GA', 'SC'], qty: 10, amount: '$250.00', status: 'fulfilled', date: '2026-03-10', fulfilledCount: 10 },
    ],
    notes: [
      { id: 'n6', text: 'New agent — onboarding complete. Focused on southeastern states.', date: '2026-01-05', author: 'Admin' },
    ],
  },
  {
    id: '7', name: 'Casey Nguyen', email: 'casey@apex.example', phone: '(206) 555-0177',
    company: 'Apex Insurance Group', role: 'team_member', orders: 5, leadsPurchased: 60,
    totalSpent: '$1,500.00', conversionRate: 15.0, active: true, joined: '2026-01-10', lastActive: '2026-03-18',
    recentOrders: [
      { id: 'ORD-1015', states: ['WA', 'OR'], qty: 20, amount: '$500.00', status: 'fulfilled', date: '2026-02-20', fulfilledCount: 20 },
    ],
    notes: [],
  },
];

export default function AdminAgentsPage() {
  const styles = useStyles();
  const [agents, setAgents] = useState<AgentRow[]>(initialAgents);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('name');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<AgentRow | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', email: '', phone: '', company: '' });
  const [newNote, setNewNote] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const totalAgents = agents.length;
  const activeAgents = agents.filter((a) => a.active).length;
  const totalLeads = agents.reduce((s, a) => s + a.leadsPurchased, 0);
  const totalOrders = agents.reduce((s, a) => s + a.orders, 0);

  const filtered = useMemo(() => {
    let list = agents.filter((a) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.company.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && a.active) ||
        (statusFilter === 'inactive' && !a.active);
      return matchesQuery && matchesStatus;
    });

    list = [...list].sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name);
        case 'orders': return b.orders - a.orders;
        case 'leads': return b.leadsPurchased - a.leadsPurchased;
        case 'joined': return new Date(b.joined).getTime() - new Date(a.joined).getTime();
        case 'conversion': return b.conversionRate - a.conversionRate;
        default: return 0;
      }
    });

    return list;
  }, [agents, query, statusFilter, sortBy]);

  const openAgentDetail = useCallback((agent: AgentRow) => {
    setSelectedAgent(agent);
    setDrawerOpen(true);
    setToastMsg('');
    setNewNote('');
  }, []);

  const toggleActive = useCallback((id: string) => {
    setAgents((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a));
      const agent = updated.find((a) => a.id === id);
      if (agent) {
        setSelectedAgent(agent);
        setToastMsg(`Agent ${agent.active ? 'activated' : 'deactivated'} successfully.`);
      }
      return updated;
    });
  }, []);

  const openEdit = useCallback((agent: AgentRow) => {
    setEditForm({ name: agent.name, email: agent.email, phone: agent.phone, company: agent.company });
    setEditOpen(true);
  }, []);

  const saveEdit = useCallback(() => {
    if (!selectedAgent) return;
    setAgents((prev) => {
      const updated = prev.map((a) =>
        a.id === selectedAgent.id
          ? { ...a, name: editForm.name, email: editForm.email, phone: editForm.phone, company: editForm.company }
          : a
      );
      const agent = updated.find((a) => a.id === selectedAgent.id);
      if (agent) setSelectedAgent(agent);
      return updated;
    });
    setEditOpen(false);
    setToastMsg('Agent details updated successfully.');
  }, [selectedAgent, editForm]);

  const addNote = useCallback(() => {
    if (!selectedAgent || !newNote.trim()) return;
    const note: AgentNote = {
      id: `n-${Date.now()}`,
      text: newNote.trim(),
      date: new Date().toISOString().split('T')[0],
      author: 'Admin',
    };
    setAgents((prev) => {
      const updated = prev.map((a) =>
        a.id === selectedAgent.id ? { ...a, notes: [note, ...a.notes] } : a
      );
      const agent = updated.find((a) => a.id === selectedAgent.id);
      if (agent) setSelectedAgent(agent);
      return updated;
    });
    setNewNote('');
    setToastMsg('Note added.');
  }, [selectedAgent, newNote]);

  return (
    <div>
      <PageHeader title="Agent Management" subtitle="View, manage, and monitor all agent accounts and activity." />

      {/* Summary Stats */}
      <div className={styles.statsRow}>
        <Card className={styles.statCard}>
          <div className={styles.statValue}>{totalAgents}</div>
          <div className={styles.statLabel}>Total Agents</div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statValue} style={{ color: '#107c10' }}>{activeAgents}</div>
          <div className={styles.statLabel}>Active Agents</div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statValue}>{totalOrders}</div>
          <div className={styles.statLabel}>Total Orders</div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statValue}>{totalLeads.toLocaleString()}</div>
          <div className={styles.statLabel}>Leads Purchased</div>
        </Card>
      </div>

      {/* Filters */}
      <div className={styles.toolbar}>
        <div className={styles.search}>
          <SearchBox
            placeholder="Search by name, email, or company"
            value={query}
            onChange={(_, d) => setQuery(d.value)}
          />
        </div>
        <Field label="Status" className={styles.filterField}>
          <Dropdown
            selectedOptions={[statusFilter]}
            onOptionSelect={(_, data) => setStatusFilter(data.optionValue ?? 'all')}
          >
            <Option value="all">All</Option>
            <Option value="active">Active</Option>
            <Option value="inactive">Inactive</Option>
          </Dropdown>
        </Field>
        <Field label="Sort by" className={styles.filterField}>
          <Dropdown
            selectedOptions={[sortBy]}
            onOptionSelect={(_, data) => setSortBy(data.optionValue ?? 'name')}
          >
            <Option value="name">Name</Option>
            <Option value="orders">Most Orders</Option>
            <Option value="leads">Most Leads</Option>
            <Option value="conversion">Conversion Rate</Option>
            <Option value="joined">Recently Joined</Option>
          </Dropdown>
        </Field>
      </div>

      {/* Agents Table */}
      <div className={styles.tableCard}>
        <div className={styles.tableWrap}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Agent</TableHeaderCell>
                <TableHeaderCell>Company</TableHeaderCell>
                <TableHeaderCell>Orders</TableHeaderCell>
                <TableHeaderCell>Leads</TableHeaderCell>
                <TableHeaderCell>Total Spent</TableHeaderCell>
                <TableHeaderCell>Conv. Rate</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Last Active</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((a) => (
                <TableRow key={a.id} className={styles.clickableRow} onClick={() => openAgentDetail(a)}>
                  <TableCell>
                    <div className={styles.agentNameCell}>
                      <div className={styles.avatar} style={{ backgroundColor: getAvatarColor(a.name) }}>
                        {getInitials(a.name)}
                      </div>
                      <div className={styles.nameGroup}>
                        <span className={styles.nameText}>{a.name}</span>
                        <span className={styles.emailText}>{a.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{a.company}</TableCell>
                  <TableCell>{a.orders}</TableCell>
                  <TableCell>{a.leadsPurchased}</TableCell>
                  <TableCell style={{ fontWeight: tokens.fontWeightSemibold }}>{a.totalSpent}</TableCell>
                  <TableCell>
                    <span style={{ color: a.conversionRate >= 20 ? '#107c10' : a.conversionRate >= 15 ? tokens.colorBrandForeground1 : tokens.colorNeutralForeground3 }}>
                      {a.conversionRate.toFixed(1)}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={a.active ? 'active' : 'inactive'} />
                  </TableCell>
                  <TableCell>
                    <span style={{ fontSize: 13, color: tokens.colorNeutralForeground3 }}>
                      {daysAgo(a.lastActive)}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} style={{ textAlign: 'center', padding: 32, color: tokens.colorNeutralForeground3 }}>
                    No agents match the current filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Agent Detail Drawer */}
      <OverlayDrawer
        open={drawerOpen}
        onOpenChange={(_, d) => setDrawerOpen(d.open)}
        position="end"
        size="large"
      >
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <Button appearance="subtle" icon={<Dismiss24Regular />} onClick={() => setDrawerOpen(false)} />
            }
          >
            Agent Profile
          </DrawerHeaderTitle>
        </DrawerHeader>

        <DrawerBody>
          {selectedAgent && (
            <div className={styles.drawerBody}>
              {toastMsg && (
                <MessageBar intent="success" style={{ marginBottom: -8 }}>
                  <MessageBarBody>{toastMsg}</MessageBarBody>
                </MessageBar>
              )}

              {/* Profile Header */}
              <div className={styles.profileHeader}>
                <div className={styles.profileAvatar} style={{ backgroundColor: getAvatarColor(selectedAgent.name) }}>
                  {getInitials(selectedAgent.name)}
                </div>
                <div className={styles.profileInfo}>
                  <div className={styles.profileName}>{selectedAgent.name}</div>
                  <div className={styles.profileEmail}>{selectedAgent.email}</div>
                  <div style={{ marginTop: 6 }}>
                    <StatusBadge status={selectedAgent.active ? 'active' : 'inactive'} />
                    {selectedAgent.role === 'team_member' && (
                      <Badge appearance="outline" color="informative" style={{ marginLeft: 6 }}>Team Member</Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className={styles.profileActions}>
                <Button size="small" appearance="primary" icon={<Edit20Regular />} onClick={() => openEdit(selectedAgent)}>
                  Edit Details
                </Button>
                <Button
                  size="small"
                  appearance={selectedAgent.active ? 'secondary' : 'primary'}
                  icon={selectedAgent.active ? <PersonDelete20Regular /> : <PersonAvailable20Regular />}
                  onClick={() => toggleActive(selectedAgent.id)}
                >
                  {selectedAgent.active ? 'Deactivate' : 'Activate'}
                </Button>
                <Button size="small" appearance="subtle" icon={<Send20Regular />}>
                  Send Email
                </Button>
              </div>

              <Divider />

              {/* Agent Info */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>
                  <Person24Regular />
                  Agent Information
                </div>
                <Card style={{ padding: 20 }}>
                  <div className={styles.detailGrid}>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Full Name</span>
                      <span className={styles.detailValue}>{selectedAgent.name}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Email</span>
                      <span className={styles.detailValue} style={{ fontSize: 13 }}>
                        <Mail24Regular style={{ fontSize: 14, marginRight: 4, verticalAlign: 'middle' }} />
                        {selectedAgent.email}
                      </span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Phone</span>
                      <span className={styles.detailValue}>
                        <Phone24Regular style={{ fontSize: 14, marginRight: 4, verticalAlign: 'middle' }} />
                        {selectedAgent.phone}
                      </span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Company</span>
                      <span className={styles.detailValue}>
                        <Building24Regular style={{ fontSize: 14, marginRight: 4, verticalAlign: 'middle' }} />
                        {selectedAgent.company}
                      </span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Role</span>
                      <span className={styles.detailValue} style={{ textTransform: 'capitalize' }}>
                        <ShieldCheckmark20Regular style={{ fontSize: 14, marginRight: 4, verticalAlign: 'middle' }} />
                        {selectedAgent.role.replace('_', ' ')}
                      </span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Joined</span>
                      <span className={styles.detailValue}>
                        <Calendar24Regular style={{ fontSize: 14, marginRight: 4, verticalAlign: 'middle' }} />
                        {formatDate(selectedAgent.joined)}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Performance Metrics */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>
                  <ArrowTrending20Regular />
                  Performance Metrics
                </div>
                <div className={styles.metricsGrid}>
                  <div className={styles.metricCard}>
                    <div className={styles.metricValue}>{selectedAgent.orders}</div>
                    <div className={styles.metricLabel}>Total Orders</div>
                  </div>
                  <div className={styles.metricCard}>
                    <div className={styles.metricValue}>{selectedAgent.leadsPurchased}</div>
                    <div className={styles.metricLabel}>Leads Purchased</div>
                  </div>
                  <div className={styles.metricCard}>
                    <div className={styles.metricValue}>{selectedAgent.conversionRate.toFixed(1)}%</div>
                    <div className={styles.metricLabel}>Conversion Rate</div>
                  </div>
                  <div className={styles.metricCard}>
                    <div className={styles.metricValue}>{selectedAgent.totalSpent}</div>
                    <div className={styles.metricLabel}>Total Spent</div>
                  </div>
                  <div className={styles.metricCard}>
                    <div className={styles.metricValue}>{selectedAgent.orders > 0 ? Math.round(selectedAgent.leadsPurchased / selectedAgent.orders) : 0}</div>
                    <div className={styles.metricLabel}>Avg Leads/Order</div>
                  </div>
                  <div className={styles.metricCard}>
                    <div className={styles.metricValue}>{daysAgo(selectedAgent.lastActive)}</div>
                    <div className={styles.metricLabel}>Last Active</div>
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>
                  <Cart20Regular />
                  Recent Orders
                  <Badge appearance="filled" color="informative">{selectedAgent.recentOrders.length}</Badge>
                </div>
                <Card style={{ padding: 16 }}>
                  {selectedAgent.recentOrders.length > 0 ? (
                    selectedAgent.recentOrders.map((order, i) => (
                      <div key={order.id}>
                        {i > 0 && <Divider style={{ margin: '4px 0' }} />}
                        <div className={styles.orderRow}>
                          <div className={styles.orderLeft}>
                            <span className={styles.orderId}>{order.id}</span>
                            <span className={styles.orderMeta}>
                              {order.states.join(', ')} · {order.qty} leads · {formatDate(order.date)}
                            </span>
                            <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
                              <ProgressBar
                                value={order.qty > 0 ? order.fulfilledCount / order.qty : 0}
                                style={{ width: 100 }}
                                color={order.fulfilledCount >= order.qty ? 'success' : 'brand'}
                              />
                              <span style={{ fontSize: 11, color: tokens.colorNeutralForeground3 }}>
                                {order.fulfilledCount}/{order.qty}
                              </span>
                            </div>
                          </div>
                          <div className={styles.orderRight}>
                            <span className={styles.orderAmount}>{order.amount}</span>
                            <StatusBadge status={order.status} />
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className={styles.emptyText}>No orders yet.</div>
                  )}
                </Card>
              </div>

              {/* Admin Notes */}
              <div className={styles.section}>
                <div className={styles.sectionTitle}>
                  <NoteAdd20Regular />
                  Admin Notes
                  {selectedAgent.notes.length > 0 && (
                    <Badge appearance="filled" color="informative">{selectedAgent.notes.length}</Badge>
                  )}
                </div>

                <div className={styles.addNoteRow}>
                  <Field style={{ flex: 1 }}>
                    <Textarea
                      placeholder="Add a note about this agent..."
                      value={newNote}
                      onChange={(_, d) => setNewNote(d.value)}
                      resize="vertical"
                      rows={2}
                    />
                  </Field>
                  <Button
                    appearance="primary"
                    size="small"
                    disabled={!newNote.trim()}
                    onClick={addNote}
                    style={{ alignSelf: 'flex-end', marginBottom: 2 }}
                  >
                    Add
                  </Button>
                </div>

                {selectedAgent.notes.length > 0 ? (
                  <div className={styles.notesList}>
                    {selectedAgent.notes.map((note) => (
                      <div key={note.id} className={styles.noteItem}>
                        {note.text}
                        <div className={styles.noteDate}>
                          {note.author} · {formatDate(note.date)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={styles.emptyText}>No notes yet. Add one above.</div>
                )}
              </div>
            </div>
          )}
        </DrawerBody>
      </OverlayDrawer>

      {/* Edit Agent Dialog */}
      <Dialog open={editOpen} onOpenChange={(_, d) => setEditOpen(d.open)}>
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Edit Agent Details</DialogTitle>
            <DialogContent>
              <div className={styles.editGrid}>
                <Field label="Full Name" required>
                  <Input value={editForm.name} onChange={(_, d) => setEditForm((f) => ({ ...f, name: d.value }))} />
                </Field>
                <Field label="Email" required>
                  <Input type="email" value={editForm.email} onChange={(_, d) => setEditForm((f) => ({ ...f, email: d.value }))} />
                </Field>
                <Field label="Phone">
                  <Input value={editForm.phone} onChange={(_, d) => setEditForm((f) => ({ ...f, phone: d.value }))} />
                </Field>
                <Field label="Company">
                  <Input value={editForm.company} onChange={(_, d) => setEditForm((f) => ({ ...f, company: d.value }))} />
                </Field>
              </div>
            </DialogContent>
            <DialogActions>
              <Button appearance="secondary" onClick={() => setEditOpen(false)}>Cancel</Button>
              <Button
                appearance="primary"
                disabled={!editForm.name.trim() || !editForm.email.trim()}
                onClick={saveEdit}
              >
                Save Changes
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  );
}
