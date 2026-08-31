import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { FindingsFeed } from './components/FindingsFeed';
import { BattlecardsView } from './components/BattlecardsView';
import { WatchlistCompetitorsView } from './components/WatchlistCompetitorsView';
import { VerticalBattlegroundView } from './components/VerticalBattlegroundView';
import { LandmineLibrary } from './components/LandmineLibrary';
import { WinLossFeed } from './components/WinLossFeed';
import { FeatureParityMatrix } from './components/FeatureParityMatrix';
import { PricingIntelModule } from './components/PricingIntelModule';
import { IntelIngestionModal } from './components/IntelIngestionModal';
import { BattlePlanGeneratorModal } from './components/BattlePlanGeneratorModal';
import { INITIAL_FINDINGS } from './data/findings';
import { Finding } from './types';
import { 
  AlertTriangle, 
  Sparkles, 
  X, 
  ArrowRight, 
  Radio, 
  FileDown, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('findings');
  const [findings, setFindings] = useState<Finding[]>(() => {
    const saved = localStorage.getItem('madhive_ci_findings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_FINDINGS;
      }
    }
    return INITIAL_FINDINGS;
  });

  const [selectedCompetitorId, setSelectedCompetitorId] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isIngestModalOpen, setIsIngestModalOpen] = useState(false);
  const [isBattlePlanModalOpen, setIsBattlePlanModalOpen] = useState(false);
  const [battlePlanTargetComp, setBattlePlanTargetComp] = useState<{ id: string; name: string } | null>(null);
  const [newSignalToast, setNewSignalToast] = useState<Finding | null>(null);

  // Save findings to localStorage on change
  useEffect(() => {
    localStorage.setItem('madhive_ci_findings', JSON.stringify(findings));
  }, [findings]);

  // Automated or manual scan trigger
  const handleTriggerScan = useCallback(async () => {
    setIsScanning(true);
    try {
      const res = await fetch('/api/ci/simulate-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.foundNew && data.finding) {
          setFindings((prev) => [data.finding, ...prev]);
          setNewSignalToast(data.finding);
          setTimeout(() => {
            setNewSignalToast((curr) => (curr?.id === data.finding.id ? null : curr));
          }, 8000);
        }
      }
    } catch (e) {
      console.error('Scan error:', e);
    } finally {
      setIsScanning(false);
    }
  }, []);

  // Periodic automatic scan (every 75 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      handleTriggerScan();
    }, 75000);
    return () => clearInterval(interval);
  }, [handleTriggerScan]);

  const handleAddFinding = (newFinding: Finding) => {
    setFindings((prev) => [newFinding, ...prev]);
    setNewSignalToast(newFinding);
    setTimeout(() => {
      setNewSignalToast((curr) => (curr?.id === newFinding.id ? null : curr));
    }, 6000);
  };

  const handleBookmarkFinding = (id: string) => {
    setFindings((prev) =>
      prev.map((f) => (f.id === id ? { ...f, bookmarked: !f.bookmarked } : f))
    );
  };

  const handleSelectCompetitor = (competitorId: string | null) => {
    setSelectedCompetitorId(competitorId);
    if (competitorId) {
      setActiveTab('battlecards');
    }
  };

  const handleOpenBattlePlan = (competitorId: string, competitorName: string) => {
    setBattlePlanTargetComp({ id: competitorId, name: competitorName });
    setIsBattlePlanModalOpen(true);
  };

  const handleExportBrief = () => {
    const criticalFindings = findings.filter((f) => f.severity === 'CRITICAL');
    const briefText = `=====================================================
MADHIVE COMPETITIVE INTELLIGENCE EXECUTIVE BRIEF (2026)
Generated: ${new Date().toLocaleString()}
Tracked Core Competitors: 17
Watchlist Potential Competitors: 10
Vertical Battleground Protocol: 4 Key Sectors Active
=====================================================

1. CRITICAL THREATS & URGENT SIGNALS (${criticalFindings.length} Active):
${criticalFindings
  .map(
    (f, idx) => `
[${idx + 1}] ${f.competitorName.toUpperCase()} - ${f.whatChanged}
- Date: ${f.date} | Category: ${f.category}
- Why It Matters: ${f.whyItMatters}
- Recommended Action: ${f.recommendedAction}
- Source: ${f.sourceUrl}
`
  )
  .join('\n')}

2. VERTICAL BATTLEGROUND PROTOCOL (SECTOR MOAT DEFENSE):
- POLITICAL: Sub-DMA Congressional District Geofencing & 15-Min Speed-to-Air beats generic DSP voter file bolt-ons.
- FRANCHISE / MULTI-LOCATION: 3x fewer line items & Living-room Smart-TV ACR beats mobile bidstream geofence spoofing.
- AUTOMOTIVE: Inscape Linear ACR Overlap & Polk Auto verification at $5k dealership minimums beats TTD $20k+ complexity.
- RETAIL MEDIA: 100% Unconflicted local retail media OS beats Amazon/Walmart closed walled gardens.

3. MADHIVE CORE "HOW WE WIN" PILLARS:
- Made for Local ($5k campaign threshold, multi-market consolidation)
- 100% Fraud-Free Guarantee (Full financial indemnity)
- Pricing & Bidder (3x fewer line items, no hidden SSP markups)
- Pitch-to-Pay Workflow (Turnkey station sales enablement)
- Maverick AI (Real-time algorithmic bidding optimization)
- Unconflicted Scale (We never compete with media partners)
- Verified Attribution (Inscape linear ACR overlap & Polk Auto)
- Creative as a Service (Human design experts + generative AI)
`;

    const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Madhive_CI_Brief_${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F8] text-[#291036] flex flex-col font-['Inter',sans-serif] selection:bg-[#FF9BD3] selection:text-[#291036]">
      {/* Toast Alert for New Signals */}
      {newSignalToast && (
        <div className="fixed top-20 right-4 z-50 max-w-md bg-white rounded-2xl border border-[#FF9BD3] shadow-2xl p-4 animate-in slide-in-from-top-4 duration-200 text-[#291036]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span className="p-1.5 rounded-xl bg-red-100 text-red-700 border border-red-200 mt-0.5">
                <Radio className="w-4 h-4 animate-pulse text-red-600" />
              </span>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#291036] block">
                  New Live Signal Detected • {newSignalToast.competitorName}
                </span>
                <p className="text-xs font-semibold text-[#5A4363] line-clamp-2 mt-0.5">
                  {newSignalToast.whatChanged}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => {
                      setActiveTab('findings');
                      setNewSignalToast(null);
                    }}
                    className="text-xs font-black text-[#291036] hover:text-[#291036] underline flex items-center gap-0.5"
                  >
                    View in Feed <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={() => setNewSignalToast(null)}
              className="text-[#856E8E] hover:text-[#291036]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Header & Nav */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        findings={findings}
        isScanning={isScanning}
        onTriggerScan={handleTriggerScan}
        onOpenIngestModal={() => setIsIngestModalOpen(true)}
        onOpenBattlePlanModal={() => {
          setBattlePlanTargetComp(null);
          setIsBattlePlanModalOpen(true);
        }}
      />

      {/* Primary Workspace View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {activeTab === 'findings' && (
          <FindingsFeed
            findings={findings}
            onSelectCompetitor={handleSelectCompetitor}
            onBookmarkFinding={handleBookmarkFinding}
            onOpenBattlePlanForCompetitor={handleOpenBattlePlan}
          />
        )}

        {activeTab === 'verticals' && (
          <VerticalBattlegroundView
            onSelectCompetitor={handleSelectCompetitor}
            onOpenBattlePlan={handleOpenBattlePlan}
          />
        )}

        {activeTab === 'battlecards' && (
          <BattlecardsView
            selectedCompetitorId={selectedCompetitorId}
            onSelectCompetitor={setSelectedCompetitorId}
            findings={findings}
            onOpenBattlePlan={handleOpenBattlePlan}
          />
        )}

        {activeTab === 'watchlist' && (
          <WatchlistCompetitorsView
            onOpenBattlePlan={handleOpenBattlePlan}
            onOpenIngestModal={() => setIsIngestModalOpen(true)}
          />
        )}

        {activeTab === 'landmines' && (
          <LandmineLibrary onSelectCompetitor={handleSelectCompetitor} />
        )}

        {activeTab === 'winloss' && (
          <WinLossFeed onSelectCompetitor={handleSelectCompetitor} />
        )}

        {activeTab === 'parity' && (
          <FeatureParityMatrix onSelectCompetitor={handleSelectCompetitor} />
        )}

        {activeTab === 'pricing' && (
          <PricingIntelModule
            onSelectCompetitor={handleSelectCompetitor}
            onOpenBattlePlan={handleOpenBattlePlan}
          />
        )}
      </main>

      {/* Footer - Madhive Brand Style in Light Paper Theme */}
      <footer className="bg-white text-[#5A4363] border-t border-[#EEDEEB] py-6 text-xs mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-black text-[#291036] tracking-tight flex items-center gap-2">
              <span className="bg-[#291036] text-[#FF9BD3] px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-black">MADHIVE CI</span>
              <span>Competitive Intelligence Unit</span>
            </span>
            <span className="text-[#856E8E]/40">|</span>
            <span className="text-[#856E8E] text-xs">Continuous 2026 Competitive Engine</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <button
              onClick={handleExportBrief}
              className="flex items-center gap-1.5 text-[#5A4363] hover:text-[#291036] font-bold transition"
            >
              <FileDown className="w-3.5 h-3.5 text-[#FF9BD3]" />
              <span>Export Executive Brief (.txt)</span>
            </button>
            <span className="text-[#856E8E]/40">•</span>
            <div className="flex items-center gap-2 text-[#5A4363]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]"></span>
              <span className="font-mono text-[#291036] font-bold">17 Core + 10 Watchlist Synchronized</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Ingestion Modal */}
      <IntelIngestionModal
        isOpen={isIngestModalOpen}
        onClose={() => setIsIngestModalOpen(false)}
        onAddFinding={handleAddFinding}
      />

      {/* AI Battle Plan Modal */}
      <BattlePlanGeneratorModal
        isOpen={isBattlePlanModalOpen}
        onClose={() => {
          setIsBattlePlanModalOpen(false);
          setBattlePlanTargetComp(null);
        }}
        initialCompetitorId={battlePlanTargetComp?.id}
      />
    </div>
  );
}

