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

export default function ResetPasswordPage() {
  const styles = useAuthPageStyles();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(false);
      setLoading(true);
      const supabase = createClient();
      const origin =
        typeof window !== 'undefined' ? window.location.origin : '';
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email,
        {
          redirectTo: `${origin}/login`,
        },
      );
      setLoading(false);
      if (resetError) {
        setError(resetError.message);
        return;
      }
      setSuccess(true);
    },
    [email],
  );

  return (
    <div className={styles.root}>
      <div className={styles.card}>
        <header className={styles.header}>
          <ShieldCheckmark24Regular className={styles.logoIcon} />
          <h1 className={styles.brandTitle}>InsurLeads</h1>
          <p className={styles.brandSub}>Reset your password</p>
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
                If an account exists for that email, you&apos;ll receive a link to
                reset your password shortly.
              </MessageBarBody>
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
          </div>
          <Button
            appearance="primary"
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? 'Sending…' : 'Send reset link'}
          </Button>
        </form>

        <div className={styles.links}>
          <Link href="/login" className={styles.inlineLink}>
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
