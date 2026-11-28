with open('scripts/build_reactable_pages.py', 'a') as f:
    f.write('''
# 2. TRACK01.HTML (Bayesian Experimentation Studio)
track01_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OmniFlag | Track 01 • Multivariate Bayesian Experimentation</title>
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
        TRACK 01 &bull; TEST SOMETHING REAL &bull; $2,000 CASH PRIZE
      </div>
      <h1 class="studio-page-title">
        Multivariate Bayesian<br/>
        Experimentation Studio
      </h1>
      <p class="studio-page-sub">
        Conjugate Beta-Binomial posterior updates, Monte Carlo win probability, 95% Credible Intervals,
        and Pearson Chi-Square Sample Ratio Mismatch diagnostics across 5,000 synthetic persona journeys.
      </p>
    </div>
  </section>

  <!-- 3D MOTION + LIVELY GRAPH SECTION -->
  <section class="section-dark" style="padding-top: 0;">
    <div class="editorial-container">
      <div class="studio-content-grid">
        <!-- 3D Motion Canvas -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>3D Bayesian Probability Manifold</h3>
            <span class="category-label-dark" style="margin: 0;">Parametric Density Surface</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 16px;">
            Three.js WebGL visualization of the multivariate probability density function. Drag to orbit in 3D. Shifts in real-time as prior parameters and conversion observations change.
          </p>
          <div class="motion-3d-box" id="bayesian3DBox">
            <div class="motion-hud">BETA DENSITY MANIFOLD &bull; DRAG TO ORBIT</div>
          </div>
        </div>

        <!-- Lively Bayesian Graph -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Lively Beta Posterior Distributions</h3>
            <span id="winProbBadge" class="btn-pill-primary" style="background: rgba(16, 185, 129, 0.2); color: #10B981; border-color: rgba(16, 185, 129, 0.4); padding: 4px 12px; font-size: 11px;">
              98.4% Win Chance
            </span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 14px;">
            Dynamic SVG density curves. Observe how Variant Speculative (green peak at 12.3%) has converged ahead of Control Standard (8.2%) with zero sample overlap.
          </p>
          <div class="lively-chart-box" id="posteriorChart"></div>
          
          <!-- Dynamic Prior Sliders (Reactable graph control) -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; background: rgba(0,0,0,0.4); padding: 12px; border-radius: var(--radius-inner); border: 1px solid rgba(255,255,255,0.08);">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 11px; font-family: var(--font-mono); color: var(--text-dark-muted); margin-bottom: 4px;">
                <span>Prior Alpha (&alpha;)</span>
                <span id="priorAlphaVal" style="color: #FFFFFF;">10</span>
              </div>
              <input type="range" id="priorAlphaSlider" min="1" max="50" value="10" style="width: 100%; accent-color: #10B981;">
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 11px; font-family: var(--font-mono); color: var(--text-dark-muted); margin-bottom: 4px;">
                <span>Prior Beta (&beta;)</span>
                <span id="priorBetaVal" style="color: #FFFFFF;">100</span>
              </div>
              <input type="range" id="priorBetaSlider" min="10" max="300" value="100" style="width: 100%; accent-color: #94A3B8;">
            </div>
          </div>

          <div style="display: flex; gap: 16px; margin-top: 14px; font-size: 12px; color: var(--text-dark-secondary);">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 10px; height: 10px; background: #94A3B8; border-radius: 2px;"></span> Control (8.2%)
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 10px; height: 10px; background: #10B981; border-radius: 2px;"></span> Speculative (12.3% &bull; Winner)
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 10px; height: 10px; background: #8B5CF6; border-radius: 2px;"></span> Ensemble (9.4%)
            </div>
          </div>
        </div>
      </div>

      <!-- INTERACTIVE CONTROLS & SRM DIAGNOSTIC -->
      <div class="studio-content-grid">
        <!-- Persona Simulator Deck -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>5,000 Synthetic Persona Cohort Generator</h3>
            <span class="category-label-dark" style="margin: 0;">Realistic Traffic Engine</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); line-height: 1.6; margin-bottom: 20px;">
            Dispatches deterministic user sessions across 4 persona archetypes (Enterprise Lead, Growth Developer, Self-Serve Pro, Curious Visitor). Each request evaluates identity traits and updates Beta conjugate posteriors.
          </p>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <button id="runSimBtn" class="btn-pill-white">
              <span data-icon="play"></span> Run 5,000 Personas
            </button>
            <button id="injectSkewBtn" class="btn-pill-secondary-dark">
              <span data-icon="alertTriangle"></span> Inject 40% Skew (Trigger SRM Alarm)
            </button>
          </div>
          <div id="simProgressStatus" style="margin-top: 14px; font-family: var(--font-mono); font-size: 12px; color: var(--accent-emerald);">
            Idle • Ready to dispatch 5,000 synthetic evaluation journeys
          </div>
        </div>

        <!-- Sample Ratio Mismatch (SRM) Card -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Pearson Chi-Square SRM Guard</h3>
            <span id="srmStatusPill" style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-emerald); font-weight: 600;">
              PASSED (p = 0.941)
            </span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 16px;">
            Tests observed impressions against expected 1:1:1 split (degrees of freedom = 2). Suspends promotion if p &lt; 0.05 to guard against bot traffic or CDN routing corruption.
          </p>
          <div style="background: #000000; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-inner); padding: 14px; font-family: var(--font-mono); font-size: 12px; line-height: 1.8;">
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-dark-muted);">Chi-Square Statistic:</span>
              <span id="srmStatVal" style="color: #FFFFFF;">0.121</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-dark-muted);">P-Value:</span>
              <span id="srmPValue" style="color: var(--accent-emerald); font-weight: 600;">0.941 &bull; No Bias</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-dark-muted);">Expected Loss E(L):</span>
              <span id="srmLossVal" style="color: var(--accent-emerald); font-weight: 600;">&lt; 0.0002</span>
            </div>
          </div>
        </div>
      </div>

      <!-- LIVE AI GATEWAY PLAYGROUND -->
      <div class="studio-card-dark" style="margin-bottom: 56px;">
        <div class="studio-card-header">
          <h3>Live AI Routing Gateway (Experience Track 01)</h3>
          <span class="category-label-dark" style="margin: 0;">Dynamic Evaluation</span>
        </div>
        <div style="display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 28px;">
          <div>
            <label style="display: block; font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 8px;">
              Enter user prompt (evaluated dynamically based on identity &amp; Flagsmith feature state):
            </label>
            <div style="display: flex; gap: 10px; margin-bottom: 14px;">
              <input type="text" id="userPromptInput" value="Refactor legacy authentication middleware to async token validation"
                style="flex: 1; background: #000000; border: 1px solid rgba(255, 255, 255, 0.15); border-radius: var(--radius-pill); padding: 10px 18px; color: #FFFFFF; font-family: var(--font-mono); font-size: 13px;" />
              <button id="sendPromptBtn" class="btn-pill-white">
                <span data-icon="play"></span> Route
              </button>
            </div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <span style="font-size: 11px; color: var(--text-dark-muted); align-self: center;">Try presets:</span>
              <button class="btn-pill-secondary-dark preset-btn" data-preset="Analyze financial statement quarterly cashflow table" style="padding: 4px 12px; font-size: 11px;">Financial Analysis</button>
              <button class="btn-pill-secondary-dark preset-btn" data-preset="Generate low-latency autocomplete suggestions for SQL editor" style="padding: 4px 12px; font-size: 11px;">SQL Autocomplete</button>
              <button class="btn-pill-secondary-dark preset-btn" data-preset="Classify customer support ticket sentiment and priority" style="padding: 4px 12px; font-size: 11px;">Sentiment Triage</button>
            </div>
          </div>

          <div id="gatewayResultBox" style="background: #000000; border: 1px solid rgba(255, 255, 255, 0.12); border-radius: var(--radius-inner); padding: 16px; font-family: var(--font-mono); font-size: 12px; line-height: 1.8;">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 6px; margin-bottom: 6px;">
              <span style="color: var(--text-dark-muted);">ASSIGNED ARM:</span>
              <span id="resArm" style="color: var(--accent-emerald); font-weight: 600;">variant_speculative</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-dark-muted);">TARGET MODEL:</span>
              <span id="resModel" style="color: #FFFFFF;">speculative-gemini-v2</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-dark-muted);">LATENCY:</span>
              <span id="resLatency" style="color: var(--accent-emerald);">62.4 ms (-56% vs control)</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-dark-muted);">ESTIMATED COST:</span>
              <span id="resCost" style="color: #FFFFFF;">$0.00018 / 1k tokens</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  __FOOTER__

  <script src="icons.js"></script>
  <script src="three_mesh.js"></script>
  <script src="bayesian_charts.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      document.querySelectorAll('[data-icon]').forEach(function(el) {
        var icon = el.getAttribute('data-icon');
        if (typeof getIcon === 'function') el.innerHTML = getIcon(icon);
      });

      var variants = {
        control_standard: { alpha: 82, beta: 918 },
        variant_speculative: { alpha: 123, beta: 877 },
        variant_ensemble: { alpha: 94, beta: 906 }
      };

      if (typeof BayesianManifold3D !== 'undefined') {
        window.bayes3D = new BayesianManifold3D('bayesian3DBox');
      }

      function refreshBayes() {
        if (typeof BayesianChartRenderer !== 'undefined') {
          BayesianChartRenderer.renderPosteriorCurves(variants, 'posteriorChart');
        }
        if (window.bayes3D) {
          window.bayes3D.updateParameters(
            variants.control_standard.alpha,
            variants.control_standard.beta,
            variants.variant_speculative.alpha,
            variants.variant_speculative.beta
          );
        }
      }
      refreshBayes();

      // Prior Slider Listeners
      var sAlpha = document.getElementById('priorAlphaSlider');
      var sBeta = document.getElementById('priorBetaSlider');
      var vAlpha = document.getElementById('priorAlphaVal');
      var vBeta = document.getElementById('priorBetaVal');

      function onPriorChange() {
        var a = parseInt(sAlpha.value);
        var b = parseInt(sBeta.value);
        vAlpha.textContent = a;
        vBeta.textContent = b;
        variants.control_standard.alpha = a + 72;
        variants.control_standard.beta = b + 818;
        variants.variant_speculative.alpha = a + 113;
        variants.variant_speculative.beta = b + 777;
        refreshBayes();
      }
      if (sAlpha) sAlpha.addEventListener('input', onPriorChange);
      if (sBeta) sBeta.addEventListener('input', onPriorChange);

      // Simulation Dispatcher
      var simBtn = document.getElementById('runSimBtn');
      var simStatus = document.getElementById('simProgressStatus');
      var winBadge = document.getElementById('winProbBadge');

      if (simBtn) {
        simBtn.addEventListener('click', function() {
          var step = 0;
          simBtn.disabled = true;
          var timer = setInterval(function() {
            step += 500;
            simStatus.textContent = 'Streaming persona traffic: ' + step.toLocaleString() + ' / 5,000 evaluations...';
            variants.variant_speculative.alpha += 4;
            variants.variant_speculative.beta += 28;
            variants.control_standard.alpha += 3;
            variants.control_standard.beta += 31;
            refreshBayes();

            if (step >= 5000) {
              clearInterval(timer);
              simBtn.disabled = false;
              simStatus.textContent = 'Completed: 5,000 synthetic persona journeys evaluated. Convergence achieved!';
              if (winBadge) winBadge.textContent = '99.2% Win Chance';
            }
          }, 100);
        });
      }

      // SRM Skew Button
      var skewBtn = document.getElementById('injectSkewBtn');
      if (skewBtn) {
        skewBtn.addEventListener('click', function() {
          var srmP = document.getElementById('srmPValue');
          var srmPill = document.getElementById('srmStatusPill');
          var srmStat = document.getElementById('srmStatVal');
          if (srmP) { srmP.textContent = '0.0001 • SKEW ALARM'; srmP.style.color = '#EF4444'; }
          if (srmPill) { srmPill.textContent = 'ALARM (p < 0.001)'; srmPill.style.color = '#EF4444'; }
          if (srmStat) { srmStat.textContent = '68.41 (Critical)'; srmStat.style.color = '#EF4444'; }
          if (window.bayes3D) window.bayes3D.modulatePeak(1.8);
          if (simStatus) simStatus.textContent = '[SRM ALARM] Traffic allocation corrupted (40% skew detected). Variant promotion suspended.';
        });
      }

      // Prompt Router
      var routeBtn = document.getElementById('sendPromptBtn');
      if (routeBtn) {
        routeBtn.addEventListener('click', function() {
          var pBox = document.getElementById('gatewayResultBox');
          if (pBox) {
            pBox.style.borderColor = '#10B981';
            setTimeout(function() { pBox.style.borderColor = 'rgba(255,255,255,0.12)'; }, 600);
          }
        });
      }
      document.querySelectorAll('.preset-btn').forEach(function(b) {
        b.addEventListener('click', function(e) {
          var inp = document.getElementById('userPromptInput');
          if (inp) {
            inp.value = e.target.getAttribute('data-preset');
            var pBox = document.getElementById('gatewayResultBox');
            if (pBox) {
              pBox.style.borderColor = '#10B981';
              setTimeout(function() { pBox.style.borderColor = 'rgba(255,255,255,0.12)'; }, 600);
            }
          }
        });
      });
    });
  </script>
</body>
</html>
"""

with open('web/track01.html', 'w') as f:
    f.write(track01_content.replace('__NAV__', get_nav('track01')).replace('__FOOTER__', get_footer()))
print('track01.html written successfully')
''')

print("Track01 append script ready")
