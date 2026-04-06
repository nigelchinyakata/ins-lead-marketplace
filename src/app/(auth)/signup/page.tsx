'use client';

import { useAuthPageStyles } from '@/components/auth/auth-page-styles';
import { createClient } from '@/lib/supabase/client';
import {
  Button,
  Field,
  Input,
  MessageBar,
  MessageBarBody,
} from '@fluentui/react-components';
import { ShieldCheckmark24Regular } from '@fluentui/react-icons';
import Link from 'next/link';
import { useCallback, useState } from 'react';

export default function SignupPage() {
  const styles = useAuthPageStyles();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      setLoading(true);
      const supabase = createClient();
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            role: 'agent',
          },
        },
      });
      setLoading(false);
      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      setSuccess(true);
    },
    [email, password, confirmPassword, fullName],
  );

  return (
    <div className={styles.root}>
      <div className={styles.card}>
        <header className={styles.header}>
          <ShieldCheckmark24Regular className={styles.logoIcon} />
          <h1 className={styles.brandTitle}>InsurLeads</h1>
          <p className={styles.brandSub}>Create your agent account</p>
        </header>

        {error ? (
          <div className={styles.messageBarWrap}>
            <MessageBar intent="error" layout="multiline">
              <MessageBarBody>{error}</MessageBarBody>
            </MessageBar>
          </div>
        ) : null}

        {success ? (
          <div className={styles.messageBarWrap}>
            <MessageBar intent="success" layout="multiline">
              <MessageBarBody>
                Check your email to confirm your account before signing in.
              </MessageBarBody>
            </MessageBar>
          </div>
        ) : null}

        {!success ? (
          <form onSubmit={onSubmit}>
            <div className={styles.fieldStack}>
              <Field label="Full name" required>
                <Input
                  autoComplete="name"
                  placeholder="Jane Agent"
                  value={fullName}
                  onChange={(_, d) => setFullName(d.value)}
                />
              </Field>
              <Field label="Email" required>
                <Input
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(_, d) => setEmail(d.value)}
                />
              </Field>
              <Field label="Password" required>
                <Input
                  type="password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(_, d) => setPassword(d.value)}
                />
              </Field>
              <Field label="Confirm password" required>
                <Input
                  type="password"
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(_, d) => setConfirmPassword(d.value)}
                />
              </Field>
              <p className={styles.roleNote}>
                You&apos;re signing up as an <strong>Agent</strong>. Buyer accounts are
                created separately by invitation.
              </p>
            </div>
            <Button
              appearance="primary"
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? 'Creating account…' : 'Sign up'}
            </Button>
          </form>
        ) : null}

        <div className={styles.links}>
          <p className={styles.footerNote}>
            Already have an account?{' '}
            <Link href="/login" className={styles.inlineLink}>
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
