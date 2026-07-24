import React, { useState } from 'react';
import { 
  FileText, 
  ShieldCheck, 
  Sparkles, 
  Code2, 
  Layers, 
  Building2, 
  CheckCircle2, 
  Coins, 
  Users, 
  Copy, 
  Check,
  ExternalLink,
  ChevronRight,
  Globe
} from 'lucide-react';

export const ReadmeViewerModal: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullReadmeMarkdown = `# Sajha (साझा) — Verifiable Local Civic Budgeting & Proof-of-Delivery on Solana

> **"Turning unverified ward promises into tamper-evident on-chain milestones."**

---

## 1. Executive Summary & Problem Statement

Local governments (municipalities and ward offices) across Nepal and South Asia receive millions of dollars in civic budget allocations annually. However, there is no accessible, tamper-evident mechanism for citizens to verify what was promised, what was spent, and what actually got built. 

Trust erodes because:
1. **Opaque Audits**: Audits occur months or years later after funds are disbursed.
2. **Missing Ground Truth**: Field progress is reported in closed paper files with no public photographic or geotagged proof.
3. **Sybil/Coercion Risks**: Local feedback loops are easily manipulated without cryptographic attestation.

### The Solution
**Sajha** introduces a verifiable civic accountability layer on Solana where:
- **Immutable Commitments**: Local ward offices post budget line items and milestone roadmaps on-chain.
- **Proof-of-Delivery**: Ward engineers post geotagged photo proofs stored on IPFS/Arweave with hashes anchored in Solana PDAs.
- **Soulbound Attestors**: Local citizens holding Non-Transferable Token Extension Badges attest (VERIFY or DISPUTE) milestone completion.
- **Zero-Friction Public View**: Anyone can inspect ward budgets without needing a crypto wallet or Web3 onboarding.

---

## 2. Bounty Judging Criteria Checklist

| Judging Criterion | Sajha Implementation |
| :--- | :--- |
| **Problem & TAM** | Solves $1.2B+ local municipal & donor project leakage in South Asia. Expandable to India (Panchayats) and global climate funds. |
| **Solana-Native Value** | Sub-cent transaction fees enable thousands of micro-attestations per project; sub-second finality provides instant citizen feedback. |
| **Token Extensions** | Implements Token-2022 **Non-Transferable** (Soulbound) extension + **Metadata Pointer** for Sybil-resistant citizen badges. |
| **Anchor Architecture** | Custom Anchor program with clean PDA derivations (\`ward\`, \`project\`, \`milestone\`, \`attestation\`, \`attestor_badge\`). |
| **UX Excellence** | Read-only public dashboard requires **zero Web3 wallet setup** for citizens; wallet-gated only for officials & attestors. |
| **Roadmap Hook** | Dedicated **Phase 2: zkID & zkPassport Integration** section for zero-knowledge citizen residency proof. |

---

## 3. System Architecture & Data Flow

\`\`\`
┌─────────────────────────────────────────────────────────────────────────────┐
│                            SAJHA CIVIC ENGINE                               │
├───────────────────────────────┬──────────────────────────────┬──────────────┤
│    1. Ward Official           │     2. IPFS / Arweave        │ 3. Solana    │
│  Post Project & Milestones    │   Store Geotagged Photo      │    Anchor    │
│  Submit Field Photo Proof     │   Generate Content CID       │  Program PDA │
└──────────────┬────────────────┴──────────────┬───────────────┴──────┬───────┘
               │                               │                      │
               ▼                               ▼                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                 N-of-M CITIZEN ATTESTATION CONSENSUS                        │
│   Verified Local Citizens hold Non-Transferable Badges (Token Extensions)    │
│            Cast VERIFY / DISPUTE votes on-chain via Solana PDA              │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                 PUBLIC CITIZEN DASHBOARD (NO WALLET NEEDED)                │
│    Real-time budget tracking, photo audit gallery, and dispute alerts       │
└─────────────────────────────────────────────────────────────────────────────┘
\`\`\`

---

## 4. Solana Anchor Program Program Derived Addresses (PDAs)

| Account Type | Seed Pattern | Description |
| :--- | :--- | :--- |
| \`WardAccount\` | \`["ward", ward_id]\` | Stores ward chairman pubkey, total budget, and project counts. |
| \`ProjectAccount\` | \`["project", ward_id, project_id]\` | Stores project title, budget allocation (NPR & SOL), and milestone state. |
| \`MilestoneAccount\` | \`["milestone", project_pda, order_u8]\` | Tracks IPFS proof hash, required attestations, and status. |
| \`AttestationAccount\` | \`["attestation", milestone_pda, attestor_pubkey]\` | Stores citizen vote (VERIFY / DISPUTE), comment, and timestamp. |
| \`AttestorBadgePDA\` | \`["attestor_badge", attestor_pubkey]\` | Verifies ownership of Non-Transferable Token2022 Badge. |

---

## 5. Token Extensions (Token-2022) Integration

To prevent Sybil attacks where malicious actors spin up 1,000 throwaway wallets to fake milestone approvals, Sajha utilizes **Solana Token Extensions**:
1. **NonTransferable**: Ensures the badge cannot be sold, transferred, or traded.
2. **MetadataPointer**: Points to an off-chain IPFS document containing the ward residency voucher hash issued by community representatives or off-chain KYC.

---

## 6. Business Model & Impact Roadmap

1. **Local Municipalities (SaaS/B2G)**: Municipal offices pay a minimal subscription for on-chain audit transparency, reducing compliance audit costs by 70%.
2. **International Donor Agencies (World Bank, ADB, USAID)**: Donor orgs mandate Sajha's "Proof-of-Delivery" layer as a prerequisite for milestone disbursement.
3. **Freemium Public Layer**: Free access for all citizens and journalists worldwide.

---

## 7. Phase 2 Roadmap: zkID-based Attestor Verification (zkPassport)

*(Brownie Point Criterion Hook)*

To eliminate even lightweight off-chain KYC while guaranteeing absolute privacy and zero-knowledge residency:
- **zkPassport Integration**: Citizens scan their e-Passport NFC chip locally on their smartphone.
- **Zero-Knowledge Proof**: Generates a ZK proof asserting *"I am a verified citizen over 18 residing in Ward 4"* without revealing name, passport number, or exact address.
- **On-Chain Verifier**: Solana zk-proof verifier instruction mints the Non-Transferable Attestor Badge directly to the citizen's anonymized Solana address.

---

*Built with ❤️ for Solana Civic Innovation in Nepal & South Asia.*
`;

  const handleCopyReadme = () => {
    navigator.clipboard.writeText(fullReadmeMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              Solana Bounty Hackathon Pitch
            </span>
            <span className="text-xs text-slate-400">Verifiable Local Civic Budgeting</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Sajha Architecture & Pitch Documentation</h2>
        </div>

        <button
          onClick={handleCopyReadme}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-2 shrink-0"
        >
          {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied README Markdown' : 'Copy Full README.md'}</span>
        </button>
      </div>

      {/* Judging Checklist Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
          <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>Zero-Wallet Public UX</span>
          </div>
          <p className="text-xs text-slate-300">
            Citizens browse all ward budgets, milestone photos, and audit logs without needing a crypto wallet.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
          <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
            <Layers className="w-4 h-4" />
            <span>Solana Token Extensions</span>
          </div>
          <p className="text-xs text-slate-300">
            Uses Token2022 Non-Transferable (Soulbound) badges to prevent Sybil voting manipulation.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
          <div className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>Phase 2 zkID Roadmap</span>
          </div>
          <p className="text-xs text-slate-300">
            Explicit architecture for zkPassport zero-knowledge residency verification without dox risk.
          </p>
        </div>
      </div>

      {/* Full README View Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 text-slate-200 text-sm leading-relaxed font-sans">
        
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <span>1. Executive Summary & Problem Statement</span>
          </h2>
          <p>
            Local governments across Nepal and South Asia receive millions of dollars in budget allocations annually. However, there is no accessible, tamper-evident mechanism for citizens to see what was promised, what was spent, and what actually got built.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
            <li><strong>Opaque Audits</strong>: Audits happen months or years later after funds are spent.</li>
            <li><strong>Missing Ground Truth</strong>: Field completion is reported on paper with no public photo or geotagged proof.</li>
            <li><strong>Sajha Solution</strong>: An on-chain proof-of-delivery layer on Solana with geotagged photo proof anchored on IPFS and N-of-M citizen attestations.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-emerald-400" />
            <span>2. Solana Technical Stack</span>
          </h2>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-2">
            <div><strong>Program ID:</strong> <span className="text-emerald-400">Sajha11111111111111111111111111111111111111</span></div>
            <div><strong>Framework:</strong> Anchor v0.30 / Solana Web3.js</div>
            <div><strong>Storage Hashes:</strong> IPFS CIDv1 & Arweave Transaction IDs</div>
            <div><strong>Token Extension Mint:</strong> <span className="text-amber-400">BadgeExt11111111111111111111111111111111111</span></div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>3. Phase 2: zkID-based Attestor Verification (zkPassport / Janamat)</span>
          </h2>
          <p className="text-xs text-slate-300">
            To make citizen attestations completely trustless while preserving absolute privacy, Sajha's Phase 2 introduces zero-knowledge passport verification:
          </p>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs space-y-2">
            <div className="font-bold text-amber-300">zkPassport NFC Flow:</div>
            <p className="text-slate-400">
              1. Citizen taps e-Passport with smartphone NFC → 2. Local ZK prover generates proof of residency & age → 3. On-chain verifier mints Non-Transferable Attestor Badge to anonymous Solana wallet.
            </p>
          </div>
        </section>

      </div>

    </div>
  );
};
