import { CompetitorBattlecard } from '../types';

export const COMPETITORS: CompetitorBattlecard[] = [
  {
    id: 'ttd',
    name: 'The Trade Desk',
    shortName: 'TTD',
    tier: 'Tier 1 Mega DSP',
    tagline: 'Leading independent omnichannel DSP for national & enterprise agency buys',
    whoTheyAre: 'TTD is an independent DSP that helps large advertisers and enterprise agencies buy and manage digital ad campaigns across all channels globally.',
    strengths: [
      'Extensive global inventory and direct publisher supply graph',
      'Unified ID 2.0 (UID2) industry identity standard leadership',
      'OpenPath direct-to-publisher pipeline bypassing middleman SSPs',
      'Koa & Kokai AI decisioning engines with algorithmic bidding',
      'Deep agency holding company commitments (GroupM, Publicis, Dentsu)'
    ],
    weaknesses: [
      'Not engineered for small advertisers (steep minimums, high complexity)',
      'Platform re-design & feature rollouts (Kokai) have received user criticism for UI bloat and opacity',
      'High operational overhead requiring dozens of manual line items for localized executions',
      'Lacks turnkey local publisher workflow and white-labeling tools'
    ],
    clientsPartners: ['Hearst Newspapers', 'EssenceMediacom', 'Zenith', 'Hyatt', 'Digitas', 'GroupM', 'Dentsu'],
    channels: ['Audio', 'CTV/OTT', 'DOOH', 'Display', 'Mobile', 'Native', 'Video'],
    aiTech: {
      name: 'Kokai & Koa AI',
      description: 'Kokai (launched 2023) is woven into bidding, forecasting, audiences, and measurement. Koa acts as an AI co-pilot guiding strategy and real-time optimization.',
      capabilities: ['Predictive clearing price modeling', 'Algorithmic budget pacing', 'UID2 audience graph scoring', 'Automated CTV frequency management'],
      currentMarketStatus: 'In Market (Iterating on UI feedback from agency buyers)'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Madhive is Made for Local',
          description: 'Can be used for small campaigns on a budget (starting around $5k) with features designed specifically for enterprise media companies (publisher products, creative services, seamless workflow).'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Madhive offers a full Fraud-Free Guarantee, setting a benchmark standard for transparency, financial indemnity, and trust in local media.'
        },
        {
          title: 'Superior Pricing & Bidder Efficiency',
          description: 'Our superior bidder locates the exact same premium inventory at better clearing prices with dramatically fewer additive platform fees.'
        },
        {
          title: 'Easier to Learn & 3x Fewer Line Items',
          description: 'Madhive’s streamlined UI and efficient architecture allow customers to execute identical multi-market campaigns with 3x fewer manual line items.'
        }
      ]
    },
    landmines: [
      {
        id: 'ttd-lm-1',
        question: 'Ask them what their true minimum monthly account spend is and how many separate line items their ops team must set up to run 15 distinct local zip-code clusters.',
        whyItExposesThem: 'TTD requires immense manual setup for localized campaigns and typically enforces $20k+/mo minimums or restrictive reseller agreements.',
        madhiveAdvantage: 'Madhive collapses multi-geo campaigns into a single unified order line item with automated local pacing.',
        contextSituation: 'When competing for regional broadcaster or multi-location franchise accounts.'
      },
      {
        id: 'ttd-lm-2',
        question: 'Ask them if their Kokai interface allows your sales reps to generate client-ready local TV vs. OTT overlap pitch decks in under 60 seconds.',
        whyItExposesThem: 'TTD is built for sophisticated trading desks, not for broadcast sellers who need instantaneous local pitch tools.',
        madhiveAdvantage: 'Madhive includes out-of-the-box Pitch-to-Pay tools and Inscape TV overlap reporting.'
      }
    ],
    pricing: {
      minSpend: '$20,000 / month (Direct MSA) or steep reseller margin',
      takeRateOrMargin: '15% – 22% tech fee + data and identity surcharges',
      contractModel: 'Annual enterprise MSA with minimum volume commitments',
      hiddenFees: 'UID2 match fees, premium inventory access surcharges, Kokai data marketplace margins',
      fieldNotes: 'Field reps report SMB agencies struggling with $5k pilot tests; TTD pushing Kokai migrations with mixed satisfaction.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': 'Partial',
      'byoInventory': true,
      'unconflictedModel': true,
      'creativeAsAService': false,
      'selfServeUI': true,
      'deterministicAttribution': true,
      'noSubscaleMinimums': false,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor if TTD introduces a dedicated SMB self-serve tier or lowers the $5k-$20k minimum threshold in response to SMB CTV growth.',
    winRateVsMadhive: 74,
    headquarters: 'Ventura, CA',
    founded: '2009',
    accentColor: '#00B4D8',
    deckSlideNumber: 2
  },
  {
    id: 'amazon',
    name: 'Amazon DSP',
    shortName: 'Amazon',
    tier: 'Tier 1 Mega DSP',
    tagline: 'Walled-garden DSP leveraging proprietary Prime Video inventory & 1P retail shopper data',
    whoTheyAre: 'Amazon DSP provides programmatic media buying powered by exclusive access to Amazon 1P retail purchase data and premium Prime Video / Freevee inventory.',
    strengths: [
      'Unmatched retail purchase and search intent shopper data',
      'Exclusive access to Prime Video, Twitch, and Amazon Freevee ad inventory',
      'Authenticated high-intent audience graphs across millions of households',
      'Closed-loop ROAS measurement for brands selling on Amazon'
    ],
    weaknesses: [
      'Severely limited reach and performance optimization outside of the Amazon ecosystem',
      'Creative friction and complex approval hurdles for smaller local advertisers',
      'Direct Channel Conflict: Amazon’s own local sales teams actively call on the same accounts as their reseller and agency partners',
      'Not designed for local enterprise media companies selling localized broadcast/CTV packages'
    ],
    clientsPartners: ['Cadbury', 'Nissan', 'Booking.com', 'DiGiorno', 'Jeep', "L'Oréal"],
    channels: ['Audio', 'CTV/OTT', 'Display', 'Mobile', 'Native', 'Video'],
    aiTech: {
      name: 'Amazon Ad Optimization Engine',
      description: 'Not positioned as a standalone conversational assistant, but rather embedded optimization and predictive algorithms for bidding, pacing, and audience expansion.',
      capabilities: ['Shopper purchase propensity prediction', 'Real-time contextual bid valuation', 'Prime Video frequency smoothing'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'The Operating System for Local Enterprise Media',
          description: 'Madhive is the only OS built specifically for local media companies to build differentiated, efficient, and highly profitable digital businesses.'
        },
        {
          title: 'Unconflicted & Partner-First',
          description: 'Madhive never competes with our clients. We offer our tech to local media companies and do NOT sell to SMBs directly the way Amazon does.'
        },
        {
          title: 'Tools for Media Sellers & Workflow Integrations',
          description: 'We provide end-to-end seller pitch collateral, proposal builders, and order management not present in Amazon DSP.'
        },
        {
          title: 'Walled-Garden Scale & Direct Inventory Pricing',
          description: 'Madhive leverages aggregate scale to secure superior inventory pricing across all premium TV supply partners and Walled Gardens.'
        }
      ]
    },
    landmines: [
      {
        id: 'amz-lm-1',
        question: 'Ask them if their direct local sales team will promise in writing not to pitch or solicit your top local retail, auto, and grocery accounts next quarter.',
        whyItExposesThem: 'Amazon has an aggressive direct sales force that routinely undercuts and bypasses their agency/reseller partners.',
        madhiveAdvantage: 'Madhive is 100% channel unconflicted—we empower local media partners without ever going direct to their advertisers.',
        contextSituation: 'When pitching local broadcast groups, regional agencies, and publisher sales leadership.'
      },
      {
        id: 'amz-lm-2',
        question: 'Ask them how their attribution measures local physical foot traffic for brick-and-mortar dealers who do not sell products on Amazon.com.',
        whyItExposesThem: 'Amazon DSP shines for eCommerce CPG but is blind and cumbersome for local service businesses and car dealerships.',
        madhiveAdvantage: 'Madhive offers multi-methodology local attribution including Polk Auto and foot-traffic measurement.'
      }
    ],
    pricing: {
      minSpend: '$10,000 – $35,000 / month for managed service; high seat fees for self-serve',
      takeRateOrMargin: '15% tech fee + mandatory retail data fees (often $1.50 – $3.00 CPM added)',
      contractModel: 'Annual commitment with strict spend tier enforcement',
      hiddenFees: 'Audience data surcharges on non-endemic buys; creative vetting fees',
      fieldNotes: 'Heavy channel conflict reported by local TV affiliates whose local advertisers were contacted directly by Amazon Ads reps.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': false,
      'creativeAsAService': false,
      'selfServeUI': true,
      'deterministicAttribution': 'Partial',
      'noSubscaleMinimums': false,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor expansion of Prime Video ad tiers and whether Amazon begins offering white-label reselling packages to local broadcast affiliates.',
    winRateVsMadhive: 81,
    headquarters: 'Seattle, WA',
    founded: '1994 (DSP 2012)',
    accentColor: '#FF9900',
    deckSlideNumber: 3
  },
  {
    id: 'groundtruth',
    name: 'GroundTruth',
    shortName: 'GroundTruth',
    tier: 'Local & Broadcast Competitor',
    tagline: 'Location-based mobile and DOOH ad platform with Blueprint mapping technology',
    whoTheyAre: 'Marketing and advertising platform built on location tech called Blueprint. They acquired WeatherBug (operated separately) and are pushing into DOOH & CTV.',
    strengths: [
      'Patented Blueprint location and geofencing technology',
      'Foot Traffic Attribution and proven Retail/QSR partnerships',
      'Active DOOH inventory integrations (in market as of Oct 2025)',
      'High brand recognition in location-based mobile advertising'
    ],
    weaknesses: [
      'Lower brand awareness and scale in enterprise CTV compared to dedicated streaming platforms',
      'Heavy legacy reliance on mobile bidstream location data rather than CTV device graphs',
      'Core media business growth has been sluggish excluding WeatherBug revenue',
      'AI AdsManager agent delayed and has faced roll-out friction'
    ],
    clientsPartners: ['PepsiCo', 'Ulta Beauty', 'Toyota', 'Duke Cannon', 'Jackson Spalding', 'Coach'],
    channels: ['Audio', 'CTV/OTT', 'Display', 'Mobile', 'Video', 'Social', 'DOOH', 'Direct Mail', 'Blueprint', 'Creative Services ($10K spend)'],
    aiTech: {
      name: 'GroundTruth AdsManager AI Agent',
      description: 'Announced for AdsManager: conversational always-on AI agent for pacing/performance recommendations and cross-channel creative optimization.',
      capabilities: ['Automated location pacing', 'Cross-channel creative suggestions', 'Conversational query interface'],
      currentMarketStatus: 'Watch Item (Gradually rolling to select beta clients as of mid-2026)'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Full-Stack vs. Bolt-On CTV',
          description: 'Madhive offers a complete planning, activation, and attribution architecture designed from the ground up for CTV, rather than a mobile measurement tool bolting on CTV.'
        },
        {
          title: 'Comprehensive Attribution Beyond Just Foot Traffic',
          description: 'Place-based foot traffic is only one methodology. Madhive provides cross-device attribution, Inscape linear overlap, web conversion, and Polk automotive sales lift.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Guaranteed protection against programmatic ad fraud and domain spoofing across all digital inventory.'
        },
        {
          title: 'Enterprise Seller Tools',
          description: 'Turnkey proposal generation, margin controls, and multi-tenant publisher management.'
        }
      ]
    },
    landmines: [
      {
        id: 'gt-lm-1',
        question: 'Ask them what percentage of their location pings are derived from persistent SDK location signals versus noisy programmatic bidstream approximations, and how they bridge mobile to CTV living room screens.',
        whyItExposesThem: 'GroundTruth relies on mobile device pings that struggle to accurately map shared living room connected TV households.',
        madhiveAdvantage: 'Madhive uses proprietary household device graphing built specifically for Connected TV precision.',
        contextSituation: 'When client emphasizes foot-traffic measurement as a deciding feature.'
      }
    ],
    pricing: {
      minSpend: '$5,000 / month (Creative services bundled at $10k+ spend)',
      takeRateOrMargin: '18% – 25% margin embedded in gross CPMs',
      contractModel: 'Campaign-based IOs or monthly SaaS tier',
      hiddenFees: 'Foot traffic attribution reporting fees; DOOH data premiums',
      fieldNotes: 'Clients report their AI AdsManager assistant is mostly canned prompt scripts rather than autonomous agentic optimization.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': true,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': false,
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': 'Partial',
      'selfServeUI': true,
      'deterministicAttribution': 'Partial',
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'GroundTruth AdsManager AI Agent status: Monitor whether conversational AI agent is GA or still restricted beta; track DOOH expansion.',
    winRateVsMadhive: 86,
    headquarters: 'New York, NY',
    founded: '2009',
    accentColor: '#70B22D',
    deckSlideNumber: 4
  },
  {
    id: 'ribeye',
    name: 'Ribeye',
    shortName: 'Ribeye',
    tier: 'Nascent & SMB Focused',
    tagline: 'Nascent omnichannel DSP with self-service UI and forecasting tool',
    whoTheyAre: 'An early-stage omnichannel DSP with a self-service UI founded in 2023. Focuses on data transparency and multi-platform forecasting.',
    strengths: [
      'Focus on clean log-level data transparency',
      'Omniplatform reach and forecasting simulator tool',
      'Nimble self-service interface'
    ],
    weaknesses: [
      'Nascent company (founded 2023) with unproven long-term viability',
      'Relies on third-party non-owned bidder and infrastructure tech',
      'Small team/staff lacking national enterprise support infrastructure',
      'No proprietary AI optimization engine in market as of 2026'
    ],
    clientsPartners: ['Alliant', 'Locality (Fulfillment partner)'],
    channels: ['Audio', 'CTV/OTT', 'Display', 'Mobile', 'Video', 'Walled Gardens'],
    aiTech: {
      name: 'No Proprietary AI in Market',
      description: 'Has not yet gone to market with proprietary AI optimization products as of Dec 2025/2026.',
      capabilities: ['Third-party basic algorithmic pacing only'],
      currentMarketStatus: 'Nascent / None'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Proprietary Enterprise-Grade Technology',
          description: 'Madhive owns our end-to-end tech stack with pitch-to-pay tools built for local enterprise media companies.'
        },
        {
          title: 'Massive Scale & Bidder Efficiency',
          description: 'Madhive’s massive bidstream scale brings unbeatable price efficiencies and clearing rates unavailable to subscale startups like Ribeye.'
        },
        {
          title: 'Maverick AI Innovation',
          description: 'Proprietary AI features that drive algorithmic performance and give local media customers an unfair advantage.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Financial indemnity and full protection against invalid traffic.'
        }
      ]
    },
    landmines: [
      {
        id: 'rib-lm-1',
        question: 'Ask them who actually owns and maintains the core DSP bidder codebase, and what their financial uptime SLA is during peak broadcast election cycles.',
        whyItExposesThem: 'Ribeye licenses third-party bidder tech and has an extremely small engineering team with limited scalability.',
        madhiveAdvantage: 'Madhive processes billions of daily bid requests on custom, high-throughput proprietary infrastructure.',
        contextSituation: 'When prospects consider Ribeye for cost or nimbleness.'
      }
    ],
    pricing: {
      minSpend: 'No minimum spend enforced; low platform fees',
      takeRateOrMargin: '10% – 14% platform margin',
      contractModel: 'Flexible month-to-month self-serve',
      hiddenFees: 'Third-party data passthrough costs',
      fieldNotes: 'LinkedIn headcount tracking shows fewer than 35 employees; heavily reliant on Locality reseller deal.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': false,
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': false,
      'selfServeUI': true,
      'deterministicAttribution': false,
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Ribeye Growth Watch: Monitor LinkedIn engineering headcount, client partner additions, and whether they maintain independence or get acquired.',
    winRateVsMadhive: 92,
    headquarters: 'New York, NY',
    founded: '2023',
    accentColor: '#D90429',
    deckSlideNumber: 5
  },
  {
    id: 'adcellerant',
    name: 'Adcellerant',
    shortName: 'Adcellerant',
    tier: 'Local & Broadcast Competitor',
    tagline: 'White-labeled managed digital marketing solution for local SMB agencies',
    whoTheyAre: 'A white-labeled digital marketing solution for SMBs focused on backend managed ad operations and execution for local agencies and media companies.',
    strengths: [
      '160+ ad products across search, social, display, and video',
      'SMB-friendly, high-touch managed ad operations service model',
      'Centralized order management hub for local agency account managers',
      'CARL AI sales assistant for pitch generation (partnership with Vendasta)'
    ],
    weaknesses: [
      'Subscale execution volume (~60k campaigns total)',
      'Lacks true self-service platform control—everything runs through manual ops queue',
      'Basic standard reporting lacking advanced CTV attribution methodologies',
      'Not a true DSP—acts as an intermediary reseller mark-up layer'
    ],
    clientsPartners: ['United Airlines', 'Samsung', 'Discover', 'Lexus', 'U.S. Air Force'],
    channels: ['Audio', 'CTV/OTT', 'Display', 'Mobile', 'Native', 'Video', 'Paid Search', 'SEO', 'Website development', 'Creative services'],
    aiTech: {
      name: 'CARL & AI Reporting Suite',
      description: 'AI sales assistant for pitching proposals, AI-generated reporting summaries, and Vendasta platform integration.',
      capabilities: ['AI proposal copy generation', 'Automated reporting text generation', 'Conversation intelligence summaries'],
      currentMarketStatus: 'In Market (As of Oct 2025)'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'National Scale Automation for Local Markets',
          description: 'Madhive brings national-scale programmatic automation to local markets with streamlined operations for enterprise media companies.'
        },
        {
          title: 'Proprietary Technology & Maverick AI',
          description: 'Direct seat control, proprietary bidder algorithms, and real-time Maverick AI optimization.'
        },
        {
          title: 'Massive Scale Price Efficiencies',
          description: 'Direct publisher supply pipes that eliminate middleman markups charged by managed service hubs.'
        },
        {
          title: 'Advanced Performance Attribution Suite',
          description: 'Full-funnel attribution including TV incremental reach, online conversions, and automotive sales matching.'
        }
      ]
    },
    landmines: [
      {
        id: 'adc-lm-1',
        question: 'Ask them if your internal traders have direct, real-time seat control over bid parameters and daypart pacing, or if every campaign adjustment requires opening an email ticket with their managed ops queue.',
        whyItExposesThem: 'Adcellerant is a managed service broker rather than a high-performance self-serve DSP.',
        madhiveAdvantage: 'Madhive gives enterprise media teams instant self-serve controls with automated AI safeguards.',
        contextSituation: 'When pitching agencies seeking operational speed and direct control.'
      }
    ],
    pricing: {
      minSpend: 'No strict minimum spend; heavy service markup margin built into rate cards',
      takeRateOrMargin: '25% – 35% blended margin between wholesale media and client retail cost',
      contractModel: 'Partner franchise / white-label license model',
      hiddenFees: 'Managed service add-ons, creative build fees, SEO setup retainers',
      fieldNotes: 'Local agencies complaining about 24-48 hour turnaround times for simple flight date modifications.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': true,
      'pitchToPayWorkflow': 'Partial',
      'maverickAiBidder': false,
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': true,
      'selfServeUI': false,
      'deterministicAttribution': false,
      'noSubscaleMinimums': true,
      'whiteLabelPortal': true
    },
    watchNotes2026: 'Monitor Adcellerant/Vendasta partnership rollout and whether CARL AI expands into automated bid execution.',
    winRateVsMadhive: 88,
    headquarters: 'Denver, CO',
    founded: '2013',
    accentColor: '#E63946',
    deckSlideNumber: 6
  },
  {
    id: 'digitalremedy',
    name: 'Digital Remedy / Compulse',
    shortName: 'Digital Remedy',
    tier: 'Local & Broadcast Competitor',
    tagline: 'Omnichannel performance platform absorbing Compulse 360 post-2025 merger',
    whoTheyAre: 'Digital Remedy merged with Compulse in 2025, fully absorbing the Compulse 360 platform into Digital Remedy’s managed execution system.',
    strengths: [
      'Omnichannel digital media execution across linear, CTV, DOOH, and display',
      'Focus on performance insights and managed high-touch service model',
      'Sinclair Broadcast Group historical legacy relationships'
    ],
    weaknesses: [
      'Not a true self-service platform—reliant on managed execution',
      'Black box pricing and fragmented mixed tech stack resulting from the 2025 merger',
      'Inefficient clearing prices due to compounded middleware fees',
      'Client friction and account management turnover during tech consolidation'
    ],
    clientsPartners: ["Jersey Mike's", 'Univision', 'Sinclair Broadcast Group', 'EstrellaTV', 'Azteca Media'],
    channels: ['Audio', 'CTV/OTT', 'Display', 'DOOH', 'Mobile', 'Native', 'Video', 'Linear', 'Creative Services'],
    aiTech: {
      name: 'RemyAI',
      description: 'Assistant delivering real-time performance insights, visual reporting summaries, and optimization recommendations.',
      capabilities: ['Visual report generation', 'Anomaly detection in campaign pacing', 'Basic optimization suggestions'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Proprietary Technology Tailored for Media Companies',
          description: 'Madhive provides a unified, white-labeled platform engineered specifically for local media companies, delivering unmatched scale, control, and automation.'
        },
        {
          title: 'Out-of-the-Box Local Media Integrations',
          description: 'Native integrations with Inscape for linear/OTT deduplicated overlap reporting and Polk Automotive for Tier 2/3 auto dealers.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Complete financial indemnity and transparent supply path verification.'
        },
        {
          title: 'Integrated Seller Tools',
          description: 'Comprehensive pitch generation, client portals, and CRM sync tools unavailable in DR.'
        }
      ]
    },
    landmines: [
      {
        id: 'dr-lm-1',
        question: 'Ask them how many separate legacy Compulse vs. Digital Remedy backend systems and logins your team will have to navigate to reconcile post-campaign billing and reporting.',
        whyItExposesThem: 'The 2025 merger left a disjointed backend with spliced reporting dashboards and billing discrepancies.',
        madhiveAdvantage: 'Madhive offers a single, rock-solid proprietary codebase with unified reporting.',
        contextSituation: 'When pitching broadcast stations transitioning away from Sinclair/Compulse heritage tech.'
      }
    ],
    pricing: {
      minSpend: '$5,000 / month managed commitment',
      takeRateOrMargin: '20% – 30% gross margin baked into CPMs',
      contractModel: 'Annual master services agreements or individual IOs',
      hiddenFees: 'Linear overlap reporting surcharge; creative resize fees',
      fieldNotes: 'Post-merger client churn signals identified at regional broadcast groups frustrated by support delays.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': true,
      'pitchToPayWorkflow': 'Partial',
      'maverickAiBidder': false,
      'omnichannelExecution': true,
      'inscapeLinearOverlap': 'Partial',
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': true,
      'selfServeUI': false,
      'deterministicAttribution': 'Partial',
      'noSubscaleMinimums': true,
      'whiteLabelPortal': true
    },
    watchNotes2026: 'Digital Remedy/Compulse Integration Watch: Monitor client churn signals, tech consolidation delays, and executive departures.',
    winRateVsMadhive: 83,
    headquarters: 'New York, NY',
    founded: '2000 (Merged 2025)',
    accentColor: '#00A896',
    deckSlideNumber: 7
  },
  {
    id: 'simplifi',
    name: 'Simpli.fi',
    shortName: 'Simpli.fi',
    tier: 'Local & Broadcast Competitor',
    tagline: 'High-volume programmatic platform with workflow tools & unstructured data engine',
    whoTheyAre: 'Simpli.fi operates a high-volume DSP alongside agency workflow and billing management tools, processing over 140,000 campaigns for 30,000 advertisers monthly.',
    strengths: [
      'Massive SMB agency scale and workflow software integration',
      'Proprietary unstructured data search and addressable geofencing',
      'Autopilot AI for automated campaign configuration and optimization',
      'AI-powered media planner translating goals into media plans'
    ],
    weaknesses: [
      'Black box DSP infrastructure with limited supply-path transparency',
      'Not a CTV-first platform—infrastructure is built on legacy display/mobile retargeting',
      'Severe Channel Conflict: Simpli.fi direct sales teams actively pitch local advertisers and agencies, competing against their reseller partners'
    ],
    clientsPartners: ['TRG', 'Krispy Kreme', "Ken's Hardwood Barbecue", 'Visit Boise', 'Saint Lucia'],
    channels: ['Audio', 'CTV/OTT', 'Display', 'Mobile', 'Native', 'Video', 'Addressable Geofencing'],
    aiTech: {
      name: 'Autopilot AI & AI Media Planner',
      description: 'Autopilot AI handles rapid campaign setup, audience generation, and real-time optimization. AI-powered media planner creates media plans and creative assets.',
      capabilities: ['Automated media plan drafting', 'Unstructured keyword audience generation', 'Creative banner generation'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Modern, CTV-First Architecture',
          description: 'Madhive is purpose-built for CTV with a data marketplace and proprietary device graph that makes household attribution vastly more accurate.'
        },
        {
          title: 'Supply-Path Transparency & BYO Inventory',
          description: 'Madhive offers 100% supply-path transparency and allows media owners to bring their own direct inventory.'
        },
        {
          title: 'Unconflicted Channel Model',
          description: 'We do not maintain a direct sales team competing with our local media and agency partners.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Setting the standard for transparency and trust in local media.'
        }
      ]
    },
    landmines: [
      {
        id: 'simp-lm-1',
        question: 'Ask them for complete log-level bidstream data to verify publisher clearing prices and guarantee that their direct sales reps are not pitching against your agency for local accounts.',
        whyItExposesThem: 'Simpli.fi operates a closed black-box margin model and has notorious sales channel conflict.',
        madhiveAdvantage: 'Madhive provides 100% transparent pricing and never competes for your advertiser relationships.',
        contextSituation: 'When talking to local agency principals frustrated by margin opacity.'
      }
    ],
    pricing: {
      minSpend: 'No strict minimums; accessible for SMB budgets',
      takeRateOrMargin: 'Opaque black box markups (estimated 22% – 32% platform take rate)',
      contractModel: 'Platform subscription + gross media margin',
      hiddenFees: 'Addressable geofencing data lookup fees; workflow SaaS tier costs',
      fieldNotes: 'Reseller partners consistently flag channel friction when Simpli.fi enterprise reps approach their key accounts.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': true,
      'pitchToPayWorkflow': 'Partial',
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': true,
      'unconflictedModel': false,
      'creativeAsAService': 'Partial',
      'selfServeUI': true,
      'deterministicAttribution': 'Partial',
      'noSubscaleMinimums': true,
      'whiteLabelPortal': true
    },
    watchNotes2026: 'Monitor Simpli.fi Autopilot AI feature updates and changes to their reseller partner agreements.',
    winRateVsMadhive: 79,
    headquarters: 'Fort Worth, TX',
    founded: '2010',
    accentColor: '#028090',
    deckSlideNumber: 8
  },
  {
    id: 'mntn',
    name: 'MNTN',
    shortName: 'MNTN',
    tier: 'Performance CTV Challenger',
    tagline: 'Self-service performance CTV platform backed by Ryan Reynolds brand halo and QuickFrame creative',
    whoTheyAre: 'MNTN is a self-service performance CTV platform focused on direct-to-consumer and mid-market brands, with Ryan Reynolds as the face of the brand.',
    strengths: [
      'Automated creative production pipeline via QuickFrame acquisition',
      'Widely recognized research and marketing arm (Ryan Reynolds halo)',
      'Easy-to-use self-service interface built for performance marketers',
      'MNTN Matched predictive AI audience scoring'
    ],
    weaknesses: [
      'Restricted to CTV only—no omnichannel cross-device retargeting (no display, audio, DOOH)',
      'Narrow selection of publisher supply and rigid marketplace rules',
      'National direct-to-consumer focus rather than local enterprise broadcaster workflows',
      'High creative churn when AI video tools produce generic ads'
    ],
    clientsPartners: ['Biz2Credit', 'Talkspace', 'Zazzle', 'Colgate', 'Adidas'],
    channels: ['CTV'],
    aiTech: {
      name: 'Quickframe AI & MNTN Matched',
      description: 'Quickframe AI automates video creative generation and editing. MNTN Matched uses predictive AI for audience scoring and keyword audience expansion.',
      capabilities: ['Automated video variant generation', 'Keyword-to-audience vector mapping', 'Verified Visits performance attribution'],
      currentMarketStatus: 'In Market (Recently announced Quickframe 2.0 claiming 50% faster video turnaround)'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Local DNA & Precision Scale',
          description: 'Madhive’s local DNA makes us uniquely suited to deliver precision audience targeting at massive local scale.'
        },
        {
          title: 'Comprehensive Omnichannel Suite',
          description: 'Unlike MNTN’s CTV-only silo, Madhive powers synchronized CTV, DOOH, display, and audio retargeting.'
        },
        {
          title: 'Creative as a Service (Human + AI)',
          description: 'Madhive offers full Creative as a Service with a human team of professional designers, not just robotic template engines.'
        },
        {
          title: 'Multi-Methodology Attribution',
          description: 'We offer incrementality, linear TV overlap, in-store foot traffic, and offline CRM match attribution.'
        }
      ]
    },
    landmines: [
      {
        id: 'mntn-lm-1',
        question: 'Ask them how they coordinate CTV ad frequency with local mobile and display retargeting to close the conversion loop without forcing you to buy and manage a second DSP.',
        whyItExposesThem: 'MNTN only sells CTV, leaving buyers blind to cross-channel retargeting and attribution leakage.',
        madhiveAdvantage: 'Madhive provides omnichannel CTV + mobile + audio + DOOH in one cohesive interface.',
        contextSituation: 'When competing against MNTN for performance and DTC brand budgets.'
      },
      {
        id: 'mntn-lm-2',
        question: 'Ask them if their Quickframe AI video generator provides dedicated human art direction and bespoke brand guideline review for local broadcast-quality compliance.',
        whyItExposesThem: 'Quickframe produces template-heavy automated video clips that often lack broadcast polish.',
        madhiveAdvantage: 'Madhive Creative as a Service combines AI speed with expert human creative supervision.'
      }
    ],
    pricing: {
      minSpend: '$5,000 – $10,000 / month recommended media spend',
      takeRateOrMargin: 'Bundled into guaranteed CPMs ($25 – $45 CTV CPM)',
      contractModel: 'Self-serve monthly credit card or annual invoice',
      hiddenFees: 'Creative production packages if exceeding standard Quickframe quotas',
      fieldNotes: 'MNTN aggressively promoting Quickframe 2.0 with genAI video claims; sales reps should counter with our human-in-the-loop creative edge.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': false,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': 'Partial',
      'selfServeUI': true,
      'deterministicAttribution': true,
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'MNTN Quickframe 2.0 AI Video Launch: Watch client reception of automated video turnaround and pricing changes.',
    winRateVsMadhive: 82,
    headquarters: 'Austin, TX / New York, NY',
    founded: '2009 (Rebranded 2021)',
    accentColor: '#10B981',
    deckSlideNumber: 9
  },
  {
    id: 'nexxen',
    name: 'Nexxen',
    shortName: 'Nexxen',
    tier: 'Tier 1 Mega DSP',
    tagline: 'End-to-end platform encompassing DSP, SSP, ad server, and data (formerly Tremor / Amobee)',
    whoTheyAre: 'Nexxen Studio includes an integrated DSP, SSP (from legacy Tremor / Unruly), ad server, and data platform (formerly Amobee).',
    strengths: [
      'Full dual-sided solutions for both publishers and advertisers',
      'nexAI intelligence suite embedded across the DSP',
      'Strong international presence and cross-screen video heritage',
      'Proprietary ACR and TV viewership data integration'
    ],
    weaknesses: [
      'Not engineered for local broadcast and media company workflows',
      'Generic "off-the-shelf" product packages with limited white-label flexibility',
      '2-Sided Marketplace Conflict: Structural tension trying to maximize SSP yield while minimizing DSP buyer costs',
      'Complex legacy consolidation after multiple mega-mergers'
    ],
    clientsPartners: ['Kentucky Lottery', 'Empower', 'Lexus', 'FreshDirect', 'A+E Networks', 'State of Indiana'],
    channels: ['Audio', 'CTV/OTT', 'Display', 'Mobile', 'Video', 'Linear TV', 'Data platform', 'Creative Services'],
    aiTech: {
      name: 'nexAI Suite',
      description: 'AI assistant in DSP for campaign insights, optimization recommendations, audience planning, real-time yield optimization, and publisher forecasting.',
      capabilities: ['Real-time bid optimization', 'Audience reach forecasting', 'SSP yield optimization algorithms'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Purpose-Built for Local Media & White-Labeling',
          description: 'Madhive is purpose-built for local media companies and can be completely white-labeled and customized for their sales teams.'
        },
        {
          title: 'Unconflicted & Pure Buy-Side Commitment',
          description: 'We don’t sell to both the buy and sell side to arbitrage internal margins like Nexxen’s 2-sided exchange.'
        },
        {
          title: 'Turnkey Seller Tools & Workflow Integrations',
          description: 'Custom pitch builders, broadcast linear overlap modules, and automated order routing.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Setting a new standard for trust and financial accountability in digital video.'
        }
      ]
    },
    landmines: [
      {
        id: 'nex-lm-1',
        question: 'Ask them how they resolve the internal conflict of interest when their DSP automatically routes bids to their own Nexxen SSP inventory over external publishers.',
        whyItExposesThem: 'Dual-sided marketplaces face arbitrage incentives where the DSP favors owned SSP inventory.',
        madhiveAdvantage: 'Madhive operates as an unconflicted software platform with no internal inventory preference.',
        contextSituation: 'When pitching agencies seeking unbiased inventory path optimization.'
      }
    ],
    pricing: {
      minSpend: '$10,000 / month MSA commitment',
      takeRateOrMargin: '16% – 22% DSP fee + SSP take rate on internal supply',
      contractModel: 'Enterprise annual contract with revenue tiering',
      hiddenFees: 'Data onboarding fees, premium ACR segment upcharges',
      fieldNotes: 'Agency buyers note friction when negotiating custom supply paths due to Nexxen SSP bundling requirements.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': true,
      'inscapeLinearOverlap': 'Partial',
      'polkAutoIntegration': false,
      'byoInventory': true,
      'unconflictedModel': false,
      'creativeAsAService': true,
      'selfServeUI': true,
      'deterministicAttribution': true,
      'noSubscaleMinimums': false,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor nexAI DSP assistant feature releases and publisher SSP supply expansion.',
    winRateVsMadhive: 77,
    headquarters: 'New York, NY / Tel Aviv',
    founded: '2007',
    accentColor: '#3A86FF',
    deckSlideNumber: 10
  },
  {
    id: 'jamloop',
    name: 'JamLoop',
    shortName: 'JamLoop',
    tier: 'Nascent & SMB Focused',
    tagline: 'Self-service CTV platform tailored for SMB turnkey campaigns',
    whoTheyAre: 'A self-service CTV advertising platform targeted at SMBs and regional agencies seeking simple, turnkey streaming video campaigns.',
    strengths: [
      'Zero minimum spend requirement',
      'Extremely easy to use for small and midsize advertisers',
      'Turnkey setup for basic local streaming video campaigns'
    ],
    weaknesses: [
      'Low data sophistication and basic audience segmentation',
      'Severely limited ability to customize tech stack, order routing, or enterprise workflow',
      'Lacks advanced publisher integrations and broadcast data modules',
      'Small engineering footprint'
    ],
    clientsPartners: ['A Bright Idea', 'Deborah Heart & Lung Center', 'Iconica', 'Two Men and a Truck', 'Cipriani Remodeling'],
    channels: ['CTV/OTT', 'Audio'],
    aiTech: {
      name: 'JamLoop AI Bidding & Creative Studio',
      description: 'AI-powered bidding + optimization; AI-assisted creative production (Creative Studio); AI-informed audience targeting and segmentation.',
      capabilities: ['Automated budget pacing', 'Basic AI video resizing', 'Demographic audience expansion'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Made for Local, Engineered for Enterprise Scale',
          description: 'Madhive is made for local, but that makes us uniquely suited to super-serve enterprise and national campaigns with localized precision.'
        },
        {
          title: 'Advanced Performance Attribution Methodologies',
          description: 'Multiple sophisticated attribution models (foot traffic, web events, Polk auto, Inscape overlap).'
        },
        {
          title: 'Enterprise Workflow & Seller Integrations',
          description: 'Built-in pitch decks, rate management, and publisher inventory routing.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Complete invalid traffic indemnity.'
        }
      ]
    },
    landmines: [
      {
        id: 'jl-lm-1',
        question: 'Ask them how they handle granular ZIP/DMA frequency capping and broadcast CRM matching across multiple simultaneous retail franchise locations.',
        whyItExposesThem: 'JamLoop lacks enterprise device graphing and over-frequencies small household clusters.',
        madhiveAdvantage: 'Madhive provides cross-device household frequency capping with real-time bidder synchronization.',
        contextSituation: 'When competing for franchise or multi-location dealer groups.'
      }
    ],
    pricing: {
      minSpend: 'No minimum spend requirement ($500 pilot budgets accepted)',
      takeRateOrMargin: '15% – 20% embedded in flat wholesale CPMs',
      contractModel: 'Month-to-month self-serve or IO',
      hiddenFees: 'Creative studio formatting fees for non-standard aspect ratios',
      fieldNotes: 'Good entry platform for tiny SMBs, but clients migrate to Madhive once campaigns exceed $10k/month.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': true,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': false,
      'omnichannelExecution': false,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': false,
      'selfServeUI': true,
      'deterministicAttribution': false,
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor JamLoop AI Creative Studio upgrades and agency partnership growth.',
    winRateVsMadhive: 91,
    headquarters: 'San Jose, CA',
    founded: '2013',
    accentColor: '#8338EC',
    deckSlideNumber: 11
  },
  {
    id: 'stackadapt',
    name: 'StackAdapt',
    shortName: 'StackAdapt',
    tier: 'Performance CTV Challenger',
    tagline: 'AI-first omnichannel DSP with rapid self-serve onboarding & native/in-game channels',
    whoTheyAre: 'StackAdapt is an omnichannel DSP with a heavy focus on AI/ML decisioning, rapid self-service onboarding, and diverse ad formats including in-game and native.',
    strengths: [
      'Massive campaign scale (+1.5 million campaigns run in 2024)',
      'Zero minimum spend requirement for self-service accounts',
      'Ivy AI assistant for campaign setup, insights, and optimization',
      'Strong execution in native, in-game, and programmatic DOOH'
    ],
    weaknesses: [
      'Inventory quality and domain transparency concerns in programmatic long-tail',
      'Opaque platform take rates and layered data markup pricing',
      'Not tailored to local broadcast media companies or enterprise publisher sales workflows',
      'CTV bidder lacks localized household pacing controls'
    ],
    clientsPartners: ['Popeyes', 'Sanofi', 'Michael Kors', 'Innocean', 'GE', 'Ohlmann Group'],
    channels: ['Audio', 'CTV/OTT', 'Display', 'Native', 'Video', 'In Game', 'DOOH', 'Creative Services'],
    aiTech: {
      name: 'Ivy AI & Martech Suite',
      description: 'Ivy: AI assistant for insights, targeting, setup, and optimization (tailored to specific business verticals); AI-powered contextual & audience AI.',
      capabilities: ['Contextual page categorization', 'Natural language campaign builder', 'Automated vertical bidding rules'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'National Scale Automation for Local Markets',
          description: 'Madhive brings national scale automation to local markets with streamlined operations for enterprise media companies.'
        },
        {
          title: 'Maximizing Publisher Revenue & Performance',
          description: 'Designed to maximize publisher revenue while simultaneously driving verifiable advertiser performance.'
        },
        {
          title: 'Tools for Sellers & Workflow Integrations',
          description: 'Proposal generation, inventory reservation, and linear broadcast overlap tools.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Guaranteed invalid traffic filtering and clean supply paths.'
        }
      ]
    },
    landmines: [
      {
        id: 'sa-lm-1',
        question: 'Ask them to provide 100% verified domain and app-level transparency reports for all CTV bid executions and verify their exact platform take rate.',
        whyItExposesThem: 'StackAdapt bundles inventory with opaque margins and has faced criticism over long-tail CTV app quality.',
        madhiveAdvantage: 'Madhive provides 100% transparent log-level reporting and a Fraud-Free Guarantee.',
        contextSituation: 'When competing for performance agency accounts who care about brand safety.'
      }
    ],
    pricing: {
      minSpend: 'No minimum spend for self-serve accounts',
      takeRateOrMargin: '18% – 28% margin built into blended programmatic CPMs',
      contractModel: 'Pay-as-you-go self-serve or annual platform agreement',
      hiddenFees: 'Contextual AI targeting add-on fees ($0.75 – $1.50 CPM)',
      fieldNotes: 'Reps report StackAdapt winning early tests on ease of use, but losing enterprise deals once publisher workflow and Inscape overlap are presented.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': true,
      'selfServeUI': true,
      'deterministicAttribution': true,
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor StackAdapt Ivy AI vertical assistant enhancements and expansion of their enterprise CTV inventory partnerships.',
    winRateVsMadhive: 76,
    headquarters: 'Toronto, Canada',
    founded: '2014',
    accentColor: '#3B82F6',
    deckSlideNumber: 12
  },
  {
    id: 'basis',
    name: 'Basis Technologies',
    shortName: 'Basis',
    tier: 'Tier 1 Mega DSP',
    tagline: 'All-in-one omnichannel DSP, ad serving, and agency workflow automation (formerly Centro)',
    whoTheyAre: 'Formerly Centro (founded in 2001), Basis Technologies combines DSP, ad serving, and workflow automation for omnichannel advertising.',
    strengths: [
      'All-in-one platform integrating media planning, buying, operations, and billing',
      'Over 170+ API integrations connecting with agency finance and CRM software',
      'Strong regional presence and loyalty across Midwest and Southern agencies',
      'SmartBid AI bidding algorithms and AdTech Academy educational programs'
    ],
    weaknesses: [
      'Seen as a generalist legacy suite—less specialized in high-performance CTV and streaming',
      'Reporting suite claims cross-channel insights but operates as somewhat of a black box',
      'High software platform licensing costs for small and regional buyers',
      'Slow innovation cycles compared to CTV-native bidders'
    ],
    clientsPartners: ['Davis Elen', 'Nue', 'Dalton', '108 Agency', 'PCPL', 'CMR Ignite'],
    channels: ['Audio', 'CTV/OTT', 'Display', 'DOOH', 'Mobile', 'Native', 'Video', 'Retargeting', 'AdTech Academy'],
    aiTech: {
      name: 'SmartBid & Basis AI',
      description: 'SmartBid learns KPIs and optimizes programmatic bidding; integrated AI suite across media planning, targeting, and performance.',
      capabilities: ['Algorithmic bid valuation', 'Automated financial reconciliation', 'Cross-channel budget rebalancing'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Full-Stack Solution Engineered for CTV',
          description: 'Madhive’s full-stack planning, activation, and measurement platform supports local + national buying with a market-leading CTV core.'
        },
        {
          title: 'Unparalleled Pricing & Direct Partnership Transparency',
          description: 'Direct publisher partnerships, transparent bidder clearing rates, and the Fraud-Free Guarantee.'
        },
        {
          title: 'Specialized Local Attribution Suite',
          description: 'Granular local attribution (foot traffic, Inscape TV overlap, Polk automotive).'
        },
        {
          title: 'Tools for Media Sellers',
          description: 'Purpose-built for enterprise broadcaster and media sales reps.'
        }
      ]
    },
    landmines: [
      {
        id: 'bas-lm-1',
        question: 'Ask them what percentage of their annual R&D investment is dedicated to modern CTV bidder technology versus maintaining legacy agency media-billing and invoice software.',
        whyItExposesThem: 'Basis is bogged down maintaining complex ERP and billing tools, causing their CTV tech to lag.',
        madhiveAdvantage: 'Madhive is 100% focused on modern Connected TV and high-velocity local programmatic advertising.',
        contextSituation: 'When competing against Basis in mid-market independent agency pitches.'
      }
    ],
    pricing: {
      minSpend: '$10,000 / month platform minimum or annual SaaS license fee',
      takeRateOrMargin: '14% – 18% media fee + SaaS platform user seat licenses',
      contractModel: 'Multi-year enterprise platform contract',
      hiddenFees: 'Software onboarding fees, ad server impression fees, API connector fees',
      fieldNotes: 'Agencies praise Basis for invoice reconciliation, but complain about CTV delivery pacing in tight DMAs.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': 'Partial',
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': true,
      'unconflictedModel': true,
      'creativeAsAService': false,
      'selfServeUI': true,
      'deterministicAttribution': 'Partial',
      'noSubscaleMinimums': false,
      'whiteLabelPortal': 'Partial'
    },
    watchNotes2026: 'Monitor Basis SmartBid algorithm updates and new agency ERP workflow integrations.',
    winRateVsMadhive: 80,
    headquarters: 'Chicago, IL',
    founded: '2001',
    accentColor: '#1E3A8A',
    deckSlideNumber: 13
  },
  {
    id: 'universalads',
    name: 'Universal Ads (FreeWheel)',
    shortName: 'Universal Ads',
    tier: 'Nascent & SMB Focused',
    tagline: 'Brand-safe premium publisher access platform powered by Comcast / FreeWheel',
    whoTheyAre: 'A single platform with direct access to major broadcast and streaming publishers (brand-safe inventory), powered by Comcast’s FreeWheel technology.',
    strengths: [
      'Direct access to Tier 1 publisher inventory (Fox, Roku, Paramount, TelevisaUnivision, Scripps, A+E)',
      'High brand safety and direct supply paths for national brand awareness',
      'Partnerships with top media conglomerates and talent networks'
    ],
    weaknesses: [
      'Not engineered for local advertisers or granular DMA targeting',
      'Strictly self-serve and lacks managed optimization services',
      'Not built for performance attribution—lacks closed-loop ROI tools',
      'Not a full omnichannel DSP—inflexible 3rd-party data integrations'
    ],
    clientsPartners: ['A+E Networks', 'Fox', 'Scripps', 'Roku', 'Paramount', 'TelevisaUnivision'],
    channels: ['CTV'],
    aiTech: {
      name: 'AI Video Generator',
      description: 'AI-powered video generator directly integrated in the platform for quick asset generation.',
      capabilities: ['Automated text-to-video creative rendering', 'Format resizing for CTV'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Full-Stack Platform for Planning, Activation & Measurement',
          description: 'Madhive offers complete planning, activation, and closed-loop measurement rather than just an inventory checkout portal.'
        },
        {
          title: 'Robust Menu of Premium Inventory & Local Data',
          description: 'Access to top-tier inventory combined with specialized local data partners such as Polk Auto and Inscape.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Setting a new standard for transparency and trust in digital streaming.'
        },
        {
          title: 'Integrated Seller Workflow Tools',
          description: 'Complete seller tooling for enterprise media sales teams.'
        }
      ]
    },
    landmines: [
      {
        id: 'ua-lm-1',
        question: 'Ask them if you can activate your own 1st-party CRM data segments and local foot-traffic attribution without paying massive custom data onboarding surcharges.',
        whyItExposesThem: 'Universal Ads is rigid and restricted to predefined publisher packages with limited data flexibility.',
        madhiveAdvantage: 'Madhive lets clients bring their own data and inventory with transparent execution.',
        contextSituation: 'When advertisers want direct FreeWheel publisher access.'
      }
    ],
    pricing: {
      minSpend: '$5,000 / month minimum media budget',
      takeRateOrMargin: 'Fixed premium CPM pricing ($28 – $48 CTV CPM)',
      contractModel: 'Campaign IO or self-serve portal',
      hiddenFees: 'High minimum flight fees; custom creative vetting fees',
      fieldNotes: 'Buyers find inventory high quality but complain about lack of optimization levers and local targeting depth.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': false,
      'omnichannelExecution': false,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': false,
      'selfServeUI': true,
      'deterministicAttribution': false,
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor FreeWheel / Universal Ads expansion into local DMA packaging and self-serve AI features.',
    winRateVsMadhive: 87,
    headquarters: 'New York, NY (Comcast)',
    founded: '2023',
    accentColor: '#475569',
    deckSlideNumber: 14
  },
  {
    id: 'locality',
    name: 'Locality',
    shortName: 'Locality',
    tier: 'Local & Broadcast Competitor',
    tagline: 'Local streaming and broadcast inventory powerhouse formed by Cox + Gamut merger',
    whoTheyAre: 'Created from the 2023 merger of Cox Reps and Gamut, providing localized streaming and broadcast inventory to agencies and local advertisers.',
    strengths: [
      'White-glove managed service and deeply entrenched local market sales relationships',
      'Strong local broadcast TV heritage and station owner connections',
      'Access to broadcast and streaming packages under Reach+ and LocalX brands'
    ],
    weaknesses: [
      'Black box inventory transparency—routes programmatic buying through Ribeye and other third parties',
      'Inventory often constrained to FreeWheel supply relationships',
      '"Faux UI" with manual backend fulfillment: looks like an automated platform but relies on human ops coordinators',
      'Higher media markups due to multiple layered intermediaries'
    ],
    clientsPartners: ['Moroch', 'Human', 'Ribeye', 'Warner Bros. Discovery'],
    channels: ['CTV', 'Linear', 'Political', 'Reach+', 'LocalX'],
    aiTech: {
      name: 'LocalX AI Engine',
      description: 'The LocalX platform includes AI features such as Advanced Audience engine, optimization, and analytics built into the platform.',
      capabilities: ['Audience segment matching', 'Local broadcast-to-CTV allocation modeling'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Full-Stack Platform for Planning, Activation & Measurement',
          description: 'True end-to-end automated software platform, not a manual brokerage operating behind a faux dashboard.'
        },
        {
          title: 'Massive Scale & Bidder Efficiency',
          description: 'Madhive’s massive scale and best-in-class bidder deliver price efficiencies unavailable to subscale operators.'
        },
        {
          title: 'Maverick AI Innovation',
          description: 'Proprietary real-time AI algorithms that drive measurable performance for local media customers.'
        },
        {
          title: 'Enterprise Tools for Sellers',
          description: 'Comprehensive pitch-to-pay workflow tools built for media companies.'
        }
      ]
    },
    landmines: [
      {
        id: 'loc-lm-1',
        question: 'Ask them how much of their backend campaign setup and pacing is truly automated in software versus handled manually by operations coordinators behind a "Faux UI".',
        whyItExposesThem: 'Locality markets an automated interface but manually routes campaign adjustments behind the scenes.',
        madhiveAdvantage: 'Madhive is 100% automated software with instant real-time bidstream execution and zero human latency.',
        contextSituation: 'When pitching local broadcast stations and regional agencies weighing Locality.'
      },
      {
        id: 'loc-lm-2',
        question: 'Ask them if they can provide verifiable proof that their streaming inventory is not being sourced through third-party DSP middlemen like Ribeye with added markups.',
        whyItExposesThem: 'Locality frequently uses Ribeye and other intermediaries to fulfill CTV commitments.',
        madhiveAdvantage: 'Madhive connects directly to top SSPs and publishers with complete supply-path transparency.'
      }
    ],
    pricing: {
      minSpend: '$5,000 / month managed flight minimum',
      takeRateOrMargin: '25% – 35% margin baked into bundled linear/CTV rate cards',
      contractModel: 'Campaign IO via traditional broadcast rep model',
      hiddenFees: 'High CPM premiums on political inventory; custom geo-target surcharges',
      fieldNotes: 'Critical competitive battleground in local broadcast. Reps should consistently highlight our authentic automation vs their faux UI.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': true,
      'pitchToPayWorkflow': 'Partial',
      'maverickAiBidder': false,
      'omnichannelExecution': 'Partial',
      'inscapeLinearOverlap': 'Partial',
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': false,
      'selfServeUI': false,
      'deterministicAttribution': 'Partial',
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor Locality LocalX software updates and Ribeye partnership integration changes.',
    winRateVsMadhive: 85,
    headquarters: 'New York, NY / Atlanta, GA',
    founded: '2023 (Merger)',
    accentColor: '#F59E0B',
    deckSlideNumber: 15
  },
  {
    id: 'tvscientific',
    name: 'tvScientific',
    shortName: 'tvScientific',
    tier: 'Performance CTV Challenger',
    tagline: 'Performance-focused CTV advertising platform with Guaranteed Outcomes model',
    whoTheyAre: 'A performance-focused CTV advertising platform with a self-serve UI. They pioneered "Guaranteed Outcomes" performance pricing for TV advertising.',
    strengths: [
      'Deterministic attribution model connecting CTV impressions to digital conversion events',
      'AI optimization engine purpose-built to drive performance outcomes',
      'Guaranteed Outcomes commercial program reducing risk for direct-response advertisers',
      'Backed by major strategic investors (NBCUniversal, Hearst, Roku)'
    ],
    weaknesses: [
      'Strictly focused on Connected TV—no omnichannel solution for audio, display, or DOOH',
      'Less direct publisher supply relationships compared to enterprise DSPs',
      'Less specialized in local broadcast and regional media company workflows'
    ],
    clientsPartners: ['NBCUniversal', 'Roku', 'Hearst', 'Adjust', 'Rare Beauty', 'Crocs'],
    channels: ['CTV'],
    aiTech: {
      name: 'tvScientific AI & Guaranteed Outcomes Engine',
      description: 'Central AI tech in the platform for real-time bid optimization and household-level decisions; powers the Guaranteed Outcomes performance program.',
      capabilities: ['Deterministic household conversion modeling', 'Automated performance bidding', 'Outcome probability scoring'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Full-Stack Platform for Planning, Activation & Measurement',
          description: 'Madhive offers complete enterprise workflow and omnichannel reach beyond single-channel CTV.'
        },
        {
          title: 'Maverick Audiences & Maverick Outcomes',
          description: 'Our proprietary Maverick Audiences and Maverick Outcomes products are superior performance solutions tailored for local media.'
        },
        {
          title: 'Massive Scale & Bidder Efficiency',
          description: 'Massive bidder scale brings price efficiencies unavailable to subscale single-channel operators.'
        },
        {
          title: 'Enterprise Tools for Media Sellers',
          description: 'Turnkey pitch decks, margin management, and proposal automation.'
        }
      ]
    },
    landmines: [
      {
        id: 'tvs-lm-1',
        question: 'Ask them how their deterministic model accounts for multi-touch attribution when a consumer sees a CTV ad but converts after clicking a local mobile search ad or visiting a physical store.',
        whyItExposesThem: 'tvScientific takes last-touch or primary credit for conversions without measuring cross-channel leakage.',
        madhiveAdvantage: 'Madhive provides omnichannel multi-touch attribution and physical foot-traffic lift.',
        contextSituation: 'When competing for performance DTC and growth marketing accounts.'
      }
    ],
    pricing: {
      minSpend: '$5,000 – $10,000 / month or cost-per-outcome (CPA/ROAS) contracts',
      takeRateOrMargin: 'Performance fee model or 20% – 25% media take rate',
      contractModel: 'Guaranteed outcome agreements or self-serve SaaS',
      hiddenFees: 'Outcome reconciliation fees; pixel verification charges',
      fieldNotes: 'Pitching Maverick Outcomes directly head-to-head neutralizes tvScientific’s primary sales differentiator.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': false,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': false,
      'selfServeUI': true,
      'deterministicAttribution': true,
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor expansion of tvScientific Guaranteed Outcomes guarantees and strategic partnerships with NBCU/Hearst.',
    winRateVsMadhive: 84,
    headquarters: 'Pasadena, CA',
    founded: '2020',
    accentColor: '#06D6A0',
    deckSlideNumber: 16
  },
  {
    id: 'vibe',
    name: 'Vibe',
    shortName: 'Vibe',
    tier: 'Nascent & SMB Focused',
    tagline: 'Self-serve CTV/OTT platform for SMBs and first-time TV advertisers with $50 entry',
    whoTheyAre: 'A self-serve CTV/OTT advertising platform positioned for small businesses and first-time television advertisers with ultra-low budget barriers.',
    strengths: [
      'Lowest barrier to entry in the industry (campaigns start from $50)',
      'Intuitive self-serve UI optimized for quick campaign launches',
      'Vibe Studio generative AI video creation tool',
      'AI-powered bidder (Vibe IQ2) positioned for real-time ROI optimization'
    ],
    weaknesses: [
      'Built on top of Beeswax (FreeWheel) and fragmented external systems',
      'Lacks Private Marketplace (PMP) deal IDs and seat-level bidding controls',
      'Subscale infrastructure not engineered for enterprise media organizations',
      'Limited custom attribution and no linear TV broadcast integration'
    ],
    clientsPartners: ['Blink Fitness', 'SID', 'Hyundai', 'Adjust', 'Klaviyo', 'Funnel.io'],
    channels: ['CTV'],
    aiTech: {
      name: 'Vibe Studio & Vibe IQ2',
      description: 'Vibe Studio generates AI video creative; Vibe AI assistant guides planning and campaign execution; Vibe IQ2 optimizes delivery and pacing in real time.',
      capabilities: ['Text-to-video AI creative generation', 'Automated channel allocation', 'Real-time bidding optimization'],
      currentMarketStatus: 'In Market'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Full-Stack Platform for Planning, Activation & Measurement',
          description: 'Madhive provides enterprise-grade infrastructure with full seat control rather than a simplified reseller frontend.'
        },
        {
          title: 'Massive Scale & Bidder Efficiency',
          description: 'Massive scale and best-in-class bidder bring clearing efficiencies unavailable to subscale platforms running on Beeswax.'
        },
        {
          title: 'Fraud-Free Guarantee',
          description: 'Enterprise financial indemnity and protection against invalid streaming traffic.'
        },
        {
          title: 'Multi-Methodology Attribution for Performance Advertisers',
          description: 'Comprehensive attribution suite with deep local data integrations.'
        }
      ]
    },
    landmines: [
      {
        id: 'vb-lm-1',
        question: 'Ask them if your team can execute custom Private Marketplace (PMP) deals and seat-level bidding rules, or if you are locked into their shared Beeswax instance.',
        whyItExposesThem: 'Vibe is a UI wrapper on top of Beeswax and cannot provide true enterprise seat-level DSP controls.',
        madhiveAdvantage: 'Madhive owns our complete proprietary bidder with infinite custom PMP routing and deal ID rules.',
        contextSituation: 'When SMB agencies outgrow Vibe and need enterprise PMP control.'
      }
    ],
    pricing: {
      minSpend: '$50 minimum campaign budget (No monthly contract)',
      takeRateOrMargin: '20% – 30% margin built into dynamic CPMs ($18 – $35 CPM)',
      contractModel: 'Credit card self-serve / pay-as-you-go',
      hiddenFees: 'Vibe Studio AI video credit packs; premium audience surcharges',
      fieldNotes: 'Vibe is winning entry-level SMBs with self-serve ease; Madhive wins when those advertisers scale and need enterprise local controls.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': false,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': false,
      'unconflictedModel': true,
      'creativeAsAService': 'Partial',
      'selfServeUI': true,
      'deterministicAttribution': 'Partial',
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor Vibe Studio AI video creation capabilities and international expansion into EU/LATAM.',
    winRateVsMadhive: 89,
    headquarters: 'Chicago, IL / Paris, France',
    founded: '2022',
    accentColor: '#EC4899',
    deckSlideNumber: 17
  },
  {
    id: 'magnite',
    name: 'Magnite (streamr.ai)',
    shortName: 'Magnite',
    tier: 'Tier 1 Mega DSP',
    tagline: 'World’s largest independent SSP moving into SMB self-serve CTV via streamr.ai acquisition',
    whoTheyAre: 'An SSP formed in 2020 by the merger of Rubicon Project and Telaria (formerly Tremor Video). Magnite acquired streamr.ai in 2025 to launch self-serve CTV campaigns for SMBs.',
    strengths: [
      'Massive global publisher supply footprint and direct SSP relationships',
      'Strong historical foothold and trust across media agencies',
      'streamr.ai GenAI tools lowering the barrier to entry for SMB CTV creative and setup',
      'ClearLine direct inventory activation platform'
    ],
    weaknesses: [
      'Positioning of the streamr.ai acquisition leads heavily with automated asset creation rather than deep buy-side DSP bidding controls',
      'SSP attempting to operate as a DSP creates channel friction and perceived conflict with agency trading desks',
      'Lacks dedicated local broadcast pitch-to-pay seller tools',
      'Does not provide a complete Fraud-Free Guarantee on buy-side media'
    ],
    clientsPartners: ['Publicis Groupe', 'Pluto TV', 'Netflix', 'OMG (Omnicom)', 'Warner Bros. Discovery', 'Yahoo!'],
    channels: ['CTV/OTT', 'Video', 'Display', 'Native', 'Audio', 'DOOH'],
    aiTech: {
      name: 'streamr.ai GenAI Tools & ClearLine AI',
      description: 'streamr.ai GenAI tools provide automated CTV ad creative production and simplified campaign setup. AI assistance is integrated into ClearLine for inventory curation.',
      capabilities: ['AI video generation from web URLs', 'Supply-path optimization curation', 'Automated campaign pacing'],
      currentMarketStatus: 'In Market (Acquired 2025)'
    },
    howWeWin: {
      corePillars: [
        {
          title: 'Full-Stack Platform for Planning, Activation & Measurement',
          description: 'Madhive is an end-to-end DSP built from the ground up for buy-side media performance.'
        },
        {
          title: 'Creative as a Service (Human Team + AI)',
          description: 'Madhive offers Creative as a Service with an expert human creative team, not just automated bot video templates.'
        },
        {
          title: 'Massive Scale & Best-in-Class Bidder',
          description: 'Proprietary bidder price efficiencies that deliver lower effective CPMs for buyers.'
        },
        {
          title: 'Maverick AI Innovation',
          description: 'Leading the industry on key algorithmic innovations such as Maverick AI for local media companies.'
        }
      ]
    },
    landmines: [
      {
        id: 'mag-lm-1',
        question: 'Ask them why a sell-side SSP is building self-serve DSP tools and whether their platform will prioritize maximizing publisher supply yield over optimizing your buy-side campaign clearing cost.',
        whyItExposesThem: 'Magnite is fundamentally an SSP whose business model depends on maximizing publisher revenue.',
        madhiveAdvantage: 'Madhive is dedicated to buy-side efficiency and maximizing our clients’ media ROI.',
        contextSituation: 'When agencies evaluate Magnite ClearLine or streamr.ai.'
      }
    ],
    pricing: {
      minSpend: '$5,000 / month for self-serve streamr.ai; enterprise deals custom',
      takeRateOrMargin: '12% – 18% tech fee + SSP publisher take rate',
      contractModel: 'Platform agreement or self-serve subscription',
      hiddenFees: 'Creative rendering compute fees; custom deal curation fees',
      fieldNotes: 'Agencies questioning Magnite’s dual role as both the supply SSP and the buy-side self-serve interface.'
    },
    featureParity: {
      'fraudFreeGuarantee': false,
      'localFirstArchitecture': false,
      'pitchToPayWorkflow': false,
      'maverickAiBidder': 'Partial',
      'omnichannelExecution': true,
      'inscapeLinearOverlap': false,
      'polkAutoIntegration': false,
      'byoInventory': true,
      'unconflictedModel': false,
      'creativeAsAService': 'Partial',
      'selfServeUI': true,
      'deterministicAttribution': 'Partial',
      'noSubscaleMinimums': true,
      'whiteLabelPortal': false
    },
    watchNotes2026: 'Monitor streamr.ai adoption among SMB agencies and ClearLine buy-side market traction.',
    winRateVsMadhive: 80,
    headquarters: 'Los Angeles, NY',
    founded: '2020 (Rubicon + Telaria)',
    accentColor: '#2563EB',
    deckSlideNumber: 18
  }
];
