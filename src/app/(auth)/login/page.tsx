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
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';

export default function LoginPage() {
  const styles = useAuthPageStyles();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setLoading(true);
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (signInError) {
        setError(signInError.message);
        return;
      }
      router.push('/dashboard');
    },
    [email, password, router],
  );

  return (
    <div className={styles.root}>
      <div className={styles.card}>
        <header className={styles.header}>
          <ShieldCheckmark24Regular className={styles.logoIcon} />
          <h1 className={styles.brandTitle}>InsurLeads</h1>
          <p className={styles.brandSub}>Sign in to your account</p>
        </header>

        {error ? (
          <div className={styles.messageBarWrap}>
            <MessageBar intent="error" layout="multiline">
              <MessageBarBody>{error}</MessageBarBody>
            </MessageBar>
          </div>
        ) : null}

        <form onSubmit={onSubmit}>
          <div className={styles.fieldStack}>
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
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(_, d) => setPassword(d.value)}
              />
            </Field>
          </div>
          <Button
            appearance="primary"
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Log in'}
          </Button>
        </form>

        <div className={styles.links}>
          <Link href="/reset-password" className={styles.inlineLink}>
            Forgot password?
          </Link>
          <p className={styles.footerNote}>
            Don&apos;t have an account?{' '}
            <Link href="/signup" className={styles.inlineLink}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
