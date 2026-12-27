# QuietDesk — Confidential Intent Firewall for AI Agents

> Built for the **BNB Privacy Hackathon — NEAR Intents ("Confidential Intents")** track ($10,000 USD pool).  
> Nomination: **Confidential Agents**.

**QuietDesk** helps AI agent builders catch strategy & MEV leakage *before* submitting an intent — comparing **Public Intents**, **Foreign-to-Foreign Confidential Swaps**, and **Embedded `CONFIDENTIAL_INTENTS` Balances**, while generating live copy-ready payloads for the **NEAR Intents 1Click API**.

## The Problem QuietDesk Solves

As documented in `docs.near-intents.org`, simply toggling `confidentiality` on a foreign-to-foreign swap only hides the swap leg inside the NEAR private shard — origin deposits and destination payouts still happen on public chains and can be time-correlated to fingerprint autonomous trading, procurement, or treasury agents.

## Key Features

1. **Agent Firewall (Live Policy & Leak Scoring)**  
   Presets for *Arb Execution Agents*, *MCP Tool Buyers*, and *DAO Treasury Rebalancers*. Enforce `maxSpendUsd`, `slippageTolerance`, `confidentiality` (`basic` / `advanced`), and decoupling windows — instant `POLICY PASS` / `BLOCKED` verdict + Privacy Score + MEV Risk.
2. **Live 1Click API Payload Generator**  
   Generates synchronized, copy-ready JSON payloads for `POST /v0/quote`, `POST /v0/generate-intent`, and `POST /v0/submit-intent` (NEP-413 signed intent structure).
3. **Private Shard Architecture Comparison**  
   Visualizes how the NEAR Private Shard (~200ms permissioned PBFT, TEE-secured bridge, no public RPC/explorer) eliminates mempool snooping and strategy fingerprinting.
4. **Production Readiness Checklist**  
   Clearly distinguishes what works out-of-the-box today vs production requirements (Partner JWT, KMS/TEE signer, embedded balance pre-funding).

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Official Reference

- NEAR Intents Documentation: https://docs.near-intents.org/

## License

MIT
