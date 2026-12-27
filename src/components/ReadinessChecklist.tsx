import { CheckCircle2, ExternalLink, Key, Shield } from 'lucide-react'

const READY_NOW = [
  'Interactive Agent Firewall with live max-spend guard, slippage cap, and MEV leak scoring',
  'Mode switcher comparing Public Intents vs Foreign-to-Foreign Confidential vs Embedded CONFIDENTIAL_INTENTS',
  'Copy-ready JSON payload generator aligned with 1Click API (/v0/quote, /v0/generate-intent, /v0/submit-intent)',
  'Preset playbooks for Arb Execution Agents, MCP Tool Buyers, and DAO Treasury Rebalancers',
]

const PROD_STEPS = [
  {
    title: '1. Obtain Partner JWT',
    desc: 'Register on the NEAR Intents Partner Portal (KYC/KYB) to authenticate production 1Click API requests and solver bus access.',
  },
  {
    title: '2. Pre-Fund Embedded Confidential Balance',
    desc: 'Move agent treasury from public origin chains into CONFIDENTIAL_INTENTS once to eliminate per-trade deposit/payout correlation.',
  },
  {
    title: '3. Sign Intents with NEP-413 Keypair',
    desc: 'Replace the placeholder signature inside /v0/submit-intent with your isolated agent signer (ed25519) inside a KMS or TEE.',
  },
  {
    title: '4. Enforce QuietDesk Limits in CI/Runtime',
    desc: 'Keep maxSpendUsd, allowed assets, and slippageTolerance checks running before every signed intent is dispatched.',
  },
]

export function ReadinessChecklist() {
  return (
    <div className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="desk-card-accent rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-cyan-400" />
              Ready to Use Today (Zero Setup)
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
              Live Demo
            </span>
          </div>
          <div className="space-y-2.5">
            {READY_NOW.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-xs text-slate-200 bg-slate-950/60 border border-cyan-500/15 rounded-xl p-3"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="desk-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-violet-400" />
              Mainnet Deployment Steps
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-400/30">
              Production
            </span>
          </div>
          <div className="space-y-2.5">
            {PROD_STEPS.map((step) => (
              <div
                key={step.title}
                className="bg-slate-950/60 border border-slate-800 rounded-xl p-3"
              >
                <div className="text-xs font-semibold text-white">{step.title}</div>
                <div className="text-[11px] text-slate-400 mt-1 leading-relaxed">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="desk-card rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <span>
          All payload schemas and privacy boundaries follow the official NEAR Intents &amp;
          Confidential Intents developer documentation.
        </span>
        <a
          href="https://docs.near-intents.org/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-medium px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-400/30 shrink-0 transition"
        >
          docs.near-intents.org <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  )
}
