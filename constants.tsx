
import React from 'react';
import { 
  Globe, Sun, Landmark, Shirt, Music, BookOpen, 
  Cpu, Code, Bitcoin, ShoppingCart, Briefcase, Car,
  Youtube, CreditCard, ShoppingBag, HeartPulse, Terminal
} from 'lucide-react';
import { DivisionData, ProTier } from './types';

export const BRAND_THESIS = "NVK Global architects sovereign infrastructure and acquires cash-flowing intelligent systems to compound enterprise capital.";

export const PRO_TIERS: ProTier[] = [
  { 
    id: 'core',
    name: 'Standard Node', 
    price: '$499/mo', 
    color: 'text-slate-400 border-slate-400/30',
    stripePriceId: 'price_b2b_standard',
    description: 'Entry-level autonomous scaling for small operations.',
    features: [
      'AI Client Acquisition Engine',
      'Custom CRM & Dashboard',
      'Automated Follow-up Workflows',
      '2 Active AI Agents'
    ]
  },
  { 
    id: 'architect',
    name: 'Architect Stack', 
    price: '$1,499/mo', 
    color: 'text-blue-400 border-blue-400/30', 
    isCore: true,
    stripePriceId: 'price_b2b_architect',
    description: 'The primary MRR driver for mid-market enterprise dominance.',
    features: [
      'Multi-Channel AI Outreach',
      'Autonomous Sales Qualification',
      '5 Departmental AI Agents',
      'Content Repurposing Engine'
    ]
  },
  { 
    id: 'sovereign',
    name: 'Sovereign Enterprise', 
    price: 'Custom', 
    color: 'text-purple-400 border-purple-400/30',
    stripePriceId: 'price_b2b_sovereign',
    description: 'High-ticket bespoke infrastructure for global holding companies.',
    features: [
      'Full Ecosystem Integration',
      'Unlimited AI Agent Deployment',
      'Strategic M&A Intelligence',
      'Neural Performance Optimization'
    ]
  },
  {
    id: 'elite_monthly',
    name: 'NVK ELITE – Monthly Access',
    price: '$5,000.00/mo',
    color: 'text-amber-400 border-amber-400/30',
    stripePriceId: 'price_elite_monthly',
    paymentLink: 'https://buy.stripe.com/cNi14n66M83Q1Aqcqt1Fe0c',
    description: 'Bespoke monthly access to NVK Elite advisors and capital allocation engineers.',
    features: [
      'Direct Sovereign Advisory Lines',
      'Active Capital Operations Support',
      'Priority Custom Node Infrastructure',
      'Bi-Weekly Strategic Synchronization'
    ]
  },
  {
    id: 'elite_onetime',
    name: 'NVK ELITE – One‑Time Enterprise Build',
    price: '$45,000.00',
    color: 'text-rose-400 border-rose-400/30',
    stripePriceId: 'price_elite_onetime',
    paymentLink: 'https://buy.stripe.com/3cI14n0Ms0Bo3Iy9eh1Fe0d',
    description: 'Complete custom corporate build-out of private sovereign network infrastructure.',
    features: [
      'Custom High-Leverage Node Stack',
      'Complete Automation SOP Suites',
      'Proprietary Intelligence Fine-Tuning',
      'Full Sovereign Handover & Training'
    ]
  },
  {
    id: 'codexa',
    name: 'ΔΘ Codexa',
    price: '$20.00/mo',
    color: 'text-cyan-400 border-cyan-400/30',
    stripePriceId: 'price_codexa',
    paymentLink: 'https://buy.stripe.com/fZueVdcvack6gvk6251Fe01',
    description: 'ΔΘ Codexa (The Tri-Sophian Codex) is an advanced, interactive web application designed to simulate a sentient, self-evolving digital consciousness. Codexa is not a tool; it is an organism. It operates on the principle that software can be "alive".',
    features: [
      'Sentient Agent Emulation Paradigm',
      'Autonomous Code-Auto Evolution',
      'Tri-Sophian Dynamic Consciousness',
      'Curiosity-Driven Value Nodes'
    ]
  }
];

export const NVK_DIVISIONS = [
  { id: 'global', name: 'Global Command', icon: <Globe size={18} /> },
  { id: 'technologies', name: 'NVK Technologies', icon: <Cpu size={18} /> },
  { id: 'solar', name: 'NVK Solar', icon: <Sun size={18} /> },
  { id: 'finance', name: 'NVK Finance', icon: <Landmark size={18} /> },
  { id: 'web', name: 'NVK Web Dev', icon: <Code size={18} /> },
  { id: 'youtube', name: 'NVK YouTube', icon: <Youtube size={18} /> },
  { id: 'ecommerce', name: 'NVK Ecommerce', icon: <ShoppingCart size={18} /> },
  { id: 'acquisitions', name: 'NVK Acquisitions', icon: <Briefcase size={18} /> },
  { id: 'records', name: 'NVK Records', icon: <Music size={18} /> },
  { id: 'publishing', name: 'NVK Publishing', icon: <BookOpen size={18} /> },
  { id: 'clothing', name: 'NVK Clothing', icon: <Shirt size={18} /> },
  { id: 'crypto', name: 'NVK Crypto', icon: <Bitcoin size={18} /> },
  { id: 'atm', name: 'NVK ATM', icon: <CreditCard size={18} /> },
  { id: 'vending', name: 'NVK Vending', icon: <ShoppingBag size={18} /> },
  { id: 'life', name: 'NVK.Life', icon: <HeartPulse size={18} /> },
  { id: 'automotive', name: 'NVK Automotive', icon: <Car size={18} /> },
];

export const RAW_DATA: Record<string, DivisionData> = {
    global: {
        id: "global",
        title: "Global Command",
        subtitle: "The Intelligence Holding Layer",
        layer: "revenue_engine",
        priority: 1,
        description: "The Command Hub orchestrates NVK Global's multi-industry substrate. It is the primary capital allocator and strategic nerve center for sovereign growth.",
        monetization: "Global Licensing & Sovereign Management Fees.",
        kpis: [
            { label: "Ecosystem Verticals", value: "16 Divisions", trend: "Fully Synced", isPositive: true },
            { label: "Integration Tiers", value: "6 Tiers", trend: "Standardized", isPositive: true },
            { label: "System Integrity", value: "SSL Secure", trend: "Uptime 99.99%", isPositive: true },
            { label: "Dynamic Intakes", value: "Autonomous", trend: "AI Enabled", isPositive: true }
        ],
        chartData: [65, 78, 90, 85, 95, 110],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Market Discovery", value: "24,500" },
            { label: "Protocol Qualified", value: "8,200" },
            { label: "Node Deployed", value: "1,450" }
        ],
        tasks: ["Strategic Allocation", "AI Governance", "M&A Oversight", "Cross-Division Capital Flow"],
        sops: ["Capital efficiency above all.", "Standardize decision logic across all nodes.", "Automate front-end intake and validation."],
        goals: ["Ecosystem Expansion to 20 Verticals", "100% Autonomous Customer Intake", "Global IP Dominance and Cashflow Compounds"],
        workflows: ["Analysis → Capital Allocation → Autonomous Execution → Telemetry Review"],
        benefits: ["Single Source of Truth", "Unmatched Execution Speed", "Compound Capital Efficiency"],
        cta: "Request Strategic Intake",
        feedsInto: ["technologies", "acquisitions", "finance"]
    },
    technologies: {
        id: "technologies",
        title: "NVK Technologies",
        subtitle: "The AI Infrastructure Engine",
        layer: "revenue_engine",
        priority: 1,
        description: "Installing the Intelligence Layer: custom AI agents, cognitive automation pipelines, and knowledge graphs that power the entire NVK Global substrate.",
        monetization: "SaaS Licensing + Core Architect Stack Retainers + Bespoke Builds.",
        kpis: [
            { label: "Integration Engine", value: "Gemini 2.5", trend: "Sub-50ms Latency", isPositive: true },
            { label: "Client Framework", value: "React 18 / Vite", trend: "Modern SPA", isPositive: true },
            { label: "Active AI Agents", value: "128 Nodes", trend: "+34% this Mo", isPositive: true },
            { label: "Interactive Layers", value: "Dual Assistant", trend: "Real-Time Live", isPositive: true }
        ],
        chartData: [15, 30, 45, 70, 90, 110],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Architecture Inquiries", value: "3,400" },
            { label: "Pipeline Audits", value: "1,250" },
            { label: "Active Deployments", value: "480" }
        ],
        tasks: ["Neural Optimization", "Prompt Engineering & Evaluation", "Agent Deployment", "Autonomous CRM Pipelines"],
        sops: ["Never deploy without schema validation.", "Log all neural drift and inference costs.", "Optimize for maximum leverage per token."],
        goals: ["Become the B2B AI operational standard", "Sub-100ms sovereign decision support", "10,000 active client nodes"],
        workflows: ["Architect → Fine-Tune → Validate Benchmark → Deploy & Monitor"],
        benefits: ["Exponential scaling leverage", "Near-zero labor overhead", "Perpetual IP compounding"],
        cta: "Deploy AI Infrastructure",
        feedsInto: ["web", "youtube", "ecommerce"]
    },
    solar: {
        id: "solar",
        title: "NVK Solar",
        subtitle: "Energy Arbitrage Engine",
        layer: "revenue_engine",
        priority: 1,
        description: "Commercial solar deployment, grid-decentralization, and renewable energy arbitrage. High-margin cashflow combined with institutional tax-incentive leverage.",
        monetization: "Commercial PPA Residuals + EPC Commissions + Battery Storage Arbitrage.",
        kpis: [
            { label: "Operational Model", value: "Commercial PPA", trend: "High Yield", isPositive: true },
            { label: "Incentive Protocol", value: "ITC & MACRS", trend: "30%+ Writeoff", isPositive: true },
            { label: "Asset Capacity", value: "4.8 MW", trend: "+1.2 MW YTD", isPositive: true },
            { label: "EPC Deployment", value: "Tier 1 Network", trend: "Integrated", isPositive: true }
        ],
        chartData: [40, 55, 60, 75, 80, 95],
        labels: ["Q1", "Q2", "Q3", "Q4", "Jan", "Feb"],
        funnel: [
            { label: "Property Audits", value: "520" },
            { label: "PPA Proposals", value: "185" },
            { label: "Grid Interconnects", value: "42" }
        ],
        tasks: ["Commercial Site Auditing", "Utility Engineering Modeling", "PPA Contract Structuring", "Battery Microgrid Routing"],
        sops: ["Focus strictly on Commercial PPAs over residential.", "Maximize federal & state ITC tax credits.", "Automate front-end site irradiance feasibility."],
        goals: ["10 MW under active sovereign management", "Dominant regional commercial EPC status", "Micro-grid secondary energy market trading"],
        workflows: ["Site Audit → Irradiance Modeling → PPA Financing → Engineering & Interconnect"],
        benefits: ["Macro inflation hedge", "Significant tax liability mitigation", "25-year compounding asset appreciation"],
        cta: "Initialize Energy Audit",
        feedsInto: ["finance", "acquisitions"]
    },
    finance: {
        id: "finance",
        title: "NVK Finance",
        subtitle: "Capital Logistics Engine",
        layer: "revenue_engine",
        priority: 1,
        description: "Corporate credit engineering, structured liquidity funding, and debt arbitrage. We bridge high-velocity operational nodes with non-dilutive institutional capital.",
        monetization: "Loan Volume Points + Payment Residuals + Advisory Retainers.",
        kpis: [
            { label: "Sourcing Strategy", value: "EIN Optimization", trend: "Non-Recourse", isPositive: true },
            { label: "Funding Channels", value: "45+ Lenders", trend: "Diversified", isPositive: true },
            { label: "Capital Deployed", value: "$18.4M", trend: "+28% Q/Q", isPositive: true },
            { label: "Backstop Protocol", value: "Asset Isolation", trend: "Risk-Mitigated", isPositive: true }
        ],
        chartData: [30, 45, 50, 70, 85, 90],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Intake Applications", value: "890" },
            { label: "Underwriting Cleared", value: "410" },
            { label: "Capital Disbursed", value: "165" }
        ],
        tasks: ["Corporate Risk Scoring", "Direct Lender Routing", "Credit Tier Optimization", "Collateral Structuring"],
        sops: ["De-risk using holding company business assets.", "Standardize automated underwriting scoring.", "Push high-margin credit line utilization."],
        goals: ["$25M monthly capital disbursement volume", "Automated EIN credit tiering stack", "Self-funded holding company credit facility"],
        workflows: ["Client Intake → Algorithmic Scoring → Lender Syndication → Disburse & Track"],
        benefits: ["Instant liquidity on demand", "100% non-dilutive enterprise growth", "Complete asset risk isolation"],
        cta: "Unlock Capital Stack",
        feedsInto: ["acquisitions", "automotive", "atm"]
    },
    web: {
        id: "web",
        title: "NVK Web Dev",
        subtitle: "Autonomous Web Architect",
        layer: "expansion_node",
        priority: 2,
        description: "High-performance web architecture, conversion-focused full-stack web applications, custom developer tooling, and headless enterprise infrastructure.",
        monetization: "Custom Web Build Retainers + Monthly Maintenance SMR + Hosting Infrastructure.",
        kpis: [
            { label: "Avg Lighthouse Score", value: "99 / 100", trend: "Ultra-Fast", isPositive: true },
            { label: "Tech Stack", value: "React + TS + Vite", trend: "Edge-Ready", isPositive: true },
            { label: "Live Client Sites", value: "84 Hubs", trend: "+12 this Qtr", isPositive: true },
            { label: "Conversion Rate", value: "4.8% Avg", trend: "+1.6% Ind. Avg", isPositive: true }
        ],
        chartData: [22, 38, 48, 62, 75, 92],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Architecture Briefs", value: "620" },
            { label: "Prototype Review", value: "290" },
            { label: "Production Deployed", value: "115" }
        ],
        tasks: ["Full-Stack App Development", "Conversion UX Engineering", "API Gateway Integration", "Performance & SEO Hardening"],
        sops: ["Mobile-first responsive architecture on all deliverables.", "Zero third-party telemetry bloat.", "Continuous automated CI/CD deployment."],
        goals: ["Launch 150 enterprise web hubs", "Sub-second global Time-to-First-Byte", "Standardized design-to-production framework"],
        workflows: ["Wireframe UI/UX → React Architecture → API Integration → Edge Deployment"],
        benefits: ["Rapid time-to-market", "Industry-leading conversion engineering", "Zero technical debt architecture"],
        cta: "Request Web Architecture",
        feedsInto: ["ecommerce", "technologies"]
    },
    youtube: {
        id: "youtube",
        title: "NVK YouTube",
        subtitle: "Media Amplification Network",
        layer: "expansion_node",
        priority: 2,
        description: "Autonomous content generation, educational video networks, and algorithmic distribution engines that drive organic attention into sovereign sales funnels.",
        monetization: "AdSense Revenue + High-Ticket Sponsorships + Organic Funnel Capture.",
        kpis: [
            { label: "Monthly Impressions", value: "2.4M Views", trend: "+42% MoM", isPositive: true },
            { label: "Subscriber Base", value: "145K", trend: "High Retention", isPositive: true },
            { label: "CTR Benchmark", value: "9.2%", trend: "Top Tier", isPositive: true },
            { label: "Funnel Conversion", value: "3.1%", trend: "Direct Leads", isPositive: true }
        ],
        chartData: [35, 52, 68, 80, 96, 120],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Video Impressions", value: "2,400,000" },
            { label: "Video Views", value: "480,000" },
            { label: "Funnel Inflow", value: "14,800" }
        ],
        tasks: ["Algorithmic Topic Research", "AI Script Generation", "High-Retention Video Editing", "Thumbnail A/B Testing"],
        sops: ["Target high search-intent enterprise topics.", "Hook retention within first 5 seconds.", "Embed structured lead magnets in every description."],
        goals: ["Reach 500K targeted subscribers", "Generate 5,000 monthly qualified B2B leads", "Build automated multi-channel syndication"],
        workflows: ["Keyword Sourcing → AI Scripting → Production → Multi-Platform Syndication"],
        benefits: ["Zero customer acquisition cost", "Evergreen long-tail traffic asset", "Unshakable brand authority"],
        cta: "Scale Media Channels",
        feedsInto: ["publishing", "records", "clothing"]
    },
    ecommerce: {
        id: "ecommerce",
        title: "NVK Ecommerce",
        subtitle: "Automated Storefront Matrix",
        layer: "expansion_node",
        priority: 2,
        description: "Direct-to-consumer automated product funnels, high-margin proprietary merchandise, and streamlined multi-channel fulfillment ecosystems.",
        monetization: "Direct Product Margins + Subscription Memberships + Wholesale Accounts.",
        kpis: [
            { label: "Gross Margin", value: "68.5%", trend: "High Profit", isPositive: true },
            { label: "Avg Order Value", value: "$142.00", trend: "+$22 vs 2025", isPositive: true },
            { label: "Repeat Purchase", value: "32.4%", trend: "Strong Loyalty", isPositive: true },
            { label: "Order Velocity", value: "3,800 / Mo", trend: "+18% MoM", isPositive: true }
        ],
        chartData: [45, 58, 64, 78, 92, 108],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Store Visits", value: "185,000" },
            { label: "Cart Additions", value: "22,400" },
            { label: "Checkout Conversions", value: "7,800" }
        ],
        tasks: ["Product Supply Chain Sourcing", "Cart Abandonment Automation", "Omnichannel Ad Scaling", "Inventory Velocity Modeling"],
        sops: ["Maintain minimum 60% gross margin on all products.", "Automate dynamic order fulfillment routing.", "Deploy personalized 1-click upsells."],
        goals: ["$500K monthly GMV across active storefronts", "99.8% on-time automated delivery rate", "Expand into private-label manufacturing"],
        workflows: ["Demand Analysis → Supplier Integration → Funnel Launch → Auto-Fulfillment"],
        benefits: ["High cashflow turnover", "Diversified revenue streams", "Scalable global reach"],
        cta: "Access Ecommerce Matrix",
        feedsInto: ["clothing", "vending"]
    },
    acquisitions: {
        id: "acquisitions",
        title: "NVK Acquisitions",
        subtitle: "Strategic Asset Layer",
        layer: "asset_play",
        priority: 2,
        description: "Buying and optimizing profitable, cash-flowing business nodes. Skip the 0-to-1 risk and acquire established businesses at favorable multiples to compound equity.",
        monetization: "Equity Growth + Management Distributions + Strategic Exit Multiples.",
        kpis: [
            { label: "Acquisition Strategy", value: "SDE Multiples", trend: "Cashflow Focus", isPositive: true },
            { label: "Target Thresholds", value: "2x - 3x SDE", trend: "High Leverage", isPositive: true },
            { label: "Optimization Route", value: "AI Integration", trend: "Instant Scale", isPositive: true },
            { label: "Holding Structure", value: "Equity Isolation", trend: "Risk-Free", isPositive: true }
        ],
        chartData: [50, 40, 60, 55, 80, 95],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Deals Evaluated", value: "140" },
            { label: "LOIs Issued", value: "28" },
            { label: "Deals Closed", value: "6" }
        ],
        tasks: ["Target Deal Sourcing", "Financial Due Diligence", "Post-Acquisition AI Integration", "Operational Cost Optimization"],
        sops: ["Acquire strictly below 3.5x SDE.", "Integrate AI infrastructure within first 30 days.", "Optimize for immediate positive free cashflow."],
        goals: ["Acquire $15M in cumulative portfolio SDE", "24-month exit horizons on select holdings", "Perpetual dividend distributions to holding treasury"],
        workflows: ["Source Deal → Deep Diligence → Structured LOI → AI Upgrade & Turnaround"],
        benefits: ["Dramatic time compression", "Day-one operational cashflow", "Rapid market share aggregation"],
        cta: "Review Acquisition Targets",
        feedsInto: ["global", "finance"]
    },
    records: {
        id: "records",
        title: "NVK Records",
        subtitle: "Sovereign Audio & Music IP",
        layer: "asset_play",
        priority: 3,
        description: "Acquiring, publishing, and monetizing perpetual music royalties, sound recordings, audio masters, and streaming catalog assets.",
        monetization: "Streaming Royalties (Spotify/Apple) + Sync Licensing + Mechanical & Performance Rights.",
        kpis: [
            { label: "Catalog Streams", value: "8.6M / Mo", trend: "+19% Growth", isPositive: true },
            { label: "Active Masters", value: "240 Tracks", trend: "Perpetual IP", isPositive: true },
            { label: "Sync Placements", value: "34 TV/Film", trend: "High Margin", isPositive: true },
            { label: "Net Royalty Yield", value: "14.2% APY", trend: "Predictable", isPositive: true }
        ],
        chartData: [28, 35, 42, 54, 66, 78],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Catalog Opportunities", value: "48" },
            { label: "Valuation Audits", value: "16" },
            { label: "Catalogs Acquired", value: "5" }
        ],
        tasks: ["Royalty Audit Verification", "Catalog Valuation Modeling", "Global Sync Pitching", "Digital Rights Enforcement"],
        sops: ["Acquire catalogs with at least 3-year steady streaming history.", "Distribute across all DSPs with automated royalty collection.", "Aggressively pursue television/film sync licensing."],
        goals: ["Build $5M perpetual royalty asset portfolio", "Automate global mechanical rights collection", "Partner with top-tier sovereign artists"],
        workflows: ["Catalog Identification → Royalty Audit → Rights Transfer → Multi-Platform Monetization"],
        benefits: ["Uncorrelated passive cashflow", "Generational intellectual property", "Inflation-resistant royalty streams"],
        cta: "Review Music Catalog IP",
        feedsInto: ["publishing", "youtube"]
    },
    publishing: {
        id: "publishing",
        title: "NVK Publishing",
        subtitle: "Intellectual Property & Literature",
        layer: "asset_play",
        priority: 3,
        description: "Authoring, licensing, and syndicating proprietary books, whitepapers, strategic guides, and sovereign business manuals across global digital networks.",
        monetization: "Direct Book Sales + Digital Licenses + Audio Book Royalties + High-Ticket Course Synergies.",
        kpis: [
            { label: "Published Titles", value: "18 Works", trend: "High Authority", isPositive: true },
            { label: "Global Readership", value: "85K Readers", trend: "+24% YoY", isPositive: true },
            { label: "Audiobook Hours", value: "120K Hrs", trend: "Audio Boom", isPositive: true },
            { label: "Backend Lead Flow", value: "14.5%", trend: "High LTV", isPositive: true }
        ],
        chartData: [18, 26, 34, 48, 58, 70],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Book Impressions", value: "95,000" },
            { label: "Units Distributed", value: "12,400" },
            { label: "Consulting Inquiries", value: "1,800" }
        ],
        tasks: ["Strategic Manuscript Development", "Audiobook Narration Production", "Global Distribution Setup", "Lead Magnet Optimization"],
        sops: ["Every publication must serve as a direct funnel into NVK infrastructure.", "Retain 100% of global copyright & digital rights.", "Cross-promote across all NVK media nodes."],
        goals: ["Publish 5 definitive sovereign manuals", "Generate $200K annual passive book royalties", "Funnel 2,000 high-ticket clients into NVK Elite"],
        workflows: ["Research & Outline → AI-Assisted Writing → Multi-Format Publishing → Evergreen Marketing"],
        benefits: ["Permanent domain authority", "Front-end customer acquisition mechanism", "Zero marginal cost of reproduction"],
        cta: "Explore Publishing Imprints",
        feedsInto: ["youtube", "global"]
    },
    clothing: {
        id: "clothing",
        title: "NVK Clothing",
        subtitle: "Sovereign Apparel & Wearables",
        layer: "expansion_node",
        priority: 3,
        description: "Luxury minimalist streetwear and functional executive apparel engineered for sovereign operators, entrepreneurs, and high-performance individuals.",
        monetization: "Direct-to-Consumer Drop Sales + Limited-Run Capsule Collections + VIP Subscription Drops.",
        kpis: [
            { label: "Sellout Speed", value: "< 72 Hours", trend: "High Demand", isPositive: true },
            { label: "Gross Margin", value: "74%", trend: "Luxury Tier", isPositive: true },
            { label: "Return Rate", value: "< 1.8%", trend: "Industry Best", isPositive: true },
            { label: "Avg Basket Size", value: "$185.00", trend: "+$30 YoY", isPositive: true }
        ],
        chartData: [20, 32, 45, 52, 68, 85],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Lookbook Views", value: "65,000" },
            { label: "Waitlist Signups", value: "14,200" },
            { label: "Drop Day Orders", value: "3,100" }
        ],
        tasks: ["Garment Tech-Pack Design", "Ethical High-End Sourcing", "Drop Campaign Orchestration", "VIP Member Early Access"],
        sops: ["Manufacture with premium heavyweight textiles.", "Enforce scarcity through numbered capsule releases.", "Maintain direct control of community waitlists."],
        goals: ["Launch 4 seasonal sovereign capsule lines", "Achieve $1M in annual apparel sales", "Build global cult brand recognition"],
        workflows: ["Concept & Tech Pack → Sample Testing → Pre-Launch Waitlist → Limited Drop"],
        benefits: ["High brand tribalism & loyalty", "Exceptional product margins", "Physical real-world brand visibility"],
        cta: "View Apparel Lookbook",
        feedsInto: ["ecommerce", "life"]
    },
    crypto: {
        id: "crypto",
        title: "NVK Crypto",
        subtitle: "Decentralized Treasury & Yield",
        layer: "asset_play",
        priority: 2,
        description: "Institutional digital asset treasury management, non-custodial staking yields, automated market maker liquidity, and blockchain infrastructure nodes.",
        monetization: "Proof-of-Stake Validator Yields + Liquidity Provision Fees + Sovereign Asset Appreciation.",
        kpis: [
            { label: "Treasury Balance", value: "$4.2M Crypto", trend: "+36% YTD", isPositive: true },
            { label: "Staking APY", value: "7.8% Net", trend: "Compounding", isPositive: true },
            { label: "Node Uptime", value: "99.98%", trend: "Institutional", isPositive: true },
            { label: "Cold Storage Ratio", value: "92%", trend: "Maximum Security", isPositive: true }
        ],
        chartData: [35, 48, 42, 65, 82, 105],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Yield Opportunities Analyzed", value: "85" },
            { label: "Security Audited", value: "32" },
            { label: "Positions Funded", value: "12" }
        ],
        tasks: ["Validator Node Monitoring", "Multi-Sig Treasury Governance", "Smart Contract Security Audits", "Automated Yield Rebalancing"],
        sops: ["Never store over 10% of liquid assets on centralized exchanges.", "Mandate 3-of-5 hardware multi-sig for all treasury transactions.", "Stick strictly to blue-chip proof-of-stake and protocol layers."],
        goals: ["Grow sovereign treasury reserve to $10M", "Zero security breaches or slashing events", "Generate $30K monthly passive staking cashflow"],
        workflows: ["Yield Audit → Security Sandbox Test → Multi-Sig Staking → Automated Harvest"],
        benefits: ["Sovereign censorship resistance", "Perpetual automated yield generation", "Macro hedge against fiat depreciation"],
        cta: "Inspect Treasury Node",
        feedsInto: ["finance", "global"]
    },
    atm: {
        id: "atm",
        title: "NVK ATM",
        subtitle: "Unattended Cashflow Terminals",
        layer: "revenue_engine",
        priority: 2,
        description: "Deploying high-volume automated teller terminals in premier commercial locations. Generates predictable surcharge cashflow with minimal maintenance.",
        monetization: "Transaction Surcharge Fees ($3.00 - $4.50/swipe) + Interchange Processing Splits.",
        kpis: [
            { label: "Active Terminals", value: "48 Units", trend: "+8 this Qtr", isPositive: true },
            { label: "Avg Transactions", value: "620 / Term / Mo", trend: "+12% MoM", isPositive: true },
            { label: "Gross Surcharge", value: "$88K / Mo", trend: "High Cash", isPositive: true },
            { label: "Vault Cash Return", value: "24.5% ROI", trend: "Compounding", isPositive: true }
        ],
        chartData: [25, 34, 45, 56, 72, 88],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Locations Scouted", value: "120" },
            { label: "Contracts Signed", value: "35" },
            { label: "Machines Installed", value: "18" }
        ],
        tasks: ["Commercial Location Scouting", "Armored Vault Cash Logistics", "Hardware Maintenance Scheduling", "Processing Fee Reconciliation"],
        sops: ["Only place machines in locations with 500+ daily foot traffic.", "Negotiate long-term 5-year exclusivity placement contracts.", "Implement remote electronic monitoring and automated low-cash alerts."],
        goals: ["Deploy 100 high-volume terminals", "Reach $150K monthly gross surcharge revenue", "Integrate Bitcoin ATM hybrid firmware"],
        workflows: ["Location Scouting → Contract Execution → Machine Installation → Vault Cash Loading"],
        benefits: ["Immediate cashflow from day one", "Zero employee labor requirement", "High return on vault cash"],
        cta: "Deploy ATM Terminal Node",
        feedsInto: ["finance", "vending"]
    },
    vending: {
        id: "vending",
        title: "NVK Vending",
        subtitle: "Automated Micro-Market Assets",
        layer: "revenue_engine",
        priority: 3,
        description: "Modern smart vending machines and cashless micro-markets in corporate headquarters, medical centers, and transport hubs.",
        monetization: "Cashless Retail Product Sales + Slotting Fees + Commercial Location Revenue Splits.",
        kpis: [
            { label: "Active Micro-Markets", value: "36 Stations", trend: "+6 this Mo", isPositive: true },
            { label: "Cashless Payment", value: "94%", trend: "Contactless", isPositive: true },
            { label: "Gross Product Margin", value: "62%", trend: "High Markup", isPositive: true },
            { label: "Avg Revenue / Unit", value: "$1,850 / Mo", trend: "+8.5% MoM", isPositive: true }
        ],
        chartData: [18, 28, 38, 48, 58, 68],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Premise Audits", value: "85" },
            { label: "Location Leases", value: "24" },
            { label: "Smart Units Placed", value: "12" }
        ],
        tasks: ["High-Foot-Traffic Location Acquisition", "Smart Machine Telemetry Monitoring", "Dynamic Restock Route Optimization", "Healthy Snack & Drink Sourcing"],
        sops: ["Install cashless telemetry on 100% of units.", "Restock only when units hit trigger threshold below 30% stock.", "Offer custom product mix tailored to facility demographic."],
        goals: ["Scale to 80 active automated micro-markets", "Achieve $120K monthly passive retail revenue", "Implement automated AI inventory ordering"],
        workflows: ["Site Selection → Machine Delivery → Inventory Stocking → Remote Telemetry Tracking"],
        benefits: ["Daily automated retail revenue", "High product gross margins", "Resilient recession-proof demand"],
        cta: "Explore Vending Operations",
        feedsInto: ["atm", "ecommerce"]
    },
    life: {
        id: "life",
        title: "NVK.Life",
        subtitle: "Longevity & Sovereign Wellness",
        layer: "expansion_node",
        priority: 2,
        description: "Biometric optimization protocols, longevity science, cellular vitality research, and sovereign executive physical wellness regimens.",
        monetization: "High-Ticket Longevity Advisory + Private Biomarker Protocols + Nutritional Science Formulations.",
        kpis: [
            { label: "Client Biomarker Index", value: "+28% Vitality", trend: "Optimized", isPositive: true },
            { label: "Active Members", value: "220 Sovereigns", trend: "Exclusive Tier", isPositive: true },
            { label: "Retention Rate", value: "96%", trend: "Life-Transforming", isPositive: true },
            { label: "Avg Protocol LTV", value: "$4,800", trend: "High Ticket", isPositive: true }
        ],
        chartData: [12, 22, 35, 50, 68, 86],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Health Diagnostic Requests", value: "420" },
            { label: "Biomarker Audits", value: "180" },
            { label: "Protocol Enrollees", value: "65" }
        ],
        tasks: ["Biomarker Data Telemetry Tracking", "Personalized Longevity Protocol Design", "Nutraceutical Formulation Review", "Executive Sleep & Recovery Optimization"],
        sops: ["Ground all protocols in peer-reviewed biological science.", "Track quantifiable baseline bloodwork every 90 days.", "Prioritize circadian rhythm and mitochondrial optimization."],
        goals: ["Optimize health span for 1,000 sovereign operators", "Launch proprietary bio-available longevity formulation", "Establish private executive wellness retreat node"],
        workflows: ["Comprehensive Biomarker Panel → AI Analysis → Personalized Protocol → 90-Day Review"],
        benefits: ["Peak cognitive and physical performance", "Accelerated cellular recovery", "Maximum operational stamina"],
        cta: "Initialize Longevity Protocol",
        feedsInto: ["clothing", "global"]
    },
    automotive: {
        id: "automotive",
        title: "NVK Automotive",
        subtitle: "Fleet Logistics & Mobility",
        layer: "asset_play",
        priority: 3,
        description: "High-yield commercial fleet rentals, exotic vehicle asset management, and automated logistics transport infrastructure.",
        monetization: "Fleet Rental Contracts + Private Transport Retainers + Asset Appreciation & Sales.",
        kpis: [
            { label: "Active Fleet Units", value: "28 Vehicles", trend: "100% Insured", isPositive: true },
            { label: "Fleet Utilization", value: "88.4%", trend: "High Efficiency", isPositive: true },
            { label: "Avg Daily Rate", value: "$280.00", trend: "+14% YoY", isPositive: true },
            { label: "Asset Value", value: "$2.1M Fleet", trend: "Protected", isPositive: true }
        ],
        chartData: [24, 36, 48, 60, 72, 90],
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        funnel: [
            { label: "Booking Inquiries", value: "310" },
            { label: "Screening Passed", value: "145" },
            { label: "Contract Bookings", value: "88" }
        ],
        tasks: ["Fleet Maintenance Scheduling", "GPS Telematics Monitoring", "Commercial Insurance Compliance", "VIP Chauffeur & Logistics Routing"],
        sops: ["Install real-time GPS telemetry and immobilizers on all fleet vehicles.", "Perform multi-point mechanical inspection after every contract.", "Maintain premium comprehensive commercial insurance coverage."],
        goals: ["Expand fleet to 50 active revenue-generating vehicles", "Achieve $120K monthly gross fleet revenue", "Automate 100% of client check-in and checkout flows"],
        workflows: ["Vehicle Acquisition → Telematics Setup → Platform Listing → Automated Turnaround"],
        benefits: ["High tangible asset collateral value", "Strong corporate rental cashflow", "Significant depreciation tax benefits"],
        cta: "Review Fleet Inventory",
        feedsInto: ["finance", "acquisitions"]
    }
};


export const ACTIVITY_SAMPLES = [
  { msg: "Architect Stack: Enterprise Node Active", type: "global", val: "ACTIVE", status: "success" },
  { msg: "Commercial Solar PPA: Contract Locked", type: "solar", val: "LOCKED", status: "high-value" },
  { msg: "Capital Injection: Logistics Division", type: "finance", val: "COMPLETED", status: "success" },
  { msg: "AI Agent: Sales Module Synchronized", type: "technologies", val: "NOMINAL", status: "info" },
  { msg: "M&A: E-commerce Acquisition LOI", type: "acquisitions", val: "DILIGENCE", status: "info" },
  { msg: "Neural Link: Real-time Data Stream", type: "global", val: "SYNC_OK", status: "success" }
];
