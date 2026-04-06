'use client';

import {
  Avatar,
  Button,
  makeStyles,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  tokens,
} from '@fluentui/react-components';
import {
  ShieldCheckmark24Regular,
  SignOut20Regular,
  Settings20Regular,
  Person20Regular,
} from '@fluentui/react-icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { createClient } from '@/lib/supabase/client';

const useStyles = makeStyles({
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    height: '56px',
    backgroundColor: '#fff',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    zIndex: 50,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: tokens.fontWeightSemibold,
    fontSize: '18px',
    color: tokens.colorBrandForeground1,
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
});

export function DashboardHeader() {
  const styles = useStyles();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <header className={`header ${styles.header}`}>
      <Link href="/dashboard" className={styles.logo}>
        <ShieldCheckmark24Regular />
        InsurLeads
      </Link>
      <div className={styles.right}>
        <Menu>
          <MenuTrigger disableButtonEnhancement>
            <Button
              appearance="subtle"
              icon={
                <Avatar
                  name={user?.full_name || 'User'}
                  size={28}
                  color="brand"
                />
              }
            />
          </MenuTrigger>
          <MenuPopover>
            <MenuList>
              <MenuItem icon={<Person20Regular />}>
                {user?.full_name || 'User'}
              </MenuItem>
              <MenuItem
                icon={<Settings20Regular />}
                onClick={() => router.push('/settings')}
              >
                Settings
              </MenuItem>
              <MenuItem
                icon={<SignOut20Regular />}
                onClick={handleSignOut}
              >
                Sign out
              </MenuItem>
            </MenuList>
          </MenuPopover>
        </Menu>
      </div>
    </header>
  );
}
