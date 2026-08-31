export interface LandmineDetailedItem {
  id: string;
  competitorId: string;
  competitorName: string;
  category: 'Platform Architecture' | 'Channel Conflict' | 'Pricing & Minimums' | 'Attribution & Measurement' | 'AI & Automation' | 'Creative Quality';
  situation: string;
  discoveryQuestion: string;
  whyItWorks: string;
  expectedCompetitorResponse: string;
  madhiveCounterPunch: string;
  deckSlideRef: number;
  tags: string[];
}

export const LANDMINE_LIBRARY: LandmineDetailedItem[] = [
  {
    id: 'lm-loc-1',
    competitorId: 'locality',
    competitorName: 'Locality (Cox + Gamut)',
    category: 'Platform Architecture',
    situation: 'When prospect believes Locality is an automated digital software platform.',
    discoveryQuestion: 'Ask them: "How much of your backend campaign setup and daypart pacing is executed autonomously in software versus routed through manual ops coordinators behind a Faux UI?"',
    whyItWorks: 'Locality operates as a human brokerage with manual ticket queues rather than true real-time programmatic software.',
    expectedCompetitorResponse: '"We provide white-glove service with high-touch campaign oversight."',
    madhiveCounterPunch: '"White-glove shouldn’t mean 48-hour flight adjustment delays. Madhive gives you instantaneous programmatic controls with automated AI safeguards."',
    deckSlideRef: 15,
    tags: ['Faux UI', 'Manual Ops', 'Broadcaster Workflow']
  },
  {
    id: 'lm-sim-1',
    competitorId: 'simplifi',
    competitorName: 'Simpli.fi',
    category: 'Channel Conflict',
    situation: 'When an agency or reseller is considering renewing or signing with Simpli.fi.',
    discoveryQuestion: 'Ask them: "Will Simpli.fi provide a legally binding guarantee in your contract that their direct enterprise sales reps will never solicit or pitch your local advertiser accounts?"',
    whyItWorks: 'Simpli.fi has active enterprise sales teams that routinely contact local advertisers directly, causing severe channel conflict for their agency partners.',
    expectedCompetitorResponse: '"Our direct team only handles national non-competing accounts."',
    madhiveCounterPunch: '"Field reports consistently show Simpli.fi reps pitching regional auto and medical groups. Madhive is 100% unconflicted: we will never pitch your advertisers."',
    deckSlideRef: 8,
    tags: ['Channel Conflict', 'Agency Protection', 'Direct Sales']
  },
  {
    id: 'lm-ttd-1',
    competitorId: 'ttd',
    competitorName: 'The Trade Desk',
    category: 'Pricing & Minimums',
    situation: 'When an agency feels pressure to move all local CTV spending through The Trade Desk.',
    discoveryQuestion: 'Ask them: "How many separate line items does your trading desk have to build to manage a 12-DMA campaign with local budget pacing, and how do you profitably serve accounts spending under $15k/month?"',
    whyItWorks: 'TTD’s architecture requires dozens of manual line items for localized buys and carries high operational overhead unsuitable for regional SMBs.',
    expectedCompetitorResponse: '"Kokai optimizes across all dimensions algorithmically."',
    madhiveCounterPunch: '"Kokai was built for global brands with $100k+ budgets. Madhive manages multi-DMA campaigns in 3x fewer line items with native $5k campaign profitability."',
    deckSlideRef: 2,
    tags: ['3x Fewer Line Items', 'Kokai Complexity', '$5k Minimums']
  },
  {
    id: 'lm-amz-1',
    competitorId: 'amazon',
    competitorName: 'Amazon DSP',
    category: 'Channel Conflict',
    situation: 'When client is enamored with Prime Video and Amazon shopper data.',
    discoveryQuestion: 'Ask them: "How does Amazon’s closed-loop retail data measure real-world physical showroom visits for brick-and-mortar car dealers or healthcare patients who don’t buy on Amazon.com?"',
    whyItWorks: 'Amazon DSP is heavily optimized for retail CPG brands on Amazon.com and has steep data markups on non-endemic local advertisers.',
    expectedCompetitorResponse: '"We have 3P audience marketplaces for non-retail verticals."',
    madhiveCounterPunch: '"3P data on Amazon adds $2-$4 CPM surcharges. Madhive provides built-in Polk Auto registration match-back, Inscape TV overlap, and foot-traffic lift at zero surcharge."',
    deckSlideRef: 3,
    tags: ['Retail Lock-in', 'Data Markups', 'Local Auto']
  },
  {
    id: 'lm-mntn-1',
    competitorId: 'mntn',
    competitorName: 'MNTN',
    category: 'Platform Architecture',
    situation: 'When a DTC marketer highlights MNTN’s QuickFrame creative and Ryan Reynolds brand halo.',
    discoveryQuestion: 'Ask them: "Once a prospect sees your CTV ad, how does MNTN retarget that household across mobile, streaming audio, and digital billboards without forcing you to buy a second DSP?"',
    whyItWorks: 'MNTN is strictly a CTV silo and cannot execute cross-channel retargeting across audio, display, or DOOH.',
    expectedCompetitorResponse: '"CTV is the highest impact screen, so you don’t need display retargeting."',
    madhiveCounterPunch: '"Research shows omnichannel retargeting lifts conversion rates by 42%. Madhive coordinates CTV impressions with synchronized mobile and audio follow-ups in one interface."',
    deckSlideRef: 9,
    tags: ['CTV Silo', 'Omnichannel Retargeting', 'QuickFrame']
  },
  {
    id: 'lm-gt-1',
    competitorId: 'groundtruth',
    competitorName: 'GroundTruth',
    category: 'Attribution & Measurement',
    situation: 'When GroundTruth pitches their Blueprint location and foot-traffic data for CTV.',
    discoveryQuestion: 'Ask them: "What percentage of your location pings come from SDK mobile apps versus probabilistic bidstream coordinates, and how does your model verify living-room CTV household matching?"',
    whyItWorks: 'GroundTruth’s CTV offering is bolted onto mobile location data, which suffers from low bidstream accuracy and weak household graph matching.',
    expectedCompetitorResponse: '"Blueprint filters out fraudulent location pings with patented mapping algorithms."',
    madhiveCounterPunch: '"Filtering noisy mobile data is not the same as native CTV graphing. Madhive uses a CTV-first household device graph and provides a 100% Fraud-Free Guarantee."',
    deckSlideRef: 4,
    tags: ['Foot Traffic', 'Mobile vs CTV', 'Blueprint']
  },
  {
    id: 'lm-dr-1',
    competitorId: 'digitalremedy',
    competitorName: 'Digital Remedy / Compulse',
    category: 'Platform Architecture',
    situation: 'When competing against post-merger Digital Remedy / Compulse 360.',
    discoveryQuestion: 'Ask them: "How many separate legacy Compulse vs. Digital Remedy consoles and logins will your team need to pull reconciled campaign pacing and linear TV overlap reports?"',
    whyItWorks: 'The 2025 merger created a fragmented mixed tech stack with post-merger billing discrepancies and client churn.',
    expectedCompetitorResponse: '"Our unified platform is being rolled out across all accounts."',
    madhiveCounterPunch: '"Madhive is a single, battle-tested proprietary operating system with out-of-the-box Inscape TV overlap and zero tech-stack debt."',
    deckSlideRef: 7,
    tags: ['Merger Friction', 'Compulse 360', 'Inscape Overlap']
  },
  {
    id: 'lm-rib-1',
    competitorId: 'ribeye',
    competitorName: 'Ribeye',
    category: 'Platform Architecture',
    situation: 'When prospect evaluates Ribeye as a nimble low-cost DSP.',
    discoveryQuestion: 'Ask them: "Who actually owns and maintains your core bidder codebase, and what is your contractual financial uptime SLA during high-concurrency political election cycles?"',
    whyItWorks: 'Ribeye is a nascent startup (founded 2023) licensing third-party bidder tech with a small engineering team.',
    expectedCompetitorResponse: '"We partner with leading cloud infrastructure providers."',
    madhiveCounterPunch: '"Subscale platforms can experience bidder throttling when broadcast election spend spikes. Madhive processes billions of daily bid requests with enterprise-grade reliability."',
    deckSlideRef: 5,
    tags: ['Nascent Tech', 'Political Spikes', 'Proprietary Bidder']
  },
  {
    id: 'lm-tvs-1',
    competitorId: 'tvscientific',
    competitorName: 'tvScientific',
    category: 'Attribution & Measurement',
    situation: 'When prospect is interested in tvScientific’s Guaranteed Outcomes performance model.',
    discoveryQuestion: 'Ask them: "How does your deterministic attribution model handle multi-touch deduplication when a customer saw a CTV ad but converted via a direct Google search or local store visit?"',
    whyItWorks: 'tvScientific’s model takes primary credit for conversions without measuring true multi-touch incrementality or omnichannel interaction.',
    expectedCompetitorResponse: '"Our AI attributes conversions deterministically at the household level."',
    madhiveCounterPunch: '"Taking 100% credit for organic brand searches inflates ROAS. Madhive’s Maverick Outcomes provides verified incrementality testing and multi-touch transparency."',
    deckSlideRef: 16,
    tags: ['Guaranteed Outcomes', 'Attribution Cannibalization', 'Maverick Outcomes']
  },
  {
    id: 'lm-mag-1',
    competitorId: 'magnite',
    competitorName: 'Magnite (streamr.ai)',
    category: 'Channel Conflict',
    situation: 'When an agency considers buying through Magnite ClearLine or streamr.ai.',
    discoveryQuestion: 'Ask them: "As an SSP representing publisher supply, how does your platform prevent structural arbitrage conflict between maximizing publisher yields and minimizing buy-side clearing CPMs?"',
    whyItWorks: 'Magnite is fundamentally a sell-side SSP whose core revenue comes from maximizing publisher yields, creating conflict when acting as a buy-side DSP.',
    expectedCompetitorResponse: '"ClearLine eliminates intermediary fees to benefit both sides."',
    madhiveCounterPunch: '"An SSP cannot serve two masters. Madhive is 100% buy-side committed to securing the lowest clearing prices for our media partners."',
    deckSlideRef: 18,
    tags: ['SSP vs DSP Conflict', 'Supply Arbitrage', 'streamr.ai']
  }
];
