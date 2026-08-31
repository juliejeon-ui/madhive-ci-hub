import { VerticalThreatItem, VerticalSectorSummary } from '../types';

export const VERTICAL_SECTOR_SUMMARIES: VerticalSectorSummary[] = [
  {
    vertical: 'Political',
    threatLevel: 'CRITICAL',
    strategicContext: '2026 Midterms & Gubernatorial cycles demand hyper-local precinct targeting, fast turnaround creative approvals, and zero-latency voter file match rates. Generic DSPs are rapidly spinning up dedicated political desks.',
    pdfExploitationSummary: 'Competitors like StackAdapt, Basis, and Simpli.fi are attempting to bypass their lack of direct local broadcast relationships by white-labeling TargetSmart/L2 voter graphs and automated disclaimers.',
    localDnaMoatSummary: 'Madhive delivers 15-minute speed-to-air, sub-DMA / congressional district geo-fencing, zero IVT waste on high-dollar PAC spending, and seamless integration into local broadcaster linear political avails.',
    keyStats: [
      { label: 'Cycle Velocity', value: '<15 Min Live' },
      { label: 'Voter Graph Match', value: '94.8% L2/TargetSmart' },
      { label: 'Fraud Shield', value: '100% Indemnity' }
    ],
    primaryCompetitors: ['StackAdapt', 'Basis Technologies', 'Simpli.fi', 'Locality', 'The Trade Desk']
  },
  {
    vertical: 'Franchise / Multi-Location',
    threatLevel: 'HIGH',
    strategicContext: 'Multi-unit QSRs, fitness chains, and franchise dealer networks require centralized brand asset controls paired with decentralized local budget allocations and store-level drive-time radius targeting.',
    pdfExploitationSummary: 'Simpli.fi, GroundTruth, and Adcellerant are marketing self-serve multi-location dashboards to paper over their legacy non-CTV native bidder roots and high multi-line operational overhead.',
    localDnaMoatSummary: 'Madhive collapses 500+ franchise locations into a single unified order line with automated dynamic radius pacing, localized creative swapping, and multi-entity co-op invoice reconciliation.',
    keyStats: [
      { label: 'Line Item Ratio', value: '3x Fewer Setup' },
      { label: 'Min Spend Barrier', value: '$5k Accessible' },
      { label: 'Store Footfall Lift', value: 'Verified ACR' }
    ],
    primaryCompetitors: ['Simpli.fi', 'Adcellerant', 'GroundTruth', 'Vibe', 'JamLoop']
  },
  {
    vertical: 'Automotive',
    threatLevel: 'CRITICAL',
    strategicContext: 'Tier 2 Regional Dealer Associations and Tier 3 Local Dealerships demand verified S&P Global (Polk) auto buyer segments, VIN-level inventory triggers, and linear TV deduplication against local sports/news.',
    pdfExploitationSummary: 'The Trade Desk (Kokai Auto Suite) and Amazon DSP are attempting to capture Tier 3 dealership spend through Polk data partnerships, yet still suffer from $20k+ minimums and complex multi-line configurations.',
    localDnaMoatSummary: 'Madhive holds exclusive Inscape linear ACR integration to prove incremental CTV reach over local broadcast auto spots, paired with turnkey Polk audience activation at accessible $5k dealership minimums.',
    keyStats: [
      { label: 'Linear ACR Data', value: 'Inscape Native' },
      { label: 'Polk Dealership Min', value: 'Zero Surcharge' },
      { label: 'Tier 3 Win Rate', value: '82.4%' }
    ],
    primaryCompetitors: ['The Trade Desk', 'Amazon DSP', 'GroundTruth', 'Locality', 'Nexxen']
  },
  {
    vertical: 'Retail Media',
    threatLevel: 'HIGH',
    strategicContext: 'Regional retail chains, grocery co-ops, and local merchants seek closed-loop SKU-level attribution and store foot-traffic measurement without enterprise $50k/mo retail media network commitments.',
    pdfExploitationSummary: 'Mega networks (Amazon DSP, Walmart Luminate, Instacart) lock local retailers into closed ecosystems, while Vibe and tvScientific claim simplified retail CTV but lack local linear cross-screen attribution.',
    localDnaMoatSummary: 'Madhive connects store-level point-of-sale receipt data with localized CTV delivery, empowering independent regional retailers to operate their own unconflicted retail media networks.',
    keyStats: [
      { label: 'SKU Attribution', value: 'Closed-Loop POS' },
      { label: 'Ecosystem Independence', value: '100% Unconflicted' },
      { label: 'Local Store Radius', value: 'Drive-Time Geofence' }
    ],
    primaryCompetitors: ['Amazon DSP', 'Vibe', 'tvScientific', 'Simpli.fi', 'GroundTruth']
  }
];

export const VERTICAL_THREAT_TABLE: VerticalThreatItem[] = [
  // POLITICAL
  {
    id: 'vt-pol-1',
    vertical: 'Political',
    competitorId: 'stackadapt',
    competitorName: 'StackAdapt',
    newCapability: 'Launched dedicated "Political Action Desk" with turnkey L2 & TargetSmart voter file sync, auto-disclaimer generator, and district-level geo-fences.',
    pdfWeaknessExploited: 'Attempts to bridge their lack of native broadcast relationships and high custom workflow costs by offering self-serve political voter files.',
    theThreat: 'Presents StackAdapt as an agile political challenger to agencies managing down-ballot candidates and PAC mid-term digital budgets.',
    madhiveCounterMove: 'StackAdapt’s political tool is a software bolt-on with third-party SSP markups. Madhive offers direct local broadcaster integrations, 15-minute emergency creative turnaround, and 100% financial fraud indemnity that political campaigns cannot risk foregoing.',
    tag: 'CRITICAL',
    keywords: ['Midterms', 'Candidate', 'Political', 'L2 / TargetSmart', 'Speed-to-Air', 'Voter File'],
    localDnaMoat: 'Sub-DMA Congressional District Geofencing & 15-Min Speed-to-Air with Broadcaster Avails',
    deckSlideRef: 11,
    dateIdentified: '2026-08-18',
    repTalkTrackSnippet: '"When a candidate needs a rapid-response ad live in 15 minutes before the 6 PM local debate, StackAdapt’s multi-layered DSP routing introduces fatal latency. Madhive’s native local broadcaster pipeline pushes certified political creative live across precise voter precincts in minutes with zero IVT waste."'
  },
  {
    id: 'vt-pol-2',
    vertical: 'Political',
    competitorId: 'basis',
    competitorName: 'Basis Technologies',
    newCapability: 'Integrated political media planning module with automated FEC filing compliance checks and state-wide voter targeting presets.',
    pdfWeaknessExploited: 'Attempts to mask their legacy desktop/display DSP architecture and weak CTV-specific bidding algorithms by packaging political workflow features.',
    theThreat: 'Enables Basis to pitch political agency media planners seeking all-in-one ERP/DSP software for congressional and gubernatorial campaigns.',
    madhiveCounterMove: 'Basis is an operations wrapper built around non-CTV programmatic plumbing. In high-stakes political CTV where 80%+ of budgets are consumed, Madhive’s proprietary bidder clears premium live sports and local news inventory without the 15-20% DSP operational margin tax.',
    tag: 'WATCH',
    keywords: ['Political', 'Candidate', 'FEC Compliance', 'Midterms', 'Local Attribution'],
    localDnaMoat: 'Proprietary Real-Time CTV Bidder & Broadcast Grade Clearing Engine',
    deckSlideRef: 12,
    dateIdentified: '2026-08-04',
    repTalkTrackSnippet: '"Basis helps you organize spreadsheets, but Madhive wins the actual bidding war for live political TV inventory. Our direct broadcaster connections and sub-precinct frequency capping ensure your PAC doesn’t bomb the same swing voter 30 times in an evening."'
  },
  {
    id: 'vt-pol-3',
    vertical: 'Political',
    competitorId: 'locality',
    competitorName: 'Locality',
    newCapability: 'Unveiled "Locality Political Advantage" combining regional broadcast TV avails with digital streaming bundles for battleground House races.',
    pdfWeaknessExploited: 'Directly attempts to counter Madhive’s primary local broadcast narrative by leveraging their legacy station rep firm heritage.',
    theThreat: 'Direct channel collision against Madhive’s local station partners by offering bundled broadcast + CTV political packages.',
    madhiveCounterMove: 'Locality operates as a media middleman arbitrage shop taking opaque spreads between broadcast and digital. Madhive is an unconflicted software operating system that empowers the local station and agency to retain 100% margin and full transparency.',
    tag: 'CRITICAL',
    keywords: ['Political', 'Midterms', 'Candidate', 'Broadcaster Bundles', 'Unconflicted Scale'],
    localDnaMoat: 'Unconflicted Software Model — Never Competing with Our Partners for Political Ad Dollars',
    deckSlideRef: 14,
    dateIdentified: '2026-08-22',
    repTalkTrackSnippet: '"Locality takes a slice of every political dollar and competes directly with local station sales reps. Madhive is pure technology infrastructure: we give you the tools, the data, and the bidder to win the political race while you keep the entire margin."'
  },

  // FRANCHISE / MULTI-LOCATION
  {
    id: 'vt-franchise-1',
    vertical: 'Franchise / Multi-Location',
    competitorId: 'simplifi',
    competitorName: 'Simpli.fi',
    newCapability: 'Launched "Multi-Location Attribution 3.0" with automated store-level foot-traffic lift dashboards and co-op franchise billing split sheets.',
    pdfWeaknessExploited: 'Simpli.fi is attempting to fix their "not CTV-first" infrastructure gap by doubling down on geofenced mobile location data for multi-unit QSRs.',
    theThreat: 'Threatens Madhive in franchise agency RFPs where store-level footfall attribution is the primary evaluation KPI.',
    madhiveCounterMove: 'Simpli.fi’s mobile geofencing relies on legacy unstructured bidstream data with up to 40% GPS spoofing. Madhive combines verified Inscape smart-TV household ACR with deterministic store visitation and 3x fewer setup line items for 500+ franchise doors.',
    tag: 'CRITICAL',
    keywords: ['Franchise', 'Multi-unit', 'QSR', 'Local Attribution', 'Store Foot-Traffic'],
    localDnaMoat: 'Inscape Smart-TV ACR Household Graph & 3x Fewer Line Items for Multi-Unit Chains',
    deckSlideRef: 7,
    dateIdentified: '2026-08-14',
    repTalkTrackSnippet: '"Simpli.fi forces your ad ops team to manually configure 200 line items for a 50-location franchise, and their foot-traffic is based on flaky mobile SDK pings. Madhive unifies all 50 stores into a single campaign with automated zip-radius pacing and verified living-room CTV delivery."'
  },
  {
    id: 'vt-franchise-2',
    vertical: 'Franchise / Multi-Location',
    competitorId: 'adcellerant',
    competitorName: 'Adcellerant',
    newCapability: 'Added "Franchise Engine" into UI.Marketing platform with turnkey multi-location creative localized text overlays and co-op budget pooling.',
    pdfWeaknessExploited: 'Attempts to overcome their reliance on reselling third-party DSP pipes (AppNexus/Xandr) by adding custom franchise UI automation.',
    theThreat: 'Appeals to regional agency resellers pitching multi-unit retail, dental, and auto franchise networks who want simplified turn-key order entry.',
    madhiveCounterMove: 'Adcellerant is an agency reseller layer with layered margin markups (25-35%+ take rate). Madhive provides true Tier-1 enterprise CTV bidding technology at a clean transparent take rate, with our in-house Creative as a Service guaranteeing broadcast-grade localized CTV ads.',
    tag: 'WATCH',
    keywords: ['Franchise', 'Multi-unit', 'Co-Op Billing', 'Creative as a Service', 'QSR'],
    localDnaMoat: 'Creative as a Service + Native Transparent Bidder (No Reseller Markup)',
    deckSlideRef: 5,
    dateIdentified: '2026-08-09',
    repTalkTrackSnippet: '"Adcellerant sits on top of old SSP reseller pipes, taking a heavy cut while delivering non-premium video. Madhive gives franchise brands direct access to premium CTV inventory with custom localized creative variations produced by real TV design specialists."'
  },
  {
    id: 'vt-franchise-3',
    vertical: 'Franchise / Multi-Location',
    competitorId: 'vibe',
    competitorName: 'Vibe',
    newCapability: 'Introduced "Vibe for Multi-Unit" offering self-serve credit card billing and $500/store micro-budgets for franchise franchisees.',
    pdfWeaknessExploited: 'Attempts to capitalize on small-budget accessibility to challenge Madhive’s "$5k minimum spend" benchmark for multi-unit local media.',
    theThreat: 'Pulls individual franchise owner-operators away from centralized agency campaigns into fragmented self-serve micro-buys.',
    madhiveCounterMove: 'Vibe’s self-serve micro-buys offer zero frequency controls across locations, no linear TV deduplication, and low-tier unverified video inventory. Madhive enables centralized corporate brand safety with localized franchise execution.',
    tag: 'WATCH',
    keywords: ['Franchise', 'Multi-unit', 'Micro-Budgets', 'QSR', 'Fraud-Free Guarantee'],
    localDnaMoat: 'Enterprise Centralized Brand Governance with Localized Pacing & Zero IVT',
    deckSlideRef: 16,
    dateIdentified: '2026-08-19',
    repTalkTrackSnippet: '"Letting individual franchisees run uncoordinated $500 Vibe campaigns fragments your brand and bids up your own inventory. Madhive allows franchise HQs to maintain pristine quality and frequency control while automating local store budgets across all territories."'
  },

  // AUTOMOTIVE
  {
    id: 'vt-auto-1',
    vertical: 'Automotive',
    competitorId: 'ttd',
    competitorName: 'The Trade Desk',
    newCapability: 'Rolled out "Kokai Automotive Cloud" featuring deep Polk/S&P Global audience triggers and Tier 2/3 dealer association pacing models.',
    pdfWeaknessExploited: 'Attempts to address their notorious complexity and high minimum barrier by creating pre-packaged dealer templates.',
    theThreat: 'The Trade Desk is leveraging its massive agency relationships to push down into local dealership tiers and auto associations.',
    madhiveCounterMove: 'TTD’s platform still demands $20,000+ monthly minimums, complex seat licenses, and manual multi-line setup. Madhive executes Tier 3 dealer campaigns starting at $5,000 with native Inscape linear ACR to prove incremental reach over local news and NFL broadcast spots.',
    tag: 'CRITICAL',
    keywords: ['Polk', 'Tier 3 Auto', 'Automotive', 'Dealer Association', 'Linear ACR Overlap'],
    localDnaMoat: 'Inscape Smart-TV Linear ACR Overlap & $5k Dealer Minimum Spend vs. TTD $20k+',
    deckSlideRef: 1,
    dateIdentified: '2026-08-25',
    repTalkTrackSnippet: '"TTD wants to sell you Kokai Auto, but try running a 5-store auto mall on a $6,000 monthly budget without hiring two full-time DSP traders. Madhive delivers turnkey Polk auto audiences, zero IVT guarantee, and shows the dealer principal exactly how many new buyers saw their CTV ad after turning off broadcast TV."'
  },
  {
    id: 'vt-auto-2',
    vertical: 'Automotive',
    competitorId: 'groundtruth',
    competitorName: 'GroundTruth',
    newCapability: 'Launched "AutoDealership DriveTime" combining dealership lot geofencing with connected car navigation data and CTV re-targeting.',
    pdfWeaknessExploited: 'Attempts to pivot away from declining mobile banner revenue toward high-CPM auto dealership CTV budgets.',
    theThreat: 'Positions GroundTruth as the premier foot-traffic and drive-time expert for Tier 3 auto dealers seeking lot visitation metrics.',
    madhiveCounterMove: 'GroundTruth is fundamentally a mobile SDK location aggregator retrofitted for video. Their CTV inventory is largely low-tier long-tail supply with no linear TV verification. Madhive pairs living room premium streaming with verified footfall and Polk vehicle registration match.',
    tag: 'CRITICAL',
    keywords: ['Automotive', 'Tier 3 Auto', 'Polk', 'Dealership Footfall', 'Local Attribution'],
    localDnaMoat: 'Living Room TV First Delivery + Certified Polk Vehicle Sales Match',
    deckSlideRef: 3,
    dateIdentified: '2026-08-11',
    repTalkTrackSnippet: '"GroundTruth counts someone driving past a dealership on the highway as a visit. Madhive measures verified household CTV exposure on 65-inch living room screens and matches it back to actual Polk DMV registration data to show cars sold, not just drive-bys."'
  },
  {
    id: 'vt-auto-3',
    vertical: 'Automotive',
    competitorId: 'amazon',
    competitorName: 'Amazon DSP',
    newCapability: 'Expanded Amazon Garage auto in-market signals into local dealership radius targeting for regional Ford/Chevy dealer groups.',
    pdfWeaknessExploited: 'Leverages proprietary Amazon first-party car part and garage data to counter their high minimums and rigid UI.',
    theThreat: 'Presents a powerful closed-loop signal to automotive agencies looking for high-intent auto shoppers.',
    madhiveCounterMove: 'Amazon DSP is a walled garden that restricts data portability and requires strict $15k+ minimums or restrictive managed service fees. Madhive offers open omnichannel data connectivity, full log-level export, and seamless broadcaster co-op billing.',
    tag: 'WATCH',
    keywords: ['Automotive', 'Tier 3 Auto', 'Amazon Garage', 'Polk', 'Local Attribution'],
    localDnaMoat: 'Open Omnichannel Data Flexibility, Broadcaster Co-Op Invoicing, and Zero Data Surcharges',
    deckSlideRef: 2,
    dateIdentified: '2026-08-16',
    repTalkTrackSnippet: '"Amazon will never share log-level attribution data with your local dealership or broadcast partners. Madhive is an unconflicted partner providing transparent reporting, turnkey co-op billing compliance, and seamless multi-screen auto execution."'
  },

  // RETAIL MEDIA
  {
    id: 'vt-retail-1',
    vertical: 'Retail Media',
    competitorId: 'amazon',
    competitorName: 'Amazon DSP',
    newCapability: 'Launched "Local Retail Media Bridge" enabling regional grocery chains and specialty retailers to activate AMC (Amazon Marketing Cloud) clean room data for CTV.',
    pdfWeaknessExploited: 'Attempts to make AMC accessible to regional multi-store retailers previously priced out of national clean room budgets.',
    theThreat: 'Threatens to absorb local regional grocery and specialty retail CTV budgets into Amazon’s walled ecosystem.',
    madhiveCounterMove: 'Amazon DSP traps retail media partners in Amazon’s ecosystem and prioritizes Prime Video inventory. Madhive powers independent, unconflicted retail media networks that allow local grocers and retailers to monetize their own first-party shopper data across all premium publishers.',
    tag: 'CRITICAL',
    keywords: ['Retail Media', 'Local Attribution', 'Closed-Loop Sales', 'First-Party SKU', 'Instacart / AMC'],
    localDnaMoat: '100% Unconflicted Independent Retail Media Operating System',
    deckSlideRef: 2,
    dateIdentified: '2026-08-20',
    repTalkTrackSnippet: '"Why build your retail media strategy inside Amazon, where they use your customer data to sell competing private-label products? Madhive is 100% unconflicted technology: you own your customer data, your advertiser relationships, and your CTV margin."'
  },
  {
    id: 'vt-retail-2',
    vertical: 'Retail Media',
    competitorId: 'tvscientific',
    competitorName: 'tvScientific',
    newCapability: 'Unveiled "Direct-to-Store Retail CTV" with real-time merchant POS integration for local retail and direct-to-consumer store launches.',
    pdfWeaknessExploited: 'Attempts to expand beyond DTC performance brands into local brick-and-mortar retail media accounts.',
    theThreat: 'Appeals to retail performance marketers demanding deterministic ROAS and cost-per-store-visit guarantees.',
    madhiveCounterMove: 'tvScientific relies on heavy software seat fees ($3k-$5k/mo platform tax) and lacks local broadcaster linear TV cross-reach. Madhive provides transparent pricing with zero monthly software subscription tax and complete local market coverage.',
    tag: 'WATCH',
    keywords: ['Retail Media', 'Local Attribution', 'Store-Level Inventory', 'Closed-Loop Sales', 'QSR'],
    localDnaMoat: 'Zero Monthly SaaS Seat Fee Tax + Comprehensive Broadcaster Cross-Screen Delivery',
    deckSlideRef: 15,
    dateIdentified: '2026-08-07',
    repTalkTrackSnippet: '"tvScientific charges a heavy monthly software fee before you even spend your first ad dollar. Madhive’s transparent model lets regional retailers scale campaigns efficiently across local news, sports, and streaming without SaaS fee drag."'
  },
  {
    id: 'vt-retail-3',
    vertical: 'Retail Media',
    competitorId: 'vibe',
    competitorName: 'Vibe',
    newCapability: 'Added "Retail Promo Builder" with automated countdown timers, store locator cards, and local inventory feed sync for local boutiques and grocers.',
    pdfWeaknessExploited: 'Targets SMB local retailers who find traditional DSPs too complicated and expensive.',
    theThreat: 'Attracts local retail ad spend at the grassroots level before agencies or broadcasters can pitch enterprise CTV solutions.',
    madhiveCounterMove: 'Vibe delivers unverified, low-tier video ads with high fraud vulnerability and zero living room exclusivity. Madhive offers broadcast-quality creative production via Creative as a Service with a 100% financial fraud guarantee.',
    tag: 'WATCH',
    keywords: ['Retail Media', 'Store-Level Inventory', 'Creative as a Service', 'Fraud-Free Guarantee', 'Local Radius'],
    localDnaMoat: 'Broadcast-Grade Creative as a Service + 100% Anti-Fraud Indemnity',
    deckSlideRef: 16,
    dateIdentified: '2026-08-17',
    repTalkTrackSnippet: '"Template-based DIY widgets on Vibe look amateur on a 75-inch smart TV. Madhive gives local retailers human creative specialists who craft high-impact, broadcast-quality CTV commercials backed by our 100% Fraud-Free Guarantee."'
  }
];

export const FILTER_KEYWORDS = [
  'Midterms',
  'Candidate',
  'Franchise',
  'Multi-unit',
  'Polk',
  'Tier 3 Auto',
  'QSR',
  'Local Attribution',
  'L2 / TargetSmart',
  'Speed-to-Air',
  'Dealer Association',
  'Retail Media',
  'Store Foot-Traffic',
  'Linear ACR Overlap',
  'Closed-Loop Sales'
];
