import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Building2,
  Moon,
  Sun,
  Eye,
  EyeOff,
  Wallet,
  Receipt,
  FileText,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Wallet,
    title: 'Budget tracking',
    text: 'Approved budgets, burn rate and remaining balance per project.',
  },
  {
    icon: Receipt,
    title: 'Expense ledgers',
    text: 'Vouchers by category and vendor, with payment status at a glance.',
  },
  {
    icon: FileText,
    title: 'Quotations',
    text: 'Generate print-ready quotations straight from your item masters.',
  },
];

export const LoginPage: React.FC = () => {
  const { users, login, themeMode, toggleThemeMode } = useERP();
  const [email, setEmail] = useState<string>('admin@admin.com');
  const [password, setPassword] = useState<string>('admin');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === cleanEmail) || users[0];

    if (!user) {
      setErrorMsg('No user account found. Please check your credentials.');
      return;
    }

    login(user);
  };

  const inputClass =
    'w-full h-11 pl-10 pr-3 bg-[var(--bg)] border border-[var(--border)] rounded-md text-sm text-[var(--text)] placeholder:text-[var(--text-faint)]';

  return (
    <div className="min-h-screen flex flex-col p-4 sm:p-6 text-[var(--text)] transition-colors">
      {/* Top bar */}
      <div className="max-w-[1180px] w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-white flex items-center justify-center shadow-[var(--shadow-accent)]">
            <Building2 className="w-[18px] h-[18px]" />
          </div>
          <span className="font-display font-bold text-base sm:text-lg text-[var(--text)]">
            Project Code Tracker
          </span>
        </div>

        <button
          type="button"
          onClick={toggleThemeMode}
          className="inline-flex items-center gap-2 h-9 px-3.5 text-xs font-medium rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)]"
          title={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {themeMode === 'dark' ? (
            <>
              <Sun className="w-4 h-4 text-amber-400" />
              <span>Light</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-[var(--accent)]" />
              <span>Dark</span>
            </>
          )}
        </button>
      </div>

      {/* Main */}
      <main className="flex-1 flex items-center py-8 sm:py-12">
        <div className="max-w-[1080px] w-full mx-auto grid lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-stretch">
          {/* Brand panel (wide screens) */}
          <section className="hidden lg:flex relative overflow-hidden rounded-2xl p-10 flex-col justify-between text-white bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#0891B2] shadow-[var(--shadow-accent)]">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden
              className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full bg-cyan-300/20 blur-3xl"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 ring-1 ring-inset ring-white/25">
                <ShieldCheck className="w-3.5 h-3.5" />
                Operations workspace
              </span>
              <h1 className="font-display font-bold text-4xl leading-[1.1] mt-6">
                Every project cost,
                <br />
                in one clear view.
              </h1>
              <p className="text-white/80 text-sm mt-4 max-w-sm leading-relaxed">
                Track expenditures, budgets, client commitments and vendor ledgers, then turn them into
                quotations.
              </p>
            </div>

            <ul className="relative space-y-3 mt-10">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-white/10 ring-1 ring-inset ring-white/15 backdrop-blur-sm"
                >
                  <div className="w-9 h-9 shrink-0 rounded-lg bg-white/15 flex items-center justify-center">
                    <Icon className="w-[18px] h-[18px]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="text-xs text-white/75 mt-0.5 leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Sign-in card */}
          <section className="w-full max-w-md mx-auto lg:max-w-none flex flex-col justify-center">
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 sm:p-9 shadow-[var(--shadow-card)]">
              <div className="mb-7">
                <span className="badge-accent mb-4">Welcome back</span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">
                  Sign in
                </h2>
                <p className="text-sm text-[var(--text-dim)] mt-2">
                  Use your work account to access projects, expenses, vendors and quotations.
                </p>
              </div>

              {errorMsg && (
                <div className="mb-5 p-3 rounded-md bg-[var(--badge-danger-bg)] border border-[var(--badge-danger-border)] text-[var(--badge-danger-text)] text-sm">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div>
                  <label htmlFor="login-email" className="block text-sm font-medium text-[var(--text)] mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-faint)] pointer-events-none" />
                    <input
                      id="login-email"
                      type="email"
                      required
                      autoComplete="username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="login-password" className="block text-sm font-medium text-[var(--text)] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-faint)] pointer-events-none" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className={`${inputClass} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-faint)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer text-sm text-[var(--text-dim)] hover:text-[var(--text)] w-fit">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <span>Keep me signed in</span>
                </label>

                <button
                  type="submit"
                  className="w-full h-11 px-4 rounded-md font-semibold text-sm bg-[var(--accent)] text-[var(--on-accent)] flex items-center justify-center gap-2"
                >
                  <span>Sign in</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="flex items-center gap-2 mt-7 pt-5 border-t border-[var(--border-soft)] text-xs text-[var(--text-faint)]">
                <ShieldCheck className="w-4 h-4 text-[var(--green)] shrink-0" />
                <span>Role-based access control keeps each team member to their own permissions.</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="max-w-[1180px] w-full mx-auto text-center pt-4 text-xs text-[var(--text-faint)]">
        Project Code Tracker · ₹ operating ledger
      </footer>
    </div>
  );
};
