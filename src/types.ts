export type SeverityTag = 'CRITICAL' | 'WATCH' | 'FYI';

export type CIImpactLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type CICategory =
  | 'Product / AI'
  | 'Pricing & Commercial'
  | 'M&A / Partnerships'
  | 'Go-to-Market'
  | 'Leadership & Talent'
  | 'Supply & Inventory'
  | 'Attribution & Measurement';

export type PillarTag =
  | 'Made for Local'
  | 'Fraud-Free Guarantee'
  | 'Pricing & Bidder'
  | 'Pitch-to-Pay Workflow'
  | 'Maverick AI'
  | 'Unconflicted Scale'
  | 'Attribution & Data'
  | 'Creative as a Service';

export type EmergingThreatLevel = 'HIGH THREAT' | 'MODERATE WATCH' | 'EMERGING HORIZON' | 'NICHE DISRUPTOR';

export type EmergingCategory =
  | 'Retail Media CTV Expansion'
  | 'AI-Native Video & Media Automation'
  | 'Broadcaster & Telco In-House Tech'
  | 'Specialist & Vertical DSP'
  | 'Social / Commerce Video Convergers';

export interface EmergingCompetitor {
  id: string;
  name: string;
  category: EmergingCategory;
  threatLevel: EmergingThreatLevel;
  tagline: string;
  overview: string;
  whyWatch: string;
  backersOrParent: string;
  disruptionAngle: string;
  keyStrengths: string[];
  keyVulnerabilities: string[];
  triggerMilestones: string[];
  targetMarket: string;
  madhiveMoatDefense: string;
  estimatedTimelineToThreat: 'Immediate (0-6 mo)' | 'Near Term (6-12 mo)' | 'Horizon (12-24 mo)';
  recentIntelSignal?: string;
  status: 'ACTIVE WATCH' | 'EVALUATING' | 'POTENTIAL CORE CANDIDATE';
  headquarters?: string;
  estimatedReachOrScale?: string;
}

export interface Finding {
  id: string;
  competitorId: string;
  competitorName: string;
  date: string;
  category: CICategory;
  whatChanged: string;
  whyItMatters: string;
  competitiveImpact: CIImpactLevel;
  impactDetails?: string;
  recommendedAction: string;
  sourceTitle: string;
  sourceUrl: string;
  severity: SeverityTag;
  pillarTags: PillarTag[];
  isGenuinelyNew: boolean;
  addedBy: 'Automated AI Monitor' | 'Field Intel (Slack)' | 'CRM Sync' | 'Analyst';
  confidenceScore?: number;
  slackAuthor?: string;
  bookmarked?: boolean;
}

export interface LandmineQuestion {
  id: string;
  question: string;
  whyItExposesThem: string;
  madhiveAdvantage: string;
  contextSituation?: string;
  category?: string;
  testedInField?: boolean;
}

export interface PricingIntel {
  minSpend: string;
  takeRateOrMargin: string;
  contractModel: string;
  hiddenFees: string;
  fieldNotes: string;
  recentChanges?: string;
}

export interface CompetitorBattlecard {
  id: string;
  name: string;
  shortName: string;
  tier: 'Tier 1 Mega DSP' | 'Local & Broadcast Competitor' | 'Performance CTV Challenger' | 'Nascent & SMB Focused';
  tagline: string;
  whoTheyAre: string;
  strengths: string[];
  weaknesses: string[];
  clientsPartners: string[];
  channels: string[];
  aiTech: {
    name: string;
    description: string;
    capabilities: string[];
    currentMarketStatus: string;
  };
  howWeWin: {
    corePillars: {
      title: string;
      description: string;
    }[];
  };
  landmines: LandmineQuestion[];
  pricing: PricingIntel;
  featureParity: Record<string, boolean | 'Partial' | 'Beta'>;
  watchNotes2026: string;
  winRateVsMadhive: number; // percentage (e.g. 78% win rate for Madhive)
  headquarters?: string;
  founded?: string;
  accentColor: string;
  deckSlideNumber: number;
}

export interface WinLossRecord {
  id: string;
  dealName: string;
  competitorId: string;
  competitorName: string;
  date: string;
  outcome: 'WON' | 'LOST' | 'PUSHED';
  acv: number;
  primaryReason: string;
  keyFactors: string[];
  prospectVertical: string;
  repNotes: string;
  validatedBattlecardWeakness?: string;
  salesRep: string;
  clientMarket?: string;
}

export interface FeatureParityDefinition {
  id: string;
  category: 'Platform Architecture' | 'Inventory & Supply' | 'AI & Bidding' | 'Attribution & Data' | 'Enterprise Operations';
  name: string;
  description: string;
  madhiveStatus: 'YES' | 'PROPRIETARY' | 'INDUSTRY FIRST';
}

export type VerticalSector = 'Political' | 'Franchise / Multi-Location' | 'Automotive' | 'Retail Media';

export interface VerticalThreatItem {
  id: string;
  vertical: VerticalSector;
  competitorId: string;
  competitorName: string;
  newCapability: string;
  pdfWeaknessExploited: string;
  theThreat: string;
  madhiveCounterMove: string;
  tag: 'CRITICAL' | 'WATCH';
  keywords: string[];
  localDnaMoat: string;
  deckSlideRef?: number;
  dateIdentified?: string;
  repTalkTrackSnippet?: string;
}

export interface VerticalSectorSummary {
  vertical: VerticalSector;
  threatLevel: 'CRITICAL' | 'HIGH' | 'ELEVATED' | 'WATCH';
  strategicContext: string;
  pdfExploitationSummary: string;
  localDnaMoatSummary: string;
  keyStats: { label: string; value: string }[];
  primaryCompetitors: string[];
}
