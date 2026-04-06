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
});

export default function TermsPage() {
  const styles = useStyles();
  const effective = 'April 2, 2026';

  return (
    <div className={styles.page}>
      <PublicHeader />
      <main className={styles.main}>
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>Terms of Service</h1>
          <Text className={styles.heroMeta}>Last updated: {effective}</Text>
        </header>

        <article className={styles.article}>
          <div className={styles.paper}>
            <Text className={styles.intro}>
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use
              of InsurLeads&apos;s websites, applications, and lead marketplace
              services (collectively, the &ldquo;Services&rdquo;). By creating an account,
              purchasing leads, or otherwise using the Services, you agree to these
              Terms. If you do not agree, do not use the Services.
            </Text>

            <h2 className={styles.h2}>1. Eligibility and accounts</h2>
            <Text className={styles.p} as="p">
              You must be at least eighteen years old and able to form a binding
              contract. You represent that you are licensed or otherwise authorized
              to solicit and sell insurance in the jurisdictions where you operate,
              where applicable. You are responsible for maintaining the confidentiality
              of your account credentials and for all activity under your account.
            </Text>

            <h2 className={styles.h2}>2. The Services</h2>
            <Text className={styles.p} as="p">
              InsurLeads provides a platform to discover, purchase, and receive
              insurance-related leads and related tools. We may modify, suspend, or
              discontinue features with reasonable notice when practicable. We do not
              guarantee uninterrupted or error-free operation.
            </Text>

            <h2 className={styles.h2}>3. Orders, fees, and payment</h2>
            <Text className={styles.p} as="p">
              Prices for leads are as displayed at checkout unless otherwise agreed in
              writing. You authorize us and our payment processors to charge your
              selected payment method for all fees. Taxes may apply where required by
              law. Bulk or promotional discounts apply only as expressly stated at the
              time of purchase.
            </Text>

            <h2 className={styles.h2}>4. Lead data and use restrictions</h2>
            <Text className={styles.p} as="p">
              Leads are licensed for your internal business use to contact prospects in
              compliance with applicable laws, including telemarketing, email, SMS, and
              privacy regulations. You may not resell, redistribute, or publicly
              disclose lead data except as permitted by law and these Terms. You are
              solely responsible for your communications with consumers and for
              maintaining any required registrations or consents.
            </Text>

            <h2 className={styles.h2}>5. Acceptable use</h2>
            <Text className={styles.p} as="p">
              You agree not to misuse the Services, including by attempting to gain
              unauthorized access, interfering with security, scraping except via
              documented APIs we provide, or using the Services for unlawful,
              fraudulent, or harassing activity. We may suspend or terminate access for
              violations.
            </Text>

            <h2 className={styles.h2}>6. Intellectual property</h2>
            <Text className={styles.p} as="p">
              The Services, including software, branding, and content we provide
              (excluding your data and third-party materials), are owned by InsurLeads
              or its licensors. No rights are granted except the limited license to use
              the Services in accordance with these Terms.
            </Text>

            <h2 className={styles.h2}>7. Disclaimers</h2>
            <Text className={styles.p} as="p">
              THE SERVICES AND LEADS ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS
              AVAILABLE.&rdquo; TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM ALL
              WARRANTIES, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING
              MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              WE DO NOT WARRANT THAT ANY LEAD WILL CONVERT TO A SALE OR MEET YOUR
              BUSINESS OBJECTIVES.
            </Text>

            <h2 className={styles.h2}>8. Limitation of liability</h2>
            <Text className={styles.p} as="p">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, INSURLEADS AND ITS AFFILIATES,
              OFFICERS, DIRECTORS, EMPLOYEES, AND SUPPLIERS WILL NOT BE LIABLE FOR ANY
              INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR
              LOSS OF PROFITS, DATA, OR GOODWILL. OUR AGGREGATE LIABILITY ARISING OUT OF
              OR RELATING TO THE SERVICES OR THESE TERMS WILL NOT EXCEED THE GREATER OF
              (A) THE AMOUNTS YOU PAID TO US FOR THE SERVICES IN THE TWELVE MONTHS
              BEFORE THE CLAIM OR (B) ONE HUNDRED U.S. DOLLARS.
            </Text>

            <h2 className={styles.h2}>9. Indemnity</h2>
            <Text className={styles.p} as="p">
              You will defend and indemnify InsurLeads and its affiliates against any
              claims, damages, losses, and expenses (including reasonable attorneys&apos;
              fees) arising from your use of the Services, your contact with leads, or
              your violation of these Terms or applicable law.
            </Text>

            <h2 className={styles.h2}>10. Termination</h2>
            <Text className={styles.p} as="p">
              You may stop using the Services at any time. We may suspend or terminate
              your access for breach of these Terms, risk, or legal requirements.
              Provisions that by their nature should survive will survive termination,
              including intellectual property, disclaimers, limitation of liability, and
              indemnity.
            </Text>

            <h2 className={styles.h2}>11. Governing law and disputes</h2>
            <Text className={styles.p} as="p">
              These Terms are governed by the laws of the State of California,
              excluding conflict-of-law rules. Courts in San Francisco County,
              California, will have exclusive jurisdiction, except where prohibited by
              law. If you are a consumer, you may have additional rights under local
              law.
            </Text>

            <h2 className={styles.h2}>12. Changes</h2>
            <Text className={styles.p} as="p">
              We may update these Terms from time to time. We will post the revised
              Terms with an updated effective date. Material changes may require
              additional notice as required by law. Continued use after changes become
              effective constitutes acceptance.
            </Text>

            <h2 className={styles.h2}>13. Contact</h2>
            <Text className={styles.p} as="p">
              For questions about these Terms, contact us at{' '}
              <a href="mailto:legal@insurleads.com">legal@insurleads.com</a> or via the
              contact page on this website.
            </Text>
          </div>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}
