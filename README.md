CyberCart — Enterprise Cybersecurity Storefront & Admin Console
CyberCart is a responsive dark-mode web application for procuring legitimate cybersecurity software licenses, FIPS-validated hardware security appliances, and authorized defensive advisory services—paired with an integrated administrative operations dashboard.
Overview
CyberCart brings together two cohesive interfaces in a single TypeScript & React application:
Enterprise Cybersecurity Storefront (Default View)
Above-the-Fold Value Proposition: Executive dark-navy hero section with clear calls to action (Explore Tools, Get Started) and compliance indicators (SOC 2 Type II, ISO/IEC 27001, FIPS 140-3, Zero-Telemetry).
15 Security Offerings across 3 filterable categories:
Software (5): SentinelScan Enterprise, Aegis Cloud Posture, ZeroTrust Endpoint Sensor, Chronicle SIEM Core, SecretVault KMS Suite
Hardware (5): VaultKey FIDO2 Pro, OptiTap 10G Network TAP, CryoHSM Desktop Module, CipherDrive AirGap SSD (2TB), TrustNet ZT-9500 Edge Gateway
Services (5): Authorized Penetration Test, SOC 2 & ISO Readiness Audit, Incident Response Retainer, Cloud Architecture Threat Model, Secure SDLC & Code Audit
Interactive Specification & Procurement Flow:
Category tabs with live item counts and instant keyword search.
Product detail modal displaying compliance standards, capabilities, and technical specifications.
Slide-over Procurement Cart Drawer with quantity steppers, promo code validation (CYBER10), purchaser verification fields, and a mandatory Authorized & Ethical Use Attestation checkbox.
Trust Signals & Compliance: Client trust strip, executive testimonials, enterprise procurement inquiry form, and a dedicated Legal & Ethical Use policy section.
Admin Operations Console (Accessible via Footer → Governance & Legal → Admin Operations Console)
Overview: Net order revenue, active fulfillment metrics, verified accounts, open security alerts, 7-day revenue chart, and recent orders table.
Products: Catalog search, category filters, stock adjustments, product detail inspector, and an Add Catalog Product modal.
Orders: Fulfillment status filters (Processing, Shipped, Delivered, Cancelled), free delivery eligibility checks, order breakdown drawer, and live status transitions. Completed storefront orders appear automatically in this ledger.
Users & RBAC: Account directory, role-based access selectors (Customer, Moderator, Admin), password policy status, and active session revocation.
Coupons & Offers: Configurable free delivery minimum threshold, campaign status toggles, and a Create Coupon modal.
Play & Win: Engagement campaign configuration and point-reward controls.
Payments: Toggleable payment methods and transaction history ledger.
Security Logs & Session Verification: Severity-filtered security audit logs with event acknowledgment, JSON audit export, and an interactive admin session verification modal with login attempt protection.
Tech Stack
Framework: React 19 + TypeScript
Build Tool: Vite
Styling: Tailwind CSS v4 (@tailwindcss/vite) with dark-navy & glassmorphism surfaces
Icons: Lucide React
Typography: Plus Jakarta Sans (UI) & JetBrains Mono (tabular numerals, SKUs, timestamps)
Project Structure
Text
├── index.html
├── metadata.json
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/images/          # Studio product & operations imagery
    ├── types/
    │   └── admin.ts            # TypeScript interfaces for admin modules
    ├── data/
    │   ├── cybercartData.ts    # Seed data for admin console views
    │   └── securityStoreData.ts# Catalog, client logos & testimonials
    └── components/
        ├── AdminAuthModal.tsx
        ├── GlassLayout.tsx     # Admin sidebar & header shell
        ├── StatusIndicator.tsx
        ├── store/
        │   ├── CartDrawer.tsx
        │   ├── ProductDetailModal.tsx
        │   ├── StoreHeader.tsx
        │   └── StorefrontView.tsx
        └── views/              # Admin dashboard section views
            ├── OverviewView.tsx
            ├── ProductsView.tsx
            ├── OrdersView.tsx
            ├── UsersView.tsx
            ├── CouponsOffersView.tsx
            ├── PlayWinView.tsx
            ├── PaymentsView.tsx
            └── SecurityLogsView.tsx
Getting Started
Prerequisites
Node.js 18+
npm 9+
Installation & Local Development
Bash
# Install dependencies
npm install

# Start development server on http://localhost:3000
npm run dev
Verification & Production Build
Bash
# Type-check with TypeScript
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
Legal & Ethical Use Notice
All CyberCart software licenses, hardware appliances, and security advisory services showcased in this application are intended strictly for authorized, legal security testing, compliance verification, and defensive infrastructure protection. Written ownership or explicit contractual authorization (Rules of Engagement) is required prior to performing any security assessment.
License
This project is licensed under the Apache-2.0 License.
