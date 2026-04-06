'use client';

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Button,
  Card,
  makeStyles,
  Text,
  tokens,
} from '@fluentui/react-components';
import { Checkmark24Regular } from '@fluentui/react-icons';
import Link from 'next/link';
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
    padding: '72px 32px 56px',
    textAlign: 'center' as const,
  },
  heroTitle: {
    fontSize: '40px',
    fontWeight: tokens.fontWeightBold,
    lineHeight: 1.2,
    marginBottom: '12px',
  },
  heroSubtitle: {
    fontSize: '16px',
    color: 'rgba(255,255,255,0.85)',
    maxWidth: '560px',
    marginLeft: 'auto',
    marginRight: 'auto',
    lineHeight: 1.6,
  },
  section: {
    padding: '64px 32px',
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
    width: '100%',
    boxSizing: 'border-box' as const,
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: tokens.fontWeightBold,
    textAlign: 'center' as const,
    marginBottom: '8px',
    color: tokens.colorNeutralForeground1,
  },
  sectionSubtitle: {
    fontSize: '15px',
    textAlign: 'center' as const,
    color: tokens.colorNeutralForeground3,
    marginBottom: '40px',
    maxWidth: '560px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  featuredWrap: {
    maxWidth: '520px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  pricingCardFeatured: {
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    border: `2px solid ${tokens.colorBrandStroke1}`,
    boxShadow: tokens.shadow8,
  },
  badge: {
    fontSize: '11px',
    fontWeight: tokens.fontWeightSemibold,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.06em',
    color: tokens.colorBrandForeground1,
    marginBottom: '8px',
  },
  leadType: {
    fontSize: '20px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    marginBottom: '4px',
  },
  priceRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '4px',
    marginBottom: '8px',
  },
  price: {
    fontSize: '36px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
  },
  perLead: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground3,
  },
  packLine: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
    marginBottom: '20px',
    lineHeight: 1.5,
  },
  featureRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
    marginBottom: '10px',
    lineHeight: 1.5,
  },
  buyLink: {
    marginTop: 'auto',
    paddingTop: '20px',
    display: 'block',
  },
  howItWorksSection: {
    padding: '64px 32px',
    backgroundColor: '#fff',
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  howItWorksInner: {
    maxWidth: '1000px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px',
    '@media (max-width: 900px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    '@media (max-width: 480px)': {
      gridTemplateColumns: '1fr',
    },
  },
  stepCard: {
    padding: '24px',
    textAlign: 'center' as const,
  },
  stepNumber: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: tokens.colorBrandBackground,
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: tokens.fontWeightBold,
    fontSize: '16px',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: '12px',
  },
  stepTitle: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: '16px',
    marginBottom: '6px',
    color: tokens.colorNeutralForeground1,
  },
  stepDesc: {
    color: tokens.colorNeutralForeground3,
    fontSize: '13px',
    lineHeight: 1.55,
  },
  bulkSection: {
    marginTop: '0',
    padding: '48px 32px',
    backgroundColor: tokens.colorNeutralBackground2,
  },
  bulkInner: {
    maxWidth: '720px',
    marginLeft: 'auto',
    marginRight: 'auto',
    textAlign: 'center' as const,
  },
  bulkCard: {
    padding: '32px',
    textAlign: 'center' as const,
    marginTop: '24px',
  },
  bulkDesc: {
    fontSize: '15px',
    color: tokens.colorNeutralForeground2,
    lineHeight: 1.6,
    marginBottom: '20px',
  },
  faqSection: {
    padding: '64px 32px 80px',
    maxWidth: '720px',
    marginLeft: 'auto',
    marginRight: 'auto',
    width: '100%',
    boxSizing: 'border-box' as const,
  },
});

const lifeLeadFeatures = [
  'Health and lifestyle qualifiers',
  'Income and coverage bands',
  'State-targeted delivery',
  'Verified contact info',
  'Dashboard delivery',
  'Replacement guarantee',
];

const howItWorksSteps = [
  {
    title: 'Pick your states',
    desc: 'Choose the states where you want life insurance prospects—aligned with your licensing.',
  },
  {
    title: 'Choose packs',
    desc: 'Add packs of 10 leads at $25 per lead ($250 per pack). Stack packs for more volume.',
  },
  {
    title: 'Checkout',
    desc: 'Pay securely at checkout. No subscriptions—just the packs you select.',
  },
  {
    title: 'Leads delivered',
    desc: 'Fulfilled packs appear in your dashboard with the fields you need to quote and close.',
  },
];

const pricingFaqs = [
  {
    q: 'What do I pay for life insurance leads?',
    a: 'Each lead is $25. Leads are only sold in packs of 10, so each pack is $250. You can buy multiple packs in one checkout.',
  },
  {
    q: 'Can I mix states?',
    a: 'Yes. At checkout you select the states you want to target. Leads are fulfilled for those states.',
  },
  {
    q: 'Do you sell auto, home, health, or commercial leads?',
    a: 'No. InsurLeads offers life insurance leads only.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept major credit and debit cards through our secure payment processor. Invoicing may be available for qualified high-volume accounts.',
  },
  {
    q: 'Are there refunds?',
    a: 'We stand behind lead quality. Invalid or disconnected contacts may be eligible for replacement per our quality policy. See Terms of Service for details.',
  },
  {
    q: 'Do list prices change?',
    a: 'We may adjust published pricing with notice. Prices on this page apply to new purchases at checkout unless you have a separate agreement.',
  },
];

export default function PricingPage() {
  const styles = useStyles();

  return (
    <div className={styles.page}>
      <PublicHeader />
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1 className={styles.heroTitle}>Life Insurance Lead Pricing</h1>
          <p className={styles.heroSubtitle}>
            One product: verified life insurance prospects, priced per lead and
            sold in state-targeted packs of ten. Volume buyers can talk to us
            about custom quotes.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Life insurance leads</h2>
          <p className={styles.sectionSubtitle}>
            Every pack includes verified data, dashboard delivery, and access to
            our support team.
          </p>
          <div className={styles.featuredWrap}>
            <Card className={styles.pricingCardFeatured}>
              <div className={styles.badge}>Only lead type</div>
              <div className={styles.leadType}>Life insurance</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>$25</span>
                <span className={styles.perLead}>/ lead</span>
              </div>
              <Text className={styles.packLine}>
                Sold in packs of 10 ($250 per pack). Add multiple packs at checkout.
              </Text>
              {lifeLeadFeatures.map((f) => (
                <div key={f} className={styles.featureRow}>
                  <Checkmark24Regular
                    style={{
                      color: tokens.colorBrandForeground1,
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <span>{f}</span>
                </div>
              ))}
              <Link href="/buy" className={styles.buyLink}>
                <Button appearance="primary" style={{ width: '100%' }}>
                  Buy now
                </Button>
              </Link>
            </Card>
          </div>
        </section>

        <section className={styles.howItWorksSection}>
          <div className={styles.howItWorksInner}>
            <h2 className={styles.sectionTitle}>How it works</h2>
            <p className={styles.sectionSubtitle}>
              From state selection to dashboard delivery in four steps.
            </p>
            <div className={styles.stepsGrid}>
              {howItWorksSteps.map((step, i) => (
                <Card key={step.title} className={styles.stepCard}>
                  <div className={styles.stepNumber}>{i + 1}</div>
                  <div className={styles.stepTitle}>{step.title}</div>
                  <div className={styles.stepDesc}>{step.desc}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.bulkSection}>
          <div className={styles.bulkInner}>
            <h2 className={styles.sectionTitle}>Volume pricing</h2>
            <p className={styles.sectionSubtitle} style={{ marginBottom: 0 }}>
              Contact us for custom quotes on 50+ packs.
            </p>
            <Card className={styles.bulkCard}>
              <Text className={styles.bulkDesc}>
                Buying at scale? We will put together pricing and fulfillment
                options for orders of fifty packs or more. Reach out and we will
                respond with next steps.
              </Text>
              <Link href="/contact">
                <Button appearance="outline">Contact us</Button>
              </Link>
            </Card>
          </div>
        </section>

        <section className={styles.faqSection}>
          <h2 className={styles.sectionTitle}>Frequently asked questions</h2>
          <p className={styles.sectionSubtitle}>
            Life insurance leads, state selection, and pack-based checkout.
          </p>
          <Accordion multiple collapsible>
            {pricingFaqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`pricing-faq-${i}`}>
                <AccordionHeader>{faq.q}</AccordionHeader>
                <AccordionPanel>{faq.a}</AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
