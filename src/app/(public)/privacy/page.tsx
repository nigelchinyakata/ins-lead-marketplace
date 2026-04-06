'use client';

import { makeStyles, Text, tokens } from '@fluentui/react-components';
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
    padding: '48px 32px 40px',
    textAlign: 'center' as const,
  },
  heroTitle: {
    fontSize: '32px',
    fontWeight: tokens.fontWeightBold,
    marginBottom: '8px',
  },
  heroMeta: {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.75)',
  },
  article: {
    maxWidth: '800px',
    marginLeft: 'auto',
    marginRight: 'auto',
    padding: '48px 32px 80px',
    boxSizing: 'border-box' as const,
  },
  paper: {
    backgroundColor: '#fff',
    borderRadius: tokens.borderRadiusMedium,
    padding: '40px 44px',
    boxShadow: tokens.shadow4,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    '@media (max-width: 600px)': {
      padding: '28px 20px',
    },
  },
  intro: {
    fontSize: '15px',
    lineHeight: 1.7,
    color: tokens.colorNeutralForeground2,
    marginBottom: '32px',
  },
  h2: {
    fontSize: '18px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    marginTop: '28px',
    marginBottom: '12px',
    '&:first-of-type': {
      marginTop: 0,
    },
  },
  p: {
    fontSize: '14px',
    lineHeight: 1.75,
    color: tokens.colorNeutralForeground2,
    marginBottom: '14px',
  },
  list: {
    fontSize: '14px',
    lineHeight: 1.75,
    color: tokens.colorNeutralForeground2,
    marginBottom: '14px',
    paddingLeft: '22px',
  },
  listItem: {
    marginBottom: '8px',
  },
});

export default function PrivacyPage() {
  const styles = useStyles();
  const effective = 'April 2, 2026';

  return (
    <div className={styles.page}>
      <PublicHeader />
      <main className={styles.main}>
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>Privacy Policy</h1>
          <Text className={styles.heroMeta}>Last updated: {effective}</Text>
        </header>

        <article className={styles.article}>
          <div className={styles.paper}>
            <Text className={styles.intro}>
              InsurLeads (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
              respects your privacy. This Privacy Policy describes how we collect, use,
              disclose, and safeguard information when you use our websites, mobile
              experiences, and lead marketplace (the &ldquo;Services&rdquo;). If you do
              not agree with this policy, please do not use the Services.
            </Text>

            <h2 className={styles.h2}>1. Information we collect</h2>
            <Text className={styles.p} as="p">
              We may collect:
            </Text>
            <ul className={styles.list}>
              <li className={styles.listItem}>
                <strong>Account and contact data:</strong> name, email, phone, company,
                credentials, and billing details you provide when registering or
                purchasing.
              </li>
              <li className={styles.listItem}>
                <strong>Transaction data:</strong> orders, lead types, amounts, and
                payment status processed by our payment partners.
              </li>
              <li className={styles.listItem}>
                <strong>Usage data:</strong> device and browser type, IP address,
                general location, pages viewed, and interactions with the Services.
              </li>
              <li className={styles.listItem}>
                <strong>Communications:</strong> messages you send to support or
                through forms.
              </li>
            </ul>
            <Text className={styles.p} as="p">
              We may also receive information from partners, analytics providers, and
              fraud-prevention services, subject to their policies and applicable law.
            </Text>

            <h2 className={styles.h2}>2. How we use information</h2>
            <Text className={styles.p} as="p">
              We use information to operate and improve the Services; process
              transactions; authenticate users; provide customer support; analyze usage
              and performance; detect and prevent fraud and abuse; comply with legal
              obligations; and send service-related notices and, where permitted,
              marketing communications you can opt out of.
            </Text>

            <h2 className={styles.h2}>3. Leads and consumer data</h2>
            <Text className={styles.p} as="p">
              Leads made available through the marketplace may include personal
              information submitted by or on behalf of consumers. We process such data
              to facilitate delivery to buyers in accordance with contracts and
              applicable law. Buyers must use lead data only for lawful insurance
              solicitation and in line with our Terms of Service and relevant
              regulations (including consent and do-not-contact requirements where
              they apply).
            </Text>

            <h2 className={styles.h2}>4. How we share information</h2>
            <Text className={styles.p} as="p">
              We may share information with service providers who assist us (e.g.,
              hosting, payments, analytics, email), subject to confidentiality and data
              protection terms. We may disclose information if required by law, to
              protect rights and safety, or in connection with a merger, acquisition,
              or asset sale, with notice where required. We do not sell personal
              information as defined under certain U.S. state laws, except as described
              in any supplemental notice we provide where required.
            </Text>

            <h2 className={styles.h2}>5. Cookies and similar technologies</h2>
            <Text className={styles.p} as="p">
              We use cookies and similar technologies for essential operation,
              preferences, analytics, and, where allowed, advertising. You can control
              cookies through your browser settings; disabling some cookies may limit
              functionality.
            </Text>

            <h2 className={styles.h2}>6. Data retention</h2>
            <Text className={styles.p} as="p">
              We retain information for as long as needed to provide the Services,
              meet legal, tax, and accounting requirements, resolve disputes, and
              enforce agreements. Retention periods may vary by data category.
            </Text>

            <h2 className={styles.h2}>7. Security</h2>
            <Text className={styles.p} as="p">
              We implement technical and organizational measures designed to protect
              information. No method of transmission or storage is completely secure;
              we cannot guarantee absolute security.
            </Text>

            <h2 className={styles.h2}>8. Your rights and choices</h2>
            <Text className={styles.p} as="p">
              Depending on your location, you may have rights to access, correct,
              delete, or export personal information; object to or restrict certain
              processing; and withdraw consent where processing is consent-based. You may
              opt out of marketing emails via the unsubscribe link. To exercise rights,
              contact us using the details below. We may verify your request as
              permitted by law.
            </Text>

            <h2 className={styles.h2}>9. International transfers</h2>
            <Text className={styles.p} as="p">
              If you access the Services from outside the United States, your
              information may be processed in the United States or other countries
              where we or our providers operate, which may have different data
              protection laws.
            </Text>

            <h2 className={styles.h2}>10. Children</h2>
            <Text className={styles.p} as="p">
              The Services are not directed to children under sixteen, and we do not
              knowingly collect their personal information. If you believe we have
              collected such information, contact us and we will take appropriate
              steps.
            </Text>

            <h2 className={styles.h2}>11. Changes to this policy</h2>
            <Text className={styles.p} as="p">
              We may update this Privacy Policy from time to time. We will post the
              revised policy with an updated effective date and, where required,
              provide additional notice.
            </Text>

            <h2 className={styles.h2}>12. Contact</h2>
            <Text className={styles.p} as="p">
              For privacy-related requests or questions, contact{' '}
              <a href="mailto:privacy@insurleads.com">privacy@insurleads.com</a> or
              write to InsurLeads, 500 Market Street, Suite 400, San Francisco, CA
              94105, USA.
            </Text>
          </div>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}
