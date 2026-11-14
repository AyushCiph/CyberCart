import React, { useEffect, useState } from 'react';
import {
  CreditCard,
  Gamepad2,
  LayoutDashboard,
  Lock,
  Menu,
  Package,
  ShieldCheck,
  ShoppingBag,
  TicketPercent,
  Users,
  X,
} from 'lucide-react';
import { ADMIN_PROFILE } from '../data/cybercartData';
import { NavSection } from '../types/admin';

interface NavItem {
  id: NavSection;
  label: string;
  group: 'Core Operations' | 'Growth & Checkout' | 'System Security';
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', group: 'Core Operations', icon: LayoutDashboard },
  { id: 'products', label: 'Products', group: 'Core Operations', icon: Package },
  { id: 'orders', label: 'Orders', group: 'Core Operations', icon: ShoppingBag },
  { id: 'users', label: 'Users', group: 'Core Operations', icon: Users },
  { id: 'coupons', label: 'Coupons & Offers', group: 'Growth & Checkout', icon: TicketPercent },
  { id: 'playwin', label: 'Play & Win', group: 'Growth & Checkout', icon: Gamepad2 },
  { id: 'payments', label: 'Payments', group: 'Growth & Checkout', icon: CreditCard },
  { id: 'security', label: 'Security Logs', group: 'System Security', icon: ShieldCheck },
];

const NAV_GROUPS: Array<NavItem['group']> = [
  'Core Operations',
  'Growth & Checkout',
  'System Security',
];

interface GlassLayoutProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  onOpenAdminAuth: () => void;
  onBackToStorefront?: () => void;
  unresolvedAlertCount: number;
  children: React.ReactNode;
}

export function GlassLayout({
  activeSection,
  onSelectSection,
  primaryActionLabel,
  onPrimaryAction,
  onOpenAdminAuth,
  onBackToStorefront,
  unresolvedAlertCount,
  children,
}: GlassLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (section: NavSection) => {
    onSelectSection(section);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/[0.08] shrink-0">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
          className="flex items-center gap-3 text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg py-1"
        >
          <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 shrink-0">
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight whitespace-nowrap">CyberCart</span>
        </a>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Primary Navigation" className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((item) => item.group === group);
          return (
            <div key={group}>
              <p className="px-3 mb-2 text-xs font-medium text-slate-400">{group}</p>
              <ul className="space-y-1">
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  const showAlertCount = item.id === 'security' && unresolvedAlertCount > 0;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full min-h-[42px] px-3 py-2 rounded-xl flex items-center justify-between gap-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                          isActive
                            ? 'bg-sky-500/15 text-slate-50 border border-sky-400/25 shadow-sm'
                            : 'text-slate-300 hover:text-slate-50 hover:bg-white/[0.05] border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-sky-400' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate whitespace-nowrap">{item.label}</span>
                        </span>
                        {showAlertCount && (
                          <span className="font-mono text-xs text-amber-400 shrink-0">
                            {unresolvedAlertCount}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Admin Footer Profile & Session Lock */}
      <div className="p-3 border-t border-white/[0.08] shrink-0 space-y-2">
        {onBackToStorefront && (
          <button
            type="button"
            onClick={onBackToStorefront}
            className="w-full min-h-[38px] px-3 py-2 rounded-xl border border-white/[0.08] hover:bg-white/[0.06] text-xs font-medium text-slate-300 hover:text-white transition-colors text-left"
          >
            ← Back to Storefront
          </button>
        )}
        <div className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={ADMIN_PROFILE.avatar}
              alt={ADMIN_PROFILE.name}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-lg object-cover border border-white/10 shrink-0 bg-slate-800"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-100 truncate">{ADMIN_PROFILE.name}</p>
              <p className="text-xs text-slate-400 truncate">{ADMIN_PROFILE.role}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAdminAuth}
            title="Lock console or test admin sign-in"
            aria-label="Lock console or test admin sign-in"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 shrink-0"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#070B14] text-slate-100">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[264px] lg:fixed lg:inset-y-0 lg:left-0 glass-sidebar z-30">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Navigation drawer">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[272px] max-w-[85vw] h-full glass-sidebar z-10 flex flex-col">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[264px]">
        {/* Top Header */}
        <header className="sticky top-0 z-20 h-16 glass-header px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 whitespace-nowrap hidden sm:inline">CyberCart</span>
              <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="text-slate-400 whitespace-nowrap hidden md:inline">{activeNav.group}</span>
              <span className="text-slate-600 hidden md:inline" aria-hidden="true">
                /
              </span>
              <h1 className="font-semibold text-slate-100 truncate whitespace-nowrap">
                {activeNav.label}
              </h1>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onPrimaryAction}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14]"
            >
              {primaryActionLabel}
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
