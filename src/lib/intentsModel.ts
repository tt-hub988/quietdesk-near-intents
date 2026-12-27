export type ExecutionMode = 'public' | 'foreign-confidential' | 'embedded-confidential'
export type ConfidentialityLevel = 'basic' | 'advanced'
export type BalanceType = 'ORIGIN_CHAIN' | 'INTENTS' | 'CONFIDENTIAL_INTENTS'

export interface TokenOption {
  symbol: string
  chain: string
  assetId: string
  decimals: number
  priceUsd: number
}

export const TOKENS: TokenOption[] = [
  {
    symbol: 'USDC',
    chain: 'BNB Chain',
    assetId: 'nep141:bsc-0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d.omft.near',
    decimals: 18,
    priceUsd: 1,
  },
  {
    symbol: 'USDT',
    chain: 'BNB Chain',
    assetId: 'nep141:bsc-0x55d398326f99059ff775485246999027b3197955.omft.near',
    decimals: 18,
    priceUsd: 1,
  },
  {
    symbol: 'WBNB',
    chain: 'BNB Chain',
    assetId: 'nep141:bsc.omft.near',
    decimals: 18,
    priceUsd: 620,
  },
  {
    symbol: 'USDC',
    chain: 'Base',
    assetId: 'nep141:base-0x833589fcd6edb6e08f4c7c32d4f71b54bda02913.omft.near',
    decimals: 6,
    priceUsd: 1,
  },
  {
    symbol: 'NEAR',
    chain: 'NEAR',
    assetId: 'nep141:wrap.near',
    decimals: 24,
    priceUsd: 4.8,
  },
  {
    symbol: 'ETH',
    chain: 'Arbitrum',
    assetId: 'nep141:arb.omft.near',
    decimals: 18,
    priceUsd: 3300,
  },
]

export interface AgentPolicyConfig {
  agentName: string
  mode: ExecutionMode
  confidentiality: ConfidentialityLevel
  originIndex: number
  destIndex: number
  amountTokens: number
  slippageBps: number
  maxSpendUsd: number
  decoupleMinutes: number
  recipientAccount: string
  refundAccount: string
}

export interface AgentPreset {
  id: string
  name: string
  role: string
  description: string
  config: Partial<AgentPolicyConfig>
}

export const AGENT_PRESETS: AgentPreset[] = [
  {
    id: 'arb',
    name: 'Arb Execution Agent',
    role: 'Trading Bot',
    description: 'Cross-chain rebalancing where public mempools enable sandwiching & copy-trading.',
    config: {
      agentName: 'arb-desk-01.near',
      mode: 'embedded-confidential',
      confidentiality: 'advanced',
      originIndex: 0,
      destIndex: 2,
      amountTokens: 12000,
      slippageBps: 50,
      maxSpendUsd: 25000,
      decoupleMinutes: 15,
    },
  },
  {
    id: 'procurement',
    name: 'MCP Tool Buyer Agent',
    role: 'AI Procurement',
    description: 'Pays external API/data vendors without revealing supplier graph or remaining budget.',
    config: {
      agentName: 'mcp-buyer-04.near',
      mode: 'embedded-confidential',
      confidentiality: 'basic',
      originIndex: 1,
      destIndex: 3,
      amountTokens: 450,
      slippageBps: 30,
      maxSpendUsd: 2000,
      decoupleMinutes: 5,
    },
  },
  {
    id: 'treasury',
    name: 'DAO Treasury Rebalancer',
    role: 'Treasury Ops',
    description: 'Moves funds between BSC and Arbitrum with foreign-to-foreign vs embedded comparison.',
    config: {
      agentName: 'dao-treasury-ops.near',
      mode: 'foreign-confidential',
      confidentiality: 'advanced',
      originIndex: 0,
      destIndex: 5,
      amountTokens: 8500,
      slippageBps: 75,
      maxSpendUsd: 15000,
      decoupleMinutes: 30,
    },
  },
]

export interface LeakCheck {
  vector: string
  status: 'protected' | 'partial' | 'exposed'
  detail: string
}

export interface PolicyEvaluation {
  privacyScore: number
  mevRisk: 'LOW' | 'MEDIUM' | 'HIGH'
  policyPass: boolean
  amountUsd: number
  depositType: BalanceType
  recipientType: BalanceType
  refundType: BalanceType
  checks: LeakCheck[]
  recommendation: string
}

export function evaluatePolicy(cfg: AgentPolicyConfig): PolicyEvaluation {
  const origin = TOKENS[cfg.originIndex] ?? TOKENS[0]
  const amountUsd = cfg.amountTokens * origin.priceUsd
  const policyPass = amountUsd <= cfg.maxSpendUsd

  let depositType: BalanceType = 'ORIGIN_CHAIN'
  let recipientType: BalanceType = 'ORIGIN_CHAIN'
  let refundType: BalanceType = 'ORIGIN_CHAIN'

  if (cfg.mode === 'embedded-confidential') {
    depositType = 'CONFIDENTIAL_INTENTS'
    recipientType = 'CONFIDENTIAL_INTENTS'
    refundType = 'CONFIDENTIAL_INTENTS'
  } else if (cfg.mode === 'foreign-confidential') {
    depositType = 'ORIGIN_CHAIN'
    recipientType = 'ORIGIN_CHAIN'
    refundType = 'ORIGIN_CHAIN'
  } else {
    depositType = 'INTENTS'
    recipientType = 'INTENTS'
    refundType = 'INTENTS'
  }

  let privacyScore = 24
  let mevRisk: 'LOW' | 'MEDIUM' | 'HIGH' = 'HIGH'
  let checks: LeakCheck[] = []
  let recommendation = ''

  if (cfg.mode === 'public') {
    privacyScore = 22
    mevRisk = 'HIGH'
    checks = [
      {
        vector: 'Order Size & Direction',
        status: 'exposed',
        detail: 'Visible to solvers, observers, and block explorers on NEAR mainnet.',
      },
      {
        vector: 'MEV / Copy-Trading',
        status: 'exposed',
        detail: 'Recurring agent trade patterns can be fingerprinted and front-run.',
      },
      {
        vector: 'Deposit / Payout Timing',
        status: 'exposed',
        detail: 'Public origin deposit and destination payout link sender to receiver.',
      },
      {
        vector: 'Balance Privacy',
        status: 'exposed',
        detail: 'Full treasury balance readable via public RPC.',
      },
    ]
    recommendation =
      'Switch to Embedded CONFIDENTIAL_INTENTS with Signed Intent Execution to move order flow onto the NEAR private shard.'
  } else if (cfg.mode === 'foreign-confidential') {
    privacyScore = cfg.decoupleMinutes >= 15 ? 64 : 52
    mevRisk = 'MEDIUM'
    checks = [
      {
        vector: 'Swap Execution & Routing',
        status: 'protected',
        detail: `Settled privately inside NEAR private shard (~200ms PBFT, ${cfg.confidentiality} mode).`,
      },
      {
        vector: 'MEV / Sandwich Attacks',
        status: 'protected',
        detail: 'No public RPC, mempool, or explorer inside the private shard.',
      },
      {
        vector: 'Deposit / Payout Timing',
        status: 'partial',
        detail:
          'Foreign-to-foreign leg deposits & payouts stay public on origin/dest chains and can be time-correlated.',
      },
      {
        vector: 'Balance Privacy',
        status: 'partial',
        detail: 'External wallet balances remain visible before deposit and after payout.',
      },
    ]
    recommendation =
      'Good step up from public swaps. For autonomous agents running repeatedly, pre-fund an embedded CONFIDENTIAL_INTENTS balance to eliminate public deposit/payout correlation.'
  } else {
    privacyScore = cfg.confidentiality === 'advanced' ? 95 : 88
    mevRisk = 'LOW'
    checks = [
      {
        vector: 'Order Size & Direction',
        status: 'protected',
        detail: 'Hidden on NEAR private shard via permissioned PBFT validators.',
      },
      {
        vector: 'MEV / Copy-Trading',
        status: 'protected',
        detail: 'Signed Intent Execution skips public mempool & external deposit correlation.',
      },
      {
        vector: 'Deposit / Payout Timing',
        status: 'protected',
        detail: `Both ends remain inside CONFIDENTIAL_INTENTS (decoupled window: ${cfg.decoupleMinutes} min).`,
      },
      {
        vector: 'Balance Privacy',
        status: 'protected',
        detail: 'Confidential balance is shielded from public RPC and block explorers.',
      },
    ]
    recommendation =
      'Optimal agent posture: pair with a hard max-spend firewall and Partner JWT authentication before going live on production endpoints.'
  }

  return {
    privacyScore,
    mevRisk,
    policyPass,
    amountUsd,
    depositType,
    recipientType,
    refundType,
    checks,
    recommendation,
  }
}

export function toAtomicAmount(amount: number, decimals: number): string {
  const safe = Number.isFinite(amount) && amount > 0 ? amount : 0
  // Avoid floating point overflow for 18/24 decimals
  const scaled = Math.round(safe * 10000)
  const base = BigInt(scaled)
  if (decimals >= 4) {
    return (base * 10n ** BigInt(decimals - 4)).toString()
  }
  return (base / 10n ** BigInt(4 - decimals)).toString()
}

export function buildQuotePayload(cfg: AgentPolicyConfig, ev: PolicyEvaluation) {
  const origin = TOKENS[cfg.originIndex] ?? TOKENS[0]
  const dest = TOKENS[cfg.destIndex] ?? TOKENS[2]
  const deadline = new Date(Date.now() + cfg.decoupleMinutes * 60_000).toISOString()

  return {
    dry: true,
    swapType: 'EXACT_INPUT',
    slippageTolerance: cfg.slippageBps,
    originAsset: origin.assetId,
    depositType: ev.depositType,
    destinationAsset: dest.assetId,
    amount: toAtomicAmount(cfg.amountTokens, origin.decimals),
    recipient: cfg.recipientAccount,
    recipientType: ev.recipientType,
    refundTo: cfg.refundAccount,
    refundType: ev.refundType,
    ...(cfg.mode !== 'public' ? { confidentiality: cfg.confidentiality } : {}),
    deadline,
  }
}

export function buildGenerateIntentPayload(cfg: AgentPolicyConfig, ev: PolicyEvaluation) {
  const origin = TOKENS[cfg.originIndex] ?? TOKENS[0]
  const dest = TOKENS[cfg.destIndex] ?? TOKENS[2]

  return {
    quoteId: 'qte_confidential_demo_01J9X',
    signerAccountId: cfg.agentName,
    executionMode:
      cfg.mode === 'embedded-confidential'
        ? 'SIGNED_CONFIDENTIAL_INTENT'
        : cfg.mode === 'foreign-confidential'
          ? 'CONFIDENTIAL_FOREIGN_TO_FOREIGN'
          : 'PUBLIC_INTENT',
    policyGuard: {
      maxSpendUsd: cfg.maxSpendUsd,
      estimatedOrderUsd: Number(ev.amountUsd.toFixed(2)),
      allowed: ev.policyPass,
      slippageBps: cfg.slippageBps,
    },
    pair: `${origin.symbol} (${origin.chain}) -> ${dest.symbol} (${dest.chain})`,
  }
}

export function buildSubmitIntentPayload(cfg: AgentPolicyConfig) {
  return {
    signedData: {
      standard: 'nep413',
      payload: {
        message: `<base64-encoded intent for ${cfg.agentName}>`,
        nonce: '<32-byte random nonce>',
        recipient: 'intents.near',
      },
      publicKey: 'ed25519:<agent-signer-pubkey>',
      signature: 'ed25519:<offline-wallet-signature>',
    },
    quoteHashes: ['<quote-hash-from-v0-quote>'],
  }
}

export const MODE_COMPARISON = [
  {
    feature: 'Swap Execution & Price Discovery',
    public: 'Public NEAR mainnet',
    foreign: 'Private shard (~200ms PBFT)',
    embedded: 'Private shard (~200ms PBFT)',
  },
  {
    feature: 'Public RPC / Block Explorer',
    public: 'Fully visible',
    foreign: 'Hidden during swap',
    embedded: 'Hidden end-to-end',
  },
  {
    feature: 'Origin Deposit & Dest Payout',
    public: 'Public & linkable',
    foreign: 'Public & time-correlatable',
    embedded: 'Stays inside CONFIDENTIAL_INTENTS',
  },
  {
    feature: 'Agent Strategy Fingerprint Risk',
    public: 'HIGH (easy to copy/sandwich)',
    foreign: 'MEDIUM (edge correlation)',
    embedded: 'LOW (Signed Intent Execution)',
  },
  {
    feature: 'Auth for Production API',
    public: 'Partner JWT (recommended)',
    foreign: 'Partner JWT',
    embedded: 'Partner JWT + Signed Intent',
  },
]
