import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck, Zap } from 'lucide-react'
import {
  AGENT_PRESETS,
  TOKENS,
  type AgentPolicyConfig,
  type ExecutionMode,
  type PolicyEvaluation,
} from '../lib/intentsModel'

interface Props {
  config: AgentPolicyConfig
  evaluation: PolicyEvaluation
  onChange: (next: AgentPolicyConfig) => void
}

const MODES: { id: ExecutionMode; label: string; tag: string; desc: string }[] = [
  {
    id: 'public',
    label: 'Public Intents',
    tag: 'High Leak',
    desc: 'Standard mainnet settlement. Order size & timing visible.',
  },
  {
    id: 'foreign-confidential',
    label: 'Foreign-to-Foreign',
    tag: 'Partial',
    desc: 'Swap is private, but chain deposit/payout stay public.',
  },
  {
    id: 'embedded-confidential',
    label: 'CONFIDENTIAL_INTENTS',
    tag: 'Recommended',
    desc: 'End-to-end private shard + Signed Intent Execution.',
  },
]

export function PolicyWorkbench({ config, evaluation, onChange }: Props) {
  const update = (patch: Partial<AgentPolicyConfig>) => onChange({ ...config, ...patch })

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="grid md:grid-cols-3 gap-3">
        {AGENT_PRESETS.map((preset) => {
          const active = config.agentName === preset.config.agentName
          return (
            <button
              key={preset.id}
              onClick={() => update(preset.config)}
              className={`text-left rounded-xl p-4 border transition cursor-pointer ${
                active
                  ? 'bg-cyan-500/12 border-cyan-400/60 shadow-lg shadow-cyan-950/40'
                  : 'desk-card hover:border-slate-500/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">{preset.name}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30">
                  {preset.role}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{preset.description}</p>
            </button>
          )
        })}
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-5 gap-5">
        {/* Controls */}
        <div className="desk-card rounded-2xl p-5 lg:col-span-3 space-y-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2.5">
              Execution Mode
            </label>
            <div className="grid sm:grid-cols-3 gap-2.5">
              {MODES.map((m) => {
                const active = config.mode === m.id
                return (
                  <button
                    key={m.id}
                    onClick={() => update({ mode: m.id })}
                    className={`text-left rounded-xl p-3 border transition cursor-pointer ${
                      active
                        ? 'bg-cyan-500/15 border-cyan-400/70'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-semibold text-white">{m.label}</span>
                    </div>
                    <span
                      className={`inline-block text-[10px] font-mono px-1.5 py-0.5 rounded mb-1.5 ${
                        m.id === 'embedded-confidential'
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : m.id === 'foreign-confidential'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {m.tag}
                    </span>
                    <p className="text-[11px] text-slate-400 leading-snug">{m.desc}</p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Origin Asset</label>
              <select
                value={config.originIndex}
                onChange={(e) => update({ originIndex: Number(e.target.value) })}
                className="w-full rounded-lg bg-slate-950/90 border border-slate-700/80 px-3 py-2 text-sm text-white focus:border-cyan-400/70 focus:outline-none"
              >
                {TOKENS.map((t, idx) => (
                  <option key={`${t.symbol}-${t.chain}`} value={idx}>
                    {t.symbol} — {t.chain}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Destination Asset</label>
              <select
                value={config.destIndex}
                onChange={(e) => update({ destIndex: Number(e.target.value) })}
                className="w-full rounded-lg bg-slate-950/90 border border-slate-700/80 px-3 py-2 text-sm text-white focus:border-cyan-400/70 focus:outline-none"
              >
                {TOKENS.map((t, idx) => (
                  <option key={`${t.symbol}-${t.chain}-d`} value={idx}>
                    {t.symbol} — {t.chain}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Order Amount (tokens)</label>
              <input
                type="number"
                min={0}
                value={config.amountTokens}
                onChange={(e) => update({ amountTokens: Number(e.target.value) })}
                className="w-full font-mono rounded-lg bg-slate-950/90 border border-slate-700/80 px-3 py-2 text-sm text-cyan-200 focus:border-cyan-400/70 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Firewall Max Spend ($)</label>
              <input
                type="number"
                min={0}
                value={config.maxSpendUsd}
                onChange={(e) => update({ maxSpendUsd: Number(e.target.value) })}
                className="w-full font-mono rounded-lg bg-slate-950/90 border border-slate-700/80 px-3 py-2 text-sm text-violet-200 focus:border-cyan-400/70 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Slippage (bps)</label>
              <input
                type="number"
                min={1}
                max={1000}
                value={config.slippageBps}
                onChange={(e) => update({ slippageBps: Number(e.target.value) })}
                className="w-full font-mono rounded-lg bg-slate-950/90 border border-slate-700/80 px-3 py-2 text-sm text-white focus:border-cyan-400/70 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 items-end">
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">
                Confidentiality Level (1Click API)
              </label>
              <div className="flex gap-2">
                {(['basic', 'advanced'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    disabled={config.mode === 'public'}
                    onClick={() => update({ confidentiality: lvl })}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono border transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      config.confidentiality === lvl && config.mode !== 'public'
                        ? 'bg-violet-500/20 border-violet-400/60 text-violet-200'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">
                Decouple Window: <span className="font-mono text-cyan-300">{config.decoupleMinutes}m</span>
              </label>
              <input
                type="range"
                min={1}
                max={60}
                value={config.decoupleMinutes}
                onChange={(e) => update({ decoupleMinutes: Number(e.target.value) })}
                className="w-full accent-cyan-400"
              />
            </div>
          </div>
        </div>

        {/* Live Firewall Verdict */}
        <div className="desk-card-accent rounded-2xl p-5 lg:col-span-2 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {evaluation.policyPass ? (
                  <ShieldCheck className="w-5 h-5 text-cyan-400" />
                ) : (
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                )}
                <h3 className="font-semibold text-white">Firewall Verdict</h3>
              </div>
              <span
                className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                  evaluation.policyPass
                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40'
                    : 'bg-rose-500/15 text-rose-300 border-rose-400/40'
                }`}
              >
                {evaluation.policyPass ? 'POLICY PASS' : 'BLOCKED (> MAX)'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                <span className="text-[11px] text-slate-400 block">Privacy Score</span>
                <span className="text-2xl font-bold font-mono text-cyan-300">
                  {evaluation.privacyScore}
                  <span className="text-xs text-slate-500 font-normal"> / 100</span>
                </span>
              </div>
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                <span className="text-[11px] text-slate-400 block">MEV / Leak Risk</span>
                <span
                  className={`text-2xl font-bold font-mono ${
                    evaluation.mevRisk === 'LOW'
                      ? 'text-cyan-300'
                      : evaluation.mevRisk === 'MEDIUM'
                        ? 'text-amber-300'
                        : 'text-rose-400'
                  }`}
                >
                  {evaluation.mevRisk}
                </span>
              </div>
            </div>

            <div className="text-xs font-mono text-slate-300 bg-slate-950/70 border border-slate-800 rounded-lg px-3 py-2 flex items-center justify-between">
              <span className="text-slate-400">Est. Order Value</span>
              <span className={evaluation.policyPass ? 'text-white' : 'text-rose-400 font-bold'}>
                ${evaluation.amountUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })} / $
                {config.maxSpendUsd.toLocaleString()}
              </span>
            </div>

            <div className="space-y-2">
              {evaluation.checks.map((c) => (
                <div
                  key={c.vector}
                  className="rounded-lg bg-slate-950/60 border border-slate-800/90 px-3 py-2 flex items-start gap-2"
                >
                  {c.status === 'protected' ? (
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  ) : c.status === 'partial' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="text-xs font-semibold text-white">{c.vector}</div>
                    <div className="text-[11px] text-slate-400 leading-snug">{c.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-violet-500/10 border border-violet-400/25 p-3 text-xs text-violet-100 flex items-start gap-2">
            <Zap className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
            <span>{evaluation.recommendation}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
