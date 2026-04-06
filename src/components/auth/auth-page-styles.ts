import { makeStyles, tokens } from '@fluentui/react-components';

export const useAuthPageStyles = makeStyles({
  root: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '24px',
    boxSizing: 'border-box',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: '#fff',
    borderRadius: tokens.borderRadiusMedium,
    padding: '40px',
    boxShadow: tokens.shadow8,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    boxSizing: 'border-box',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '28px',
    gap: '12px',
  },
  logoIcon: {
    color: tokens.colorBrandForeground1,
    width: '48px',
    height: '48px',
    fontSize: '48px',
  },
  brandTitle: {
    fontSize: '24px',
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
    margin: 0,
  },
  brandSub: {
    fontSize: '13px',
    color: tokens.colorNeutralForeground3,
    margin: 0,
    textAlign: 'center',
  },
  fieldStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  submitButton: {
    width: '100%',
    marginTop: '24px',
  },
  links: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    marginTop: '20px',
  },
  footerNote: {
    fontSize: '13px',
    color: tokens.colorNeutralForeground3,
    textAlign: 'center',
    margin: 0,
  },
  inlineLink: {
    color: tokens.colorBrandForeground1,
    fontWeight: tokens.fontWeightSemibold,
    textDecoration: 'none',
    '&:hover': {
      textDecoration: 'underline',
    },
  },
  messageBarWrap: {
    marginBottom: '16px',
  },
  roleNote: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    lineHeight: 1.5,
    padding: '10px 12px',
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusSmall,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
  },
});
