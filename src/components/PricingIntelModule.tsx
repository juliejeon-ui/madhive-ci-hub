import React, { useState } from 'react';
import { 
  DollarSign, 
  Search, 
  Building2, 
  AlertCircle, 
  HelpCircle, 
  CheckCircle2, 
  Sparkles, 
  TrendingDown, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { COMPETITORS } from '../data/competitors';

interface PricingIntelModuleProps {
  onSelectCompetitor: (competitorId: string) => void;
  onOpenBattlePlan: (competitorId: string, competitorName: string) => void;
}

export const PricingIntelModule: React.FC<PricingIntelModuleProps> = ({
  onSelectCompetitor,
  onOpenBattlePlan,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('ALL');

  const filteredCompetitors = COMPETITORS.filter((c) => {
    const matchSearch =
      searchQuery === '' ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.pricing.minSpend.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.pricing.takeRateOrMargin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.pricing.fieldNotes.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTier = selectedTier === 'ALL' || c.tier === selectedTier;
    return matchSearch && matchTier;
  });

  return (
    <div className="space-y-6 text-[#291036]">
      {/* Header Banner */}
      <div className="bg-white text-[#291036] rounded-2xl p-6 border border-[#EEDEEB] shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                <DollarSign className="w-5 h-5 text-emerald-700" />
              </span>
              <h2 className="text-xl font-black tracking-tight text-[#291036]">Competitor Pricing & Deal Structure Intel</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5A4363] max-w-2xl font-medium">
              Crowdsourced field intelligence on minimum spends, take rates, hidden data surcharges, and contract terms across all 17 competitors to arm reps in pricing negotiations.
            </p>
          </div>

          {/* Madhive Pricing Anchor Pill */}
          <div className="bg-[#FAF6F8] p-4 rounded-2xl border border-[#EEDEEB] text-xs space-y-1 shrink-0">
            <span className="text-[#291036] font-black block">Madhive Standard Commercial Model:</span>
            <div className="text-[#5A4363]">
              <span className="font-bold text-[#291036]">$5k/mo</span> Accessible Min • Transparent Take Rate • Zero IVT Fees
            </div>
          </div>
        </div>
      </div>

      {/* Filter Row */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#856E8E] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pricing intel by competitor, minimums, or contract structure..."
            className="w-full pl-10 pr-4 py-2 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-[#856E8E] font-semibold whitespace-nowrap">Tier:</span>
          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl px-3 py-2 text-[#5A4363] font-semibold w-full sm:w-auto focus:outline-none focus:border-[#291036]"
          >
            <option value="ALL">All 17 Competitors</option>
            <option value="Tier 1 Mega DSP">Tier 1 Mega DSP</option>
            <option value="Local & Broadcast Competitor">Local & Broadcast Competitor</option>
            <option value="Performance CTV Challenger">Performance CTV Challenger</option>
            <option value="Nascent & SMB Focused">Nascent & SMB Focused</option>
          </select>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCompetitors.map((comp) => {
          return (
            <div
              key={comp.id}
              className="bg-white rounded-2xl border border-[#EEDEEB] hover:border-[#291036]/40 transition shadow-xs hover:shadow-md p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3 pb-3 border-b border-[#EEDEEB]">
                  <div>
                    <h3 className="font-black text-[#291036] text-base">{comp.name}</h3>
                    <span className="text-[11px] text-[#856E8E] font-medium">{comp.tier}</span>
                  </div>
                  <button
                    onClick={() => onSelectCompetitor(comp.id)}
                    className="p-1.5 text-[#856E8E] hover:text-[#291036] transition"
                    title="View full battlecard"
                  >
                    <Building2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                  <div className="bg-[#FAF6F8] p-3 rounded-xl border border-[#EEDEEB]">
                    <span className="text-[10px] uppercase font-black text-[#856E8E] block mb-0.5">
                      Minimum Spend
                    </span>
                    <span className="font-bold text-[#291036] text-xs sm:text-sm">{comp.pricing.minSpend}</span>
                  </div>

                  <div className="bg-[#FAF6F8] p-3 rounded-xl border border-[#EEDEEB]">
                    <span className="text-[10px] uppercase font-black text-[#856E8E] block mb-0.5">
                      Take Rate / Margin
                    </span>
                    <span className="font-black text-[#291036] text-xs sm:text-sm">{comp.pricing.takeRateOrMargin}</span>
                  </div>
                </div>

                {/* Contract Structure & Hidden Fees */}
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-bold text-[#291036] block mb-0.5">Contract Terms:</span>
                    <p className="text-[#5A4363] text-[11px] font-medium">{comp.pricing.contractModel}</p>
                  </div>

                  <div className="bg-red-50/50 p-3 rounded-xl border border-red-200">
                    <span className="font-black text-red-800 text-[11px] block mb-0.5">Layered / Hidden Surcharges:</span>
                    <p className="text-[#5A4363] text-[11px] font-medium">{comp.pricing.hiddenFees}</p>
                  </div>

                  <div className="bg-[#FAF6F8] p-3 rounded-xl border border-[#EFE4EE]">
                    <span className="font-black text-[#291036] text-[11px] block mb-0.5">Field Intelligence Note:</span>
                    <p className="text-[#5A4363] text-[11px] leading-relaxed line-clamp-3 font-medium">
                      {comp.pricing.fieldNotes}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#EEDEEB] flex items-center justify-between gap-2 text-xs">
                <button
                  onClick={() => onSelectCompetitor(comp.id)}
                  className="font-bold text-[#856E8E] hover:text-[#291036] transition"
                >
                  View Battlecard
                </button>

                <button
                  onClick={() => onOpenBattlePlan(comp.id, comp.name)}
                  className="font-black px-3 py-1.5 rounded-xl bg-[#291036] text-[#FDFCFA] hover:bg-[#3d1a50] transition flex items-center gap-1 shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FF9BD3]" />
                  Deal Battle Plan
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
