'use client';

import {
  Button,
  makeStyles,
  tokens,
} from '@fluentui/react-components';
import { ShieldCheckmark24Regular } from '@fluentui/react-icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const useStyles = makeStyles({
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    height: '64px',
    backgroundColor: '#fff',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: tokens.fontWeightSemibold,
    fontSize: '20px',
    color: tokens.colorBrandForeground1,
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
  },
  link: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground2,
    cursor: 'pointer',
    ':hover': {
      color: tokens.colorBrandForeground1,
    },
  },
  activeLink: {
    color: tokens.colorBrandForeground1,
  },
  actions: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
});

export function PublicHeader() {
  const styles = useStyles();
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/buy', label: 'Buy Leads' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <ShieldCheckmark24Regular />
        InsurLeads
      </Link>
      <nav className={styles.nav}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.link} ${pathname === link.href ? styles.activeLink : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className={styles.actions}>
        <Link href="/login">
          <Button appearance="subtle" size="medium">
            Log in
          </Button>
        </Link>
        <Link href="/signup">
          <Button appearance="primary" size="medium">
            Get Started
          </Button>
        </Link>
      </div>
    </header>
  );
}
