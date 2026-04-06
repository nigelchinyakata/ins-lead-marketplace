'use client';

import {
  makeStyles,
  tokens,
  Badge,
} from '@fluentui/react-components';
import {
  Home24Regular,
  Home24Filled,
  People24Regular,
  People24Filled,
  ClipboardTask24Regular,
  ClipboardTask24Filled,
  Cart24Regular,
  Cart24Filled,
  Receipt24Regular,
  Receipt24Filled,
  PlugConnected24Regular,
  PlugConnected24Filled,
  DataTrending24Regular,
  DataTrending24Filled,
  PersonAccounts24Regular,
  PersonAccounts24Filled,
} from '@fluentui/react-icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import type { ReactElement } from 'react';

const useStyles = makeStyles({
  sidebar: {
    backgroundColor: '#fff',
    borderRight: `1px solid ${tokens.colorNeutralStroke2}`,
    padding: '16px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  section: {
    padding: '8px 16px 4px',
    fontSize: '11px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground4,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 20px',
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
    cursor: 'pointer',
    borderRadius: '0',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  activeItem: {
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
    fontWeight: tokens.fontWeightSemibold,
    borderRight: `3px solid ${tokens.colorBrandForeground1}`,
    ':hover': {
      backgroundColor: tokens.colorBrandBackground2,
    },
  },
});

interface NavItem {
  href: string;
  label: string;
  icon: ReactElement;
  activeIcon: ReactElement;
  badge?: number;
}

const agentNav: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: <Home24Regular />, activeIcon: <Home24Filled /> },
  { href: '/leads', label: 'My Leads', icon: <People24Regular />, activeIcon: <People24Filled /> },
  { href: '/orders', label: 'Orders', icon: <Cart24Regular />, activeIcon: <Cart24Filled /> },
  { href: '/billing', label: 'Billing', icon: <Receipt24Regular />, activeIcon: <Receipt24Filled /> },
];

const adminNav: NavItem[] = [
  { href: '/admin', label: 'Overview', icon: <Home24Regular />, activeIcon: <Home24Filled /> },
  { href: '/admin/orders', label: 'Orders', icon: <ClipboardTask24Regular />, activeIcon: <ClipboardTask24Filled /> },
  { href: '/admin/leads', label: 'Lead Inventory', icon: <People24Regular />, activeIcon: <People24Filled /> },
  { href: '/admin/agents', label: 'Agents', icon: <PersonAccounts24Regular />, activeIcon: <PersonAccounts24Filled /> },
  { href: '/admin/integrations', label: 'Integrations', icon: <PlugConnected24Regular />, activeIcon: <PlugConnected24Filled /> },
  { href: '/admin/analytics', label: 'Analytics', icon: <DataTrending24Regular />, activeIcon: <DataTrending24Filled /> },
];

export function Sidebar() {
  const styles = useStyles();
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const isAdmin = user?.role === 'admin';

  const navItems = isAdmin ? adminNav : agentNav;
  const sectionLabel = isAdmin ? 'Administration' : 'Agent Portal';

  return (
    <nav className={`sidebar ${styles.sidebar}`}>
      <div className={styles.section}>{sectionLabel}</div>
      {navItems.map((item) => {
        const isActive = pathname === item.href || (item.href !== '/dashboard' && item.href !== '/admin' && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.item} ${isActive ? styles.activeItem : ''}`}
          >
            {isActive ? item.activeIcon : item.icon}
            {item.label}
            {item.badge ? (
              <Badge appearance="filled" color="danger" size="small">
                {item.badge}
              </Badge>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
