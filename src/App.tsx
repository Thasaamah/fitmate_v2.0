import { useEffect, useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { DashboardWorkspace } from './components/DashboardWorkspace';
import { DEFAULT_USER_AVATAR, ThemeMode, UserSession } from './types/fitmate';

const THEME_STORAGE_KEY = 'nexilo-fitmate-theme';
const PROFILE_STORAGE_KEY = 'nexilo-fitmate-profile';

interface SavedProfile {
  name?: string;
  role?: string;
  phone?: string;
  avatar?: string;
}

function readSavedProfile(): SavedProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedProfile) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, [theme]);

  const handleLoginSuccess = (nextSession: UserSession) => {
    const saved = readSavedProfile();
    setSession({
      ...nextSession,
      name: saved.name ?? nextSession.name,
      role: saved.role ?? nextSession.role,
      phone: saved.phone ?? nextSession.phone ?? '+974 5512 8840',
      avatar: saved.avatar !== undefined ? saved.avatar : nextSession.avatar ?? DEFAULT_USER_AVATAR,
    });
  };

  const handleUpdateProfile = (updates: Partial<UserSession>) => {
    setSession((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      try {
        window.localStorage.setItem(
          PROFILE_STORAGE_KEY,
          JSON.stringify({
            name: updated.name,
            role: updated.role,
            phone: updated.phone,
            avatar: updated.avatar,
          })
        );
      } catch {
        // Ignore storage errors in restricted iframes
      }
      return updated;
    });
  };

  if (!session) {
    return <LoginPage theme={theme} onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <DashboardWorkspace
      session={session}
      theme={theme}
      onThemeChange={(nextTheme) => setTheme(nextTheme)}
      onUpdateProfile={handleUpdateProfile}
      onSignOut={() => setSession(null)}
    />
  );
}
