'use client';

import { PageHeader } from '@/components/ui/page-header';
import {
  Badge,
  Button,
  Card,
  makeStyles,
  tokens,
} from '@fluentui/react-components';
import {
  ArrowUpload24Regular,
  WeatherCloudy24Regular,
  WindowDatabase24Regular,
  PlugConnected24Regular,
} from '@fluentui/react-icons';
import { useState, type ReactNode } from 'react';

const useStyles = makeStyles({
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  card: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '16px',
  },
  iconWrap: {
    width: '44px',
    height: '44px',
    borderRadius: tokens.borderRadiusMedium,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
    flexShrink: 0,
  },
  title: {
    fontSize: tokens.fontSizeBase500,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  description: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground3,
    lineHeight: 1.5,
  },
  meta: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground4,
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '8px',
    marginTop: 'auto',
  },
});

interface Integration {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  lastSync: string;
  icon: ReactNode;
}

const initialIntegrations: Integration[] = [
  {
    id: 'csv',
    name: 'CSV Upload',
    description: 'Bulk import leads from CSV files into inventory with column mapping.',
    connected: true,
    lastSync: 'Apr 1, 2026 · 9:42 AM',
    icon: <ArrowUpload24Regular style={{ fontSize: 24 }} />,
  },
  {
    id: 'gdrive',
    name: 'Google Drive',
    description: 'Sync lead spreadsheets from a shared Drive folder on a schedule.',
    connected: false,
    lastSync: 'Never',
    icon: <WeatherCloudy24Regular style={{ fontSize: 24 }} />,
  },
  {
    id: 'supabase',
    name: 'Supabase',
    description: 'Mirror lead records to your Supabase project for custom workflows.',
    connected: true,
    lastSync: 'Apr 2, 2026 · 6:15 AM',
    icon: <WindowDatabase24Regular style={{ fontSize: 24 }} />,
  },
  {
    id: 'ghl',
    name: 'GoHighLevel',
    description: 'Push qualified leads into GoHighLevel pipelines and automations.',
    connected: false,
    lastSync: 'Never',
    icon: <PlugConnected24Regular style={{ fontSize: 24 }} />,
  },
];

export default function AdminIntegrationsPage() {
  const styles = useStyles();
  const [items, setItems] = useState(initialIntegrations);

  const syncNow = (id: string) => {
    const now = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, lastSync: now, connected: true } : i)),
    );
  };

  return (
    <div>
      <PageHeader title="Integrations" subtitle="Connect external systems to your lead operations." />

      <div className={styles.grid}>
        {items.map((i) => (
          <Card key={i.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div className={styles.iconWrap}>{i.icon}</div>
                <div>
                  <div className={styles.title}>{i.name}</div>
                  <p className={styles.description}>{i.description}</p>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span className={styles.meta}>Status</span>
              <Badge appearance="filled" color={i.connected ? 'success' : 'subtle'}>
                {i.connected ? 'Connected' : 'Disconnected'}
              </Badge>
            </div>
            <div className={styles.meta}>Last sync: {i.lastSync}</div>
            <div className={styles.actions}>
              <Button appearance="primary" onClick={() => syncNow(i.id)}>
                Sync now
              </Button>
              <Button appearance="secondary">Configure</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
