'use client';

import { PageHeader } from '@/components/ui/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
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
  Option,
  SearchBox,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  tokens,
} from '@fluentui/react-components';
import { ArrowUpload24Regular } from '@fluentui/react-icons';
import Papa from 'papaparse';
import { useMemo, useState } from 'react';

const LIFE_INSURANCE_LABEL = 'Life insurance';

const US_STATE_CODES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA',
  'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT',
  'VA', 'WA', 'WV', 'WI', 'WY', 'DC',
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
    minWidth: '150px',
  },
  stateFilterField: {
    minWidth: '180px',
  },
  headerActions: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap' as const,
  },
  tableCard: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    overflow: 'hidden',
  },
  formGrid: {
    display: 'grid',
    gap: '16px',
    gridTemplateColumns: '1fr 1fr',
    '@media (max-width: 520px)': {
      gridTemplateColumns: '1fr',
    },
  },
  previewWrap: {
    maxHeight: '280px',
    overflow: 'auto',
    marginTop: '12px',
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
  },
  fileLabel: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground3,
    marginTop: '8px',
  },
  productHint: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground3,
    marginTop: '-8px',
    marginBottom: '4px',
    gridColumn: '1 / -1',
  },
});

interface InventoryLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  state: string;
  source: string;
  status: string;
  soldStatus: string;
  assignedTo: string;
}

const initialLeads: InventoryLead[] = [
  {
    id: '1',
    name: 'Morgan Blake',
    email: 'morgan.b@mail.com',
    phone: '(555) 201-4490',
    state: 'CA',
    source: 'Web',
    status: 'new',
    soldStatus: 'available',
    assignedTo: '—',
  },
  {
    id: '2',
    name: 'Riley Santos',
    email: 'riley.santos@mail.com',
    phone: '(555) 310-8821',
    state: 'TX',
    source: 'Referral',
    status: 'contacted',
    soldStatus: 'available',
    assignedTo: '—',
  },
  {
    id: '3',
    name: 'Casey Nguyen',
    email: 'casey.n@mail.com',
    phone: '(555) 442-1190',
    state: 'FL',
    source: 'Paid ads',
    status: 'qualified',
    soldStatus: 'sold',
    assignedTo: 'North Star Agency',
  },
  {
    id: '4',
    name: 'Jamie Patel',
    email: 'jamie.patel@mail.com',
    phone: '(555) 778-3302',
    state: 'NY',
    source: 'Web',
    status: 'new',
    soldStatus: 'available',
    assignedTo: '—',
  },
  {
    id: '5',
    name: 'Quinn Foster',
    email: 'quinn.f@mail.com',
    phone: '(555) 901-7744',
    state: 'WA',
    source: 'Partner',
    status: 'converted',
    soldStatus: 'sold',
    assignedTo: 'Summit Insurance',
  },
  {
    id: '6',
    name: 'Avery Kim',
    email: 'avery.kim@mail.com',
    phone: '(555) 112-5566',
    state: 'IL',
    source: 'CSV',
    status: 'lost',
    soldStatus: 'available',
    assignedTo: '—',
  },
  {
    id: '7',
    name: 'Jordan Hayes',
    email: 'jordan.h@mail.com',
    phone: '(555) 223-8841',
    state: 'OH',
    source: 'Paid ads',
    status: 'new',
    soldStatus: 'available',
    assignedTo: '—',
  },
  {
    id: '8',
    name: 'Skylar Reed',
    email: 'skylar.r@mail.com',
    phone: '(555) 334-9902',
    state: 'GA',
    source: 'Referral',
    status: 'contacted',
    soldStatus: 'available',
    assignedTo: '—',
  },
];

export default function AdminLeadsPage() {
  const styles = useStyles();
  const [leads, setLeads] = useState<InventoryLead[]>(initialLeads);
  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [soldFilter, setSoldFilter] = useState('all');

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formState, setFormState] = useState('');
  const [formSource, setFormSource] = useState('Web');

  const [importOpen, setImportOpen] = useState(false);
  const [csvFileName, setCsvFileName] = useState('');
  const [csvPreview, setCsvPreview] = useState<Record<string, string>[]>([]);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);

  const openAdd = () => {
    setEditingId(null);
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormState('');
    setFormSource('Web');
    setFormOpen(true);
  };

  const openEdit = (row: InventoryLead) => {
    setEditingId(row.id);
    setFormName(row.name);
    setFormEmail(row.email);
    setFormPhone(row.phone);
    setFormState(row.state);
    setFormSource(row.source);
    setFormOpen(true);
  };

  const saveLead = () => {
    if (editingId) {
      setLeads((prev) =>
        prev.map((l) =>
          l.id === editingId
            ? { ...l, name: formName, email: formEmail, phone: formPhone, state: formState, source: formSource }
            : l,
        ),
      );
    } else {
      const id = String(Date.now());
      setLeads((prev) => [
        ...prev,
        {
          id,
          name: formName,
          email: formEmail,
          phone: formPhone,
          state: formState,
          source: formSource,
          status: 'new',
          soldStatus: 'available',
          assignedTo: '—',
        },
      ]);
    }
    setFormOpen(false);
  };

  const deleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const onCsvSelected = (file: File | null) => {
    if (!file) {
      setCsvFileName('');
      setCsvPreview([]);
      setCsvHeaders([]);
      return;
    }
    setCsvFileName(file.name);
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data.filter((r) => Object.values(r).some((v) => String(v).trim()));
        setCsvPreview(rows.slice(0, 50));
        setCsvHeaders(results.meta.fields ?? Object.keys(rows[0] ?? {}));
      },
    });
  };

  const importCsv = () => {
    const newRows: InventoryLead[] = csvPreview.map((row, i) => ({
      id: `import-${Date.now()}-${i}`,
      name: row.name ?? row.Name ?? 'Unknown',
      email: row.email ?? row.Email ?? '',
      phone: row.phone ?? row.Phone ?? '',
      state: row.state ?? row.State ?? '',
      source: row.source ?? row.Source ?? 'CSV',
      status: 'new',
      soldStatus: 'available',
      assignedTo: '—',
    }));
    setLeads((prev) => [...newRows, ...prev]);
    setImportOpen(false);
    setCsvFileName('');
    setCsvPreview([]);
    setCsvHeaders([]);
  };

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.includes(q);
      const matchesState = stateFilter === 'all' || l.state === stateFilter;
      const matchesSource = sourceFilter === 'all' || l.source === sourceFilter;
      const matchesSold = soldFilter === 'all' || l.soldStatus === soldFilter;
      return matchesQuery && matchesState && matchesSource && matchesSold;
    });
  }, [leads, query, stateFilter, sourceFilter, soldFilter]);

  return (
    <div>
      <PageHeader
        title="Lead Inventory"
        subtitle="Life insurance leads by US state — add, import, and manage availability."
        actions={
          <div className={styles.headerActions}>
            <Button appearance="primary" onClick={openAdd}>
              Add lead
            </Button>
            <Button appearance="secondary" icon={<ArrowUpload24Regular />} onClick={() => setImportOpen(true)}>
              Import CSV
            </Button>
          </div>
        }
      />

      <div className={styles.toolbar}>
        <Field label="State" className={styles.stateFilterField}>
          <Dropdown
            selectedOptions={[stateFilter]}
            onOptionSelect={(_, data) => setStateFilter((data.optionValue as string) ?? 'all')}
          >
            <Option value="all">All states</Option>
            {US_STATE_CODES.map((code) => (
              <Option key={code} value={code}>
                {code}
              </Option>
            ))}
          </Dropdown>
        </Field>
        <div className={styles.search}>
          <SearchBox
            placeholder="Search name, email, or phone"
            value={query}
            onChange={(_, d) => setQuery(d.value)}
          />
        </div>
        <div className={styles.filters}>
          <Field label="Source" className={styles.filterField}>
            <Dropdown
              selectedOptions={[sourceFilter]}
              onOptionSelect={(_, data) => setSourceFilter((data.optionValue as string) ?? 'all')}
            >
              <Option value="all">All sources</Option>
              <Option value="Web">Web</Option>
              <Option value="Referral">Referral</Option>
              <Option value="Paid ads">Paid ads</Option>
              <Option value="Partner">Partner</Option>
              <Option value="CSV">CSV</Option>
            </Dropdown>
          </Field>
          <Field label="Sold status" className={styles.filterField}>
            <Dropdown
              selectedOptions={[soldFilter]}
              onOptionSelect={(_, data) => setSoldFilter((data.optionValue as string) ?? 'all')}
            >
              <Option value="all">All</Option>
              <Option value="available">Available</Option>
              <Option value="sold">Sold</Option>
            </Dropdown>
          </Field>
        </div>
      </div>

      <div className={styles.tableCard}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Email</TableHeaderCell>
              <TableHeaderCell>Phone</TableHeaderCell>
              <TableHeaderCell>State</TableHeaderCell>
              <TableHeaderCell>Source</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Sold status</TableHeaderCell>
              <TableHeaderCell>Assigned to</TableHeaderCell>
              <TableHeaderCell>Actions</TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((l) => (
              <TableRow key={l.id}>
                <TableCell>{l.name}</TableCell>
                <TableCell>{l.email}</TableCell>
                <TableCell>{l.phone}</TableCell>
                <TableCell>{l.state}</TableCell>
                <TableCell>{l.source}</TableCell>
                <TableCell>
                  <StatusBadge status={l.status} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={l.soldStatus} />
                </TableCell>
                <TableCell>{l.assignedTo}</TableCell>
                <TableCell>
                  <Button size="small" appearance="secondary" onClick={() => openEdit(l)}>
                    Edit
                  </Button>{' '}
                  <Button size="small" appearance="subtle" onClick={() => deleteLead(l.id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={formOpen} onOpenChange={(_, d) => setFormOpen(d.open)}>
        <DialogSurface>
          <DialogBody>
            <DialogTitle>{editingId ? 'Edit lead' : 'Add lead'}</DialogTitle>
            <DialogContent>
              <div className={styles.formGrid}>
                <div className={styles.productHint}>Product: {LIFE_INSURANCE_LABEL} (all inventory)</div>
                <Field label="Name">
                  <Input value={formName} onChange={(_, e) => setFormName(e.value)} />
                </Field>
                <Field label="Email">
                  <Input type="email" value={formEmail} onChange={(_, e) => setFormEmail(e.value)} />
                </Field>
                <Field label="Phone">
                  <Input value={formPhone} onChange={(_, e) => setFormPhone(e.value)} />
                </Field>
                <Field label="State">
                  <Input value={formState} onChange={(_, e) => setFormState(e.value)} placeholder="e.g. CA" />
                </Field>
                <Field label="Source">
                  <Dropdown
                    selectedOptions={[formSource]}
                    onOptionSelect={(_, data) => setFormSource((data.optionValue as string) ?? 'Web')}
                  >
                    <Option value="Web">Web</Option>
                    <Option value="Referral">Referral</Option>
                    <Option value="Paid ads">Paid ads</Option>
                    <Option value="Partner">Partner</Option>
                    <Option value="CSV">CSV</Option>
                  </Dropdown>
                </Field>
              </div>
            </DialogContent>
            <DialogActions>
              <Button appearance="secondary" onClick={() => setFormOpen(false)}>
                Cancel
              </Button>
              <Button appearance="primary" onClick={saveLead} disabled={!formName.trim() || !formEmail.trim()}>
                Save
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>

      <Dialog open={importOpen} onOpenChange={(_, d) => setImportOpen(d.open)}>
        <DialogSurface style={{ maxWidth: 720 }}>
          <DialogBody>
            <DialogTitle>Import CSV</DialogTitle>
            <DialogContent>
              <p className={styles.fileLabel} style={{ marginBottom: '12px' }}>
                Map columns: name, email, phone, state, source. All rows are imported as life insurance leads.
              </p>
              <Field label="CSV file">
                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={(e) => onCsvSelected(e.target.files?.[0] ?? null)}
                />
              </Field>
              {csvFileName ? <div className={styles.fileLabel}>Selected: {csvFileName}</div> : null}
              {csvPreview.length > 0 ? (
                <div className={styles.previewWrap}>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        {(csvHeaders.length ? csvHeaders : Object.keys(csvPreview[0])).map((h) => (
                          <TableHeaderCell key={h}>{h}</TableHeaderCell>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {csvPreview.slice(0, 10).map((row, ri) => (
                        <TableRow key={ri}>
                          {(csvHeaders.length ? csvHeaders : Object.keys(row)).map((h) => (
                            <TableCell key={h}>{row[h] ?? ''}</TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : null}
            </DialogContent>
            <DialogActions>
              <Button appearance="secondary" onClick={() => setImportOpen(false)}>
                Cancel
              </Button>
              <Button appearance="primary" onClick={importCsv} disabled={csvPreview.length === 0}>
                Import
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  );
}
