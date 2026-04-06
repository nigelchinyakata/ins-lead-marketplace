'use client';

import {
  Button,
  Card,
  makeStyles,
  tokens,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from '@fluentui/react-components';
import {
  ShieldCheckmark48Regular,
  PeopleTeam24Regular,
  Flash24Regular,
  LockClosed24Regular,
  Star24Filled,
  ArrowRight24Regular,
  Checkmark24Regular,
  CheckmarkCircle24Regular,
} from '@fluentui/react-icons';
import Link from 'next/link';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicFooter } from '@/components/layout/public-footer';

const useStyles = makeStyles({
  hero: {
    background: 'linear-gradient(135deg, #0f6cbd 0%, #0a4d8c 50%, #1a1a2e 100%)',
    color: '#fff',
    padding: '100px 32px 80px',
    textAlign: 'center' as const,
  },
  heroTitle: {
    fontSize: '52px',
    fontWeight: tokens.fontWeightBold,
    lineHeight: '1.15',
    maxWidth: '720px',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: '20px',
  },
  heroSubtitle: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.8)',
    maxWidth: '560px',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: '36px',
    lineHeight: '1.6',
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap' as const,
  },
  trust: {
    display: 'flex',
    justifyContent: 'center',
    gap: '48px',
    padding: '48px 32px',
    backgroundColor: '#fff',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    flexWrap: 'wrap' as const,
  },
  trustItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: tokens.colorNeutralForeground3,
    fontWeight: tokens.fontWeightSemibold,
  },
  section: {
    padding: '80px 32px',
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  sectionTitle: {
    fontSize: '36px',
    fontWeight: tokens.fontWeightBold,
    textAlign: 'center' as const,
    marginBottom: '12px',
    color: tokens.colorNeutralForeground1,
  },
  sectionSubtitle: {
    fontSize: '16px',
    textAlign: 'center' as const,
    color: tokens.colorNeutralForeground3,
    marginBottom: '48px',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '32px',
  },
  stepCard: {
    padding: '32px',
    textAlign: 'center' as const,
  },
  stepNumber: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: tokens.colorBrandBackground,
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: tokens.fontWeightBold,
    fontSize: '20px',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: '16px',
  },
  stepTitle: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: '18px',
    marginBottom: '8px',
  },
  stepDesc: {
    color: tokens.colorNeutralForeground3,
    fontSize: '14px',
    lineHeight: '1.6',
  },
  benefitsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
  },
  benefitCard: {
    padding: '28px',
  },
  benefitIcon: {
    width: '44px',
    height: '44px',
    borderRadius: '10px',
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  benefitTitle: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: '16px',
    marginBottom: '8px',
  },
  benefitDesc: {
    color: tokens.colorNeutralForeground3,
    fontSize: '14px',
    lineHeight: '1.6',
  },
  pricingSingleWrap: {
    maxWidth: '520px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  pricingCard: {
    padding: '32px',
    textAlign: 'center' as const,
  },
  pricingHighlight: {
    padding: '32px',
    textAlign: 'center' as const,
    border: `2px solid ${tokens.colorBrandStroke1}`,
  },
  pricingType: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground3,
    textTransform: 'uppercase' as const,
    fontWeight: tokens.fontWeightSemibold,
    letterSpacing: '0.5px',
  },
  pricingPrice: {
    fontSize: '42px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
    marginTop: '8px',
    marginBottom: '4px',
  },
  pricingPer: {
    color: tokens.colorNeutralForeground3,
    fontSize: '14px',
    marginBottom: '24px',
  },
  pricingFeature: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
    marginBottom: '10px',
  },
  testimonials: {
    backgroundColor: '#f9fafb',
    padding: '80px 32px',
  },
  testimonialGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  testimonialCard: {
    padding: '28px',
  },
  testimonialStars: {
    display: 'flex',
    gap: '2px',
    marginBottom: '12px',
    color: '#f59e0b',
  },
  testimonialText: {
    fontSize: '14px',
    lineHeight: '1.7',
    color: tokens.colorNeutralForeground2,
    marginBottom: '16px',
  },
  testimonialAuthor: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: '14px',
  },
  testimonialRole: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
  },
  faq: {
    maxWidth: '720px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  cta: {
    background: 'linear-gradient(135deg, #0f6cbd 0%, #0a4d8c 100%)',
    color: '#fff',
    padding: '80px 32px',
    textAlign: 'center' as const,
  },
  ctaTitle: {
    fontSize: '36px',
    fontWeight: tokens.fontWeightBold,
    marginBottom: '16px',
  },
  ctaDesc: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: '32px',
    maxWidth: '500px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
});

const steps = [
  { title: 'Choose Your States', desc: 'Pick the states where you are licensed and want life insurance prospects—your leads are delivered by state.' },
  { title: 'Select Your Pack', desc: 'Life insurance leads are sold in packs of 10 at $25 per lead ($250 per pack). Add the packs you need at checkout.' },
  { title: 'Start Selling', desc: 'Completed orders show up in your dashboard with verified contact info so you can quote and close faster.' },
];

const benefits = [
  { icon: <PeopleTeam24Regular />, title: 'Verified life insurance prospects', desc: 'Intent-driven life shoppers with validated contact details before they hit your pipeline.' },
  { icon: <Flash24Regular />, title: 'State-targeted leads', desc: 'Focus spend on the states you serve—no wasted outreach outside your market.' },
  { icon: <LockClosed24Regular />, title: 'Health & lifestyle context', desc: 'Qualifiers help you match term, whole, and other products without a cold start.' },
  { icon: <CheckmarkCircle24Regular />, title: 'Income & coverage bands', desc: 'See appetite bands so you can prioritize the right cases and carriers.' },
  { icon: <Star24Filled />, title: 'Dashboard delivery', desc: 'Packs appear in your InsurLeads dashboard as soon as your order is fulfilled.' },
  { icon: <ArrowRight24Regular />, title: 'Replacement guarantee', desc: 'Bad contact info? We replace invalid leads so you are not paying for dead ends.' },
];

const lifePricingFeatures = [
  'Health and lifestyle qualifiers',
  'Income and coverage bands',
  'State-targeted delivery',
  'Verified contact info',
  'Dashboard delivery',
  'Replacement guarantee',
];

const testimonials = [
  { text: 'State filters and 10-packs fit how I work. I am only talking to life shoppers in the states I am licensed in.', author: 'Sarah M.', role: 'Life Insurance Agent' },
  { text: 'The health and income fields save me a full discovery call. My show rate on these leads is the best I have seen.', author: 'James T.', role: 'Independent Life Broker' },
  { text: '$250 a pack is easy to budget. Dashboard delivery and replacements mean I am not chasing ghosts.', author: 'Linda K.', role: 'Financial Advisor — Life' },
];

const faqs = [
  { q: 'Do you sell anything besides life insurance leads?', a: 'No. InsurLeads is life insurance only—no auto, home, health, or commercial lead types.' },
  { q: 'Why packs of 10?', a: 'Life leads are sold in fixed packs of 10 at $25 per lead ($250 per pack). Add multiple packs at checkout if you need more volume.' },
  { q: 'How do states work?', a: 'You choose target states when you order. Leads are fulfilled for the states you select so they align with your licensing.' },
  { q: 'How quickly are leads delivered?', a: 'Most orders are fulfilled within 24–48 hours. You will see completed packs in your dashboard as soon as they are ready.' },
  { q: 'What if a lead has bad contact info?', a: 'We offer a replacement guarantee for invalid contacts per our quality policy—see Terms of Service for details.' },
  { q: 'Do you offer volume pricing?', a: 'For 50+ packs, contact us for custom quotes. Standard checkout uses the published $25/lead pack pricing.' },
];

export default function HomePage() {
  const styles = useStyles();

  return (
    <>
      <PublicHeader />

      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          High-Quality Life Insurance Leads, Delivered by State
        </h1>
        <p className={styles.heroSubtitle}>
          Stop wasting time on cold prospects. Access verified, conversion-ready
          life insurance prospects with state targeting, health and income context,
          and simple pack-based pricing.
        </p>
        <div className={styles.heroButtons}>
          <Link href="/buy">
            <Button appearance="primary" size="large" style={{ backgroundColor: '#fff', color: '#0f6cbd', fontWeight: 600 }}>
              Start Buying Leads
            </Button>
          </Link>
          <Link href="/pricing">
            <Button
              appearance="outline"
              size="large"
              style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff' }}
            >
              View Pricing
            </Button>
          </Link>
        </div>
      </section>

      {/* Trust */}
      <div className={styles.trust}>
        <div className={styles.trustItem}>
          <CheckmarkCircle24Regular />
          10,000+ Leads Sold
        </div>
        <div className={styles.trustItem}>
          <CheckmarkCircle24Regular />
          500+ Active Agents
        </div>
        <div className={styles.trustItem}>
          <CheckmarkCircle24Regular />
          98% Satisfaction Rate
        </div>
        <div className={styles.trustItem}>
          <CheckmarkCircle24Regular />
          All 50 States
        </div>
      </div>

      {/* How it Works */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How It Works</h2>
        <p className={styles.sectionSubtitle}>
          Get started in three simple steps. No contracts, no commitments.
        </p>
        <div className={styles.stepsGrid}>
          {steps.map((step, i) => (
            <Card key={i} className={styles.stepCard}>
              <div className={styles.stepNumber}>{i + 1}</div>
              <div className={styles.stepTitle}>{step.title}</div>
              <div className={styles.stepDesc}>{step.desc}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section style={{ backgroundColor: '#f9fafb' }}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Why InsurLeads?</h2>
          <p className={styles.sectionSubtitle}>
            Built by insurance professionals, for insurance professionals.
          </p>
          <div className={styles.benefitsGrid}>
            {benefits.map((b, i) => (
              <Card key={i} className={styles.benefitCard}>
                <div className={styles.benefitIcon}>{b.icon}</div>
                <div className={styles.benefitTitle}>{b.title}</div>
                <div className={styles.benefitDesc}>{b.desc}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className={styles.section} id="pricing">
        <h2 className={styles.sectionTitle}>Simple, Transparent Pricing</h2>
        <p className={styles.sectionSubtitle}>
          $25 per life insurance lead, sold in packs of 10 ($250 per pack). No
          subscriptions, no hidden fees.
        </p>
        <div className={styles.pricingSingleWrap}>
          <Card className={styles.pricingHighlight}>
            <div className={styles.pricingType}>Life insurance leads</div>
            <div className={styles.pricingPrice}>$25</div>
            <div className={styles.pricingPer}>per lead</div>
            <div className={styles.pricingPer} style={{ marginBottom: 20 }}>
              Sold in packs of 10 ($250/pack)
            </div>
            {lifePricingFeatures.map((f) => (
              <div key={f} className={styles.pricingFeature}>
                <Checkmark24Regular style={{ color: tokens.colorBrandForeground1 }} />
                {f}
              </div>
            ))}
            <Link href="/buy" style={{ display: 'block', marginTop: 24 }}>
              <Button appearance="primary" style={{ width: '100%' }}>
                Get started
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <h2 className={styles.sectionTitle} style={{ marginBottom: 48 }}>
          Trusted by Top Agents
        </h2>
        <div className={styles.testimonialGrid}>
          {testimonials.map((t, i) => (
            <Card key={i} className={styles.testimonialCard}>
              <div className={styles.testimonialStars}>
                {[...Array(5)].map((_, j) => (
                  <Star24Filled key={j} />
                ))}
              </div>
              <div className={styles.testimonialText}>&ldquo;{t.text}&rdquo;</div>
              <div className={styles.testimonialAuthor}>{t.author}</div>
              <div className={styles.testimonialRole}>{t.role}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section} id="faq">
        <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
        <p className={styles.sectionSubtitle}>
          Everything you need to know about our lead marketplace.
        </p>
        <div className={styles.faq}>
          <Accordion multiple collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionHeader>{faq.q}</AccordionHeader>
                <AccordionPanel>{faq.a}</AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.cta}>
        <h2 className={styles.ctaTitle}>Ready to Grow Your Life Insurance Book?</h2>
        <p className={styles.ctaDesc}>
          Pick your states, order packs of 10, and start working verified life
          prospects from your dashboard.
        </p>
        <Link href="/buy">
          <Button
            size="large"
            style={{ backgroundColor: '#fff', color: '#0f6cbd', fontWeight: 600, padding: '12px 32px' }}
          >
            Start buying leads
          </Button>
        </Link>
      </section>

      <PublicFooter />
    </>
  );
}
