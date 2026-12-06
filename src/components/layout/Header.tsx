import React from 'react';
import { useERP } from '../../context/ERPContext';
import { NavTab } from '../../types/erp';
import { 
  Database,
  User,
  Sun,
  Moon,
  LogOut,
  Plus,
  Building2,
} from 'lucide-react';

interface HeaderProps {
  onOpenNewExpense: () => void;
  onOpenDataBackup: () => void;
  onOpenImportMasters: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenNewExpense, 
  onOpenDataBackup,
  onOpenImportMasters,
}) => {
  const { 
    activeTab, 
    setActiveTab, 
    currentUser, 
    logout,
    themeMode,
    toggleThemeMode,
    getUserRoles,
    expenses,
    projects,
    quotations,
  } = useERP();

  const userRolesList = getUserRoles(currentUser.id);
  const primaryRole = userRolesList[0]?.role_name || currentUser.designation || 'Staff';

  const navTabs: { id: NavTab; label: string; count?: number }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'projects', label: 'Projects', count: projects.length },
    { id: 'expenses', label: 'Expense', count: expenses.length },
    { id: 'quotation', label: 'Generate Quotation', count: quotations.length },
    { id: 'masters', label: 'Masters' },
    { id: 'team', label: 'Roles & Permissions' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-soft)] bg-[var(--bg)]/75 backdrop-blur-xl px-4 sm:px-6 pt-5 pb-0 transition-colors print:hidden">
      <div className="max-w-[1240px] mx-auto">
        {/* Top brand & meta row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-white flex items-center justify-center shadow-[var(--shadow-accent)]">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl md:text-2xl text-[var(--text)] leading-tight">
                Project Code Tracker
              </h1>
              <p className="text-xs text-[var(--text-faint)] mt-0.5 max-w-xl hidden sm:block">
                Expenditures, budgets, clients, vendors and quotations in one place.
              </p>
            </div>
          </div>

          {/* Right action controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleThemeMode}
              title={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} Mode`}
              className="p-2 text-[var(--text-dim)] hover:text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] rounded-sm transition-colors cursor-pointer"
            >
              {themeMode === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[var(--accent)]" />
              )}
            </button>

            {/* Data backup / Supabase SQL sync modal */}
            <button
              onClick={onOpenDataBackup}
              title="Import / Export Masters & Supabase DDL Migration"
              className="p-2 text-[var(--text-dim)] hover:text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] rounded-sm transition-colors cursor-pointer"
            >
              <Database className="w-4 h-4" />
            </button>

            {/* Signed-in profile display */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[var(--surface)] border border-[var(--border)] rounded-sm text-xs">
              <div className="w-5 h-5 rounded-full bg-[var(--accent)] text-[var(--on-accent)] font-bold text-[10px] flex items-center justify-center">
                {currentUser.full_name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-[var(--text)] leading-tight">{currentUser.full_name}</span>
                <span className="text-[10px] text-[var(--text-faint)] leading-tight">{primaryRole}</span>
              </div>
              <button
                onClick={logout}
                title="Sign Out"
                className="ml-1.5 pl-2 border-l border-[var(--border)] text-[var(--text-faint)] hover:text-red-400 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Primary Action Button: Record Expense */}
            <button
              onClick={onOpenNewExpense}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-sm bg-[var(--accent)] hover:opacity-90 text-[var(--on-accent)] transition-all whitespace-nowrap shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Record Expense</span>
            </button>
          </div>
        </div>

        {/* Product / Module Tabs matching price-calculator.html */}
        <nav className="flex items-center gap-1 overflow-x-auto pb-3 scrollbar-none">
          {navTabs.map((tab) => {
            const isMastersActive = tab.id === 'masters' && ['masters', 'clients', 'vendors', 'items', 'categories'].includes(activeTab);
            const isActive = activeTab === tab.id || isMastersActive;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 text-sm font-medium py-2 px-3.5 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[var(--badge-accent-bg)] text-[var(--text)] ring-1 ring-inset ring-[var(--badge-accent-border)]'
                    : 'text-[var(--text-faint)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`font-mono text-[10px] leading-none px-1.5 py-1 rounded-full tabular-nums ${
                      isActive ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'bg-[var(--surface-2)] text-[var(--text-dim)]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
