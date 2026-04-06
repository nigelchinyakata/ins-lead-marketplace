'use client';

import { Badge } from '@fluentui/react-components';
import type { BadgeProps } from '@fluentui/react-components';

const statusColors: Record<string, BadgeProps['color']> = {
  new: 'informative',
  contacted: 'brand',
  qualified: 'success',
  converted: 'success',
  lost: 'danger',
  available: 'success',
  sold: 'warning',
  reserved: 'informative',
  pending: 'warning',
  processing: 'brand',
  fulfilled: 'success',
  cancelled: 'danger',
  active: 'success',
  inactive: 'danger',
  paid: 'success',
  failed: 'danger',
  refunded: 'warning',
};

export function StatusBadge({ status }: { status: string }) {
  const color = statusColors[status] || 'informative';
  return (
    <Badge appearance="filled" color={color} style={{ textTransform: 'capitalize' }}>
      {status}
    </Badge>
  );
}
