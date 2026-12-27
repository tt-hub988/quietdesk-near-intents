import { useMemo, useState } from 'react'
import {
  Bot,
  CheckSquare,
  Code2,
  ExternalLink,
  Layers,
  ShieldCheck,
} from 'lucide-react'
import { ArchitectureCompare } from './components/ArchitectureCompare'
import { PayloadBuilder } from './components/PayloadBuilder'
import { PolicyWorkbench } from './components/PolicyWorkbench'
import { ReadinessChecklist } from './components/ReadinessChecklist'
import { evaluatePolicy, type AgentPolicyConfig } from './lib/intentsModel'

type TabId = 'firewall' | 'payloads' | 'architecture' | 'readiness'

const TABS: { id: TabId; label: string; icon: typeof ShieldCheck; desc: string }[] = [
  { id: 'firewall', label: 'Agent Firewall', icon: Bot, desc: 'Policy & Leak Scoring' },
  { id: 'payloads', label: '1Click Payloads', icon: Code2, desc: 'Copy-Ready JSON' },
  { id: 'architecture', label: 'Private Shard', icon: Layers, desc: 'Mode Comparison' },
  { id: 'readiness', label: 'Prod Readiness', icon: CheckSquare, desc: 'Live vs Mainnet' },
]

const INITIAL_CONFIG: AgentPolicyConfig = {
  agentName: 'arb-desk-01.near',
  mode: 'embedded-confidential',
  confidentiality: 'advanced',
  originIndex: 0,
  destIndex: 2,
  amountTokens: 12000,
  slippageBps: 50,
  maxSpendUsd: 25000,
  decoupleMinutes: 15,
  recipientAccount: 'arb-desk-01.near',
  refundAccount: 'arb-desk-01.near',
}

const VALID_TABS: TabId[] = ['firewall', 'payloads', 'architecture', 'readiness']
const VALID_MODES = ['public', 'foreign-confidential', 'embedded-confidential'] as const

function readInitialState(): { tab: TabId; config: AgentPolicyConfig } {
  const params = new URLSearchParams(window.location.search)
  const rawTab = params.get('tab') as TabId | null
  const rawMode = params.get('mode')
  const rawAmount = Number(params.get('amount'))
  return {
    tab: rawTab && VALID_TABS.includes(rawTab) ? rawTab : 'firewall',
    config: {
      ...INITIAL_CONFIG,
      ...(rawMode && (VALID_MODES as readonly string[]).includes(rawMode)
        ? { mode: rawMode as AgentPolicyConfig['mode'] }
        : {}),
      ...(Number.isFinite(rawAmount) && rawAmount > 0 ? { amountTokens: rawAmount } : {}),
    },
  }
}

export default function App() {
  const initial = useMemo(() => readInitialState(), [])
  const [activeTab, setActiveTab] = useState<TabId>(initial.tab)
  const [config, setConfig] = useState<AgentPolicyConfig>(initial.config)
  const evaluation = useMemo(() => evaluatePolicy(config), [config])

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-[#060714]/85 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-tight">QuietDesk</span>
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-400/30">
                  NEAR Confidential Intents × BNB Privacy Hackathon
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Confidential Agent Policy &amp; 1Click Workbench
              </p>
            </div>
          </div>

          <a
            href="https://docs.near-intents.org/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          >
            docs.near-intents.org <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        <section className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 rounded-full px-3 py-1">
            Nomination: Confidential Agents — Stop Strategy &amp; MEV Leakage
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            The <span className="text-cyan-400">Confidential Intent</span> Firewall
            <br className="hidden sm:block" /> for Autonomous AI Agents
          </h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Audit order-flow leakage, enforce max-spend guardrails, compare Foreign-to-Foreign vs
            embedded <code className="text-cyan-300">CONFIDENTIAL_INTENTS</code>, and generate
            ready-to-use NEAR 1Click API payloads.
          </p>
        </section>

        {/* Tabs */}
        <nav
          aria-label="QuietDesk modules"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 bg-slate-950/70 p-1.5 rounded-2xl border border-slate-800/80"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = tab.id === activeTab
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left transition cursor-pointer ${
                  active
                    ? 'bg-cyan-400 text-slate-950 font-semibold shadow-md shadow-cyan-950/50'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${active ? 'text-slate-950' : 'text-cyan-400'}`}
                />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm truncate">{tab.label}</div>
                  <div
                    className={`text-[10px] truncate hidden sm:block ${
                      active ? 'text-slate-900/80' : 'text-slate-500'
                    }`}
                  >
                    {tab.desc}
                  </div>
                </div>
              </button>
            )
          })}
        </nav>

        <section>
          {activeTab === 'firewall' && (
            <PolicyWorkbench config={config} evaluation={evaluation} onChange={setConfig} />
          )}
          {activeTab === 'payloads' && <PayloadBuilder config={config} evaluation={evaluation} />}
          {activeTab === 'architecture' && <ArchitectureCompare />}
          {activeTab === 'readiness' && <ReadinessChecklist />}
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            QuietDesk — Open-source Confidential Agent Firewall for the NEAR Intents track (BNB
            Privacy Hackathon).
          </span>
          <a
            href="https://docs.near-intents.org/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition"
          >
            NEAR Intents Docs
          </a>
        </div>
      </footer>
    </div>
  )
}
