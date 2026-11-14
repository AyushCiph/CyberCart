export type SecurityCategory = 'Software' | 'Hardware' | 'Services';

export interface SecurityOffering {
  id: string;
  sku: string;
  name: string;
  category: SecurityCategory;
  deliveryFormat: string;
  price: number;
  billingCycle: string;
  shortDescription: string;
  features: string[];
  complianceStandards: string[];
  specs: Array<{ label: string; value: string }>;
  image: string;
  badgeText?: string;
}

export interface ClientLogo {
  name: string;
  sector: string;
}

export interface ExecutiveTestimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
}

export const HERO_VISUAL_URL = '/src/assets/images/hero_security_center_1794641052070.jpg';

export const SECURITY_OFFERINGS: SecurityOffering[] = [
  // ========================
  // SOFTWARE (5 Offerings)
  // ========================
  {
    id: 'sec-sw-01',
    sku: 'CC-SW-101',
    name: 'SentinelScan Enterprise',
    category: 'Software',
    deliveryFormat: 'Annual Seat License',
    price: 490,
    billingCycle: '/ yr',
    shortDescription:
      'Automated vulnerability assessment and CVE mapping across authorized internal networks, containers, and REST APIs.',
    features: [
      'Non-intrusive passive & authenticated asset discovery',
      'CVSS v4.0 scoring with SARIF & PDF executive exports',
      'CI/CD pipeline integration for pre-release checks',
    ],
    complianceStandards: ['NIST SP 800-115', 'OWASP ASVS', 'SOC 2 Evidence'],
    specs: [
      { label: 'Deployment', value: 'Self-hosted Docker / Linux / Cloud' },
      { label: 'Target Capacity', value: 'Up to 2,500 IP/API endpoints' },
      { label: 'Reporting Formats', value: 'SARIF, JSON, CSV, PDF' },
      { label: 'Authorization Control', value: 'Signed scope allowlist required' },
    ],
    image: '/src/assets/images/tool_scanner_ui_1794641053021.jpg',
    badgeText: 'Most Deployed',
  },
  {
    id: 'sec-sw-02',
    sku: 'CC-SW-204',
    name: 'Aegis Cloud Posture',
    category: 'Software',
    deliveryFormat: 'Multi-Cloud License',
    price: 790,
    billingCycle: '/ yr',
    shortDescription:
      'Continuous cloud security posture management (CSPM) auditing IAM permissions, encryption, and CIS benchmarks.',
    features: [
      'Read-only IAM auditor for AWS, Google Cloud, and Azure',
      'Automated CIS Foundations & ISO 27001 drift alerts',
      'Terraform & Infrastructure-as-Code policy validation',
    ],
    complianceStandards: ['CIS Benchmarks', 'ISO/IEC 27001', 'HIPAA Technical'],
    specs: [
      { label: 'Integration Mode', value: 'Read-only cross-account IAM role' },
      { label: 'Cloud Accounts', value: 'Up to 25 linked environments' },
      { label: 'Policy Engine', value: 'Open Policy Agent (Rego)' },
      { label: 'Data Residency', value: 'US, EU, and Sovereign options' },
    ],
    image: '/src/assets/images/tool_cloud_posture_1794641052939.jpg',
  },
  {
    id: 'sec-sw-03',
    sku: 'CC-SW-408',
    name: 'ZeroTrust Endpoint Sensor',
    category: 'Software',
    deliveryFormat: 'Fleet License (25 Nodes)',
    price: 340,
    billingCycle: '/ yr',
    shortDescription:
      'Lightweight endpoint telemetry and behavioral containment agent engineered for corporate workstations and servers.',
    features: [
      'Low-overhead (<1% CPU) process & kernel integrity monitoring',
      'Signed OSQuery telemetry forwarding to SIEM platforms',
      'One-click host network isolation for incident response',
    ],
    complianceStandards: ['SOC 2 Type II', 'PCI-DSS 4.0', 'MITRE ATT&CK Mapped'],
    specs: [
      { label: 'Supported OS', value: 'Windows 11, macOS 14+, Ubuntu/RHEL' },
      { label: 'Fleet Size', value: '25 managed endpoints per pack' },
      { label: 'SIEM Connectors', value: 'Splunk, Chronicle, Elastic, S3' },
      { label: 'Agent Footprint', value: '38 MB memory ceiling' },
    ],
    image: '/src/assets/images/tool_scanner_ui_1794641053021.jpg',
  },
  {
    id: 'sec-sw-04',
    sku: 'CC-SW-512',
    name: 'Chronicle SIEM Core',
    category: 'Software',
    deliveryFormat: 'Enterprise Node License',
    price: 1150,
    billingCycle: '/ yr',
    shortDescription:
      'High-throughput security event correlation, anomaly detection, and tamper-evident audit log retention.',
    features: [
      'Real-time syslog, cloud audit, and firewall log correlation',
      'Cryptographically signed WORM log archives for auditors',
      'Pre-built Sigma detection rules with low false-positive tuning',
    ],
    complianceStandards: ['SOC 2 CC7.2', 'PCI-DSS Req 10', 'HIPAA Audit Controls'],
    specs: [
      { label: 'Ingestion Tier', value: 'Up to 50 GB/day sustained' },
      { label: 'Retention', value: '365-day hot + 7-year cold archive' },
      { label: 'Detection Engine', value: 'Sigma & YARA rule compatible' },
      { label: 'Architecture', value: 'Single-tenant or on-prem cluster' },
    ],
    image: '/src/assets/images/sw_siem_console_1794641460911.jpg',
    badgeText: 'New Release',
  },
  {
    id: 'sec-sw-05',
    sku: 'CC-SW-615',
    name: 'SecretVault KMS Suite',
    category: 'Software',
    deliveryFormat: 'Cluster License',
    price: 620,
    billingCycle: '/ yr',
    shortDescription:
      'Centralized secrets rotation, internal PKI certificate lifecycle management, and dynamic database credentials.',
    features: [
      'Automated ephemeral database & API token rotation',
      'Internal mTLS certificate authority with ACME support',
      'Hardware HSM unsealing and full RBAC audit logging',
    ],
    complianceStandards: ['NIST SP 800-57', 'FIPS 140-3 Ready', 'Zero-Knowledge'],
    specs: [
      { label: 'Throughput', value: '25,000 secret reads/sec' },
      { label: 'Identity Sync', value: 'OIDC, SAML 2.0, Kubernetes Auth' },
      { label: 'Key Wrapping', value: 'AES-256-GCM envelope encryption' },
      { label: 'High Availability', value: 'Multi-zone Raft consensus' },
    ],
    image: '/src/assets/images/tool_cloud_posture_1794641052939.jpg',
  },

  // ========================
  // HARDWARE (5 Offerings)
  // ========================
  {
    id: 'sec-hw-01',
    sku: 'CC-HW-310',
    name: 'VaultKey FIDO2 Pro',
    category: 'Hardware',
    deliveryFormat: 'Physical Security Key',
    price: 129,
    billingCycle: '/ unit',
    shortDescription:
      'Phishing-resistant hardware authentication token with FIPS 140-3 validated cryptography, USB-C, and NFC.',
    features: [
      'Hardware-bound FIDO2 / WebAuthn & PIV smartcard support',
      'Tamper-resistant anodized titanium & IP68 sealed enclosure',
      'Zero-driver compatibility across macOS, Windows, and Linux',
    ],
    complianceStandards: ['FIPS 140-3 Level 3', 'FIDO2 / CTAP2.1', 'NIST AAL3'],
    specs: [
      { label: 'Interface', value: 'USB-C & Dual-Band NFC' },
      { label: 'Resident Keys', value: 'Up to 100 FIDO2 passkeys' },
      { label: 'Build Rating', value: 'IP68 crush & water resistant' },
      { label: 'Supply Chain', value: 'Signed firmware attestation' },
    ],
    image: '/src/assets/images/tool_fido_key_1794641053526.jpg',
    badgeText: 'In Stock',
  },
  {
    id: 'sec-hw-02',
    sku: 'CC-HW-324',
    name: 'OptiTap 10G Network TAP',
    category: 'Hardware',
    deliveryFormat: 'Rack/Desktop Appliance',
    price: 1490,
    billingCycle: '/ unit',
    shortDescription:
      'Fail-safe passive optical 10GbE network monitoring TAP delivering 100% full-duplex packet visibility to IDS/NDR.',
    features: [
      'Zero-packet-drop optical splitting with zero added latency',
      'Passive fail-open fiber path preserves link during power loss',
      'Dual SFP+ 10GbE monitoring ports for authorized traffic capture',
    ],
    complianceStandards: ['IEEE 802.3ae', 'TAA Compliant', 'UL Listed'],
    specs: [
      { label: 'Link Speed', value: '1G / 10G SFP+ Fiber' },
      { label: 'Insertion Loss', value: '< 1.2 dB optical split' },
      { label: 'Power Redundancy', value: 'Dual redundant DC + PoE' },
      { label: 'Chassis', value: 'Anodized dark navy aluminum' },
    ],
    image: '/src/assets/images/hw_network_tap_1794641458931.jpg',
    badgeText: 'In Stock',
  },
  {
    id: 'sec-hw-03',
    sku: 'CC-HW-338',
    name: 'CryoHSM Desktop Module',
    category: 'Hardware',
    deliveryFormat: 'Cryptographic Appliance',
    price: 3250,
    billingCycle: '/ unit',
    shortDescription:
      'Dedicated FIPS 140-3 Hardware Security Module engineered for offline root CA keys, code signing, and TLS offloading.',
    features: [
      'Active tamper-mesh zeroization on physical intrusion attempts',
      'PKCS#11, KMIP, and CNG interfaces for enterprise PKI',
      'Dual Gigabit RJ45 + RS-232 serial administrative console',
    ],
    complianceStandards: ['FIPS 140-3 Level 3', 'Common Criteria EAL4+', 'eIDAS QSCD'],
    specs: [
      { label: 'Signing Rate', value: '4,500 ECDSA P-256 ops/sec' },
      { label: 'Key Storage', value: 'Up to 16,000 hardware-protected keys' },
      { label: 'Algorithms', value: 'RSA-4096, ECDSA, Ed25519, AES-GCM' },
      { label: 'Interfaces', value: '2x GbE, RS-232 Console, USB-C' },
    ],
    image: '/src/assets/images/hw_hsm_module_1794641459090.jpg',
  },
  {
    id: 'sec-hw-04',
    sku: 'CC-HW-345',
    name: 'CipherDrive AirGap SSD (2TB)',
    category: 'Hardware',
    deliveryFormat: 'Encrypted Portable Storage',
    price: 420,
    billingCycle: '/ unit',
    shortDescription:
      'OS-independent hardware-encrypted 2TB NVMe SSD with onboard PIN keypad for air-gapped backups and forensic transfers.',
    features: [
      'Real-time XTS-AES 256-bit hardware encryption with zero host drivers',
      'Onboard alphanumeric PIN pad + brute-force crypto-erase after 10 tries',
      'Read-only forensic write-blocker toggle for evidence preservation',
    ],
    complianceStandards: ['FIPS 197', 'FIPS 140-3 Level 3', 'IP66 Ruggedized'],
    specs: [
      { label: 'Capacity', value: '2 TB Industrial NVMe NAND' },
      { label: 'Transfer Speed', value: 'Up to 1,050 MB/s USB-C 3.2 Gen 2' },
      { label: 'Authentication', value: '8–16 digit PIN + admin recovery' },
      { label: 'Special Mode', value: 'Hardware read-only lock switch' },
    ],
    image: '/src/assets/images/hw_airgap_drive_1794641460640.jpg',
    badgeText: 'In Stock',
  },
  {
    id: 'sec-hw-05',
    sku: 'CC-HW-359',
    name: 'TrustNet ZT-9500 Edge Gateway',
    category: 'Hardware',
    deliveryFormat: '1U Rack Security Appliance',
    price: 2190,
    billingCycle: '/ unit',
    shortDescription:
      'Out-of-band zero-trust management gateway and hardware-enforced micro-segmentation firewall for critical racks.',
    features: [
      'Isolated out-of-band (OOB) serial & IPMI management plane',
      'Wire-speed WireGuard & IPsec site-to-site hardware encryption',
      'TPM 2.0 measured boot with signed firmware verification',
    ],
    complianceStandards: ['NIST SP 800-207', 'TPM 2.0 Attested', 'TAA Compliant'],
    specs: [
      { label: 'Network Ports', value: '4x 10G SFP+, 4x 1GbE, 2x OOB Console' },
      { label: 'Encrypted Throughput', value: '18 Gbps IPsec / WireGuard' },
      { label: 'Form Factor', value: '1U Rackmount with ears included' },
      { label: 'Hardware Root', value: 'Infineon TPM 2.0 + Secure Boot' },
    ],
    image: '/src/assets/images/hw_console_gateway_1794641460876.jpg',
  },

  // ========================
  // SERVICES (5 Offerings)
  // ========================
  {
    id: 'sec-sv-01',
    sku: 'CC-SV-501',
    name: 'Authorized Penetration Test',
    category: 'Services',
    deliveryFormat: 'Scoped Advisory Engagement',
    price: 2400,
    billingCycle: '/ engagement',
    shortDescription:
      'Manual and automated security assessment of authorized web applications and APIs with executive remediation guidance.',
    features: [
      'Strict written Rules of Engagement (RoE) & scope lock',
      'Senior CREST/OSCP-certified defensive security engineers',
      'Includes 30-day complimentary re-verification testing',
    ],
    complianceStandards: ['PTES Standard', 'OWASP WSTG', 'Signed NDA & RoE'],
    specs: [
      { label: 'Engagement Window', value: '5 business days testing + readout' },
      { label: 'Scope Included', value: '1 web application + up to 40 API routes' },
      { label: 'Deliverables', value: 'Executive summary + Jira-ready tickets' },
      { label: 'Legal Prerequisite', value: 'Countersigned authorization letter' },
    ],
    image: '/src/assets/images/service_pentest_brief_1794641054604.jpg',
    badgeText: 'Most Requested',
  },
  {
    id: 'sec-sv-02',
    sku: 'CC-SV-602',
    name: 'SOC 2 & ISO Readiness Audit',
    category: 'Services',
    deliveryFormat: 'Compliance Advisory',
    price: 1850,
    billingCycle: '/ audit',
    shortDescription:
      'Structured pre-audit gap analysis, technical control verification, and evidence packaging for compliance teams.',
    features: [
      'Control-by-control mapping across Trust Services Criteria',
      'Encryption, access control, and logging policy verification',
      'Direct handoff package prepared for external CPA auditors',
    ],
    complianceStandards: ['AICPA SOC 2', 'ISO/IEC 27001:2022', 'NIST CSF 2.0'],
    specs: [
      { label: 'Turnaround', value: '10 business days end-to-end' },
      { label: 'Review Sessions', value: '3 live engineering workshops' },
      { label: 'Evidence Pack', value: '84 pre-mapped control templates' },
      { label: 'Support Window', value: '60 days auditor Q&A coverage' },
    ],
    image: '/src/assets/images/tool_cloud_posture_1794641052939.jpg',
  },
  {
    id: 'sec-sv-03',
    sku: 'CC-SV-618',
    name: 'Incident Response Retainer',
    category: 'Services',
    deliveryFormat: 'Quarterly SLA Retainer',
    price: 3800,
    billingCycle: '/ quarter',
    shortDescription:
      'Guaranteed 2-hour emergency triage SLA, forensic containment, and executive breach-readiness tabletop exercises.',
    features: [
      '24/7 direct hotline to principal DFIR response engineers',
      'Includes 16 hours of proactive tabletop & playbook drills',
      'Legal counsel-ready forensic chain-of-custody reporting',
    ],
    complianceStandards: ['NIST SP 800-61', 'ISO/IEC 27035', 'SEC Cyber Rule Ready'],
    specs: [
      { label: 'Response SLA', value: '< 2 hours remote / < 24 hours onsite' },
      { label: 'Included Hours', value: '16 proactive hours per quarter' },
      { label: 'Coverage', value: 'Cloud, Endpoints, Identity & Email' },
      { label: 'Onboarding', value: 'Pre-staged telemetry & RoE signoff' },
    ],
    image: '/src/assets/images/service_incident_retainer_1794641462277.jpg',
  },
  {
    id: 'sec-sv-04',
    sku: 'CC-SV-630',
    name: 'Cloud Architecture Threat Model',
    category: 'Services',
    deliveryFormat: 'Architecture Review',
    price: 1950,
    billingCycle: '/ review',
    shortDescription:
      'Deep-dive IAM, VPC, and Kubernetes trust-boundary review prior to production launches or major cloud migrations.',
    features: [
      'STRIDE threat modeling across microservices and data stores',
      'Zero-trust network segmentation & KMS key policy blueprint',
      'Actionable Terraform/IaC hardening pull-request recommendations',
    ],
    complianceStandards: ['AWS Well-Architected', 'CIS Kubernetes', 'NIST 800-207'],
    specs: [
      { label: 'Duration', value: '5 business days + architecture readout' },
      { label: 'Platforms', value: 'AWS, Google Cloud, Azure, Kubernetes' },
      { label: 'Artifact', value: 'Annotated trust-boundary diagram + report' },
      { label: 'Follow-Up', value: '2 architecture sign-off review calls' },
    ],
    image: '/src/assets/images/hero_security_center_1794641052070.jpg',
  },
  {
    id: 'sec-sv-05',
    sku: 'CC-SV-644',
    name: 'Secure SDLC & Code Audit',
    category: 'Services',
    deliveryFormat: 'Source Code Review',
    price: 2650,
    billingCycle: '/ sprint',
    shortDescription:
      'Manual security code review of authentication, session management, cryptography, and billing logic in your repositories.',
    features: [
      'Line-by-line manual audit of TypeScript, Go, Python, or Java',
      'Identification of subtle logic flaws missed by static SAST tools',
      'Direct remediation patch guidance & unit test assertions',
    ],
    complianceStandards: ['OWASP SAMM', 'CWE Top 25', 'Strict NDA Isolation'],
    specs: [
      { label: 'Repository Scope', value: 'Up to 35,000 lines of core logic' },
      { label: 'Turnaround', value: '7 business days' },
      { label: 'Environment', value: 'Ephemeral air-gapped review VM' },
      { label: 'Re-Test', value: 'Patch PR verification included' },
    ],
    image: '/src/assets/images/service_pentest_brief_1794641054604.jpg',
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Meridian Financial', sector: 'Banking & Payments' },
  { name: 'Kestrel Cloud', sector: 'SaaS Infrastructure' },
  { name: 'Northstar Health', sector: 'Clinical Systems' },
  { name: 'Vanguard Logistics', sector: 'Global Supply Chain' },
  { name: 'Helios Energy', sector: 'Grid Operations' },
];

export const EXECUTIVE_TESTIMONIALS: ExecutiveTestimonial[] = [
  {
    quote:
      'SentinelScan and the authorized assessment team gave our auditors clean, reproducible evidence before our Series C compliance review.',
    name: 'Claire Lindqvist',
    role: 'Chief Information Security Officer',
    company: 'Meridian Financial',
    outcome: 'Passed SOC 2 Type II audit with zero critical findings',
  },
  {
    quote:
      'Deploying VaultKey FIDO2 hardware across 420 engineers eliminated credential phishing risk while cutting helpdesk MFA resets.',
    name: 'David Takahashi',
    role: 'VP of Infrastructure Engineering',
    company: 'Kestrel Cloud',
    outcome: '94% reduction in authentication support tickets in 90 days',
  },
  {
    quote:
      'Aegis Cloud Posture surfaced cross-account IAM drift within the first hour using strictly read-only permissions.',
    name: 'Rachel Okafor',
    role: 'Director of Cloud Security',
    company: 'Northstar Health',
    outcome: '100% CIS AWS benchmark alignment across 18 accounts',
  },
];
