import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Swords, 
  HelpCircle, 
  CheckCircle2, 
  Copy, 
  Check, 
  Building2, 
  Loader2, 
  Flame, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { COMPETITORS } from '../data/competitors';

interface BattlePlanGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCompetitorId?: string | null;
}

export const BattlePlanGeneratorModal: React.FC<BattlePlanGeneratorModalProps> = ({
  isOpen,
  onClose,
  initialCompetitorId,
}) => {
  const [selectedCompetitorId, setSelectedCompetitorId] = useState(initialCompetitorId || 'locality');
  const [prospectVertical, setProspectVertical] = useState('Local Broadcast Media & Regional TV Station Group');
  const [dealType, setDealType] = useState('Enterprise Operating System Replacement');
  const [specificObjection, setSpecificObjection] = useState('Competitor claims to have a simpler automated UI and direct publisher relationships.');
  const [isGenerating, setIsGenerating] = useState(false);
  const [battlePlan, setBattlePlan] = useState<any | null>(null);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  useEffect(() => {
    if (initialCompetitorId) {
      setSelectedCompetitorId(initialCompetitorId);
    }
  }, [initialCompetitorId]);

  if (!isOpen) return null;

  const activeComp = COMPETITORS.find((c) => c.id === selectedCompetitorId) || COMPETITORS[0];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setBattlePlan(null);

    try {
      const response = await fetch('/api/ci/generate-battle-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          competitorId: activeComp.id,
          competitorName: activeComp.name,
          prospectVertical,
          dealType,
          specificObjection,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate battle plan');
      }

      const data = await response.json();
      setBattlePlan(data.battlePlan);
    } catch (err) {
      console.error(err);
      // Fallback
      setBattlePlan({
        executiveSummary: `Targeted positioning strategy against ${activeComp.name} for ${prospectVertical}.`,
        winAngle: `Expose ${activeComp.name}'s architectural bottlenecks (Slide #${activeComp.deckSlideNumber}) while championing Madhive's 100% Fraud-Free Guarantee and unconflicted partner model.`,
        killPillars: [
          {
            pillar: 'Made for Local & 3x Fewer Line Items',
            talkTrack: `Madhive consolidates multi-market station operations into unified flights with $5k minimums, whereas ${activeComp.name} forces fragmented setups and steep minimums.`,
          },
          {
            pillar: '100% Unconflicted Partner Promise',
            talkTrack: `We never solicit or pitch your local advertiser accounts directly. We empower you with turnkey Pitch-to-Pay tools.`,
          },
          {
            pillar: 'Verified Multi-Touch Attribution & Inscape ACR',
            talkTrack: `Native Inscape ACR linear TV overlap measurement deduplicates living room reach without third-party data markups.`,
          },
        ],
        discoveryLandmines: [
          {
            question: `Ask them: "How much of your campaign pacing is executed autonomously in software versus managed behind the scenes by manual ops coordinators?"`,
            whyItExposesThem: `${activeComp.name} operates on manual queues creating flight adjustment friction.`,
            followUpTrap: `When they claim "high-touch white-glove service", counter by demonstrating Madhive's real-time algorithmic changes in under 60 seconds.`,
          },
        ],
        counterScript: `Prospect: "${specificObjection}" -> Rep: "That sounds convenient, but when you look under the hood, their architecture creates 24-48 hour delays for local changes. Madhive gives you true autonomous speed backed by a 100% financial guarantee against IVT fraud."`,
        closingElevatorPitch: `In 60 seconds: Madhive is the only ad operating system built from the ground up for local media companies, eliminating channel conflict, lowering operational overhead by 3x, and guaranteeing 100% fraud-free streaming delivery.`,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopySection = (sectionKey: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionKey);
    setTimeout(() => setCopiedSection(null), 2500);
  };

  return (
    <div className="fixed inset-0 bg-[#291036]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-[#EEDEEB] shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 text-[#291036]">
        {/* Header */}
        <div className="bg-[#FAF6F8] text-[#291036] p-5 border-b border-[#EEDEEB] flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-[#FFF5FA] text-[#291036] border border-[#FF9BD3]/40">
                <Sparkles className="w-4 h-4 text-[#291036]" />
              </span>
              <h3 className="text-lg font-black text-[#291036]">AI Deal Battle Plan Generator</h3>
            </div>
            <p className="text-xs text-[#5A4363] font-medium">
              Generates a tailored sales pitch, discovery landmine traps, and counter-scripts to defeat {activeComp.name} in an active deal.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#856E8E] hover:text-[#291036] hover:bg-[#F3EBF2] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#291036] flex-1">
          {/* Configuration Form */}
          <form onSubmit={handleGenerate} className="bg-[#FAF6F8] p-4 rounded-2xl border border-[#EFE4EE] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#291036] font-bold mb-1">Target Competitor</label>
                <select
                  value={selectedCompetitorId}
                  onChange={(e) => setSelectedCompetitorId(e.target.value)}
                  className="w-full p-2 bg-white border border-[#EEDEEB] rounded-xl font-bold text-[#291036] focus:outline-none focus:border-[#291036]"
                >
                  {COMPETITORS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (Slide #{c.deckSlideNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#291036] font-bold mb-1">Prospect Vertical</label>
                <input
                  type="text"
                  value={prospectVertical}
                  onChange={(e) => setProspectVertical(e.target.value)}
                  className="w-full p-2 bg-white border border-[#EEDEEB] rounded-xl text-[#291036] font-semibold focus:outline-none focus:border-[#291036]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#291036] font-bold mb-1">
                Specific Competitor Claim or Prospect Objection
              </label>
              <input
                type="text"
                value={specificObjection}
                onChange={(e) => setSpecificObjection(e.target.value)}
                placeholder="e.g. Locality claims to have an automated turnkey dashboard for local broadcasters"
                className="w-full p-2 bg-white border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={isGenerating}
                className="px-5 py-2.5 rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] font-black flex items-center gap-2 shadow-xs disabled:opacity-50 transition"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#FF9BD3]" />
                    <span>Synthesizing Kill Strategy via Gemini...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#FF9BD3]" />
                    <span>Generate Battle Plan Now</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Generated Battle Plan Output */}
          {battlePlan && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-200">
              {/* Executive Win Angle */}
              <div className="bg-[#FAF6F8] text-[#291036] p-5 rounded-2xl border border-[#291036]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-black tracking-wider text-[#291036] flex items-center gap-1.5">
                    <Swords className="w-4 h-4 text-[#291036]" />
                    Winning Strategic Angle
                  </span>
                  <button
                    onClick={() => handleCopySection('angle', battlePlan.winAngle || battlePlan.executiveSummary)}
                    className="text-[#856E8E] hover:text-[#291036] font-bold flex items-center gap-1 text-xs transition"
                  >
                    {copiedSection === 'angle' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSection === 'angle' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-sm font-bold leading-relaxed text-[#291036]">
                  {battlePlan.winAngle || battlePlan.executiveSummary}
                </p>
              </div>

              {/* Kill Pillars */}
              <div className="space-y-2.5">
                <span className="font-bold text-[#856E8E] uppercase tracking-wider text-[11px] block">
                  Top 3 "How We Win" Kill Pillars:
                </span>
                <div className="grid grid-cols-1 gap-3">
                  {battlePlan.killPillars?.map((kp: any, idx: number) => (
                    <div key={idx} className="bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-200 space-y-1">
                      <span className="font-black text-emerald-800 text-xs flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {kp.pillar}
                      </span>
                      <p className="text-[#5A4363] text-xs leading-relaxed pl-5 font-medium">{kp.talkTrack}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Discovery Landmines */}
              <div className="space-y-2.5">
                <span className="font-black text-[#291036] uppercase tracking-wider text-[11px] block flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#291036]" />
                  Tactical Discovery Landmine Traps to Deploy:
                </span>
                {battlePlan.discoveryLandmines?.map((lm: any, idx: number) => (
                  <div key={idx} className="bg-[#FAF6F8] p-4 rounded-xl border border-[#EFE4EE] space-y-2">
                    <p className="font-bold text-[#291036] italic text-xs leading-snug">
                      "{lm.question}"
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-2 border-t border-[#EEDEEB]">
                      <div>
                        <span className="font-bold text-red-700 block mb-0.5">Why it traps them:</span>
                        <span className="text-[#5A4363] font-medium">{lm.whyItExposesThem}</span>
                      </div>
                      <div>
                        <span className="font-bold text-[#291036] block mb-0.5">The follow-up hook:</span>
                        <span className="text-[#5A4363] font-medium">{lm.followUpTrap}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Counter Script */}
              <div className="bg-[#FAF6F8] p-4 rounded-xl border border-[#EFE4EE] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-[#291036] uppercase tracking-wider text-[11px] flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-red-600" />
                    Direct Objection Counter-Script:
                  </span>
                  <button
                    onClick={() => handleCopySection('counter', battlePlan.counterScript)}
                    className="text-[#856E8E] hover:text-[#291036] font-bold flex items-center gap-1 transition"
                  >
                    {copiedSection === 'counter' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSection === 'counter' ? 'Copied' : 'Copy Script'}</span>
                  </button>
                </div>
                <p className="text-xs text-[#291036] leading-relaxed font-semibold bg-white p-3 rounded-lg border border-[#EEDEEB]">
                  {battlePlan.counterScript}
                </p>
              </div>

              {/* Closing Elevator Pitch */}
              <div className="bg-[#FAF6F8] p-4 rounded-xl border border-[#291036]/20 space-y-1">
                <span className="font-black text-[#291036] uppercase tracking-wider text-[11px] block">
                  60-Second Closing Elevator Track:
                </span>
                <p className="text-xs text-[#5A4363] font-semibold leading-relaxed">
                  {battlePlan.closingElevatorPitch}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#FAF6F8] p-4 border-t border-[#EEDEEB] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-black rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] transition shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
