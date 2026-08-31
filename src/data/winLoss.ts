import { WinLossRecord } from '../types';

export const WIN_LOSS_RECORDS: WinLossRecord[] = [
  {
    id: 'wl-2026-101',
    dealName: 'Hearst Local Media TV Affiliates Renewal',
    competitorId: 'ttd',
    competitorName: 'The Trade Desk',
    date: '2026-08-27',
    outcome: 'WON',
    acv: 480000,
    primaryReason: 'Simpler UI & 3x Fewer Line Items for Multi-DMA Station Sales',
    keyFactors: [
      'Operational efficiency (3x fewer line items than TTD Kokai)',
      'Built-in Pitch-to-Pay workflow for local TV account executives',
      'Fraud-Free Guarantee financial indemnity'
    ],
    prospectVertical: 'Broadcast Media & Publishing',
    repNotes: 'Client expressed extreme fatigue with TTD’s Kokai migration. The station group’s 45 local sellers found Madhive’s UI vastly more intuitive for selling regional auto and legal packages.',
    validatedBattlecardWeakness: 'TTD Weakness: "Not made for small advertisers (expensive, complex); Kokai platform redesign criticized for operational bloat."',
    salesRep: 'Elena Rostova',
    clientMarket: 'Midwest (8 DMAs)'
  },
  {
    id: 'wl-2026-102',
    dealName: 'PeachState Auto Dealers Regional Consortium',
    competitorId: 'simplifi',
    competitorName: 'Simpli.fi',
    date: '2026-08-20',
    outcome: 'WON',
    acv: 310000,
    primaryReason: 'Unconflicted Channel Model & Direct Sales Protection',
    keyFactors: [
      'Partner agency discovered Simpli.fi reps pitching member dealerships directly',
      'Polk Automotive sales match-back attribution',
      'Transparent log-level bid pricing vs Simpli.fi black box'
    ],
    prospectVertical: 'Automotive & Dealerships',
    repNotes: 'Agency leadership was furious after Simpli.fi direct sales solicited their #1 auto client. Our Unconflicted Partner Promise was the decisive closing factor.',
    validatedBattlecardWeakness: 'Simpli.fi Weakness: "Channel conflict (their sales team calls on local agencies upsetting reseller partners) and black box DSP."',
    salesRep: 'Marcus Vance',
    clientMarket: 'Atlanta, GA'
  },
  {
    id: 'wl-2026-103',
    dealName: 'Apex Health Systems Omnichannel RFP',
    competitorId: 'mntn',
    competitorName: 'MNTN',
    date: '2026-08-16',
    outcome: 'WON',
    acv: 245000,
    primaryReason: 'Full Omnichannel Retargeting (CTV + Mobile + Audio + DOOH) vs CTV Silo',
    keyFactors: [
      'Need to retarget CTV viewers on mobile and audio',
      'Creative as a Service with healthcare HIPAA-compliant human review',
      'Inscape linear broadcast overlap reporting'
    ],
    prospectVertical: 'Healthcare & Hospital Networks',
    repNotes: 'MNTN pitched hard on Quickframe AI video generation, but when client asked how they retarget patients on display and audio, MNTN had no answer.',
    validatedBattlecardWeakness: 'MNTN Weakness: "Limited to CTV only, narrow selection of supply, national-first focus."',
    salesRep: 'Sarah Jenkins',
    clientMarket: 'Texas / Southwest'
  },
  {
    id: 'wl-2026-104',
    dealName: 'Sunbelt Broadcast Group Digital Expansion',
    competitorId: 'locality',
    competitorName: 'Locality',
    date: '2026-08-10',
    outcome: 'WON',
    acv: 620000,
    primaryReason: 'Real-Time Automated Software Platform vs "Faux UI" with Manual Ops',
    keyFactors: [
      'Instant real-time bid adjustments vs 24-hr Locality ops queue',
      'Proprietary bidder price efficiencies saving 18% on gross CPMs',
      'Integrated Maverick AI budget pacing'
    ],
    prospectVertical: 'Broadcast Television',
    repNotes: 'We conducted a live demo showing a 5-DMA campaign launched and pacing in 90 seconds. Locality’s rep had admitted during discovery that their team takes 24 hours to fulfill flight changes.',
    validatedBattlecardWeakness: 'Locality Weakness: "“Faux UI” w/ manual backend ops, black box inventory through Ribeye, limited to FreeWheel."',
    salesRep: 'David Cho',
    clientMarket: 'Southeast (FL, GA, NC)'
  },
  {
    id: 'wl-2026-105',
    dealName: 'Boutique DTC Beverage Brand Q3 Pilot',
    competitorId: 'stackadapt',
    competitorName: 'StackAdapt',
    date: '2026-07-29',
    outcome: 'LOST',
    acv: 45000,
    primaryReason: 'Zero Minimum Spend & Rapid Self-Serve Credit Card Onboarding',
    keyFactors: [
      'Prospect wanted immediate 48-hr pilot on self-serve credit card',
      'Heavy native ad placement requirements alongside CTV'
    ],
    prospectVertical: 'CPG / Direct-to-Consumer',
    repNotes: 'Prospect was a seed-stage beverage startup spending only $3k/mo total. StackAdapt’s self-serve credit card signup won the trial. Rep tagged as candidate for nurture when they scale past $15k/mo.',
    validatedBattlecardWeakness: 'StackAdapt Strength: "Scale (+1.5M campaigns), no min spend for self-service accounts, strong native format."',
    salesRep: 'Jordan Lee',
    clientMarket: 'National DTC'
  },
  {
    id: 'wl-2026-106',
    dealName: 'Metro QSR Franchise Association',
    competitorId: 'groundtruth',
    competitorName: 'GroundTruth',
    date: '2026-07-15',
    outcome: 'WON',
    acv: 190000,
    primaryReason: 'Comprehensive CTV-First Attribution vs Mobile-Only Foot Traffic',
    keyFactors: [
      'Full-stack CTV planning and activation vs bolted-on measurement',
      'Fraud-Free Guarantee ensuring zero bot traffic on streaming apps',
      'Dynamic creative insertion with localized franchise addresses'
    ],
    prospectVertical: 'Restaurants & QSR',
    repNotes: 'GroundTruth pitched their Blueprint mobile foot traffic, but our Inscape TV overlap + cross-device attribution proved that CTV drives 3.4x higher ticket size than mobile banners alone.',
    validatedBattlecardWeakness: 'GroundTruth Weakness: "Reliance on mobile location bidstream, CTV is bolt-on rather than full-stack native."',
    salesRep: 'Elena Rostova',
    clientMarket: 'Mid-Atlantic'
  }
];
