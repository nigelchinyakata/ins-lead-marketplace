'use client';

import {
  Card,
  CardHeader,
  makeStyles,
  tokens,
  Skeleton,
  SkeletonItem,
} from '@fluentui/react-components';
import type { ReactElement } from 'react';

const useStyles = makeStyles({
  card: {
    padding: '20px',
    minWidth: '200px',
    flex: '1',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  label: {
    fontSize: '13px',
    color: tokens.colorNeutralForeground3,
    fontWeight: tokens.fontWeightSemibold,
  },
  iconWrap: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
  },
  value: {
    fontSize: '28px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
    lineHeight: '1',
  },
  change: {
    fontSize: '12px',
    marginTop: '4px',
  },
  positive: {
    color: tokens.colorPaletteGreenForeground1,
  },
  negative: {
    color: tokens.colorPaletteRedForeground1,
  },
});

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactElement;
  change?: string;
  positive?: boolean;
  loading?: boolean;
}

export function StatCard({ label, value, icon, change, positive, loading }: StatCardProps) {
  const styles = useStyles();

  if (loading) {
    return (
      <Card className={styles.card}>
        <Skeleton>
          <SkeletonItem style={{ width: 80, height: 14, marginBottom: 12 }} />
          <SkeletonItem style={{ width: 100, height: 32 }} />
        </Skeleton>
      </Card>
    );
  }

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <div className={styles.iconWrap}>{icon}</div>
      </div>
      <div className={styles.value}>{value}</div>
      {change && (
        <div
          className={`${styles.change} ${positive ? styles.positive : styles.negative}`}
        >
          {change}
        </div>
      )}
    </Card>
  );
}
