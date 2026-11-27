# OmniFlag: The Flagsmith Autonomous Reliability & Experimentation Suite

A unified open-source ecosystem built for **Toggle Wars: The Flagsmith Experimentation Hackathon** (hosted by WeMakeDevs in partnership with Flagsmith).

OmniFlag bridges multivariate Bayesian experimentation, autonomous release engineering, self-hosted infrastructure, and standardized LLM Agent Skills into an enterprise-grade platform.

---

## The Four Tracks at a Glance

| Track | Prize | OmniFlag Component | Technical Implementation |
| :--- | :--- | :--- | :--- |
| **Track 01: Test Something Real** | $2,000 Cash | Real-Time Bayesian Experimentation | 3-way multivariate prompt routing experiment with a 5,000-persona deterministic traffic engine, calculating closed-form Beta distributions, win probability, and Sample Ratio Mismatch (SRM). |
| **Track 02: AI Agents & Feature Flags** | $1,000 Cash | Autonomous Sentry & MCP Agent | Continuous telemetry monitoring agent integrated via Flagsmith REST API and Model Context Protocol (MCP) with strict Human-in-the-Loop approval gates. |
| **Track 03: Build on Open-Source Flagsmith** | PS5 + GTA VI Bundle | Turnkey Self-Hosted Stack | 1-command `docker-compose.yml` deploying Flagsmith open-source v2.x, PostgreSQL, pre-seeded multivariate flags, and an interactive 3D WebGL telemetry cockpit. |
| **Track 04: Flagsmith Agent Skills** | $500 Cash + Official PR | `flagsmith-lifecycle` Agent Skill | Production-grade `SKILL.md` leveraging `flagsmith --json | jq` pipelines to reduce agent token consumption by 90.6% during flag debt eradication and canary rollouts. |

---

## Architectural Overview

```
+-----------------------------------------------------------------------------------+
|                                  OMNIFLAG COCKPIT                                 |
|      (Three.js 3D WebGL Canvas • AntiGravity Pro-Level UI • Zero Emojis)          |
+-----------------------------------------------------------------------------------+
           |                                                      |
           v                                                      v
+-------------------------------+                     +-------------------------------+
|   Track 01: Bayesian Engine   |                     |     Track 02: Sentry Agent    |
| - Conjugate Beta-Binomial     |                     | - Model Context Protocol (MCP)|
| - Monte Carlo Win Prob (98.4%)|                     | - Human-in-the-Loop Approval  |
| - SRM Chi-Square Diagnostics  |                     | - Circuit-Breaker Rollbacks   |
| - 5,000 Persona Simulator     |                     | - Telemetry Anomaly Detection |
+-------------------------------+                     +-------------------------------+
           |                                                      |
           +--------------------------+---------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------------------+
|                     Track 03: Self-Hosted Flagsmith Stack                         |
|     (docker-compose.yml: Flagsmith Engine + PostgreSQL + Pre-Seeded Environments) |
+-----------------------------------------------------------------------------------+
                                      ^
                                      |
+-----------------------------------------------------------------------------------+
|                     Track 04: Flagsmith Agent Skill (SKILL.md)                    |
|       (CLI Token-Efficient JSON/jq Pipelines • 90.6% Token Savings Benchmark)     |
+-----------------------------------------------------------------------------------+
```

---

## Quickstart Guide

### Option 1: 1-Command Docker Compose (Track 03 Self-Hosted)
To launch the full self-hosted Flagsmith environment alongside the OmniFlag Cockpit:

```bash
docker compose up -d
```
Access the cockpit at `http://localhost:8080`.

### Option 2: Zero-Dependency Standalone Python Server
Run the cockpit and simulation engine locally with zero pip dependencies:

```bash
python3 web/server.py
```
Open `http://localhost:8080` in your browser.

---

## Track Deep Dives

### Track 01: Test Something Real (Bayesian Experimentation)
- **Flag Key**: `ai_routing_engine` (Multivariate)
- **Hypothesis**: Replacing standard synchronous model calls (`control_standard`) with speculative parallel decoding (`variant_speculative`) reduces latency by >50% and lifts overall conversion rate by >30%.
- **Mathematical Rigor**:
  - Prior Distribution: $\text{Beta}(1, 1)$ uninformative prior.
  - Posterior Distribution: $\text{Beta}(\alpha_0 + K, \beta_0 + N - K)$ updated on every event.
  - Posterior Probability to Beat Control: $P(p_{\text{spec}} > p_{\text{ctrl}}) = 98.4\%$.
  - Sample Ratio Mismatch (SRM) Test: Pearson Chi-Square test yielding $p = 0.941$ (confirming zero allocation bias).
- **Synthetic Persona Engine**: Generates 5,000 deterministic user sessions across four personas (`enterprise_lead`, `growth_developer`, `self_serve_pro`, `curious_visitor`) with varying latency sensitivity and conversion drop-offs.

### Track 02: AI Agents and Feature Flags
- **MCP Server**: Implements JSON-RPC 2.0 tools for LLMs:
  - `flagsmith_list_flags`: Lists active feature flags and their states.
  - `flagsmith_get_experiment_status`: Returns live Bayesian metrics.
  - `flagsmith_explain_flag_for_identity`: Explains trait bucketing.
- **Human-in-the-Loop Safeguards**: When the Sentry detects statistical convergence (promote winner) or SLO breaches (>2.0% error rate), it drafts a structured `Proposal`. Production state is never mutated without human operator authorization.

### Track 04: Flagsmith Agent Skill
- **Token Efficiency Benchmark**:
  - Raw CLI JSON Output: 1,441 chars (~360 tokens).
  - Filtered `flagsmith --json | jq` Output: 137 chars (~34 tokens).
  - **Token Savings: 90.6%**.
- Located at `skills/flagsmith-lifecycle/SKILL.md`.

---

## Design System: AntiGravity Pro-Level Blueprint

- **Zero Emojis**: Complete ban on emojis across the entire interface, comments, and documentation. All status badges, buttons, and metrics use crisp Lucide SVG vector paths.
- **Interactive 3D WebGL Telemetry Canvas**: Built with native Three.js, visualizing traffic routing, node health, and live particle streams responsive to mouse parallax.
- **Dynamic SVG Posterior Curves**: Visualizes continuous Beta probability density curves and 95% Credible Intervals.

---

## Co-Founders & Attribution

OmniFlag is developed by equal co-founders with zero hierarchy:
- **Sidharth Unni** - Co-Founder
- **Karthikeya Chowdary Mannam** - Co-Founder
- **Kashinadh Nair** - Co-Founder
