'use client';

import {
  Button,
  Field,
  Input,
  makeStyles,
  Text,
  Textarea,
  tokens,
} from '@fluentui/react-components';
import {
  Mail24Regular,
  Location24Regular,
  Person24Regular,
  Phone24Regular,
} from '@fluentui/react-icons';
import { useCallback, useState } from 'react';
import { PublicFooter } from '@/components/layout/public-footer';
import { PublicHeader } from '@/components/layout/public-header';

const useStyles = makeStyles({
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: tokens.colorNeutralBackground2,
  },
  main: {
    flex: 1,
  },
  hero: {
    background: 'linear-gradient(135deg, #0f6cbd 0%, #0a4d8c 50%, #1a1a2e 100%)',
    color: '#fff',
    padding: '56px 32px 48px',
    textAlign: 'center' as const,
  },
  heroTitle: {
    fontSize: '36px',
    fontWeight: tokens.fontWeightBold,
    marginBottom: '10px',
  },
  heroSubtitle: {
    fontSize: '15px',
    color: 'rgba(255,255,255,0.85)',
    maxWidth: '480px',
    marginLeft: 'auto',
    marginRight: 'auto',
    lineHeight: 1.6,
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 340px',
    gap: '40px',
    maxWidth: '1100px',
    marginLeft: 'auto',
    marginRight: 'auto',
    padding: '48px 32px 72px',
    width: '100%',
    boxSizing: 'border-box' as const,
    alignItems: 'start',
    '@media (max-width: 900px)': {
      gridTemplateColumns: '1fr',
    },
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: tokens.borderRadiusMedium,
    padding: '32px',
    boxShadow: tokens.shadow4,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  formTitle: {
    fontSize: '20px',
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: '24px',
    color: tokens.colorNeutralForeground1,
  },
  fieldStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginBottom: '24px',
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: tokens.borderRadiusMedium,
    padding: '24px',
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    boxShadow: tokens.shadow2,
  },
  infoTitle: {
    fontSize: '16px',
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: '16px',
    color: tokens.colorNeutralForeground1,
  },
  infoRow: {
    display: 'flex',
    gap: '14px',
    alignItems: 'flex-start',
    marginBottom: '16px',
    '&:last-child': {
      marginBottom: 0,
    },
  },
  infoIcon: {
    color: tokens.colorBrandForeground1,
    flexShrink: 0,
    marginTop: '2px',
  },
  infoLabel: {
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground3,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.04em',
    marginBottom: '4px',
  },
  infoValue: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
    lineHeight: 1.5,
  },
  successText: {
    fontSize: '14px',
    color: tokens.colorPaletteGreenForeground1,
    marginTop: '12px',
  },
});

export default function ContactPage() {
  const styles = useStyles();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitted(true);
    },
    [],
  );

  return (
    <div className={styles.page}>
      <PublicHeader />
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1 className={styles.heroTitle}>Contact us</h1>
          <p className={styles.heroSubtitle}>
            Questions about leads, billing, or partnerships? Send a message and our
            team will respond within one business day.
          </p>
        </section>

        <div className={styles.layout}>
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Send a message</h2>
            <form onSubmit={onSubmit}>
              <div className={styles.fieldStack}>
                <Field label="Name" required>
                  <Input
                    placeholder="Your name"
                    value={name}
                    onChange={(_, d) => setName(d.value)}
                    contentBefore={<Person24Regular style={{ marginLeft: 10 }} />}
                  />
                </Field>
                <Field label="Email" required>
                  <Input
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(_, d) => setEmail(d.value)}
                    contentBefore={<Mail24Regular style={{ marginLeft: 10 }} />}
                  />
                </Field>
                <Field label="Subject" required>
                  <Input
                    placeholder="How can we help?"
                    value={subject}
                    onChange={(_, d) => setSubject(d.value)}
                  />
                </Field>
                <Field label="Message" required>
                  <Textarea
                    placeholder="Tell us more about your request..."
                    value={message}
                    onChange={(_, d) => setMessage(d.value)}
                    resize="vertical"
                    style={{ minHeight: 140 }}
                  />
                </Field>
              </div>
              <Button appearance="primary" type="submit">
                Submit message
              </Button>
              {submitted ? (
                <Text className={styles.successText}>
                  Thank you. This demo form does not send email; wire your API or
                  form service here in production.
                </Text>
              ) : null}
            </form>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>InsurLeads</h3>
              <div className={styles.infoRow}>
                <Mail24Regular className={styles.infoIcon} />
                <div>
                  <div className={styles.infoLabel}>Email</div>
                  <a
                    href="mailto:support@insurleads.com"
                    className={styles.infoValue}
                    style={{ color: tokens.colorBrandForeground1 }}
                  >
                    support@insurleads.com
                  </a>
                </div>
              </div>
              <div className={styles.infoRow}>
                <Phone24Regular className={styles.infoIcon} />
                <div>
                  <div className={styles.infoLabel}>Phone</div>
                  <a href="tel:+18005550199" className={styles.infoValue}>
                    +1 (800) 555-0199
                  </a>
                </div>
              </div>
              <div className={styles.infoRow}>
                <Location24Regular className={styles.infoIcon} />
                <div>
                  <div className={styles.infoLabel}>Address</div>
                  <div className={styles.infoValue}>
                    500 Market Street, Suite 400
                    <br />
                    San Francisco, CA 94105
                    <br />
                    United States
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Business hours</h3>
              <Text className={styles.infoValue}>
                Monday – Friday, 9:00 a.m. – 6:00 p.m. Pacific Time. Emergency
                production issues: same-day response for eligible accounts.
              </Text>
            </div>
          </aside>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
