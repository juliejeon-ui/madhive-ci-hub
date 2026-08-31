import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  Sparkles, 
  PlusCircle, 
  RefreshCw, 
  ShieldAlert, 
  TrendingUp, 
  FileText, 
  Swords, 
  Layers, 
  DollarSign, 
  HelpCircle,
  Clock,
  CheckCircle2,
  Share2,
  Eye,
  Target
} from 'lucide-react';
import { Finding } from '../types';
import { MadhiveLogo } from './MadhiveLogo';
import { EMERGING_COMPETITORS } from '../data/emergingCompetitors';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  findings: Finding[];
  isScanning: boolean;
  onTriggerScan: () => void;
  onOpenIngestModal: () => void;
  onOpenBattlePlanModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  findings,
  isScanning,
  onTriggerScan,
  onOpenIngestModal,
  onOpenBattlePlanModal
}) => {
  const [secondsUntilScan, setSecondsUntilScan] = useState(45);
  const [copiedNotification, setCopiedNotification] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsUntilScan((prev) => {
        if (prev <= 1) {
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const criticalCount = findings.filter(f => f.severity === 'CRITICAL').length;
  const watchCount = findings.filter(f => f.severity === 'WATCH').length;

  const handleShareBrief = () => {
    navigator.clipboard.writeText(
      `Madhive CI Live Brief: ${findings.length} active findings, ${criticalCount} critical alerts across 17 tracked competitors + ${EMERGING_COMPETITORS.length} watchlist candidates.`
    );
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  const navItems = [
    { id: 'findings', label: 'Live CI Feed', icon: Radio, count: findings.length },
    { id: 'verticals', label: 'Vertical Battleground', icon: Target, count: 12 },
    { id: 'battlecards', label: '17 Battlecards', icon: Swords, count: 17 },
    { id: 'watchlist', label: 'Watchlist & Potential Threats', icon: Eye, count: EMERGING_COMPETITORS.length },
    { id: 'landmines', label: 'Landmine Library', icon: ShieldAlert },
    { id: 'winloss', label: 'Win/Loss CRM Feed', icon: TrendingUp },
    { id: 'parity', label: 'Feature Parity Matrix', icon: Layers },
    { id: 'pricing', label: 'Pricing & Deals', icon: DollarSign },
  ];

  return (
    <header id="ci-dashboard-header" className="bg-white text-[#291036] border-b border-[#EEDEEB] sticky top-0 z-40 shadow-xs backdrop-blur-md">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Brand & Identity */}
        <div className="flex items-center gap-3.5">
          <MadhiveLogo variant="mark" size="md" />
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-[#291036] flex items-center gap-2">
                <span className="bg-[#291036] text-[#FF9BD3] px-2 py-0.5 rounded text-xs uppercase font-black tracking-wider">
                  CI RADAR
                </span>
                <span>Madhive Competitive Intelligence</span>
              </h1>
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF6F8] border border-[#EFE4EE] text-[11px] text-[#5A4363] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#FF9BD3] animate-pulse"></span>
                <span className="font-mono text-[#291036]">2026 LIVE</span>
              </div>
            </div>
            <p className="text-xs text-[#856E8E] hidden sm:block mt-0.5">
              Continuous intelligence across 17 core competitors + 10 watchlist threats • Battlecards • Field Signals • Landmines
            </p>
          </div>
        </div>

        {/* Live Monitoring & Quick Actions */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-start md:justify-end">
          {/* Critical Alerts Bento Pill */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 rounded-full text-xs font-bold text-red-800">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span>{criticalCount} Critical Alerts</span>
          </div>

          {/* Auto Scan Timer */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF6F8] border border-[#EFE4EE] text-xs text-[#5A4363]">
            <Clock className="w-3.5 h-3.5 text-[#856E8E]" />
            <span className="text-[#856E8E]">Sync in:</span>
            <span className="font-mono font-bold text-[#291036]">{secondsUntilScan}s</span>
          </div>

          {/* Trigger Scan Button */}
          <button
            id="trigger-scan-btn"
            onClick={onTriggerScan}
            disabled={isScanning}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F8] hover:bg-[#F3EBF2] border border-[#EEDEEB] text-xs font-bold text-[#291036] transition shadow-xs active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#856E8E] ${isScanning ? 'animate-spin text-[#291036]' : ''}`} />
            {isScanning ? 'Scanning...' : 'Sync (AI)'}
          </button>

          {/* Ingest Field Intel Modal */}
          <button
            id="ingest-intel-btn"
            onClick={onOpenIngestModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-xs font-extrabold text-[#FDFCFA] transition shadow-sm active:scale-95"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#FF9BD3]" />
            Ingest Signal
          </button>

          {/* AI Battle Plan Generator */}
          <button
            id="ai-battle-plan-btn"
            onClick={onOpenBattlePlanModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F8] hover:bg-[#F3EBF2] border border-[#EEDEEB] text-xs font-bold text-[#291036] transition shadow-xs active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF9BD3]" />
            AI Battle Plan
          </button>

          {/* Share Brief */}
          <button
            id="share-brief-btn"
            onClick={handleShareBrief}
            title="Copy CI Brief Summary"
            className="p-2 rounded-xl bg-[#FAF6F8] hover:bg-[#F3EBF2] border border-[#EEDEEB] text-[#5A4363] hover:text-[#291036] transition"
          >
            {copiedNotification ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* KPI Highlight Strip - Bento Compartment Style */}
      <div className="bg-[#FAF6F8] border-t border-[#EFE4EE] px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto py-0.5">
            <div className="flex items-center gap-2">
              <span className="text-[#856E8E] uppercase text-[10px] font-bold tracking-wider">Core Set:</span>
              <span className="font-bold text-[#291036] bg-white px-2 py-0.5 rounded border border-[#EFE4EE] text-xs">17 Competitors</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#856E8E] uppercase text-[10px] font-bold tracking-wider">Watchlist Radar:</span>
              <span className="font-bold text-[#291036] bg-[#FFF5FA] px-2 py-0.5 rounded border border-[#FF9BD3]/40 text-xs">
                {EMERGING_COMPETITORS.length} Potential Threats
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#856E8E] uppercase text-[10px] font-bold tracking-wider">Critical Alerts:</span>
              <span className="font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200 flex items-center gap-1.5 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                {criticalCount} Active
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#856E8E] uppercase text-[10px] font-bold tracking-wider">Madhive Win Rate:</span>
              <span className="font-black text-[#291036] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200 text-xs font-mono">
                79.4%
              </span>
            </div>
          </div>

          <div className="text-[11px] text-[#856E8E] hidden md:flex items-center gap-2">
            <span>Sync baseline:</span>
            <span className="font-mono text-[#5A4363] font-semibold">Madhive 2026 Competitive Set</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs - Bento Segmented Style */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 overflow-x-auto border-t border-[#EFE4EE] scrollbar-none py-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-xl transition whitespace-nowrap ${
                isActive
                  ? 'bg-[#291036] text-[#FDFCFA] shadow-sm font-black'
                  : 'text-[#5A4363] hover:text-[#291036] hover:bg-[#FAF6F8] border border-transparent'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FF9BD3]' : 'text-[#856E8E]'}`} />
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-[#FF9BD3] text-[#291036]' : 'bg-[#FAF6F8] text-[#856E8E] border border-[#EFE4EE]'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};

