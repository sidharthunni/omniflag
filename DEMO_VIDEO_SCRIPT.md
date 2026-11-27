# OmniFlag Demo Video & Presentation Script (Under 3 Minutes)

This script is structured strictly to the Toggle Wars hackathon judging rubric:
1. **The Problem** (0:00 - 0:30)
2. **The Solution & 4-Track Architecture** (0:30 - 1:15)
3. **Live Demonstration** (1:15 - 2:30)
4. **Impact & Conclusion** (2:30 - 2:50)

---

### [0:00 - 0:30] Scene 1: The Problem
**Visual**: Show traditional feature flag dashboard with dozens of stale flags and engineering teams waiting weeks for A/B tests to reach significance.
**Speaker**:
"Feature flags are the backbone of modern continuous delivery, but today's teams face three critical bottlenecks:
First, multivariate experiments take weeks to gather enough traffic to reach statistical significance.
Second, autonomous AI agents lack safe, human-approved interfaces to roll back breaking releases or promote winners.
And third, stale flags accumulate as invisible technical debt rotting our codebases.
We built **OmniFlag**: the autonomous reliability and experimentation suite built directly on Flagsmith."

---

### [0:30 - 1:15] Scene 2: The OmniFlag Architecture
**Visual**: Screen recording showing the OmniFlag Cockpit with the rotating 3D Three.js WebGL telemetry mesh.
**Speaker**:
"OmniFlag unifies all four tracks of Toggle Wars into a single, cohesive developer platform:
- **For Track 03**, OmniFlag runs as a turnkey, 1-command Docker Compose stack embedding open-source Flagsmith and PostgreSQL alongside an interactive WebGL developer cockpit.
- **For Track 01**, we test an AI prompt routing gateway running a 3-way multivariate experiment. Using our built-in 5,000-user synthetic persona engine, OmniFlag updates closed-form Bayesian Beta distributions in real time with automated Sample Ratio Mismatch validation.
- **For Track 02**, our Autonomous Sentry agent continuously watches live telemetry via Model Context Protocol (MCP) and REST APIs.
- And **for Track 04**, we packaged the agent's workflow into a token-frugal Agent Skill that cuts LLM token consumption by over 90%."

---

### [1:15 - 2:00] Scene 3: Live Experimentation & Sentry in Action
**Visual**: Click "Run 5,000 Synthetic Users". Show the numbers updating and the Beta curves sharpening.
**Speaker**:
"Let's see it live. With one click, our synthetic traffic generator streams 5,000 deterministic user sessions with simulated latencies across four distinct developer personas.
Notice how the Bayesian posterior curves converge in real time. Variant Speculative hits 98.4% Win Probability with a +49% conversion uplift.
Now, watch what happens when an error anomaly strikes. We inject an 8.5% error spike into Variant Ensemble.
Instantly, the 3D mesh pulses red, and our Autonomous Sentry triggers an emergency circuit-breaker. But notice our strict Human-in-the-Loop safeguard: the Sentry doesn't blindly alter production; it drafts an emergency rollback proposal and waits for operator approval. With one click, the operator authorizes the action, and the flag state is instantly updated in Flagsmith."

---

### [2:00 - 2:30] Scene 4: Token-Frugal Agent Skill (Track 04)
**Visual**: Click "Run Agent Skill Debt Scan". Show the terminal window with the 90.6% token reduction benchmark.
**Speaker**:
"Finally, in Track 04, coding agents often burn thousands of tokens reading verbose JSON payloads. Our `flagsmith-lifecycle` Agent Skill chains the Flagsmith CLI with precise `jq` filtering, reducing a 360-token response down to just 34 tokens—a 90.6% token reduction while safely finding and pruning stale flags from the codebase."

---

### [2:30 - 2:50] Scene 5: Conclusion & Co-Founders
**Visual**: Show the project footer with Co-Founders Sidharth Unni, Karthikeya Chowdary Mannam, and Kashinadh Nair. Show the GitHub repository link.
**Speaker**:
"OmniFlag was built by equal co-founders Sidharth Unni, Karthikeya Chowdary Mannam, and Kashinadh Nair. The entire codebase is open-source, fully tested, and ready to deploy with one Docker command. Thank you!"
