import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  FileCheck2,
  Lock,
  Mail,
  Scale,
  Search,
  Server,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import {
  CLIENT_LOGOS,
  EXECUTIVE_TESTIMONIALS,
  HERO_VISUAL_URL,
  SECURITY_OFFERINGS,
  SecurityCategory,
  SecurityOffering,
} from '../../data/securityStoreData';

interface StorefrontViewProps {
  onAddToCart: (offering: SecurityOffering) => void;
  onInspectProduct: (offering: SecurityOffering) => void;
  onOpenAdminConsole: () => void;
}

const FILTER_OPTIONS: Array<'All' | SecurityCategory> = [
  'All',
  'Software',
  'Hardware',
  'Services',
];

export function StorefrontView({
  onAddToCart,
  onInspectProduct,
  onOpenAdminConsole,
}: StorefrontViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SecurityCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Enterprise Consultation Form
  const [contactEmail, setContactEmail] = useState('');
  const [contactScope, setContactScope] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const filteredOfferings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SECURITY_OFFERINGS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.includes('@') || !contactScope.trim()) return;
    setContactSubmitted(true);
    setContactEmail('');
    setContactScope('');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Value Proposition Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-emerald-400 tracking-wide mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Authorized Defensive Security &amp; Compliance Platform</span>
              </p>

              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-white leading-[1.1] text-balance">
                Enterprise Security Tools Built for Authorized Defense
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Equip your security engineering and compliance teams with verified vulnerability
                scanners, FIPS-validated hardware keys, and scoped advisory audits.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#catalog"
                  className="min-h-[46px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050811]"
                >
                  <span>Explore Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="min-h-[46px] px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-500 bg-slate-900/50 hover:bg-slate-800/70 text-slate-100 text-sm font-medium inline-flex items-center transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Get Started
                </a>
              </div>

              <p className="mt-6 text-xs text-slate-400">
                SOC 2 Type II audited · Written authorization required for all testing engagements
              </p>
            </div>

            {/* Hero Architectural Visual Column */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.1] bg-slate-950 min-h-[280px] lg:min-h-[380px]">
                <img
                  src={HERO_VISUAL_URL}
                  alt="CyberCart enterprise defensive security operations center"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-transparent to-[#050811]/20"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-xs text-slate-200">
                  <span className="font-medium">Defensive Operations &amp; Audit Engineering</span>
                  <span className="font-mono text-emerald-400">ISO/IEC 27001 Aligned</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Compliance & Assurance Strip */}
          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: 'SOC 2 Type II Verified',
                detail: 'Independent annual security & availability attestation',
              },
              {
                icon: FileCheck2,
                title: 'Signed Scope Governance',
                detail: 'Every test requires countersigned Rules of Engagement',
              },
              {
                icon: Lock,
                title: 'FIPS 140-3 Hardware',
                detail: 'Tamper-resistant cryptographic authentication supply chain',
              },
              {
                icon: Server,
                title: 'Zero-Telemetry Software',
                detail: 'Self-hosted deployment options with full data residency',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="navy-card rounded-2xl p-5">
                  <Icon className="w-5 h-5 text-blue-400 mb-3" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-slate-100">{item.title}</h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Enterprise Client Trust Logos */}
      <section aria-label="Trusted enterprise teams" className="py-10 border-b border-white/[0.06] bg-slate-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-medium text-slate-400 mb-6">
            Trusted by security, compliance, and infrastructure teams across regulated industries
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center text-center">
            {CLIENT_LOGOS.map((client) => (
              <div key={client.name} className="py-2">
                <p className="text-sm font-semibold tracking-tight text-slate-300">
                  {client.name}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{client.sector}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product, Software & Services Catalog */}
      <section id="catalog" className="py-16 lg:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-blue-400 tracking-wide mb-2">
                Security Catalog
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Software, Hardware &amp; Advisory Services
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-2xl">
                Transparent annual licensing and fixed-scope defensive assessments designed for immediate procurement.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tools or audits..."
                  aria-label="Search security tools and services"
                  className="glass-input w-full sm:w-56 min-h-[40px] pl-10 pr-3.5 py-2 rounded-xl text-xs text-slate-100 placeholder:text-slate-500"
                />
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-white/[0.08] overflow-x-auto">
                {FILTER_OPTIONS.map((cat) => {
                  const count =
                    cat === 'All'
                      ? SECURITY_OFFERINGS.length
                      : SECURITY_OFFERINGS.filter((item) => item.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        selectedCategory === cat
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      {cat === 'All' ? `All Solutions (${count})` : `${cat} (${count})`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredOfferings.length === 0 ? (
            <div className="navy-card rounded-2xl p-12 text-center">
              <p className="text-sm font-medium text-slate-200">No matching tools or services found</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 min-h-[40px] px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-slate-100"
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredOfferings.map((item) => (
                <article
                  key={item.id}
                  className="navy-card navy-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-slate-900 border-b border-white/[0.08] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                        <span>
                          {item.category} · {item.deliveryFormat}
                        </span>
                        {item.badgeText && (
                          <span className="text-emerald-400 font-medium whitespace-nowrap">
                            {item.badgeText}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-lg font-semibold text-white">{item.name}</h3>
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {item.shortDescription}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                        {item.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-slate-300">
                            <Check
                              className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xl font-bold font-mono text-white">
                        ${item.price.toLocaleString()}
                        <span className="text-xs font-sans font-normal text-slate-400 ml-1">
                          {item.billingCycle}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(item)}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-700 hover:border-slate-500 text-xs font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap"
                      >
                        Learn more
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="min-h-[40px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Security Architecture & Executive Testimonials */}
      <section id="assurances" className="py-16 lg:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-emerald-400 tracking-wide mb-2">
              Verified Outcomes
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Measurable Resilience for Security &amp; Compliance Leaders
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Organizations rely on CyberCart software and advisory teams to eliminate misconfigurations and accelerate external audits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {EXECUTIVE_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="navy-card rounded-2xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-medium text-emerald-400">{item.outcome}</p>
                  <p className="text-sm text-slate-200 leading-relaxed">“{item.quote}”</p>
                </div>

                <footer className="pt-4 border-t border-white/[0.08]">
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {item.role} · {item.company}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Legal & Ethical Use Notice */}
      <section id="legal-notice" className="py-14 lg:py-16 border-b border-white/[0.06] bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="navy-card rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Legal &amp; Ethical Use Compliance Policy</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Authorized Defensive &amp; Compliance Testing Only
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                All CyberCart software licenses, vulnerability scanners, hardware keys, and security
                advisory services are provided strictly for{' '}
                <strong className="text-white font-medium">
                  authorized, legal security testing, compliance auditing, and defensive infrastructure protection
                </strong>
                . Customers must hold explicit written ownership or contractual authorization for all target
                systems prior to running assessments. Unauthorized scanning, exploitation, or misuse is
                strictly prohibited under applicable law and CyberCart Terms of Service.
              </p>
            </div>

            <div className="shrink-0 space-y-2 text-xs text-slate-400 border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-4 lg:pt-0 lg:pl-8 w-full lg:w-64">
              <p className="font-semibold text-slate-200">Mandatory Verification</p>
              <p>Written Rules of Engagement (RoE) required for advisory scopes</p>
              <p>Cryptographic domain ownership verification for active scans</p>
              <p>Full audit trail retained for compliance officers</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Enterprise Consultation / Get Started */}
      <section id="contact" className="py-16 lg:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-blue-400 tracking-wide">
              Enterprise Procurement
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Request Custom Volume Licensing or Scoped Audit Brief
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Need multi-year enterprise seat pricing, custom Rules of Engagement, or vendor security
              questionnaires (CAIQ / SIG)? Connect directly with our security engineering desk.
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>security@cybercart.io</span>
              </p>
              <p>Response SLA: Under 4 business hours for verified corporate domains</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="navy-card rounded-2xl p-6 sm:p-8">
              {contactSubmitted ? (
                <div className="py-6 text-center space-y-3">
                  <ShieldCheck className="w-9 h-9 text-emerald-400 mx-auto" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-white">Inquiry Received</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Our enterprise security engineering desk has logged your request and will deliver
                    a scoped briefing and vendor compliance pack shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSubmitted(false)}
                    className="mt-2 min-h-[40px] px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-slate-100"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <label htmlFor="lead-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Work Email Address
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="ciso@organization.com"
                      className="glass-input w-full min-h-[42px] px-3.5 py-2 rounded-xl text-sm text-slate-100"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-scope" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Authorized Scope &amp; Requirements
                    </label>
                    <textarea
                      id="lead-scope"
                      rows={3}
                      required
                      value={contactScope}
                      onChange={(e) => setContactScope(e.target.value)}
                      placeholder="Describe seat counts, hardware key quantities, or target compliance frameworks (e.g. SOC 2 Type II, ISO 27001)..."
                      className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm text-slate-100"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-slate-400">
                      Protected by strict NDA &amp; zero third-party telemetry.
                    </p>
                    <button
                      type="submit"
                      className="min-h-[42px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      Request Security Brief
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Professional Footer */}
      <footer className="py-12 bg-[#04060D] text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/[0.08]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-slate-100 font-bold text-base">
                <Shield className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>CyberCart</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Enterprise cybersecurity software, hardware authentication keys, and authorized defensive advisory services.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-200 mb-3">Solutions</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#catalog" className="hover:text-white transition-colors">
                    Vulnerability Scanning
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-white transition-colors">
                    Cloud Posture Auditing
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-white transition-colors">
                    FIDO2 Hardware Keys
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-white transition-colors">
                    SOC 2 &amp; Pentest Audits
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-200 mb-3">Governance &amp; Legal</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#legal-notice" className="hover:text-white transition-colors">
                    Authorized Use Policy
                  </a>
                </li>
                <li>
                  <a href="#legal-notice" className="hover:text-white transition-colors">
                    Rules of Engagement
                  </a>
                </li>
                <li>
                  <a href="#assurances" className="hover:text-white transition-colors">
                    SOC 2 &amp; ISO Alignment
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenAdminConsole}
                    className="hover:text-white transition-colors text-left"
                  >
                    Admin Operations Console
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-200 mb-3">Contact</h3>
              <ul className="space-y-2 text-xs">
                <li>security@cybercart.io</li>
                <li>compliance@cybercart.io</li>
                <li>548 Market Street, San Francisco, CA</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-slate-500">
            <p>© 2026 CyberCart Security Inc. All rights reserved.</p>
            <p>
              All tools and assessments are licensed exclusively for authorized, legal defensive security testing.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
