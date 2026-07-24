import React from 'react';
import { 
  Building2, 
  Wallet, 
  ShieldCheck, 
  Code2, 
  FileText, 
  Map, 
  User, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  Sparkles,
  Fingerprint,
  Landmark,
  Lock,
  Search,
  X
} from 'lucide-react';
import { SajhaLogo } from './SajhaLogo';
import { UserRole, WalletState, Ward } from '../types';

interface HeaderProps {
  wallet: WalletState;
  onConnectWallet: () => void;
  onRoleChange: (role: UserRole) => void;
  selectedWardId: string;
  onWardChange: (wardId: string) => void;
  wards: Ward[];
  activeTab: 'EXPLORE' | 'MAP' | 'SOLANA_INSPECTOR' | 'README';
  onTabChange: (tab: 'EXPLORE' | 'MAP' | 'SOLANA_INSPECTOR' | 'README') => void;
  onOpenMintBadge: () => void;
  onOpenCitizenVerification: () => void;
  onOpenBhaktapurBudget?: () => void;
  onOpenBackupModal?: () => void;
  globalSearchQuery?: string;
  onGlobalSearchChange?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  wallet,
  onConnectWallet,
  onRoleChange,
  selectedWardId,
  onWardChange,
  wards,
  activeTab,
  onTabChange,
  onOpenMintBadge,
  onOpenCitizenVerification,
  onOpenBhaktapurBudget,
  onOpenBackupModal,
  globalSearchQuery = '',
  onGlobalSearchChange,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          
          {/* Brand Logo & Name */}
          <div className="cursor-pointer shrink-0" onClick={() => onTabChange('EXPLORE')}>
            <SajhaLogo size="md" showSubtitle={true} />
          </div>

          {/* Global Search Bar */}
          <div className="relative flex-1 max-w-xs sm:max-w-sm hidden sm:block">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearchQuery}
                onChange={(e) => {
                  if (onGlobalSearchChange) {
                    onGlobalSearchChange(e.target.value);
                    if (activeTab !== 'EXPLORE' && activeTab !== 'MAP') {
                      onTabChange('EXPLORE');
                    }
                  }
                }}
                placeholder="Global search projects across all wards..."
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-emerald-500 rounded-xl pl-8 pr-8 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none transition-all shadow-inner"
              />
              {globalSearchQuery && (
                <button
                  type="button"
                  onClick={() => onGlobalSearchChange && onGlobalSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800/80">
            <button
              id="nav-explore-btn"
              onClick={() => onTabChange('EXPLORE')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'EXPLORE'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              Ward Dashboard
            </button>

            <button
              id="nav-map-btn"
              onClick={() => onTabChange('MAP')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'MAP'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              Geo Map
            </button>

            <button
              id="nav-inspector-btn"
              onClick={() => onTabChange('SOLANA_INSPECTOR')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'SOLANA_INSPECTOR'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              Solana Anchor
            </button>

            <button
              id="nav-readme-btn"
              onClick={() => onTabChange('README')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'README'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Pitch & README
            </button>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Municipal Budgets Button */}
            {onOpenBhaktapurBudget && (
              <button
                type="button"
                onClick={onOpenBhaktapurBudget}
                className="flex items-center gap-1.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-slate-950 font-black px-3 py-1.5 rounded-xl text-xs shadow-md shadow-amber-600/20 transition-all border border-amber-400/50"
              >
                <Landmark className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Municipal Budgets (KMC & Bhaktapur)</span>
                <span className="sm:hidden">Budgets</span>
              </button>
            )}

            {/* Citizen Verification Button */}
            <button
              type="button"
              onClick={onOpenCitizenVerification}
              className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold px-3 py-1.5 rounded-xl text-xs shadow-md shadow-emerald-600/20 transition-all border border-emerald-400/40"
            >
              <Fingerprint className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">KYC Verification</span>
              <span className="sm:hidden">KYC</span>
            </button>

            {/* Persona Switcher Dropdown */}
            <div className="relative group">
              <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-200">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline font-medium">Role:</span>
                <select
                  id="role-select"
                  value={wallet.role}
                  onChange={(e) => onRoleChange(e.target.value as UserRole)}
                  className="bg-transparent font-semibold text-emerald-300 focus:outline-none cursor-pointer pr-1"
                >
                  <option value="CITIZEN" className="bg-slate-900 text-slate-100">Public Citizen (Read-Only)</option>
                  <option value="WARD_OFFICIAL" className="bg-slate-900 text-slate-100">Ward Official (Post Project/Proof)</option>
                  <option value="VERIFIED_ATTESTOR" className="bg-slate-900 text-slate-100">Verified Attestor (Vote/Attest)</option>
                  <option value="SOLANA_AUDITOR" className="bg-slate-900 text-slate-100">Solana Auditor (Anchor Inspector)</option>
                </select>
              </div>
            </div>

            {/* Civic Identity Badge Chip */}
            {wallet.isConnected && wallet.civicIdentity && (
              <button
                type="button"
                onClick={onOpenCitizenVerification}
                title={`Verified Identity: ${wallet.civicIdentity.citizenName} (${wallet.civicIdentity.civicIdentityId})`}
                className="hidden xl:flex items-center gap-2 bg-slate-800/90 hover:bg-slate-750 border border-emerald-500/40 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 transition-all shadow-md group"
              >
                <img 
                  src={wallet.civicIdentity.avatarUrl} 
                  alt={wallet.civicIdentity.citizenName}
                  className="w-5 h-5 rounded-full object-cover border border-emerald-400" 
                />
                <div className="flex flex-col items-start leading-none">
                  <span className="font-extrabold text-white group-hover:text-emerald-300 transition-colors text-[11px]">
                    {wallet.civicIdentity.citizenName}
                  </span>
                  <span className="font-mono text-[9px] text-emerald-400">
                    {wallet.civicIdentity.civicHandle}
                  </span>
                </div>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              </button>
            )}

            {/* Wallet Connect / State Button & Backup Button */}
            <div className="flex items-center gap-1.5">
              <button
                id="wallet-connect-btn"
                onClick={onConnectWallet}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-md ${
                  wallet.isConnected
                    ? 'bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-750'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30'
                }`}
              >
                <Wallet className="w-3.5 h-3.5 text-emerald-400" />
                {wallet.isConnected ? (
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-emerald-300">{wallet.pubkey.slice(0, 4)}...{wallet.pubkey.slice(-4)}</span>
                    <span className="text-[10px] bg-slate-900 px-1.5 py-0.5 rounded text-slate-400 font-mono">
                      {wallet.solBalance.toFixed(1)} SOL
                    </span>
                  </div>
                ) : (
                  <span>Connect Wallet</span>
                )}
              </button>

              {onOpenBackupModal && (
                <button
                  type="button"
                  onClick={onOpenBackupModal}
                  title="Backup / Export Verified Attestor Credentials"
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 hover:border-emerald-500/50 transition-all shadow-md flex items-center justify-center"
                >
                  <Lock className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="sm:hidden pb-2 pt-1">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={globalSearchQuery}
              onChange={(e) => {
                if (onGlobalSearchChange) {
                  onGlobalSearchChange(e.target.value);
                  if (activeTab !== 'EXPLORE' && activeTab !== 'MAP') {
                    onTabChange('EXPLORE');
                  }
                }
              }}
              placeholder="Global search projects across all wards..."
              className="w-full bg-slate-950/90 border border-slate-800 focus:border-emerald-500 rounded-xl pl-8 pr-8 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none"
            />
            {globalSearchQuery && (
              <button
                type="button"
                onClick={() => onGlobalSearchChange && onGlobalSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Nav Bar */}
        <div className="flex lg:hidden items-center justify-around py-2 border-t border-slate-800/80 text-xs">
          <button
            onClick={() => onTabChange('EXPLORE')}
            className={`flex items-center gap-1 px-2 py-1 rounded ${activeTab === 'EXPLORE' ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}
          >
            <Building2 className="w-3.5 h-3.5" /> Dashboard
          </button>
          <button
            onClick={() => onTabChange('MAP')}
            className={`flex items-center gap-1 px-2 py-1 rounded ${activeTab === 'MAP' ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}
          >
            <Map className="w-3.5 h-3.5" /> Geo Map
          </button>
          <button
            onClick={() => onTabChange('SOLANA_INSPECTOR')}
            className={`flex items-center gap-1 px-2 py-1 rounded ${activeTab === 'SOLANA_INSPECTOR' ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}
          >
            <Code2 className="w-3.5 h-3.5" /> Anchor
          </button>
          <button
            onClick={() => onTabChange('README')}
            className={`flex items-center gap-1 px-2 py-1 rounded ${activeTab === 'README' ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}
          >
            <FileText className="w-3.5 h-3.5" /> Pitch
          </button>
        </div>

      </div>
    </header>
  );
};
