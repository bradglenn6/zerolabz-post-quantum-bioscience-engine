import React from 'react';
import { CheckCircle2, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';

interface BioIpProvenanceCardProps {
  onVerifyClick?: () => void;
  unigasBalance?: number;
  ratchetEpoch?: number;
}

const ARBITRUM_BIOIP = {
  chainName: 'Arbitrum One',
  chainId: 42161,
  registryAddress: '0x1c820680826583681b457bfd4702e2e1314f8c83',
  recordId: 1,
  documentId: 'ddoc-2026-arb-001',
  txHash: '0x82785e10978641090fccfc6eed5f4d76c7f1917f22bbf58562ff310c72d42644',
  blockNumber: 532772692,
  forensicHash: '0x95bb39ac4847fb4c7a712db95ec17e6c78367ef35a2d8f9f4e1e2c6300e04d46',
  ipaMetadataCid: 'QmS4JMRQAk5MPKwds1QtAvDCEJ53keivzkJy3n5rG7z4CS',
  encryption: 'ChaCha20-Poly1305',
  commercialRevShareBps: 500,
} as const;

const shortenHex = (hex: string) => `${hex.slice(0, 8)}...${hex.slice(-6)}`;

export const BioIpProvenanceCard: React.FC<BioIpProvenanceCardProps> = ({
  onVerifyClick,
  unigasBalance = 99982,
  ratchetEpoch = 43,
}) => {
  const arbiscanContractUrl = `https://arbiscan.io/address/${ARBITRUM_BIOIP.registryAddress}`;
  const arbiscanTxUrl = `https://arbiscan.io/tx/${ARBITRUM_BIOIP.txHash}`;
  const ipfsMetadataUrl = `https://ipfs.io/ipfs/${ARBITRUM_BIOIP.ipaMetadataCid}`;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-slate-900">
                ZeroLabz Sovereign BioIP On-Chain Provenance &amp; Licensing
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {ARBITRUM_BIOIP.chainName} Verified (Chain {ARBITRUM_BIOIP.chainId})
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              ZeroLabz / PostLogix Heritage Trust: Data Set 10 Master Archive (5.2M mRNA sequences,
              transient OSKM m&psi; reset architectures, LIP microfluidic manifolds).
            </p>
          </div>
        </div>

        {onVerifyClick ? (
          <button
            type="button"
            onClick={onVerifyClick}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            <ShieldCheck className="h-4 w-4" />
            Verify On-Chain
          </button>
        ) : (
          <a
            href={`${arbiscanContractUrl}#readContract`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            <ShieldCheck className="h-4 w-4" />
            Read Registry
          </a>
        )}
      </div>

      {/* 3-Column Provenance Grid */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {/* Column 1: Sovereign Registry */}
        <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            BioIPRegistry (Non-Pausable)
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-slate-900">
            {shortenHex(ARBITRUM_BIOIP.registryAddress)}
          </div>
          <div className="mt-1 font-mono text-xs text-slate-500">
            Forensic: {shortenHex(ARBITRUM_BIOIP.forensicHash)}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs font-medium text-sky-600">
            <a
              href={arbiscanContractUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              Arbiscan Contract <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={arbiscanTxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              Record #{ARBITRUM_BIOIP.recordId} Tx <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Column 2: On-Chain Licensing & Encryption */}
        <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            On-Chain Licensing &amp; IPFS
          </div>
          <div className="mt-1.5 space-y-1 text-xs font-medium text-emerald-700">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              Non-Commercial Allowed (True)
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              Commercial Remix: 5% ({ARBITRUM_BIOIP.commercialRevShareBps} bps)
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              {ARBITRUM_BIOIP.encryption} &middot; Block {ARBITRUM_BIOIP.blockNumber}
            </span>
            <a
              href={ipfsMetadataUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-sky-600 hover:underline"
            >
              IPFS JSON <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Column 3: UniGas Relayer & Paymaster */}
        <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            UniGas Relayer &amp; Paymaster
          </div>
          <div className="mt-1.5 font-mono text-xl font-bold text-sky-600">
            {unigasBalance.toLocaleString()} &mu;G
          </div>
          <div className="mt-1 flex items-center gap-1 text-xs text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Ratchet Epoch {ratchetEpoch} @ 18 &mu;G/tx
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Cloud Run Gateway Active (us-central1)
          </div>
        </div>
      </div>
    </section>
  );
};

export default BioIpProvenanceCard;