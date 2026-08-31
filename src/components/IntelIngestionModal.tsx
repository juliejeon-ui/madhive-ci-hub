import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  PlusCircle, 
  MessageSquare, 
  FileText, 
  Globe, 
  Building2, 
  AlertTriangle, 
  CheckCircle2, 
  Loader2 
} from 'lucide-react';
import { Finding } from '../types';
import { COMPETITORS } from '../data/competitors';

interface IntelIngestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddFinding: (finding: Finding) => void;
}

export const IntelIngestionModal: React.FC<IntelIngestionModalProps> = ({
  isOpen,
  onClose,
  onAddFinding,
}) => {
  const [inputType, setInputType] = useState<'slack' | 'news' | 'transcript'>('slack');
  const [rawText, setRawText] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceTitle, setSourceTitle] = useState('');
  const [author, setAuthor] = useState('Sarah Jenkins (Central Enterprise Sales)');
  const [selectedCompetitorId, setSelectedCompetitorId] = useState('groundtruth');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePreloadTemplate = (type: 'groundtruth_agent' | 'ribeye_scaling' | 'simplifi_conflict') => {
    if (type === 'groundtruth_agent') {
      setInputType('slack');
      setSelectedCompetitorId('groundtruth');
      setAuthor('Marcus Vance (Broadcast Sales Director)');
      setRawText(`Just came off an RFP with a regional auto dealer association in Dallas. GroundTruth pitched their new AdsManager AI Agent hard, claiming it gives their local reps automated pacing and real-time bid adjustments. However, when we asked about Connected TV households, they admitted it primarily optimizes mobile foot-traffic bidstream, and has a $10k monthly spend requirement.`);
      setSourceTitle('Slack #comp-intel: Dallas Auto Dealer RFP');
      setSourceUrl('https://madhive.internal/slack/archives/comp-intel/p1724589000');
    } else if (type === 'ribeye_scaling') {
      setInputType('news');
      setSelectedCompetitorId('ribeye');
      setAuthor('Automated AI Feed Scraper');
      setRawText(`Ribeye announced new funding and added 6 new engineering hires according to LinkedIn, focusing on expanding their Midwest broadcaster footprint. They claim to be building an AI-powered flight optimizer, but industry contacts confirm they are still licensing third-party bidder infrastructure under the hood.`);
      setSourceTitle('AdTech Daily: Ribeye Expands Engineering Team');
      setSourceUrl('https://adtechdaily.com/news/ribeye-expands-engineering-2026');
    } else {
      setInputType('slack');
      setSelectedCompetitorId('simplifi');
      setAuthor('Elena Rostova (VP Agency Partnerships)');
      setRawText(`Partner agency in Charlotte informed us that Simpli.fi’s enterprise direct sales team approached their flagship healthcare client with a direct pitch, offering a 10% discount if they bypassed the agency. Agency CEO is furious about the channel conflict and requested an immediate Madhive demo.`);
      setSourceTitle('CRM Slack Alert: Southeast Agency Channel Conflict');
      setSourceUrl('https://madhive.internal/crm/deal-intel-simplifi-conflict');
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim()) return;

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/ci/analyze-intel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText,
          sourceUrl: sourceUrl || 'https://madhive.com/ci-hub',
          sourceTitle: sourceTitle || 'Field Intel Report',
          author: inputType === 'slack' ? author : undefined,
          forceCompetitorId: selectedCompetitorId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze intelligence signal.');
      }

      const data = await response.json();
      if (data.finding) {
        onAddFinding(data.finding);
        onClose();
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An error occurred during AI extraction.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#291036]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-[#EEDEEB] shadow-2xl max-w-2xl w-full p-6 space-y-5 animate-in fade-in zoom-in-95 my-auto text-[#291036]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#EEDEEB]">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-[#FFF5FA] text-[#291036] border border-[#FF9BD3]/40">
                <Sparkles className="w-4 h-4 text-[#291036]" />
              </span>
              <h3 className="text-lg font-black text-[#291036]">Ingest Live Competitor Signal (AI Powered)</h3>
            </div>
            <p className="text-xs text-[#5A4363] font-medium">
              Paste a field message from Slack, a news article URL, or earnings transcript. Gemini AI will instantly extract the Finding schema, tag severity, and link our "How We Win" pillars.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#856E8E] hover:text-[#291036] hover:bg-[#F3EBF2] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Pre-load Templates */}
        <div className="bg-[#FAF6F8] p-3.5 rounded-2xl border border-[#EFE4EE] space-y-2">
          <span className="text-[11px] font-black uppercase tracking-wider text-[#291036] block">
            Load Sample Field Signal from 2026 Deck Watch Items:
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handlePreloadTemplate('groundtruth_agent')}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white text-[#291036] border border-[#EEDEEB] hover:bg-[#F3EBF2] transition"
            >
              GroundTruth AI Agent Beta
            </button>
            <button
              type="button"
              onClick={() => handlePreloadTemplate('ribeye_scaling')}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white text-[#291036] border border-[#EEDEEB] hover:bg-[#F3EBF2] transition"
            >
              Ribeye Scale & Headcount
            </button>
            <button
              type="button"
              onClick={() => handlePreloadTemplate('simplifi_conflict')}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white text-[#291036] border border-[#EEDEEB] hover:bg-[#F3EBF2] transition"
            >
              Simpli.fi Channel Conflict
            </button>
          </div>
        </div>

        {/* Ingest Form */}
        <form onSubmit={handleAnalyze} className="space-y-4 text-xs">
          {/* Signal Source Type */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setInputType('slack')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold transition ${
                inputType === 'slack' ? 'bg-[#291036] text-[#FDFCFA] font-black shadow-xs' : 'bg-[#FAF6F8] text-[#5A4363] border border-[#EEDEEB] hover:bg-[#F3EBF2] hover:text-[#291036]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Slack Field Intel (#comp-intel)
            </button>
            <button
              type="button"
              onClick={() => setInputType('news')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold transition ${
                inputType === 'news' ? 'bg-[#291036] text-[#FDFCFA] font-black shadow-xs' : 'bg-[#FAF6F8] text-[#5A4363] border border-[#EEDEEB] hover:bg-[#F3EBF2] hover:text-[#291036]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              News / Press Release
            </button>
            <button
              type="button"
              onClick={() => setInputType('transcript')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold transition ${
                inputType === 'transcript' ? 'bg-[#291036] text-[#FDFCFA] font-black shadow-xs' : 'bg-[#FAF6F8] text-[#5A4363] border border-[#EEDEEB] hover:bg-[#F3EBF2] hover:text-[#291036]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Earnings Call Transcript
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[#291036] font-bold mb-1">Target Competitor</label>
              <select
                value={selectedCompetitorId}
                onChange={(e) => setSelectedCompetitorId(e.target.value)}
                className="w-full p-2.5 bg-white border border-[#EEDEEB] rounded-xl font-bold text-[#291036] focus:outline-none focus:border-[#291036]"
              >
                {COMPETITORS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {inputType === 'slack' && (
              <div>
                <label className="block text-[#291036] font-bold mb-1">Rep / Submitter Name</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#EEDEEB] rounded-xl text-[#291036] font-semibold focus:outline-none focus:border-[#291036]"
                />
              </div>
            )}
          </div>

          {/* Raw Text Input */}
          <div>
            <label className="block text-[#291036] font-bold mb-1">
              Raw Text Content / Intelligence Signal <span className="text-red-600">*</span>
            </label>
            <textarea
              required
              rows={5}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste raw text here..."
              className="w-full p-3 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
            />
          </div>

          {/* Source Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[#291036] font-bold mb-1">Source Title / Reference</label>
              <input
                type="text"
                value={sourceTitle}
                onChange={(e) => setSourceTitle(e.target.value)}
                placeholder="e.g. AdExchanger Article or Slack #comp-intel"
                className="w-full p-2.5 bg-white border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
              />
            </div>
            <div>
              <label className="block text-[#291036] font-bold mb-1">Working Source Link / URL</label>
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://..."
                className="w-full p-2.5 bg-white border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EEDEEB]">
            <button
              type="button"
              onClick={onClose}
              disabled={isAnalyzing}
              className="px-4 py-2 text-[#856E8E] hover:text-[#291036] font-bold transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isAnalyzing || !rawText.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] font-black shadow-xs active:scale-95 disabled:opacity-50 transition"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#FF9BD3]" />
                  <span>Extracting Strategy via Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#FF9BD3]" />
                  <span>Analyze & Ingest into Feed</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
