import { useState } from 'react'
import { Check, Code2, Copy } from 'lucide-react'
import {
  buildGenerateIntentPayload,
  buildQuotePayload,
  buildSubmitIntentPayload,
  type AgentPolicyConfig,
  type PolicyEvaluation,
} from '../lib/intentsModel'

interface Props {
  config: AgentPolicyConfig
  evaluation: PolicyEvaluation
}

export function PayloadBuilder({ config, evaluation }: Props) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const cards = [
    {
      key: 'quote',
      method: 'POST',
      endpoint: '/v0/quote',
      badge: 'Step 1',
      desc: 'Requests a quote with confidentiality mode and deposit/recipient/refund balance types synced live to your policy.',
      json: JSON.stringify(buildQuotePayload(config, evaluation), null, 2),
    },
    {
      key: 'generate',
      method: 'POST',
      endpoint: '/v0/generate-intent',
      badge: 'Step 2',
      desc: 'Packages the execution mode and local agent firewall limits (max spend & slippage) before signing.',
      json: JSON.stringify(buildGenerateIntentPayload(config, evaluation), null, 2),
    },
    {
      key: 'submit',
      method: 'POST',
      endpoint: '/v0/submit-intent',
      badge: 'Step 3',
      desc: 'Submits the NEP-413 off-chain signed intent payload — required for embedded CONFIDENTIAL_INTENTS execution.',
      json: JSON.stringify(buildSubmitIntentPayload(config), null, 2),
    },
  ]

  const copy = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1500)
  }

  return (
    <div className="space-y-5">
      <div className="desk-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            Live 1Click API Payload Generator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            All three payloads update live from your Agent Firewall settings — copy directly into
            your agent worker or CI dry-run test.
          </p>
        </div>
        <div className="text-xs font-mono px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 shrink-0">
          Mode: {config.mode}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.key} className="desk-card rounded-2xl overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-violet-300 bg-violet-500/15 border border-violet-400/30 px-2 py-0.5 rounded-full">
                  {card.badge}
                </span>
                <button
                  onClick={() => copy(card.key, card.json)}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
                >
                  {copiedKey === card.key ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-cyan-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
              <div className="font-mono text-sm text-white">
                <span className="text-cyan-400 mr-2">{card.method}</span>
                {card.endpoint}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
            <pre className="p-4 text-[11px] leading-relaxed text-cyan-100/90 bg-slate-950/90 overflow-x-auto flex-1">
              <code>{card.json}</code>
            </pre>
          </div>
        ))}
      </div>
    </div>
  )
}
