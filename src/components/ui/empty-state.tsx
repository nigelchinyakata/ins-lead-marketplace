'use client';

import { makeStyles, tokens, Button } from '@fluentui/react-components';
import { DocumentDismiss24Regular } from '@fluentui/react-icons';
import type { ReactElement } from 'react';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '64px 24px',
    textAlign: 'center' as const,
    gap: '12px',
  },
  icon: {
    color: tokens.colorNeutralForeground4,
    marginBottom: '8px',
  },
  title: {
    fontSize: '18px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  desc: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground3,
    maxWidth: '400px',
  },
});

interface EmptyStateProps {
  icon?: ReactElement;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const styles = useStyles();
  return (
    <div className={styles.container}>
      <div className={styles.icon}>
        {icon || <DocumentDismiss24Regular style={{ fontSize: 48 }} />}
      </div>
      <div className={styles.title}>{title}</div>
      {description && <div className={styles.desc}>{description}</div>}
      {actionLabel && onAction && (
        <Button appearance="primary" onClick={onAction} style={{ marginTop: 8 }}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
