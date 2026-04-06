'use client';

import { PageHeader } from '@/components/ui/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Dropdown,
  Field,
  Input,
  makeStyles,
  MessageBar,
  MessageBarBody,
  Option,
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
import { People24Regular } from '@fluentui/react-icons';
import { useMemo, useState } from 'react';

const US_STATE_CODES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA',
  'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM',
  'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA',
  'WV', 'WI', 'WY',
] as const;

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
  filters: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '12px',
    alignItems: 'flex-end',
  },
  filterField: {
    minWidth: '160px',
  },
  actions: {
    display: 'flex',
    gap: '8px',
    marginLeft: 'auto',
    flexWrap: 'wrap' as const,
  },
  tableCard: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    overflow: 'hidden',
  },
  clickableRow: {
    cursor: 'pointer',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  detailGrid: {
    display: 'grid',
    gap: '8px',
    fontSize: tokens.fontSizeBase300,
  },
  detailLabel: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },
  requestForm: {
    display: 'grid',
    gap: '12px',
  },
  successBar: {
    marginBottom: '16px',
  },
});

const demoLeads = [
  { id: '1', name: 'Morgan Blake', email: 'morgan.b@mail.com', phone: '(555) 201-4490', state: 'CA', status: 'new', date: '2026-04-01' },
  { id: '2', name: 'Riley Santos', email: 'riley.santos@mail.com', phone: '(555) 310-8821', state: 'TX', status: 'contacted', date: '2026-03-31' },
  { id: '3', name: 'Casey Nguyen', email: 'casey.n@mail.com', phone: '(555) 442-1190', state: 'FL', status: 'qualified', date: '2026-03-30' },
  { id: '4', name: 'Jamie Patel', email: 'jamie.patel@mail.com', phone: '(555) 778-3302', state: 'NY', status: 'new', date: '2026-03-29' },
  { id: '5', name: 'Quinn Foster', email: 'quinn.f@mail.com', phone: '(555) 901-7744', state: 'WA', status: 'converted', date: '2026-03-28' },
  { id: '6', name: 'Avery Kim', email: 'avery.kim@mail.com', phone: '(555) 112-5566', state: 'IL', status: 'lost', date: '2026-03-27' },
  { id: '7', name: 'Reese Johnson', email: 'reese.j@mail.com', phone: '(555) 223-8899', state: 'OH', status: 'contacted', date: '2026-03-26' },
  { id: '8', name: 'Skyler Moore', email: 'skyler.m@mail.com', phone: '(555) 334-2201', state: 'GA', status: 'new', date: '2026-03-25' },
  { id: '9', name: 'Dakota Ellis', email: 'dakota.e@mail.com', phone: '(555) 445-9933', state: 'AZ', status: 'qualified', date: '2026-03-24' },
  { id: '10', name: 'Emery Ward', email: 'emery.w@mail.com', phone: '(555) 556-4412', state: 'NC', status: 'contacted', date: '2026-03-23' },
  { id: '11', name: 'Harper Reed', email: 'harper.r@mail.com', phone: '(555) 667-1188', state: 'MI', status: 'new', date: '2026-03-22' },
];

export default function LeadsPage() {
  const styles = useStyles();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stateFilter, setStateFilter] = useState('all');
  const [rangeFilter, setRangeFilter] = useState('all');
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [reqName, setReqName] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [reqPhone, setReqPhone] = useState('');
  const [reqState, setReqState] = useState('');
  const [reqNotes, setReqNotes] = useState('');

  const selectedLead = useMemo(
    () => demoLeads.find((l) => l.id === selectedId) ?? null,
    [selectedId],
  );

  const filtered = useMemo(() => {
    const anchor = new Date('2026-04-02');
    return demoLeads.filter((l) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.state.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
      const matchesState = stateFilter === 'all' || l.state === stateFilter;
      const leadTime = new Date(l.date).getTime();
      const days = (anchor.getTime() - leadTime) / 86400000;
      let matchesRange = true;
      if (rangeFilter === '7d') matchesRange = days <= 7;
      else if (rangeFilter === '30d') matchesRange = days <= 30;
      else if (rangeFilter === '90d') matchesRange = days <= 90;
      return matchesQuery && matchesStatus && matchesState && matchesRange;
    });
  }, [query, statusFilter, stateFilter, rangeFilter]);

  const openDetail = (id: string) => {
    setSelectedId(id);
    setDetailOpen(true);
  };

  const resetRequestForm = () => {
    setReqName('');
    setReqEmail('');
    setReqPhone('');
    setReqState('');
    setReqNotes('');
    setRequestError(null);
  };

  const submitLeadRequest = async () => {
    setRequestSubmitting(true);
    setRequestError(null);
    try {
      const res = await fetch('/api/lead-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: reqName.trim() || null,
          email: reqEmail.trim() || null,
          phone: reqPhone.trim() || null,
          state: reqState.trim() || null,
          notes: reqNotes.trim() || null,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setRequestError(typeof json.error === 'string' ? json.error : 'Request failed. Try again.');
        return;
      }
      setRequestOpen(false);
      resetRequestForm();
      setRequestSuccess(true);
    } catch {
      setRequestError('Network error. Try again.');
    } finally {
      setRequestSubmitting(false);
    }
  };

  return (
    <div>
      {requestSuccess && (
        <MessageBar
          intent="success"
          className={styles.successBar}
          layout="multiline"
        >
          <MessageBarBody>
            Your lead request was submitted. We&apos;ll review it and follow up soon.
          </MessageBarBody>
          <Button appearance="subtle" size="small" onClick={() => setRequestSuccess(false)}>
            Dismiss
          </Button>
        </MessageBar>
      )}

      <PageHeader
        title="My Leads"
        subtitle="Search, filter, and manage life insurance leads assigned to your account."
      />

      <div className={styles.toolbar}>
        <div className={styles.search}>
          <SearchBox
            placeholder="Search by name, email, or phone"
            value={query}
            onChange={(_, d) => setQuery(d.value)}
          />
        </div>
        <div className={styles.filters}>
          <Field label="Status" className={styles.filterField}>
            <Dropdown
              placeholder="Status"
              selectedOptions={[statusFilter]}
              onOptionSelect={(_, data) => {
                const v = data.optionValue as string | undefined;
                setStatusFilter(v ?? 'all');
              }}
            >
              <Option value="all">All statuses</Option>
              <Option value="new">New</Option>
              <Option value="contacted">Contacted</Option>
              <Option value="qualified">Qualified</Option>
              <Option value="converted">Converted</Option>
              <Option value="lost">Lost</Option>
            </Dropdown>
          </Field>
          <Field label="State" className={styles.filterField}>
            <Dropdown
              placeholder="State"
              selectedOptions={[stateFilter]}
              onOptionSelect={(_, data) => {
                const v = data.optionValue as string | undefined;
                setStateFilter(v ?? 'all');
              }}
            >
              <Option value="all">All states</Option>
              {US_STATE_CODES.map((code) => (
                <Option key={code} value={code}>
                  {code}
                </Option>
              ))}
            </Dropdown>
          </Field>
          <Field label="Date range" className={styles.filterField}>
            <Dropdown
              placeholder="Range"
              selectedOptions={[rangeFilter]}
              onOptionSelect={(_, data) => {
                const v = data.optionValue as string | undefined;
                setRangeFilter(v ?? 'all');
              }}
            >
              <Option value="all">Any time</Option>
              <Option value="7d">Last 7 days</Option>
              <Option value="30d">Last 30 days</Option>
              <Option value="90d">Last 90 days</Option>
            </Dropdown>
          </Field>
        </div>
        <div className={styles.actions}>
          <Button appearance="secondary">Export CSV</Button>
          <Button appearance="secondary" onClick={() => setRequestOpen(true)}>
            Request a lead
          </Button>
          <Button appearance="primary">Bulk update</Button>
        </div>
      </div>

      <div className={styles.tableCard}>
        {filtered.length === 0 ? (
          <EmptyState
            icon={<People24Regular style={{ fontSize: 48 }} />}
            title="No leads match your filters"
            description="Try clearing search or changing filters to see more results."
            actionLabel="Reset filters"
            onAction={() => {
              setQuery('');
              setStatusFilter('all');
              setStateFilter('all');
              setRangeFilter('all');
            }}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Name</TableHeaderCell>
                <TableHeaderCell>Email</TableHeaderCell>
                <TableHeaderCell>Phone</TableHeaderCell>
                <TableHeaderCell>State</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Date</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((l) => (
                <TableRow
                  key={l.id}
                  className={styles.clickableRow}
                  onClick={() => openDetail(l.id)}
                >
                  <TableCell>{l.name}</TableCell>
                  <TableCell>{l.email}</TableCell>
                  <TableCell>{l.phone}</TableCell>
                  <TableCell>{l.state}</TableCell>
                  <TableCell>
                    <StatusBadge status={l.status} />
                  </TableCell>
                  <TableCell>{l.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <Dialog open={detailOpen} onOpenChange={(_, d) => setDetailOpen(d.open)}>
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Lead details</DialogTitle>
            <DialogContent>
              {selectedLead ? (
                <div className={styles.detailGrid}>
                  <div>
                    <div className={styles.detailLabel}>Full name</div>
                    <div>{selectedLead.name}</div>
                  </div>
                  <div>
                    <div className={styles.detailLabel}>Email</div>
                    <div>{selectedLead.email}</div>
                  </div>
                  <div>
                    <div className={styles.detailLabel}>Phone</div>
                    <div>{selectedLead.phone}</div>
                  </div>
                  <div>
                    <div className={styles.detailLabel}>State</div>
                    <div>{selectedLead.state}</div>
                  </div>
                  <div>
                    <div className={styles.detailLabel}>Status</div>
                    <StatusBadge status={selectedLead.status} />
                  </div>
                  <div>
                    <div className={styles.detailLabel}>Received</div>
                    <div>{selectedLead.date}</div>
                  </div>
                </div>
              ) : null}
            </DialogContent>
            <DialogActions>
              <Button appearance="primary" onClick={() => setDetailOpen(false)}>
                Close
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>

      <Dialog
        open={requestOpen}
        onOpenChange={(_, d) => {
          setRequestOpen(d.open);
          if (!d.open) {
            resetRequestForm();
          }
        }}
      >
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Request a lead</DialogTitle>
            <DialogContent>
              <div className={styles.requestForm}>
                {requestError ? (
                  <MessageBar intent="error">
                    <MessageBarBody>{requestError}</MessageBarBody>
                  </MessageBar>
                ) : null}
                <Field label="Name">
                  <Input value={reqName} onChange={(_, e) => setReqName(e.value)} placeholder="Lead name" />
                </Field>
                <Field label="Email">
                  <Input
                    type="email"
                    value={reqEmail}
                    onChange={(_, e) => setReqEmail(e.value)}
                    placeholder="email@example.com"
                  />
                </Field>
                <Field label="Phone">
                  <Input value={reqPhone} onChange={(_, e) => setReqPhone(e.value)} placeholder="(555) 000-0000" />
                </Field>
                <Field label="State">
                  <Dropdown
                    placeholder="Select state"
                    selectedOptions={reqState ? [reqState] : []}
                    onOptionSelect={(_, data) => {
                      const v = data.optionValue as string | undefined;
                      setReqState(v ?? '');
                    }}
                  >
                    {US_STATE_CODES.map((code) => (
                      <Option key={code} value={code}>
                        {code}
                      </Option>
                    ))}
                  </Dropdown>
                </Field>
                <Field label="Notes">
                  <Textarea
                    value={reqNotes}
                    onChange={(_, e) => setReqNotes(e.value)}
                    placeholder="Anything else we should know"
                    resize="vertical"
                  />
                </Field>
              </div>
            </DialogContent>
            <DialogActions>
              <Button appearance="secondary" onClick={() => setRequestOpen(false)} disabled={requestSubmitting}>
                Cancel
              </Button>
              <Button appearance="primary" onClick={submitLeadRequest} disabled={requestSubmitting}>
                {requestSubmitting ? 'Submitting…' : 'Submit request'}
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  );
}
