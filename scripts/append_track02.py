with open('scripts/build_reactable_pages.py', 'a') as f:
    f.write('''
# 3. TRACK02.HTML (AI Sentry & MCP Studio)
track02_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OmniFlag | Track 02 • AI Sentry & Model Context Protocol</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <link rel="stylesheet" href="editorial.css">
</head>
<body>
  __NAV__

  <section class="section-dark studio-page-header">
    <div class="editorial-container">
      <div class="hero-editorial-badge">
        <span class="pulse-dot-white"></span>
        TRACK 02 &bull; AI AGENTS AND FEATURE FLAGS &bull; $1,000 CASH PRIZE
      </div>
      <h1 class="studio-page-title">
        Autonomous Sentry Agent &amp;<br/>
        Model Context Protocol Studio
      </h1>
      <p class="studio-page-sub">
        Telemetry-driven release guardian with automated SLO circuit-breakers, strict Human-in-the-Loop
        authorization gates, and official Model Context Protocol (MCP) tool exposure for IDE agents.
      </p>
    </div>
  </section>

  <!-- 3D SENTINEL + CONTINUOUS LIVE OSCILLOSCOPE GRAPH -->
  <section class="section-dark" style="padding-top: 0;">
    <div class="editorial-container">
      <div class="studio-content-grid">
        <!-- 3D Sentinel Shield -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>3D Sentinel Shield Polyhedron</h3>
            <span class="category-label-dark" style="margin: 0;">Gyroscopic Guardian Core</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 16px;">
            Dynamic WebGL visualizer of the production gate. Drag to rotate in 3D. Pulses emerald during normal telemetry. Errupts into red shockwaves upon chaos injection until an operator approves quarantine.
          </p>
          <div class="motion-3d-box" id="sentry3DBox">
            <div class="motion-hud">SENTINEL POLYHEDRON &bull; DRAG TO ORBIT</div>
          </div>
        </div>

        <!-- Continuous Real-Time Telemetry Oscilloscope Graph -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Continuous Live SLO Telemetry Stream</h3>
            <span class="btn-pill-primary" style="background: rgba(239, 68, 68, 0.15); color: #EF4444; border-color: rgba(239, 68, 68, 0.4); padding: 4px 12px; font-size: 11px;">
              SLO Boundary: 2.0%
            </span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 14px;">
            Real-time streaming 60fps oscilloscope canvas. Observes live canary error rates against the critical 2.0% SLO threshold.
          </p>
          
          <div class="lively-chart-box" style="position: relative; background: #000000; padding: 12px; border-radius: 8px;">
            <canvas id="liveTelemetryCanvas" width="560" height="170" style="width: 100%; height: 170px; display: block;"></canvas>
            <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 11px; color: var(--text-dark-muted); border-top: 1px solid rgba(255,255,255,0.08); padding-top: 8px; margin-top: 6px;">
              <span>T-60s</span>
              <span>T-30s</span>
              <span id="telemetryCurrentStatus" style="color: var(--accent-emerald); font-weight: 600;">CURRENT: 0.12% (HEALTHY)</span>
            </div>
          </div>

          <div style="margin-top: 16px; display: flex; gap: 10px;">
            <button id="injectAnomalyBtn" class="btn-pill-secondary-dark" style="border-color: rgba(239, 68, 68, 0.5); color: #EF4444;">
              <span data-icon="alertTriangle"></span> Inject 8.5% Outage Anomaly
            </button>
          </div>
        </div>
      </div>

      <!-- SENTRY PROPOSAL & HUMAN-IN-THE-LOOP AUTHORIZATION -->
      <div class="studio-content-grid">
        <!-- Human-in-the-Loop Proposal -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Human-in-the-Loop Proposal Gate</h3>
            <span class="category-label-dark" style="margin: 0;">Zero Blind Mutation</span>
          </div>
          <div id="proposalBox" style="background: #000000; border: 1px solid rgba(16, 185, 129, 0.4); border-radius: var(--radius-inner); padding: 20px; transition: all 0.3s ease;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span id="propHeaderTag" style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-emerald); font-weight: 600;">
                [PROPOSAL] PROMOTE_WINNER &bull; ID: prop_win_984
              </span>
              <span id="propStatusTag" style="font-family: var(--font-mono); font-size: 10px; color: var(--text-dark-muted);">AWAITING OPERATOR</span>
            </div>
            <h4 id="propTitle" style="font-size: 15px; color: #FFFFFF; margin-bottom: 8px;">
              Bayesian Convergence: Promote Variant Speculative
            </h4>
            <p id="propDesc" style="font-size: 13px; color: var(--text-dark-secondary); line-height: 1.6; margin-bottom: 16px;">
              Variant <code>variant_speculative</code> achieved 98.4% Win Probability with +49.0% uplift over 1,600+ requests. Expected loss is negligible.
            </p>
            <div style="display: flex; gap: 10px;">
              <button id="authProposalBtn" class="btn-pill-white" style="flex: 1;">
                <span data-icon="check"></span> Authorize &amp; Apply Mutation via MCP
              </button>
            </div>
          </div>
        </div>

        <!-- Interactive MCP JSON-RPC 2.0 Explorer -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Interactive MCP JSON-RPC 2.0 Client</h3>
            <span class="category-label-dark" style="margin: 0;">Standard Protocol</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 12px;">
            Inspect tools exposed by <code>agent/mcp_server.py</code> to Claude Desktop, Cursor, and Gemini agents:
          </p>
          <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
            <button class="btn-pill-secondary-dark mcp-btn active" data-tool="flagsmith_get_experiment_status" style="font-size: 11px; padding: 6px 14px;">flagsmith_get_experiment_status</button>
            <button class="btn-pill-secondary-dark mcp-btn" data-tool="flagsmith_list_flags" style="font-size: 11px; padding: 6px 14px;">flagsmith_list_flags</button>
            <button class="btn-pill-secondary-dark mcp-btn" data-tool="flagsmith_explain_flag_for_identity" style="font-size: 11px; padding: 6px 14px;">flagsmith_explain_flag_for_identity</button>
          </div>
          <pre id="mcpJsonBox" style="background: #000000; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-inner); padding: 14px; font-family: var(--font-mono); font-size: 11px; color: #FFFFFF; line-height: 1.6; max-height: 200px; overflow-y: auto;">
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "flag_key": "ai_routing_engine",
    "status": "RUNNING",
    "win_probability": 0.984,
    "relative_uplift": 0.490,
    "sample_ratio_mismatch_detected": false,
    "latency_ms": 28.4
  }
}
          </pre>
        </div>
      </div>
    </div>
  </section>

  __FOOTER__

  <script src="icons.js"></script>
  <script src="three_mesh.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      document.querySelectorAll('[data-icon]').forEach(function(el) {
        var icon = el.getAttribute('data-icon');
        if (typeof getIcon === 'function') el.innerHTML = getIcon(icon);
      });

      if (typeof SentryShield3D !== 'undefined') {
        window.sentry3D = new SentryShield3D('sentry3DBox');
      }

      // Continuous 60fps Oscilloscope Canvas
      var cvs = document.getElementById('liveTelemetryCanvas');
      var ctx = cvs ? cvs.getContext('2d') : null;
      var points = [];
      var maxPoints = 60;
      var currentErrorRate = 0.12;
      var isAlertMode = false;

      for (var i = 0; i < maxPoints; i++) {
        points.push(0.10 + Math.random() * 0.08);
      }

      function drawOscilloscope() {
        if (!ctx || !cvs) return;
        var w = cvs.width;
        var h = cvs.height;

        ctx.clearRect(0, 0, w, h);

        // Grid Lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        for (var gy = 30; gy < h; gy += 40) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        // SLO Dotted Boundary (2.0% error rate corresponds to y = 50)
        var sloY = 55;
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, sloY);
        ctx.lineTo(w, sloY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#EF4444';
        ctx.font = '10px monospace';
        ctx.fillText('CRITICAL SLO BOUNDARY (2.0% ERROR)', 10, sloY - 6);

        // Draw Telemetry Line & Shaded Area
        ctx.beginPath();
        var stepX = w / (maxPoints - 1);
        for (var j = 0; j < points.length; j++) {
          // Map error rate 0% - 10% to h-20 - 20
          var y = (h - 20) - (points[j] / 10.0) * (h - 40);
          if (j === 0) ctx.moveTo(0, y);
          else ctx.lineTo(j * stepX, y);
        }

        ctx.strokeStyle = isAlertMode ? '#EF4444' : '#10B981';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Area under curve
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = isAlertMode ? 'rgba(239, 68, 68, 0.18)' : 'rgba(16, 185, 129, 0.12)';
        ctx.fill();
      }

      // Stream loop: tick every 80ms
      setInterval(function() {
        var nextVal;
        if (isAlertMode) {
          nextVal = 8.2 + Math.random() * 0.9;
        } else {
          nextVal = 0.10 + Math.random() * 0.08;
        }
        currentErrorRate = nextVal;
        points.shift();
        points.push(nextVal);
        drawOscilloscope();

        var statusEl = document.getElementById('telemetryCurrentStatus');
        if (statusEl) {
          if (isAlertMode) {
            statusEl.textContent = 'CRITICAL SLO BREACH: ' + nextVal.toFixed(2) + '% (>2.0% SLO)';
            statusEl.style.color = '#EF4444';
          } else {
            statusEl.textContent = 'CURRENT: ' + nextVal.toFixed(2) + '% (HEALTHY)';
            statusEl.style.color = 'var(--accent-emerald)';
          }
        }
      }, 80);

      // Anomaly Injection
      var anomalyBtn = document.getElementById('injectAnomalyBtn');
      var pBox = document.getElementById('proposalBox');
      var pHeader = document.getElementById('propHeaderTag');
      var pTitle = document.getElementById('propTitle');
      var pDesc = document.getElementById('propDesc');
      var authBtn = document.getElementById('authProposalBtn');

      if (anomalyBtn) {
        anomalyBtn.addEventListener('click', function() {
          isAlertMode = true;
          if (window.sentry3D) window.sentry3D.setAlarmState(true);

          if (pBox) pBox.style.borderColor = '#EF4444';
          if (pHeader) {
            pHeader.textContent = '[EMERGENCY_PROPOSAL] SLO_BREACH_CIRCUIT_BREAKER • ID: prop_crit_091';
            pHeader.style.color = '#EF4444';
          }
          if (pTitle) pTitle.textContent = 'CRITICAL INCIDENT: Canary Outage Detected (8.5% Error Rate)';
          if (pDesc) pDesc.textContent = 'Automated release gate tripped. Canary error rate exceeded the 2.0% SLO boundary. Sentry proposes an immediate rollback mutation via Flagsmith MCP to restore baseline stability.';
          if (authBtn) authBtn.innerHTML = '<span data-icon="shieldCheck"></span> Authorize Emergency Rollback via MCP';
          document.querySelectorAll('[data-icon]').forEach(function(el) {
            var icon = el.getAttribute('data-icon');
            if (typeof getIcon === 'function') el.innerHTML = getIcon(icon);
          });
        });
      }

      // Authorization Click
      if (authBtn) {
        authBtn.addEventListener('click', function() {
          isAlertMode = false;
          if (window.sentry3D) window.sentry3D.setAlarmState(false);

          if (pBox) pBox.style.borderColor = 'rgba(16, 185, 129, 0.4)';
          if (pHeader) {
            pHeader.textContent = '[MUTATION_APPLIED] APPLIED_VIA_MCP • ID: prop_exec_200';
            pHeader.style.color = 'var(--accent-emerald)';
          }
          if (pTitle) pTitle.textContent = 'Mitigation Complete: Production Stabilized';
          if (pDesc) pDesc.textContent = 'Flagsmith multivariate weights reverted to Control. P99 latency restored to 64ms. Sentry gate returned to steady-state monitoring.';
          if (authBtn) authBtn.innerHTML = '<span data-icon="check"></span> System Fully Protected &bull; 0 Incidents Pending';
          document.querySelectorAll('[data-icon]').forEach(function(el) {
            var icon = el.getAttribute('data-icon');
            if (typeof getIcon === 'function') el.innerHTML = getIcon(icon);
          });
        });
      }

      // MCP Client Buttons
      var mcpDefs = {
        flagsmith_get_experiment_status: {
          jsonrpc: "2.0", id: 1,
          result: { flag_key: "ai_routing_engine", status: "RUNNING", win_probability: 0.984, relative_uplift: 0.490, sample_ratio_mismatch: false, latency_ms: 24.2 }
        },
        flagsmith_list_flags: {
          jsonrpc: "2.0", id: 2,
          result: { environment: "production", flags: [
            { name: "ai_routing_engine", type: "MULTIVARIATE", enabled: true, arms: 3 },
            { name: "legacy_stripe_tokenization", type: "BOOLEAN", enabled: true, is_stale: true },
            { name: "canary_rag_indexer", type: "BOOLEAN", enabled: false, error_rate: 0.001 }
          ], total: 3 }
        },
        flagsmith_explain_flag_for_identity: {
          jsonrpc: "2.0", id: 3,
          result: { flag_key: "ai_routing_engine", identity: "user_enterprise_982", assigned_variant: "variant_speculative", reason: "Matched segment 'Enterprise Leads' + Hash bucket 24% <= 33% split." }
        }
      };

      document.querySelectorAll('.mcp-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          document.querySelectorAll('.mcp-btn').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          var tool = btn.getAttribute('data-tool');
          var box = document.getElementById('mcpJsonBox');
          if (box && mcpDefs[tool]) {
            box.textContent = JSON.stringify(mcpDefs[tool], null, 2);
          }
        });
      });
    });
  </script>
</body>
</html>
"""

with open('web/track02.html', 'w') as f:
    f.write(track02_content.replace('__NAV__', get_nav('track02')).replace('__FOOTER__', get_footer()))
print('track02.html written successfully')
''')

print("Track02 append script ready")
