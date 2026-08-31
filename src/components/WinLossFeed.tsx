import React, { useState } from 'react';
import { 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Building2, 
  DollarSign, 
  Plus, 
  Calendar, 
  MapPin, 
  User, 
  Sparkles, 
  Filter,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { WinLossRecord } from '../types';
import { WIN_LOSS_RECORDS } from '../data/winLoss';
import { COMPETITORS } from '../data/competitors';

interface WinLossFeedProps {
  onSelectCompetitor: (competitorId: string) => void;
}

export const WinLossFeed: React.FC<WinLossFeedProps> = ({ onSelectCompetitor }) => {
  const [records, setRecords] = useState<WinLossRecord[]>(WIN_LOSS_RECORDS);
  const [filterOutcome, setFilterOutcome] = useState<'ALL' | 'WON' | 'LOST'>('ALL');
  const [selectedCompetitor, setSelectedCompetitor] = useState<string>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Deal Form State
  const [newDealName, setNewDealName] = useState('');
  const [newCompetitorId, setNewCompetitorId] = useState('ttd');
  const [newOutcome, setNewOutcome] = useState<'WON' | 'LOST'>('WON');
  const [newAcv, setNewAcv] = useState(250000);
  const [newPrimaryReason, setNewPrimaryReason] = useState('');
  const [newVertical, setNewVertical] = useState('Broadcast Media & Publishing');
  const [newRepNotes, setNewRepNotes] = useState('');
  const [newRep, setNewRep] = useState('Sarah Jenkins');

  const filteredRecords = records.filter((r) => {
    const matchOutcome = filterOutcome === 'ALL' || r.outcome === filterOutcome;
    const matchComp = selectedCompetitor === 'ALL' || r.competitorId === selectedCompetitor;
    return matchOutcome && matchComp;
  });

  const totalWon = records.filter((r) => r.outcome === 'WON').length;
  const totalLost = records.filter((r) => r.outcome === 'LOST').length;
  const winRate = Math.round((totalWon / records.length) * 100);
  const totalWonAcv = records
    .filter((r) => r.outcome === 'WON')
    .reduce((acc, curr) => acc + curr.acv, 0);

  const handleAddDeal = (e: React.FormEvent) => {
    e.preventDefault();
    const comp = COMPETITORS.find((c) => c.id === newCompetitorId);
    const newRec: WinLossRecord = {
      id: `wl-custom-${Date.now()}`,
      dealName: newDealName || 'Regional Media Deal',
      competitorId: newCompetitorId,
      competitorName: comp?.name || 'Competitor',
      date: new Date().toISOString().split('T')[0],
      outcome: newOutcome,
      acv: Number(newAcv) || 100000,
      primaryReason: newPrimaryReason || 'Competitive advantage in local workflows',
      keyFactors: [newPrimaryReason || 'Priced for local broadcasters', 'Fraud-Free Guarantee'],
      prospectVertical: newVertical,
      repNotes: newRepNotes || 'Logged from CRM sync.',
      salesRep: newRep,
      clientMarket: 'North America',
    };

    setRecords([newRec, ...records]);
    setIsModalOpen(false);
    setNewDealName('');
    setNewPrimaryReason('');
    setNewRepNotes('');
  };

  return (
    <div className="space-y-6 text-[#291036]">
      {/* Header Banner & Win Rate Analytics - Bento Grid Header */}
      <div className="bg-white text-[#291036] rounded-2xl p-6 border border-[#EEDEEB] shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                <TrendingUp className="w-5 h-5 text-emerald-700" />
              </span>
              <h2 className="text-xl font-black tracking-tight text-[#291036]">Live CRM Win / Loss Intelligence Feed</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5A4363] font-medium">
              Direct field feedback validating our Battlecards against real enterprise deals. Analyzes why sales reps win and where competitor gaps emerge in live RFPs.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EEDEEB] text-center min-w-[110px]">
              <span className="text-[11px] text-[#856E8E] uppercase font-bold block mb-0.5">Win Rate</span>
              <span className="text-2xl font-black text-emerald-700 font-mono">{winRate}%</span>
            </div>

            <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EEDEEB] text-center min-w-[110px]">
              <span className="text-[11px] text-[#856E8E] uppercase font-bold block mb-0.5">Total Won ACV</span>
              <span className="text-2xl font-black text-[#291036] font-mono">
                ${(totalWonAcv / 1000000).toFixed(2)}M
              </span>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-xs font-black text-[#FDFCFA] shadow-xs transition active:scale-95 ml-auto lg:ml-0"
            >
              <Plus className="w-4 h-4 text-[#FF9BD3]" />
              Log CRM Deal Outcome
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[#856E8E] font-semibold">Outcome:</span>
          <button
            onClick={() => setFilterOutcome('ALL')}
            className={`px-3 py-1.5 rounded-xl font-bold transition ${
              filterOutcome === 'ALL' ? 'bg-[#291036] text-[#FDFCFA] shadow-xs font-black' : 'bg-[#FAF6F8] text-[#5A4363] hover:text-[#291036] border border-[#EEDEEB] hover:bg-[#F3EBF2]'
            }`}
          >
            All Deals ({records.length})
          </button>
          <button
            onClick={() => setFilterOutcome('WON')}
            className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1 ${
              filterOutcome === 'WON'
                ? 'bg-emerald-700 text-[#FDFCFA] shadow-xs'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Won ({totalWon})
          </button>
          <button
            onClick={() => setFilterOutcome('LOST')}
            className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1 ${
              filterOutcome === 'LOST'
                ? 'bg-red-700 text-[#FDFCFA] shadow-xs'
                : 'bg-red-50 text-red-800 hover:bg-red-100 border border-red-200'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            Lost ({totalLost})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[#856E8E] font-semibold">Competitor:</span>
          <select
            value={selectedCompetitor}
            onChange={(e) => setSelectedCompetitor(e.target.value)}
            className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl px-3 py-1.5 text-[#5A4363] font-semibold focus:outline-none focus:border-[#291036]"
          >
            <option value="ALL">All Competitors</option>
            {COMPETITORS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Deals List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredRecords.map((deal) => {
          const isWon = deal.outcome === 'WON';

          return (
            <div
              key={deal.id}
              className="bg-white rounded-2xl border border-[#EEDEEB] hover:border-[#291036]/40 transition shadow-xs hover:shadow-md p-5 sm:p-6 space-y-4"
            >
              {/* Top Deal Row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-black flex items-center gap-1 ${
                        isWon
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-red-50 text-red-800 border border-red-200'
                      }`}
                    >
                      {isWon ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {isWon ? 'DEAL WON' : 'DEAL LOST'}
                    </span>

                    <h3 className="text-base font-black text-[#291036]">{deal.dealName}</h3>

                    <button
                      onClick={() => onSelectCompetitor(deal.competitorId)}
                      className="px-2.5 py-0.5 rounded-lg bg-[#FAF6F8] text-[#291036] border border-[#EEDEEB] text-xs font-bold hover:bg-[#F3EBF2] transition flex items-center gap-1"
                    >
                      <Building2 className="w-3 h-3 text-[#291036]" />
                      <span>vs. {deal.competitorName}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#856E8E] pt-0.5">
                    <span className="flex items-center gap-1 font-mono text-[#856E8E]">
                      <Calendar className="w-3.5 h-3.5 text-[#856E8E]" />
                      {deal.date}
                    </span>
                    <span>•</span>
                    <span className="font-bold text-[#291036]">{deal.prospectVertical}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-[#5A4363]">
                      <User className="w-3.5 h-3.5 text-[#856E8E]" />
                      Rep: {deal.salesRep}
                    </span>
                    {deal.clientMarket && (
                      <>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-[#5A4363]">
                          <MapPin className="w-3.5 h-3.5 text-[#856E8E]" />
                          {deal.clientMarket}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-[#856E8E] font-semibold block">Deal Value</span>
                  <span className="text-lg font-black text-[#291036] font-mono">
                    ${(deal.acv).toLocaleString()} ACV
                  </span>
                </div>
              </div>

              {/* Primary Deciding Factor */}
              <div
                className={`p-4 rounded-xl border text-xs sm:text-sm font-semibold ${
                  isWon
                    ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                    : 'bg-red-50/60 border-red-200 text-red-950'
                }`}
              >
                <span className="font-black block mb-1 uppercase tracking-wider text-[10px]">
                  {isWon ? 'Why Madhive Won:' : 'Why Madhive Lost:'}
                </span>
                <p className="leading-relaxed text-[#291036] font-bold">{deal.primaryReason}</p>
              </div>

              {/* Rep Field Notes & Battlecard Validation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#FAF6F8] p-3.5 rounded-xl border border-[#EEDEEB]">
                  <span className="font-black text-[#856E8E] block mb-1">Sales Rep Field Notes:</span>
                  <p className="text-[#5A4363] leading-relaxed italic font-medium">"{deal.repNotes}"</p>
                </div>

                {deal.validatedBattlecardWeakness && (
                  <div className="bg-[#FFF5FA] p-3.5 rounded-xl border border-[#FF9BD3]/40">
                    <span className="font-black text-[#291036] block mb-1 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#291036]" />
                      Battlecard Assertion Validated:
                    </span>
                    <p className="text-[#5A4363] leading-relaxed font-medium">{deal.validatedBattlecardWeakness}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Log Deal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#291036]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#EEDEEB] shadow-2xl max-w-lg w-full p-6 space-y-4 text-[#291036]">
            <h3 className="text-lg font-black text-[#291036]">Log New Win/Loss CRM Deal</h3>
            <form onSubmit={handleAddDeal} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#291036] font-bold mb-1">Deal / Account Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Nexstar Regional TV Affiliate Renewal"
                  value={newDealName}
                  onChange={(e) => setNewDealName(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#291036] font-bold mb-1">Competitor Faced</label>
                  <select
                    value={newCompetitorId}
                    onChange={(e) => setNewCompetitorId(e.target.value)}
                    className="w-full p-2 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] font-semibold focus:outline-none focus:border-[#291036]"
                  >
                    {COMPETITORS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#291036] font-bold mb-1">Outcome</label>
                  <select
                    value={newOutcome}
                    onChange={(e) => setNewOutcome(e.target.value as any)}
                    className="w-full p-2 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl font-bold text-[#291036] focus:outline-none focus:border-[#291036]"
                  >
                    <option value="WON">WON (Closed Won)</option>
                    <option value="LOST">LOST (Closed Lost)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#291036] font-bold mb-1">Annual Contract Value (ACV $)</label>
                  <input
                    type="number"
                    value={newAcv}
                    onChange={(e) => setNewAcv(Number(e.target.value))}
                    className="w-full p-2 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] font-semibold focus:outline-none focus:border-[#291036]"
                  />
                </div>
                <div>
                  <label className="block text-[#291036] font-bold mb-1">Vertical</label>
                  <input
                    type="text"
                    value={newVertical}
                    onChange={(e) => setNewVertical(e.target.value)}
                    className="w-full p-2 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] font-semibold focus:outline-none focus:border-[#291036]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#291036] font-bold mb-1">Primary Deciding Reason</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Unconflicted partner model and Polk Auto matchback"
                  value={newPrimaryReason}
                  onChange={(e) => setNewPrimaryReason(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
                />
              </div>

              <div>
                <label className="block text-[#291036] font-bold mb-1">Sales Rep Field Notes</label>
                <textarea
                  rows={3}
                  placeholder="What did the prospect say about the competitor's presentation or flaws?"
                  value={newRepNotes}
                  onChange={(e) => setNewRepNotes(e.target.value)}
                  className="w-full p-2 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-[#856E8E] font-bold hover:text-[#291036]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] font-black rounded-xl shadow-xs transition"
                >
                  Save Deal to Feed
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
