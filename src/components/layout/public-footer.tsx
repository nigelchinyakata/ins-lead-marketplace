'use client';

import { makeStyles, tokens } from '@fluentui/react-components';
import { ShieldCheckmark24Regular } from '@fluentui/react-icons';
import Link from 'next/link';

const useStyles = makeStyles({
  footer: {
    backgroundColor: '#1a1a2e',
    color: '#ccc',
    padding: '64px 32px 32px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
    gap: '48px',
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: '48px',
  },
  brand: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: tokens.fontWeightSemibold,
    fontSize: '20px',
    color: '#fff',
  },
  description: {
    fontSize: '14px',
    lineHeight: '22px',
    color: '#999',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  columnTitle: {
    fontWeight: tokens.fontWeightSemibold,
    color: '#fff',
    marginBottom: '4px',
    fontSize: '14px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
  },
  link: {
    fontSize: '14px',
    color: '#999',
    ':hover': { color: '#fff' },
  },
  bottom: {
    borderTop: '1px solid #333',
    paddingTop: '24px',
    textAlign: 'center' as const,
    fontSize: '13px',
    color: '#666',
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
});

export function PublicFooter() {
  const styles = useStyles();
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <ShieldCheckmark24Regular />
            InsurLeads
          </div>
          <p className={styles.description}>
            The premier marketplace for high-quality insurance leads. Verified,
            exclusive, and delivered in real-time.
          </p>
        </div>
        <div className={styles.column}>
          <div className={styles.columnTitle}>Product</div>
          <Link href="/pricing" className={styles.link}>Pricing</Link>
          <Link href="/#how-it-works" className={styles.link}>How It Works</Link>
          <Link href="/#faq" className={styles.link}>FAQ</Link>
        </div>
        <div className={styles.column}>
          <div className={styles.columnTitle}>Company</div>
          <Link href="/contact" className={styles.link}>Contact</Link>
          <Link href="/terms" className={styles.link}>Terms</Link>
          <Link href="/privacy" className={styles.link}>Privacy</Link>
        </div>
        <div className={styles.column}>
          <div className={styles.columnTitle}>Support</div>
          <a href="mailto:support@insurleads.com" className={styles.link}>Email Us</a>
          <Link href="/contact" className={styles.link}>Help Center</Link>
        </div>
      </div>
      <div className={styles.bottom}>
        &copy; {new Date().getFullYear()} InsurLeads. All rights reserved.
      </div>
    </footer>
  );
}
