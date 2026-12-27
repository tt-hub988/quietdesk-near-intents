import { ArrowRight, Lock, Server, ShieldCheck } from 'lucide-react'
import { MODE_COMPARISON } from '../lib/intentsModel'

export function ArchitectureCompare() {
  return (
    <div className="space-y-6">
      {/* Diagram */}
      <div className="desk-card-accent rounded-2xl p-6">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5 text-cyan-400" />
          How NEAR Confidential Intents Protects Autonomous Agents
        </h3>
        <div className="grid md:grid-cols-3 gap-4 items-center">
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2">
            <div className="text-xs font-mono text-violet-300">1. Agent Firewall (Local)</div>
            <div className="text-sm font-semibold text-white">Policy + NEP-413 Signature</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Validates max spend, slippage, and balance type (`CONFIDENTIAL_INTENTS`) before
              signing off-chain — zero public mempool broadcast.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-full rounded-xl bg-cyan-500/12 border border-cyan-400/50 p-4 space-y-2 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                <Server className="w-3.5 h-3.5" /> 2. NEAR Private Shard
              </div>
              <div className="text-sm font-semibold text-white">Permissioned PBFT (~200ms)</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                No public RPC, no public mempool, no block explorer. Order sizes, directions, and
                agent cadence remain invisible.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span>TEE-Secured Bridge</span>
              <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
              <span>NEAR Mainnet</span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2">
            <div className="text-xs font-mono text-emerald-300 inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 3. Settlement Outcome
            </div>
            <div className="text-sm font-semibold text-white">Unlinked Confidential Balance</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Funds stay inside your agent’s encrypted balance rather than emitting correlated
              origin-to-destination transfers on public explorers.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="desk-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800">
          <h4 className="text-sm font-semibold text-white">
            Side-by-Side Architecture Comparison (Why Embedded Beats Foreign-to-Foreign)
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider font-mono">
              <tr>
                <th className="px-4 py-3">Dimension</th>
                <th className="px-4 py-3 text-rose-300">Public Intents</th>
                <th className="px-4 py-3 text-amber-300">Foreign-to-Foreign</th>
                <th className="px-4 py-3 text-cyan-300">CONFIDENTIAL_INTENTS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {MODE_COMPARISON.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-900/40">
                  <td className="px-4 py-3 font-medium text-white">{row.feature}</td>
                  <td className="px-4 py-3 text-slate-400">{row.public}</td>
                  <td className="px-4 py-3 text-amber-200/90">{row.foreign}</td>
                  <td className="px-4 py-3 text-cyan-200 font-medium">{row.embedded}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
