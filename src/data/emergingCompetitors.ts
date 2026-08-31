import { EmergingCompetitor } from '../types';

export const EMERGING_COMPETITORS: EmergingCompetitor[] = [
  {
    id: 'walmart-vizio',
    name: 'Walmart Connect + Vizio (Project Cast / Onn TV)',
    category: 'Retail Media CTV Expansion',
    threatLevel: 'HIGH THREAT',
    tagline: 'Closed-loop retail data giant leveraging Smart TV operating system takeover',
    overview: 'Following the acquisition of Vizio and expansion of the Onn Smart TV ecosystem, Walmart is building a closed-loop retail media CTV powerhouse that directly connects local in-store point-of-sale data with living room TV advertising.',
    whyWatch: 'Walmart has access to weekly shopper purchase data across 90% of US zip codes. If they launch a turnkey local advertiser portal for regional CPG brands, auto dealerships, and local retailers, they will compete directly for local budgets.',
    backersOrParent: 'Walmart Inc. ($600B+ retail parent)',
    disruptionAngle: 'True closed-loop in-store sales attribution paired with native SmartCast OS screen dominance and ultra-low hardware subsidized inventory.',
    keyStrengths: [
      'Over 20M+ active SmartCast Smart TVs and booming Onn streaming sticks',
      'Direct SKU-level in-store and online conversion attribution',
      'Massive supplier brand leverage forcing ad spend into Walmart Connect'
    ],
    keyVulnerabilities: [
      'Walled garden restrictions — cannot syndicate outside of Walmart/Vizio footprint',
      'Lack of local broadcast station workflow and agency white-label capabilities',
      'No linear ACR multi-broadcaster deduplication'
    ],
    triggerMilestones: [
      'Launch of self-serve local agency bidding portal for SmartCast CTV',
      'Third-party DSP supply integrations locking out non-preferred partners',
      'Expansion into local auto & healthcare retail data partnerships'
    ],
    targetMarket: 'Retailers, Regional CPGs, Grocery, Franchise QSR',
    madhiveMoatDefense: 'Madhive provides open, unconflicted DSP scale across all SSPs and TV OEMs (Samsung, LG, Roku, Vizio) with full broadcast station pitch-to-pay enablement without locking clients into a single retail ecosystem.',
    estimatedTimelineToThreat: 'Immediate (0-6 mo)',
    recentIntelSignal: 'Walmart completed Vizio integration and announced beta testing of localized dynamic product ads directly on the SmartCast home screen.',
    status: 'ACTIVE WATCH',
    headquarters: 'Bentonville, AR & Irvine, CA',
    estimatedReachOrScale: '22M+ CTV Households'
  },
  {
    id: 'instacart-ctv',
    name: 'Instacart Carrot Ads (CTV Integration)',
    category: 'Retail Media CTV Expansion',
    threatLevel: 'MODERATE WATCH',
    tagline: 'Grocery delivery tech extending first-party delivery data to CTV screens',
    overview: 'Instacart is expanding its retail media network beyond mobile apps into connected TV, partnering with Roku, Google TV, and programmatic exchanges to allow local and national grocery brands to measure real-time cart additions from TV ads.',
    whyWatch: 'They are building direct attribution between living room TV ads and 1-hour grocery delivery fulfillment, appealing heavily to regional food/beverage and QSR brands.',
    backersOrParent: 'Instacart (Maplebear Inc.)',
    disruptionAngle: 'Immediate cart-add conversion tracking from CTV exposure, creating high ROAS evidence for FMCG and regional grocery clients.',
    keyStrengths: [
      'High-intent grocery purchase and localized inventory data across 1,500+ retail banners',
      'Closed-loop measurement showing return on ad spend within 24 hours of ad view',
      'Partnerships with major streaming platforms'
    ],
    keyVulnerabilities: [
      'Narrow vertical concentration (almost purely grocery/alcohol/CPG)',
      'High take-rates and restrictive platform boundaries',
      'No multi-market broadcaster local sales workflow'
    ],
    triggerMilestones: [
      'Release of self-serve DSP buying interface for local regional agencies',
      'Direct integration with local QSR point-of-sale systems for delivery tracking'
    ],
    targetMarket: 'Regional CPG, Local Breweries & Wineries, Fast Casual Dining',
    madhiveMoatDefense: 'Madhive delivers cross-vertical attribution (Polk Auto, foot traffic, web/app conversion, linear ACR overlap) covering auto, healthcare, legal, home services, and retail rather than single-vertical grocery.',
    estimatedTimelineToThreat: 'Near Term (6-12 mo)',
    recentIntelSignal: 'Instacart announced pilot with Roku allowing viewers to scan QR codes or click remote to populate Instacart shopping carts.',
    status: 'ACTIVE WATCH',
    headquarters: 'San Francisco, CA',
    estimatedReachOrScale: '80M+ monthly active delivery users'
  },
  {
    id: 'waymark-ai',
    name: 'Waymark (AI Video Production & Automated Placement)',
    category: 'AI-Native Video & Media Automation',
    threatLevel: 'HIGH THREAT',
    tagline: 'Generative AI TV commercial builder expanding into direct ad buying distribution',
    overview: 'Waymark uses generative AI to produce broadcast-ready TV commercials from a business website or social handle in under 5 minutes. They have partnered with broadcast groups (Spectrum Reach, Gray, Scripps) and are now piloting automated distribution.',
    whyWatch: 'If Waymark pairs its instantaneous 5-minute video generation with a native self-serve CTV programmatic buying engine, it removes the last major barrier for local SMBs entering CTV advertising.',
    backersOrParent: 'Venture Backed (Y Combinator alum, high profile adtech angels)',
    disruptionAngle: 'Frictionless creative generation lowering SMB barrier to entry from $5,000 production costs to zero.',
    keyStrengths: [
      'Top-tier generative AI video engine producing compliant broadcast commercials in minutes',
      'Deep existing integrations with local station sales reps as a creative tool',
      'Fast-growing SMB user base'
    ],
    keyVulnerabilities: [
      'Currently relies on external DSPs and partners for media execution',
      'No proprietary bidding algorithm, fraud verification, or complex DSP infrastructure',
      'Lacks custom multi-touch attribution and enterprise station billing pipelines'
    ],
    triggerMilestones: [
      'Acquisition of or white-labeling a niche DSP to offer single-click "Create & Buy" flow',
      'Direct SSP bidding integration bypassing agency and station partners'
    ],
    targetMarket: 'Local SMBs, Main Street Retailers, Local Auto Repair, Home Services',
    madhiveMoatDefense: 'Madhive has launched "Creative as a Service" (combining generative AI with human agency-grade quality control) deeply embedded inside our multi-billion dollar bidding engine and fraud-free delivery guarantee.',
    estimatedTimelineToThreat: 'Immediate (0-6 mo)',
    recentIntelSignal: 'Waymark partnered with national cable reps to allow reps to auto-generate video scripts and storyboards during live prospect pitch meetings.',
    status: 'POTENTIAL CORE CANDIDATE',
    headquarters: 'Detroit, MI',
    estimatedReachOrScale: 'Powers creative for 100+ local media groups'
  },
  {
    id: 'sinclair-compulse',
    name: 'Sinclair / Compulse',
    category: 'Broadcaster & Telco In-House Tech',
    threatLevel: 'MODERATE WATCH',
    tagline: 'Broadcaster-owned programmatic & omni-channel marketing engine',
    overview: 'Compulse is the marketing technology division of Sinclair Broadcast Group, providing an omni-channel DSP and workflow platform designed specifically for local media companies and agencies.',
    whyWatch: 'They have intimate knowledge of local broadcast station workflows and are competing directly against independent DSPs for local station group partnerships and regional agency spend.',
    backersOrParent: 'Sinclair Broadcast Group (Major US Television Station Owner)',
    disruptionAngle: 'Pre-packaged bundling of linear TV avails with CTV programmatic and managed service agency support.',
    keyStrengths: [
      'Direct sister-company relationship with dozens of Sinclair local TV stations',
      'Unified proposal software designed around broadcast rate cards',
      'Strong local market sales presence across 100+ DMAs'
    ],
    keyVulnerabilities: [
      'Perceived channel conflict by non-Sinclair broadcast groups (e.g. Nexstar, Gray, Scripps avoid using Sinclair tech)',
      'Sub-scale proprietary bidder compared to Madhive Maverick AI',
      'No 100% fraud-free financial guarantee'
    ],
    triggerMilestones: [
      'Spin-off of Compulse as a separate independent adtech corporate entity',
      'Aggressive pricing discounting to undercut local DSP margin rates'
    ],
    targetMarket: 'Local & Regional Agencies, Broadcasters, Regional Auto Dealer Associations',
    madhiveMoatDefense: 'Madhive is strictly unconflicted — we do not own broadcast stations or media properties, ensuring our station partners (Fox, Scripps, Tegna) never have to worry about supporting a broadcast competitor.',
    estimatedTimelineToThreat: 'Near Term (6-12 mo)',
    recentIntelSignal: 'Compulse launched self-serve proposal generator for multi-market broadcast sales teams.',
    status: 'ACTIVE WATCH',
    headquarters: 'Hunt Valley, MD',
    estimatedReachOrScale: 'Active in 180+ local DMAs'
  },
  {
    id: 'spectrum-kernel',
    name: 'Spectrum Reach / Kernel',
    category: 'Broadcaster & Telco In-House Tech',
    threatLevel: 'MODERATE WATCH',
    tagline: 'Charter Communications local ad sales and self-serve streaming platform',
    overview: 'Spectrum Reach offers local advertisers self-serve and managed CTV campaigns backed by Charter Communications proprietary first-party set-top box viewership and internet subscriber data.',
    whyWatch: 'With millions of subscriber households across key markets (NY, LA, Dallas, Tampa), Spectrum Reach has launched an aggressive self-serve SMB portal with minimums as low as $500.',
    backersOrParent: 'Charter Communications ($100B+ Telecom Giant)',
    disruptionAngle: 'First-party cable subscriber household match and hyper-local zip-code geotargeting with low minimums.',
    keyStrengths: [
      'Deterministic first-party subscriber viewership data across Charter footprint',
      'In-house creative agency (Kernel) producing low-cost video for SMBs',
      'Huge local direct sales force on the ground in tier-2 and tier-3 markets'
    ],
    keyVulnerabilities: [
      'Footprint limited to Charter cable franchise areas (cannot provide seamless national/multi-MSO coverage)',
      'Legacy linear culture and slower programmatic tech iteration',
      'High premium pricing on MSO-owned inventory compared to open programmatic DSP'
    ],
    triggerMilestones: [
      'National programmatic exchange launch allowing non-Spectrum inventory monetization',
      'Partnership with Comcast Effectv to form unified telco CTV bidding layer'
    ],
    targetMarket: 'Local SMBs, Direct-to-Consumer Local Services, Regional Franchises',
    madhiveMoatDefense: 'Madhive is footprint-agnostic, delivering seamless campaign execution across all 210 US DMAs with automated rate optimization and multi-OEM linear ACR data from Inscape.',
    estimatedTimelineToThreat: 'Near Term (6-12 mo)',
    recentIntelSignal: 'Spectrum Reach rolled out automated AI voiceover tools inside its Kernel self-serve commercial creator.',
    status: 'ACTIVE WATCH',
    headquarters: 'Stamford, CT / New York, NY',
    estimatedReachOrScale: '30M+ broadband & cable subscriber homes'
  },
  {
    id: 'deepintent-pulsepoint',
    name: 'DeepIntent / PulsePoint',
    category: 'Specialist & Vertical DSP',
    threatLevel: 'NICHE DISRUPTOR',
    tagline: 'Healthcare & pharmaceutical programmatic DSPs pushing into local medical markets',
    overview: 'DeepIntent and PulsePoint are specialized healthcare DSPs that combine NPI (National Provider Identifier) registry data and HIPAA-compliant patient segment targeting for local hospitals, clinics, and pharmaceutical brands.',
    whyWatch: 'Local healthcare systems, elective surgery clinics, and hospital networks represent one of the fastest-growing local CTV verticals, and these niche DSPs offer tailored medical compliance tools.',
    backersOrParent: 'Private Equity / Internet Media Enterprises',
    disruptionAngle: 'Out-of-the-box HIPAA-compliant patient audience graphs and provider verification.',
    keyStrengths: [
      'Deep domain expertise in healthcare privacy, HIPAA compliance, and clinical clinical data',
      'Provider-level targeting matching doctors and specialists',
      'High credibility with hospital CMOs and pharma media buyers'
    ],
    keyVulnerabilities: [
      'Single-vertical limitation — cannot service auto, legal, retail, or general agency clients',
      'High platform minimums and expensive data surcharges ($4-$8 CPM data fees)',
      'Lack of local linear ACR overlap analysis'
    ],
    triggerMilestones: [
      'Expansion into local legal and professional services verticals',
      'Aggressive pricing cuts to win regional hospital networks'
    ],
    targetMarket: 'Hospital Systems, Regional Medical Groups, Elective Care, Pharma',
    madhiveMoatDefense: 'Madhive supports privacy-safe healthcare targeting through certified third-party medical segments while providing the client a single omni-vertical platform with $5k minimums and zero hidden data markups.',
    estimatedTimelineToThreat: 'Horizon (12-24 mo)',
    recentIntelSignal: 'DeepIntent introduced "Patient Journey CTV", mapping streaming TV exposures to local clinic appointment booking rates.',
    status: 'EVALUATING',
    headquarters: 'New York, NY',
    estimatedReachOrScale: '500+ Healthcare systems & pharma brands'
  },
  {
    id: 'basis-technologies',
    name: 'Basis Technologies (formerly Centro)',
    category: 'Specialist & Vertical DSP',
    threatLevel: 'HIGH THREAT',
    tagline: 'All-in-one local agency ERP workflow platform integrating native DSP bidding',
    overview: 'Basis Technologies provides comprehensive enterprise media workflow software for regional ad agencies (planning, buying, invoicing, search, social, programmatic) with its own integrated DSP.',
    whyWatch: 'They are deeply entrenched in independent regional ad agencies that also buy CTV. If they upgrade their CTV bidder and attribution capabilities, they could lock agencies into an all-in-one ecosystem.',
    backersOrParent: 'Private / Founder-led, backed by growth capital',
    disruptionAngle: 'Unified agency management software combining direct linear, search, social, and programmatic buying in one billing system.',
    keyStrengths: [
      'Massive installed base of 1,000+ independent ad agencies using Basis ERP',
      'Unified billing and reconciliation eliminates agency operational headaches',
      'Strong educational programs and customer service'
    ],
    keyVulnerabilities: [
      'CTV bidding technology is generalist and lacks CTV-specific optimizations (SSAI deduplication, frequency capping across FAST apps)',
      'No 100% fraud-free financial guarantee',
      'Higher SaaS subscription overhead for small agencies'
    ],
    triggerMilestones: [
      'Launch of proprietary linear ACR TV tuning data integration',
      'Announcement of specialized local TV broadcaster sales module'
    ],
    targetMarket: 'Independent Mid-Market Agencies, Regional In-House Media Teams',
    madhiveMoatDefense: 'Madhive specializes 100% in CTV/Video infrastructure with industry-leading Maverick AI bidding, zero IVT guarantee, and native local station sales enablement that generic ERP platforms cannot match.',
    estimatedTimelineToThreat: 'Immediate (0-6 mo)',
    recentIntelSignal: 'Basis launched new AI copilot for agency media planners to auto-allocate budgets across CTV and search.',
    status: 'POTENTIAL CORE CANDIDATE',
    headquarters: 'Chicago, IL',
    estimatedReachOrScale: '1,000+ agency accounts across North America'
  },
  {
    id: 'cognitiv-ai',
    name: 'Cognitiv (Neural Network Custom Bidder)',
    category: 'AI-Native Video & Media Automation',
    threatLevel: 'EMERGING HORIZON',
    tagline: 'Deep learning custom algorithm builder expanding into programmatic CTV',
    overview: 'Cognitiv builds custom deep learning neural networks for performance advertisers, predicting consumer conversion probability in real-time bid requests, now heavily optimizing for CTV performance campaigns.',
    whyWatch: 'They claim higher ROAS by running real-time neural network inference on bid streams rather than standard logistic regression, challenging DSPs on machine learning sophistication.',
    backersOrParent: 'Venture Capital (Adtech specialized funds)',
    disruptionAngle: 'Proprietary deep learning neural networks that generate custom algorithmic bidding models for each individual advertiser.',
    keyStrengths: [
      'Genuine deep learning research pedigree with high-performance case studies',
      'Custom algorithm tailoring for performance D2C and high-volume lead gen brands'
    ],
    keyVulnerabilities: [
      'Pure tech provider with minimal local market sales support or broadcast workflow knowledge',
      'High spend minimums ($25k+/mo) unsuitable for local SMBs',
      'Limited CTV-specific supply path optimizations'
    ],
    triggerMilestones: [
      'Launch of self-serve algorithmic bidding tier for regional agencies',
      'Partnership with major broadcaster sales groups'
    ],
    targetMarket: 'Enterprise Performance Marketers, High-Growth D2C, FinTech',
    madhiveMoatDefense: 'Madhive Maverick AI applies real-time neural and reinforcement learning specifically tuned to CTV bidstreams and localized audience density, coupled with an accessible $5k minimum.',
    estimatedTimelineToThreat: 'Horizon (12-24 mo)',
    recentIntelSignal: 'Cognitiv published whitepaper demonstrating 42% lift in lower-funnel CTV conversions using real-time neural prediction.',
    status: 'EVALUATING',
    headquarters: 'Bellevue, WA & New York, NY',
    estimatedReachOrScale: 'Specialized enterprise performance clients'
  },
  {
    id: 'kargo-ctv',
    name: 'Kargo CTV',
    category: 'Social / Commerce Video Convergers',
    threatLevel: 'EMERGING HORIZON',
    tagline: 'High-impact mobile and interactive video powerhouse extending to connected TV',
    overview: 'Kargo, renowned for creative high-impact mobile ad experiences, has acquired multiple video tech assets and built interactive CTV ad units (shoppable QR, dual-screen mobile sync, localized dynamic end-cards).',
    whyWatch: 'Advertisers are demanding more interactive, engaging CTV ad units that prove immediate audience engagement. Kargo brings unmatched interactive format design to the TV screen.',
    backersOrParent: 'Private Equity / Oak Hill Capital',
    disruptionAngle: 'Proprietary interactive CTV ad units that boost viewer engagement and direct smartphone handoff.',
    keyStrengths: [
      'Outstanding creative studio and interactive overlay technology',
      'Strong agency direct relationships built over a decade in mobile advertising',
      'High viewer engagement and attention metrics'
    ],
    keyVulnerabilities: [
      'Relies on third-party DSPs for bid infrastructure in many deals',
      'Higher CPM premiums for custom creative units',
      'Lacks native local station broadcast proposal workflows'
    ],
    triggerMilestones: [
      'Launch of fully standalone CTV DSP platform',
      'Automated dynamic localized creative rendering at programmatic scale'
    ],
    targetMarket: 'Brand Advertisers, Entertainment, Auto, High-End Retail',
    madhiveMoatDefense: 'Madhive Creative as a Service offers dynamic QR codes, location-based end cards, and generative video optimization without paying excessive creative markup fees.',
    estimatedTimelineToThreat: 'Horizon (12-24 mo)',
    recentIntelSignal: 'Kargo rolled out "CTV Canvas", allowing dynamic local store maps and promos to slide in over streaming TV ads.',
    status: 'ACTIVE WATCH',
    headquarters: 'New York, NY',
    estimatedReachOrScale: 'Over 100M+ multi-screen viewers reached monthly'
  },
  {
    id: 'clinch-flashtalking',
    name: 'Clinch / Flashtalking (DCO + Automated CTV Engine)',
    category: 'AI-Native Video & Media Automation',
    threatLevel: 'MODERATE WATCH',
    tagline: 'Dynamic Creative Optimization engines adding automated media execution layers',
    overview: 'Clinch (Flight Control) and Flashtalking by Mediaocean are the leaders in Dynamic Creative Optimization (DCO). They are expanding into automated media orchestration, allowing multi-location brands (auto dealer groups, franchise restaurants) to generate 10,000 localized video versions and buy media simultaneously.',
    whyWatch: 'Local CTV is fundamentally about localization (correct local dealer address, pricing, disclaimer). DCO engines that add media buying directly bypass standalone DSPs.',
    backersOrParent: 'Mediaocean / Private Equity (CVC Capital Partners & TA Associates)',
    disruptionAngle: 'Automated localization of creative assets for thousands of retail locations paired with direct media dispatch.',
    keyStrengths: [
      'Best-in-class multi-location dynamic video rendering and feed management',
      'Deep enterprise agency adoption for omnichannel campaigns',
      'Seamless connection between creative variations and audience segments'
    ],
    keyVulnerabilities: [
      'Expensive SaaS seat fees and complex technical onboarding',
      'Not a dedicated RTB bidder with CTV fraud verification',
      'Does not provide broadcast station pitch-to-pay enablement'
    ],
    triggerMilestones: [
      'Mediaocean bundles Flashtalking CTV DSP into standard agency media buy agreements',
      'Clinch introduces self-serve SMB tier for local multi-location franchises'
    ],
    targetMarket: 'Tier-2 Auto Dealer Associations, National Retail Franchises, Telco',
    madhiveMoatDefense: 'Madhive provides turnkey localized dynamic video via our platform without requiring separate six-figure DCO software licenses or complex custom feed development.',
    estimatedTimelineToThreat: 'Near Term (6-12 mo)',
    recentIntelSignal: 'Clinch announced automated CTV feed management for 500+ local automotive dealership tiers across the US.',
    status: 'ACTIVE WATCH',
    headquarters: 'New York, NY',
    estimatedReachOrScale: '300+ enterprise brands & global agency networks'
  }
];
