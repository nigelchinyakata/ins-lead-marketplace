'use client';

import { PageHeader } from '@/components/ui/page-header';
import { EmptyState } from '@/components/ui/empty-state';
import {
  Button,
  Card,
  Field,
  Input,
  makeStyles,
  tokens,
} from '@fluentui/react-components';
import { Person24Regular } from '@fluentui/react-icons';
import { useState } from 'react';

const useStyles = makeStyles({
  stack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  card: {
    padding: '24px',
    maxWidth: '560px',
  },
  cardTitle: {
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: '20px',
    color: tokens.colorNeutralForeground1,
  },
  fields: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  actions: {
    marginTop: '20px',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  hint: {
    marginTop: '24px',
  },
});

export default function SettingsPage() {
  const styles = useStyles();
  const [fullName, setFullName] = useState('Alex Agent');
  const [email, setEmail] = useState('alex.agent@example.com');
  const [phone, setPhone] = useState('(555) 010-0200');
  const [company, setCompany] = useState('Brooks Insurance Group');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your profile and account security." />

      <div className={styles.stack}>
        <Card className={styles.card}>
          <div className={styles.cardTitle}>Profile</div>
          <div className={styles.fields}>
            <Field label="Full name" required>
              <Input value={fullName} onChange={(_, d) => setFullName(d.value)} />
            </Field>
            <Field label="Email" required>
              <Input type="email" value={email} onChange={(_, d) => setEmail(d.value)} />
            </Field>
            <Field label="Phone">
              <Input value={phone} onChange={(_, d) => setPhone(d.value)} />
            </Field>
            <Field label="Company">
              <Input value={company} onChange={(_, d) => setCompany(d.value)} />
            </Field>
          </div>
          <div className={styles.actions}>
            <Button appearance="primary" onClick={() => {}}>
              Save profile
            </Button>
          </div>
        </Card>

        <Card className={styles.card}>
          <div className={styles.cardTitle}>Password</div>
          <div className={styles.fields}>
            <Field label="Current password" required>
              <Input
                type="password"
                value={currentPassword}
                onChange={(_, d) => setCurrentPassword(d.value)}
                autoComplete="current-password"
              />
            </Field>
            <Field label="New password" required>
              <Input
                type="password"
                value={newPassword}
                onChange={(_, d) => setNewPassword(d.value)}
                autoComplete="new-password"
              />
            </Field>
            <Field label="Confirm new password" required>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(_, d) => setConfirmPassword(d.value)}
                autoComplete="new-password"
              />
            </Field>
          </div>
          <div className={styles.actions}>
            <Button appearance="primary" onClick={() => {}}>
              Update password
            </Button>
          </div>
        </Card>
      </div>

      <div className={styles.hint}>
        <EmptyState
          icon={<Person24Regular style={{ fontSize: 48 }} />}
          title="Demo settings"
          description="Changes here are for UI preview only and are not persisted."
        />
      </div>
    </div>
  );
}
