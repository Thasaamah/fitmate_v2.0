import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  Mail,
  X,
} from 'lucide-react';
import { DEFAULT_USER_AVATAR, ThemeMode, UserSession } from '../types/fitmate';

interface LoginPageProps {
  theme: ThemeMode;
  onLoginSuccess: (session: UserSession) => void;
}

type AuthView = 'signin' | 'forgot';

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [view, setView] = useState<AuthView>('signin');
  const [email, setEmail] = useState<string>('admin@eaglefitness.com');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resetEmail, setResetEmail] = useState<string>('admin@eaglefitness.com');
  const [resetSent, setResetSent] = useState<boolean>(false);
  const [showSupport, setShowSupport] = useState<boolean>(false);

  const handleUseDemo = () => {
    setEmail('admin@eaglefitness.com');
    setPassword('Fitmate@2026');
    setErrorMessage(null);
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage('Enter your staff email or username.');
      return;
    }
    if (!password || password.length < 4) {
      setErrorMessage('Enter your password (minimum 4 characters).');
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess({
        email: trimmedEmail,
        name: trimmedEmail.includes('admin') ? 'Club Administrator' : trimmedEmail.split('@')[0],
        role: 'Branch Administrator',
        company: 'Eagle Fitness',
        branchId: 'wukair',
        branchName: 'Wukair',
        avatar: DEFAULT_USER_AVATAR,
      });
    }, 240);
  };

  const handleSsoSignIn = (provider: 'Google' | 'Microsoft') => {
    setErrorMessage(null);
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess({
        email:
          provider === 'Google'
            ? 'admin@eaglefitness.com'
            : 'operations@eaglefitness.com',
        name: `${provider} SSO`,
        role: 'Branch Administrator',
        company: 'Eagle Fitness',
        branchId: 'wukair',
        branchName: 'Wukair',
        avatar: DEFAULT_USER_AVATAR,
      });
    }, 240);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!resetEmail.trim() || !resetEmail.includes('@')) {
      setErrorMessage('Enter a valid email address to receive reset instructions.');
      return;
    }
    setResetSent(true);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#F4F7FB] text-[#0F172A] dark:bg-[#07111E] dark:text-slate-100 transition-colors duration-200">
      {/* Left Architectural Brand & Product Showcase */}
      <aside className="relative hidden lg:flex lg:w-[54%] flex-col justify-between overflow-hidden bg-[#EEF3F9] dark:bg-[#091526] nexilo-grid-bg px-12 py-10 xl:px-16 xl:py-12 border-r border-slate-200/80 dark:border-slate-800/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#00B4CC]/12 blur-3xl dark:bg-[#00B4CC]/15"
        />

        {/* Top Brand Lockup */}
        <div className="relative z-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-[#0F1D32] border border-slate-200/90 dark:border-slate-700/80 p-2 shadow-xs">
              <img
                src="/assets/aistudio/nexilo-logo_7004142c.png"
                alt="Nexilo logo"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-lg font-bold tracking-[0.12em] text-[#041B33] dark:text-white whitespace-nowrap">
                NEXILO
              </span>
              <span className="h-4 w-px bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
              <span className="font-display text-base font-semibold text-[#0D9488] dark:text-[#2DD4BF] whitespace-nowrap">
                FitMate
              </span>
            </div>
          </div>

          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Gym Operations Suite
          </span>
        </div>

        {/* Center Editorial Headline + Executive Product Preview */}
        <div className="relative z-10 my-auto py-8 max-w-2xl">
          <h2 className="font-display text-3xl xl:text-[42px] font-semibold leading-[1.14] tracking-tight text-[#041B33] dark:text-white [text-wrap:balance]">
            Precision control for modern{' '}
            <span className="text-[#0D9488] dark:text-[#2DD4BF]">gym operations</span>.
          </h2>
          <p className="mt-3.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-lg">
            Unify member lifecycles, package renewals, trainer performance, and branch cash
            reconciliation inside one high-clarity workspace.
          </p>

          {/* Architectural Live Dashboard Preview Frame */}
          <div className="mt-8 rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800 shadow-[0_18px_48px_rgba(4,27,51,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
            <div className="relative h-20 px-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 overflow-hidden bg-slate-50 dark:bg-[#102238]">
              <img
                src="/src/assets/images/fitmate_gym_hero_bg_1797169021371.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute right-0 top-0 h-full w-64 object-cover object-[70%_25%] opacity-20 dark:opacity-30 [mask-image:linear-gradient(to_left,black_40%,transparent_100%)]"
              />
              <div className="relative z-10">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  FitMate Wellness Management
                </div>
                <div className="font-display text-base font-semibold text-[#041B33] dark:text-white">
                  Gym Operations Overview
                </div>
              </div>
              <div className="relative z-10 text-right">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Dec 2026
                </div>
                <div className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                  QAR Currency
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 divide-x divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800">
              {[
                { label: 'Total Collection', val: 'QAR 47,130' },
                { label: 'Active Members', val: '876' },
                { label: 'New Signups', val: '27' },
                { label: 'Personal Training', val: 'QAR 14,900' },
              ].map((stat) => (
                <div key={stat.label} className="px-4 py-3.5">
                  <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 truncate">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#041B33] dark:text-white tabular-nums truncate">
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-12 divide-x divide-slate-100 dark:divide-slate-800">
              <div className="col-span-7 p-4">
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="font-semibold text-[#041B33] dark:text-slate-200">
                    Sales Performance
                  </span>
                  <div className="flex items-center gap-3 text-[10px] text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
                      Renewals
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                      New Sales
                    </span>
                  </div>
                </div>
                <svg viewBox="0 0 260 72" className="w-full h-[72px] overflow-visible">
                  <defs>
                    <linearGradient id="loginPreviewFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0D9488" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="18" x2="260" y2="18" stroke="currentColor" className="text-slate-100 dark:text-slate-800" />
                  <line x1="0" y1="42" x2="260" y2="42" stroke="currentColor" className="text-slate-100 dark:text-slate-800" />
                  <line x1="0" y1="66" x2="260" y2="66" stroke="currentColor" className="text-slate-100 dark:text-slate-800" />
                  <path
                    d="M0,54 C40,48 75,45 110,36 C150,27 190,26 260,10 L260,72 L0,72 Z"
                    fill="url(#loginPreviewFill)"
                  />
                  <path
                    d="M0,54 C40,48 75,45 110,36 C150,27 190,26 260,10"
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="2"
                  />
                  <path
                    d="M0,62 C45,59 85,55 125,50 C175,44 215,40 260,31"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="col-span-5 p-4 space-y-2">
                <div className="text-[11px] font-semibold text-[#041B33] dark:text-slate-200 mb-1.5">
                  Top Coaches
                </div>
                {[
                  { name: 'Thasbil', pct: '21%', img: '/src/assets/images/trainer_thasbil_1797170489823.jpg' },
                  { name: 'Salman', pct: '20%', img: '/src/assets/images/trainer_salman_1797170491798.jpg' },
                  { name: 'Savad', pct: '17%', img: '/src/assets/images/trainer_savad_1797170491377.jpg' },
                ].map((coach) => (
                  <div key={coach.name} className="flex items-center justify-between gap-2 text-[10px]">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={coach.img}
                        alt={coach.name}
                        referrerPolicy="no-referrer"
                        className="h-5 w-5 rounded-full object-cover shrink-0"
                      />
                      <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                        {coach.name}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                      {coach.pct}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Built as a platform, not a single app.</span>
          <span className="font-mono tabular-nums">www.nexiloapp.com</span>
        </div>
      </aside>

      {/* Right Crisp Sign-In Workspace */}
      <main className="flex-1 flex flex-col justify-between bg-white dark:bg-[#0B1728] px-6 py-6 sm:px-10 sm:py-8 lg:px-14">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 lg:hidden">
            <img
              src="/assets/aistudio/nexilo-logo_7004142c.png"
              alt="Nexilo logo"
              referrerPolicy="no-referrer"
              className="h-8 w-8 object-contain"
            />
            <span className="font-display text-base font-bold tracking-[0.1em] text-[#041B33] dark:text-white">
              NEXILO
            </span>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <span className="font-display text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
              FitMate
            </span>
          </div>

          <span className="hidden lg:inline-block text-xs font-medium text-slate-500 dark:text-slate-400">
            Nexilo · FitMate Platform
          </span>

          <button
            type="button"
            onClick={() => setShowSupport(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#041B33] dark:hover:text-white py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
          >
            <HelpCircle className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>Support</span>
          </button>
        </header>

        <div className="my-auto mx-auto w-full max-w-[400px] py-8">
          {view === 'signin' ? (
            <>
              <div className="mb-7">
                <p className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF]">
                  FitMate · Gym Management Platform
                </p>
                <h1 className="mt-1.5 font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#041B33] dark:text-white [text-wrap:balance]">
                  Sign in to your account
                </h1>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                  Enter your credentials to access your FitMate workspace.
                </p>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-3 text-xs font-medium text-red-800 dark:text-red-300"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSignInSubmit} noValidate className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-semibold text-[#041B33] dark:text-slate-200"
                    >
                      Username or Email
                    </label>
                    <button
                      type="button"
                      onClick={handleUseDemo}
                      className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
                    >
                      Fill sample login
                    </button>
                  </div>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="login-email"
                      type="text"
                      autoComplete="username"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="admin@eaglefitness.com"
                      className="w-full h-11 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-[#0F1E33] pl-10 pr-3.5 text-sm text-[#041B33] dark:text-white placeholder:text-slate-400 transition-colors hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-[#12243D] focus:border-[#0D9488] focus:outline-none focus:ring-3 focus:ring-[#0D9488]/15"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-semibold text-[#041B33] dark:text-slate-200"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage(null);
                        setResetSent(false);
                        setView('forgot');
                      }}
                      className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-[#041B33] dark:hover:text-white transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="Enter your password"
                      className="w-full h-11 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-[#0F1E33] pl-10 pr-11 text-sm text-[#041B33] dark:text-white placeholder:text-slate-400 transition-colors hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-[#12243D] focus:border-[#0D9488] focus:outline-none focus:ring-3 focus:ring-[#0D9488]/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-[#041B33] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      {showPassword ? (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none pt-0.5">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 accent-[#041B33] dark:accent-[#0D9488]"
                  />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Remember me
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-1 w-full h-11 rounded-xl bg-[#041B33] hover:bg-[#0A2A4D] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] px-5 text-sm font-semibold text-white transition-all duration-150 active:scale-[0.99] disabled:opacity-65 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#0D9488]/30 whitespace-nowrap"
                >
                  <span>{isSubmitting ? 'Signing in...' : 'Sign in to FitMate'}</span>
                  {!isSubmitting && <ArrowRight className="h-4 w-4 text-[#2DD4BF] dark:text-white" />}
                </button>
              </form>

              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  or continue with
                </span>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleSsoSignIn('Google')}
                  className="h-10 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0F1E33] px-3 text-xs font-semibold text-[#041B33] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#152842] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#EA4335"
                      d="M12 5.04c1.64 0 3.12.56 4.28 1.66l3.2-3.2C17.54 1.69 14.95 1 12 1 7.39 1 3.41 3.64 1.49 7.49l3.73 2.9C6.11 7.36 8.82 5.04 12 5.04z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.18-2.01 3.7-4.97 3.7-8.71z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.22 14.61a7.01 7.01 0 0 1 0-4.46L1.49 7.25a11.01 11.01 0 0 0 0 10.26l3.73-2.9z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c3.24 0 5.96-1.07 7.95-2.91l-3.72-2.89c-1.08.72-2.45 1.15-4.23 1.15-3.18 0-5.89-2.32-6.78-5.35l-3.73 2.9C3.41 19.75 7.39 23 12 23z"
                    />
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleSsoSignIn('Microsoft')}
                  className="h-10 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0F1E33] px-3 text-xs font-semibold text-[#041B33] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#152842] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 21 21" aria-hidden="true">
                    <rect x="1" y="1" width="9" height="9" fill="#F25022" />
                    <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
                    <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
                    <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
                  </svg>
                  <span>Microsoft</span>
                </button>
              </div>
            </>
          ) : (
            <div>
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  setView('signin');
                }}
                className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#041B33] dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to sign in</span>
              </button>

              <h1 className="font-display text-2xl font-semibold text-[#041B33] dark:text-white">
                Reset your password
              </h1>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                Enter your registered staff email to receive recovery instructions.
              </p>

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-3 text-xs font-medium text-red-800 dark:text-red-300"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {resetSent ? (
                <div className="mt-5 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 p-4 text-xs text-emerald-900 dark:text-emerald-200">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Recovery link queued</p>
                      <p className="mt-1 opacity-90">
                        Instructions sent to <span className="font-mono">{resetEmail}</span>.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setView('signin')}
                    className="mt-4 w-full h-10 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-xs font-semibold text-white"
                  >
                    Return to sign in
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="reset-email"
                      className="block text-xs font-semibold text-[#041B33] dark:text-slate-200 mb-1.5"
                    >
                      Staff Email
                    </label>
                    <input
                      id="reset-email"
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      className="w-full h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#0F1E33] px-3.5 text-sm text-[#041B33] dark:text-white focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full h-11 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-sm font-semibold text-white"
                  >
                    Send recovery link
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <footer className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>© 2026 Nexilo · FitMate</span>
          <span className="font-mono tabular-nums">www.nexiloapp.com</span>
        </footer>
      </main>

      {showSupport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041B33]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#041B33] dark:text-white">
                  Nexilo FitMate Support
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Help desk for gym administrators & branch staff
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSupport(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close support dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4 text-xs">
              <div className="flex justify-between py-1">
                <span className="text-slate-500 dark:text-slate-400">Support Desk</span>
                <span className="font-mono text-[#041B33] dark:text-white">support@nexiloapp.com</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 dark:text-slate-400">Demo Credentials</span>
                <button
                  type="button"
                  onClick={() => {
                    handleUseDemo();
                    setShowSupport(false);
                  }}
                  className="font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
                >
                  Load sample login
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowSupport(false)}
                className="h-9 px-4 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-xs font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
