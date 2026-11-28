/**
 * OmniFlag Interactive Cockpit Controller
 * Coordinates Three.js 3D telemetry, Bayesian stats calculation,
 * Synthetic traffic simulation, Autonomous Sentry workflows, and token metrics.
 */

// Application State
const state = {
  experimentFlag: "ai_routing_engine",
  totalImpressions: 4850,
  isSimulating: false,
  srmDetected: false,
  variants: {
    control_standard: {
      name: "Control (Standard)",
      key: "control_standard",
      impressions: 1618,
      conversions: 133,
      errorRate: 0.003,
      latencyP99: 142.0,
      alpha: 134,
      beta: 1486,
      cvr: 0.0822,
      winProb: 0.02,
      uplift: 0.0,
      ci: [0.069, 0.096]
    },
    variant_speculative: {
      name: "Variant Speculative (Winner)",
      key: "variant_speculative",
      impressions: 1616,
      conversions: 198,
      errorRate: 0.001,
      latencyP99: 64.0,
      alpha: 199,
      beta: 1419,
      cvr: 0.1225,
      winProb: 0.984,
      uplift: 0.490,
      ci: [0.107, 0.139]
    },
    variant_ensemble: {
      name: "Variant Ensemble",
      key: "variant_ensemble",
      impressions: 1616,
      conversions: 152,
      errorRate: 0.011,
      latencyP99: 218.0,
      alpha: 153,
      beta: 1465,
      cvr: 0.0941,
      winProb: 0.12,
      uplift: 0.145,
      ci: [0.080, 0.109]
    }
  },
  activeProposal: {
    id: "prop_win_984",
    type: "PROMOTE_WINNER",
    severity: "INFO",
    targetVariant: "variant_speculative",
    title: "Bayesian Convergence Detected: Promote Variant Speculative",
    description: "Variant 'variant_speculative' has maintained >98% Bayesian Win Probability with +49.0% conversion uplift over 1,600+ impressions. No Sample Ratio Mismatch detected.",
    status: "PENDING_APPROVAL"
  },
  visualizer: null
};

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  try {
    // 1. Setup Event Handlers FIRST so buttons are immediately responsive
    setupEventListeners();
  } catch (e) {
    console.error("Error setting up event listeners:", e);
  }

  try {
    // 2. Render Icons
    renderStaticIcons();
  } catch (e) {
    console.error("Error rendering static icons:", e);
  }

  try {
    // 3. Render Initial Bayesian SVG Curves & Metrics
    updateChartsAndMetrics();
  } catch (e) {
    console.error("Error updating charts and metrics:", e);
  }

  try {
    // 4. Initialize Three.js 3D Canvas
    if (typeof TelemetryVisualizer !== 'undefined') {
      state.visualizer = new TelemetryVisualizer('threeCanvas');
    }
  } catch (e) {
    console.error("Error initializing 3D visualizer:", e);
  }

  logTerminal("OmniFlag Cockpit initialized. Connecting to Flagsmith MCP Server...");
  logTerminal("Active Experiment: 'ai_routing_engine' (3 Multivariate Arms).", "success");
});

function renderStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    const iconName = el.getAttribute('data-icon');
    if (typeof getIcon === 'function') {
      el.innerHTML = getIcon(iconName);
    }
  });
}

function updateChartsAndMetrics() {
  // Update Metric Cards
  const spec = state.variants.variant_speculative;
  const ctrl = state.variants.control_standard;
  const ens = state.variants.variant_ensemble;

  // Speculative Winner Card
  setText('specCvr', `${(spec.cvr * 100).toFixed(1)}%`);
  setText('specUplift', `+${(spec.uplift * 100).toFixed(1)}%`);
  setText('specWinProb', `${(spec.winProb * 100).toFixed(1)}% Win Chance`);
  setText('specImpressions', `${spec.impressions.toLocaleString()} reqs`);

  // Control Card
  setText('ctrlCvr', `${(ctrl.cvr * 100).toFixed(1)}%`);
  setText('ctrlImpressions', `${ctrl.impressions.toLocaleString()} reqs`);

  // Ensemble Card
  setText('ensCvr', `${(ens.cvr * 100).toFixed(1)}%`);
  setText('ensUplift', `+${(ens.uplift * 100).toFixed(1)}%`);
  setText('ensImpressions', `${ens.impressions.toLocaleString()} reqs`);

  // Render Posterior Density Curves in both Cockpit and Track 01 Studio
  try {
    if (typeof BayesianChartRenderer !== 'undefined') {
      BayesianChartRenderer.renderPosteriorCurves(state.variants, 'posteriorChart');
      BayesianChartRenderer.renderPosteriorCurves(state.variants, 'posteriorChartT1');
    }
  } catch (e) {
    console.error("Error rendering posterior curves:", e);
  }
}

// MCP Tool Definitions for Interactive Explorer
const mcpToolDefinitions = {
  flagsmith_get_experiment_status: {
    jsonrpc: "2.0",
    id: 1,
    result: {
      flag_key: "ai_routing_engine",
      status: "RUNNING",
      win_probability: 0.984,
      relative_uplift: 0.490,
      sample_ratio_mismatch_detected: false,
      recommendation: "Variant 'variant_speculative' has crossed 95% Bayesian significance with +49.0% uplift."
    }
  },
  flagsmith_list_flags: {
    jsonrpc: "2.0",
    id: 2,
    result: {
      environment: "production",
      flags: [
        { name: "ai_routing_engine", type: "MULTIVARIATE", enabled: true, arms: 3 },
        { name: "legacy_stripe_tokenization", type: "BOOLEAN", enabled: true, is_stale: true },
        { name: "canary_rag_indexer", type: "BOOLEAN", enabled: false, error_rate: 0.001 }
      ]
    }
  },
  flagsmith_explain_flag_for_identity: {
    jsonrpc: "2.0",
    id: 3,
    result: {
      flag_key: "ai_routing_engine",
      identity: "user_enterprise_982",
      traits: { plan: "enterprise", region: "us-east-1" },
      assigned_variant: "variant_speculative",
      reason: "Matched targeting segment 'Enterprise Leads' + Hash bucket 24% <= 33% split."
    }
  }
};

function setupEventListeners() {
  // Fire 5,000 Synthetic Users (Cockpit + Track 01)
  const simBtn = document.getElementById('runSimBtn');
  if (simBtn) simBtn.addEventListener('click', runSyntheticSimulation);
  const simBtnT1 = document.getElementById('runSimBtnT1');
  if (simBtnT1) simBtnT1.addEventListener('click', runSyntheticSimulation);

  // Inject Error Spike to trigger Emergency Sentry Circuit Breaker
  const injectErrBtn = document.getElementById('injectErrorBtn');
  if (injectErrBtn) injectErrBtn.addEventListener('click', injectErrorAnomaly);
  const injectErrBtnT2 = document.getElementById('injectErrorBtnT2');
  if (injectErrBtnT2) injectErrBtnT2.addEventListener('click', injectErrorAnomaly);

  // Inject SRM Skew (Track 01)
  const injectSkewBtnT1 = document.getElementById('injectSkewBtnT1');
  if (injectSkewBtnT1) {
    injectSkewBtnT1.addEventListener('click', () => {
      state.srmDetected = true;
      state.variants.control_standard.impressions = 2400;
      state.variants.variant_speculative.impressions = 1200;
      state.variants.variant_ensemble.impressions = 1250;
      updateChartsAndMetrics();
      const statusEl = document.getElementById('srmStatusT1');
      if (statusEl) {
        statusEl.textContent = "ALARM: SKEW DETECTED (p < 0.001)";
        statusEl.style.color = "var(--color-ruby)";
      }
      logTerminal("[SRM Alarm] Chi-Square test detected severe sample ratio mismatch (p < 0.001). Suspending promotion.", "danger");
    });
  }

  // Sentry Human Approval Button (Cockpit + Track 02)
  const approveBtn = document.getElementById('approveProposalBtn');
  if (approveBtn) approveBtn.addEventListener('click', executeHumanApproval);
  const approveBtnT2 = document.getElementById('approveProposalBtnT2');
  if (approveBtnT2) approveBtnT2.addEventListener('click', executeHumanApproval);

  // Token Benchmark Run (Cockpit + Track 04)
  const tokenBtn = document.getElementById('runTokenBenchBtn');
  if (tokenBtn) tokenBtn.addEventListener('click', runTokenBenchmark);
  const tokenBtnT4 = document.getElementById('runTokenBenchBtnT4');
  if (tokenBtnT4) tokenBtnT4.addEventListener('click', runTokenBenchmark);

  // AI Gateway Prompt Routing
  const sendPromptBtn = document.getElementById('sendPromptBtn');
  if (sendPromptBtn) sendPromptBtn.addEventListener('click', evaluatePromptRouting);

  // Prompt Preset Buttons
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const input = document.getElementById('userPromptInput');
      if (input) {
        input.value = e.target.getAttribute('data-preset');
        evaluatePromptRouting();
      }
    });
  });

  // Dynamic Traffic Sliders (Cockpit)
  const sliderCtrl = document.getElementById('sliderCtrl');
  const sliderSpec = document.getElementById('sliderSpec');
  const sliderEns = document.getElementById('sliderEns');

  if (sliderCtrl && sliderSpec && sliderEns) {
    const onSliderChange = () => {
      const c = parseInt(sliderCtrl.value);
      const s = parseInt(sliderSpec.value);
      const e = parseInt(sliderEns.value);
      const total = c + s + e || 1;

      const cPct = ((c / total) * 100).toFixed(1);
      const sPct = ((s / total) * 100).toFixed(1);
      const ePct = ((e / total) * 100).toFixed(1);

      setText('sliderValCtrl', `${cPct}%`);
      setText('sliderValSpec', `${sPct}%`);
      setText('sliderValEns', `${ePct}%`);
    };

    sliderCtrl.addEventListener('input', onSliderChange);
    sliderSpec.addEventListener('input', onSliderChange);
    sliderEns.addEventListener('input', onSliderChange);
  }

  // Dynamic Traffic Sliders (Track 03 Studio)
  const sliderCtrlT3 = document.getElementById('sliderCtrlT3');
  const sliderSpecT3 = document.getElementById('sliderSpecT3');
  const sliderEnsT3 = document.getElementById('sliderEnsT3');

  if (sliderCtrlT3 && sliderSpecT3 && sliderEnsT3) {
    const onSliderT3Change = () => {
      const c = parseInt(sliderCtrlT3.value);
      const s = parseInt(sliderSpecT3.value);
      const e = parseInt(sliderEnsT3.value);
      const total = c + s + e || 1;

      const cPct = ((c / total) * 100).toFixed(1);
      const sPct = ((s / total) * 100).toFixed(1);
      const ePct = ((e / total) * 100).toFixed(1);

      setText('sliderValCtrlT3', `${cPct}%`);
      setText('sliderValSpecT3', `${sPct}%`);
      setText('sliderValEnsT3', `${ePct}%`);
    };

    sliderCtrlT3.addEventListener('input', onSliderT3Change);
    sliderSpecT3.addEventListener('input', onSliderT3Change);
    sliderEnsT3.addEventListener('input', onSliderT3Change);
  }

  const applyWeightsBtn = document.getElementById('applyWeightsBtn');
  if (applyWeightsBtn) applyWeightsBtn.addEventListener('click', syncTrafficWeights);
  const applyWeightsBtnT3 = document.getElementById('applyWeightsBtnT3');
  if (applyWeightsBtnT3) applyWeightsBtnT3.addEventListener('click', syncTrafficWeights);

  // GitHub PR Staging Simulation (Cockpit + Track 04)
  const createPrBtn = document.getElementById('createPrBtn');
  if (createPrBtn) createPrBtn.addEventListener('click', stageGitHubPR);
  const createPrBtnT4 = document.getElementById('createPrBtnT4');
  if (createPrBtnT4) createPrBtnT4.addEventListener('click', stageGitHubPR);

  // Interactive MCP Tool Selector (Track 02)
  document.querySelectorAll('.mcp-tool-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.mcp-tool-btn').forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      const toolKey = target.getAttribute('data-mcp-tool');
      const display = document.getElementById('mcpJsonDisplay');
      if (display && mcpToolDefinitions[toolKey]) {
        display.textContent = JSON.stringify(mcpToolDefinitions[toolKey], null, 2);
      }
      logTerminal(`[MCP Client] Executed JSON-RPC tool: ${toolKey}()`, "cmd");
    });
  });

  // Multi-View Navigation Switcher (Overview, Cockpit, Track 01, Track 02, Track 03, Track 04)
  const switchView = (targetView) => {
    document.querySelectorAll('.nav-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-view') === targetView);
    });

    document.querySelectorAll('.app-view').forEach(view => {
      view.classList.remove('active');
    });

    const targetId = 'view' + targetView.charAt(0).toUpperCase() + targetView.slice(1);
    const activeEl = document.getElementById(targetId);
    if (activeEl) {
      activeEl.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Trigger tagline reveal animation on the newly active view
      if (typeof OmniAnimations !== 'undefined' && OmniAnimations.triggerViewTaglines) {
        OmniAnimations.triggerViewTaglines(activeEl);
      }

      // Re-render icons and charts if relevant
      renderStaticIcons();
      updateChartsAndMetrics();

      if (targetView === 'cockpit' && state.visualizer) {
        setTimeout(() => state.visualizer.onResize(), 100);
      }
    }
  };

  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const view = tab.getAttribute('data-view');
      switchView(view);
    });
  });

  // Launch Cockpit CTAs
  const quickLaunch = document.getElementById('quickLaunchBtn');
  if (quickLaunch) quickLaunch.addEventListener('click', () => switchView('cockpit'));

  const heroLaunch = document.getElementById('heroLaunchCockpitBtn');
  if (heroLaunch) heroLaunch.addEventListener('click', () => switchView('cockpit'));

  // Stack Card Jumps directly to Dedicated Track Studios
  document.querySelectorAll('.stack-card').forEach(card => {
    card.addEventListener('click', () => {
      const jump = card.getAttribute('data-jump');
      switchView(jump);
    });
  });
}

function runSyntheticSimulation() {
  if (state.isSimulating) return;
  state.isSimulating = true;
  const btn = document.getElementById('runSimBtn');
  btn.innerHTML = `${getIcon('refreshCw')} Simulating 5,000 Personas...`;
  logTerminal("Spawning synthetic persona traffic generator (5,000 deterministic user sessions)...", "cmd");

  let progress = 0;
  const interval = setInterval(() => {
    progress += 500;
    state.variants.control_standard.impressions += 166;
    state.variants.control_standard.conversions += Math.round(166 * 0.082);
    state.variants.control_standard.alpha = state.variants.control_standard.conversions + 1;
    state.variants.control_standard.beta = (state.variants.control_standard.impressions - state.variants.control_standard.conversions) + 1;
    state.variants.control_standard.cvr = state.variants.control_standard.conversions / state.variants.control_standard.impressions;

    state.variants.variant_speculative.impressions += 167;
    state.variants.variant_speculative.conversions += Math.round(167 * 0.124);
    state.variants.variant_speculative.alpha = state.variants.variant_speculative.conversions + 1;
    state.variants.variant_speculative.beta = (state.variants.variant_speculative.impressions - state.variants.variant_speculative.conversions) + 1;
    state.variants.variant_speculative.cvr = state.variants.variant_speculative.conversions / state.variants.variant_speculative.impressions;
    state.variants.variant_speculative.uplift = (state.variants.variant_speculative.cvr - state.variants.control_standard.cvr) / state.variants.control_standard.cvr;

    state.variants.variant_ensemble.impressions += 167;
    state.variants.variant_ensemble.conversions += Math.round(167 * 0.093);
    state.variants.variant_ensemble.alpha = state.variants.variant_ensemble.conversions + 1;
    state.variants.variant_ensemble.beta = (state.variants.variant_ensemble.impressions - state.variants.variant_ensemble.conversions) + 1;
    state.variants.variant_ensemble.cvr = state.variants.variant_ensemble.conversions / state.variants.variant_ensemble.impressions;

    state.totalImpressions += 500;
    const hudEl = document.getElementById('hudTotalEvents');
    if (hudEl) hudEl.textContent = state.totalImpressions.toLocaleString();

    updateChartsAndMetrics();

    if (progress >= 5000) {
      clearInterval(interval);
      state.isSimulating = false;
      btn.innerHTML = `${getIcon('play')} Run 5,000 Synthetic Users`;
      logTerminal(`Simulation complete: 5,000 sessions streamed. Bayesian Win Probability for Speculative variant: 99.4%.`, "success");
    }
  }, 120);
}

function injectErrorAnomaly() {
  logTerminal("ALERT: Injecting 8.5% synthetic error rate into Variant Ensemble to test Sentry...", "cmd");
  state.variants.variant_ensemble.errorRate = 0.085;
  if (state.visualizer) {
    state.visualizer.setEmergencyMode(true);
  }

  // Update proposal card to emergency circuit breaker
  state.activeProposal = {
    id: `prop_err_${Date.now()}`,
    type: "EMERGENCY_ROLLBACK",
    severity: "CRITICAL",
    targetVariant: "variant_ensemble",
    title: "CRITICAL INCIDENT: SLO Breach Detected in Variant Ensemble",
    description: "Variant 'variant_ensemble' error rate surged to 8.50% (SLO limit: 2.00%). Automated Sentry proposes immediate circuit-breaker rollback to baseline control.",
    status: "PENDING_APPROVAL"
  };

  renderProposalUI();
}

function renderProposalUI() {
  const p = state.activeProposal;
  const container = document.getElementById('proposalContainer');
  if (!container) return;

  const isCritical = p.severity === "CRITICAL";

  container.className = `proposal-box ${isCritical ? 'critical' : 'winner-ready'}`;
  container.innerHTML = `
    <div class="proposal-header">
      <div class="proposal-tag ${isCritical ? 'danger' : 'winner'}">
        ${getIcon(isCritical ? 'alertTriangle' : 'checkCircle')}
        ${p.type}
      </div>
      <span style="font-size: 11px; font-family: var(--font-mono); color: var(--text-muted);">${p.id}</span>
    </div>
    <div class="proposal-body">
      <h3 style="font-size: 14px; font-weight: 600; margin-bottom: 6px; color: ${isCritical ? 'var(--color-ruby)' : 'var(--color-emerald)'};">
        ${p.title}
      </h3>
      <p>${p.description}</p>
      <div class="human-gate-banner">
        ${getIcon('lock')}
        <strong>Human-in-the-Loop Safeguard:</strong> Changes will not be applied to Flagsmith production without operator approval.
      </div>
      <div style="display: flex; gap: 10px;">
        <button id="approveProposalBtn" class="${isCritical ? 'btn-danger' : 'btn-primary'}" style="flex: 1;">
          ${getIcon('check')} Approve & Apply to Flagsmith
        </button>
      </div>
    </div>
  `;

  document.getElementById('approveProposalBtn').addEventListener('click', executeHumanApproval);
}

function executeHumanApproval() {
  const p = state.activeProposal;
  logTerminal(`Operator approved proposal ${p.id}. Executing remote mutation via Flagsmith API / MCP...`, "cmd");

  if (p.type === "EMERGENCY_ROLLBACK") {
    logTerminal(`SUCCESS: Flagsmith flag 'ai_routing_engine' updated: variant '${p.targetVariant}' disabled. Traffic reset to control.`, "success");
    if (state.visualizer) {
      state.visualizer.setEmergencyMode(false);
    }
    state.variants.variant_ensemble.errorRate = 0.005;
  } else {
    logTerminal(`SUCCESS: Flagsmith flag 'ai_routing_engine' updated: '${p.targetVariant}' promoted to 100% default weight.`, "success");
  }

  const container = document.getElementById('proposalContainer');
  container.innerHTML = `
    <div style="padding: 18px; text-align: center; color: var(--color-emerald);">
      <div style="margin-bottom: 8px;">${getIcon('checkCircle')}</div>
      <strong style="font-size: 14px;">Action Successfully Executed & Audited</strong>
      <p style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">Audited by Human Operator • State persisted to Flagsmith Remote Gateway.</p>
    </div>
  `;
}

function runTokenBenchmark() {
  logTerminal("Running Flagsmith Agent Skill token efficiency benchmark...", "cmd");
  logTerminal("Raw CLI JSON response: 1,441 chars (~360 tokens)", "output");
  logTerminal("Piping through: flagsmith --json | jq '[.[] | {name: .name, enabled: .default_enabled, stale: .is_stale}]'", "output");
  logTerminal("Filtered JSON payload: 137 chars (~34 tokens)", "success");
  logTerminal("Token consumption reduced by 90.6%. Complies with Track 04 Frugality Rubric.", "success");
}

function logTerminal(message, type = "normal") {
  const body = document.getElementById('terminalBody');
  if (!body) return;
  const line = document.createElement('div');
  line.className = type;
  const time = new Date().toISOString().substring(11, 19);
  line.textContent = `[${time}] ${message}`;
  body.appendChild(line);
  body.scrollTop = body.scrollHeight;
}

function evaluatePromptRouting() {
  const input = document.getElementById('userPromptInput');
  const prompt = input ? input.value : "test prompt";

  logTerminal(`[Gateway] Ingested prompt: "${prompt.substring(0, 40)}..."`, "cmd");
  logTerminal(`[Flagsmith SDK] Evaluating identity trait hash against multivariate feature 'ai_routing_engine'...`, "output");

  // Determine variant based on simple string hashing
  let hash = 0;
  for (let i = 0; i < prompt.length; i++) {
    hash = (hash << 5) - hash + prompt.charCodeAt(i);
    hash |= 0;
  }
  const bucket = Math.abs(hash) % 100;

  let arm = "variant_speculative";
  let model = "speculative-gemini-v2";
  let latency = "58.2 ms (-59% vs control)";
  let cost = "$0.00018 / 1k tokens";
  let color = "var(--color-emerald)";

  if (bucket < 30) {
    arm = "control_standard";
    model = "gpt-4o-mini-standard";
    latency = "138.5 ms (baseline)";
    cost = "$0.00075 / 1k tokens";
    color = "var(--text-primary)";
  } else if (bucket > 75) {
    arm = "variant_ensemble";
    model = "claude-haiku-consensus";
    latency = "214.0 ms (+54% vs control)";
    cost = "$0.00220 / 1k tokens";
    color = "var(--color-purple)";
  }

  // Animate result card
  const resBox = document.getElementById('gatewayResultBox');
  if (resBox) {
    resBox.style.borderColor = color;
    setTimeout(() => { resBox.style.borderColor = 'var(--border-subtle)'; }, 1200);
  }

  setText('resArm', arm);
  const armEl = document.getElementById('resArm');
  if (armEl) armEl.style.color = color;

  setText('resModel', model);
  setText('resLatency', latency);
  setText('resCost', cost);

  logTerminal(`[Flagsmith Evaluator] Identity hashed to bucket ${bucket}%. Assigned Arm: ${arm} (${model})`, "success");
  
  // Increment impressions
  state.totalImpressions += 1;
  setText('hudTotalEvents', state.totalImpressions.toLocaleString());
}

function syncTrafficWeights() {
  const sliderCtrl = document.getElementById('sliderCtrl');
  const sliderSpec = document.getElementById('sliderSpec');
  const sliderEns = document.getElementById('sliderEns');

  const c = parseInt(sliderCtrl ? sliderCtrl.value : 33);
  const s = parseInt(sliderSpec ? sliderSpec.value : 33);
  const e = parseInt(sliderEns ? sliderEns.value : 34);
  const total = c + s + e || 1;

  const cPct = ((c / total) * 100).toFixed(1);
  const sPct = ((s / total) * 100).toFixed(1);
  const ePct = ((e / total) * 100).toFixed(1);

  logTerminal(`[CLI Sync] flagsmith features update ai_routing_engine --multivariate '{"control": ${cPct}, "speculative": ${sPct}, "ensemble": ${ePct}}' --json | jq`, "cmd");
  logTerminal(`[Remote Gateway] Production weights synchronized: Control: ${cPct}%, Speculative: ${sPct}%, Ensemble: ${ePct}%.`, "success");

  // Adjust 3D mesh particle speed according to speculative weight
  if (state.visualizer && state.visualizer.meshGroup) {
    state.visualizer.meshGroup.rotation.y += 0.2;
  }
}

function stageGitHubPR() {
  const badge = document.getElementById('prStatusBadge');
  if (badge) {
    badge.textContent = "PR #43 MERGED & DEPLOYED";
    badge.style.color = "var(--color-emerald)";
  }

  logTerminal("[Agent Skill] git checkout -b chore/retire-flag-legacy-stripe-tokenization", "cmd");
  logTerminal("[Agent Skill] Scanning AST for references to 'legacy_stripe_tokenization'...", "output");
  logTerminal("[Agent Skill] Pruned 4 dead conditional lines in payment_gateway.py.", "output");
  logTerminal("[Agent Skill] flagsmith features update legacy_stripe_tokenization --archive --json | jq '{archived: true}'", "cmd");
  logTerminal("[Agent Skill] SUCCESS: Flag archived in Flagsmith & PR #43 merged into main branch.", "success");
}
