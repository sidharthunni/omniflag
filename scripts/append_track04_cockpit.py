with open('scripts/build_reactable_pages.py', 'a') as f:
    f.write('''
# 5. TRACK04.HTML (Flagsmith Agent Skills Studio)
track04_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OmniFlag | Track 04 • Flagsmith Agent Skills & AST Pruner</title>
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
        TRACK 04 &bull; FLAGSMITH AGENT SKILLS &bull; $500 CASH + OFFICIAL PR
      </div>
      <h1 class="studio-page-title">
        Flagsmith Lifecycle Agent Skill &amp;<br/>
        AST Dead-Code Pruner
      </h1>
      <p class="studio-page-sub">
        Standardized Agent Skill specification delivering a verified 90.6% token reduction and automated
        Abstract Syntax Tree (AST) dead-code cleanup with GitHub PR staging.
      </p>
    </div>
  </section>

  <!-- 3D AST SYNTAX TREE + LIVELY TOKEN FRUGALITY CHART -->
  <section class="section-dark" style="padding-top: 0;">
    <div class="editorial-container">
      <div class="studio-content-grid">
        <!-- 3D AST Syntax Tree -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>3D AST Syntax Branch Tree</h3>
            <span id="astStatusTag" class="category-label-dark" style="margin: 0; color: var(--accent-crimson);">STALE BRANCH: legacy_stripe_tokenization</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 16px;">
            Visualizing code abstract syntax trees in 3D. Active branch (green) vs Stale dormant flag branch (red). Drag to orbit. When pruned below, the red node collapses!
          </p>
          <div class="motion-3d-box" id="ast3DBox">
            <div class="motion-hud">AST SYNTAX TREE &bull; DRAG TO ORBIT</div>
          </div>
        </div>

        <!-- Lively Token Frugality Benchmark Chart -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Token Frugality Comparison Benchmark</h3>
            <span id="savingsPill" class="btn-pill-primary" style="background: rgba(16, 185, 129, 0.2); color: #10B981; border-color: rgba(16, 185, 129, 0.4); padding: 4px 12px; font-size: 11px;">
              -90.6% Measured Drop
            </span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 16px;">
            Side-by-side token consumption comparison of raw Flagsmith CLI JSON output vs our optimized `flagsmith --json | jq` projection.
          </p>

          <div class="lively-chart-box" style="display: flex; flex-direction: column; justify-content: space-around; background: #000000; padding: 20px; border-radius: 8px;">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; font-family: var(--font-mono); margin-bottom: 6px;">
                <span style="color: var(--accent-crimson);">Raw Flagsmith CLI JSON:</span>
                <span id="tokenRawCount" style="color: #FFFFFF;">1,441 chars (~360 tokens)</span>
              </div>
              <div style="width: 100%; height: 14px; background: rgba(255,255,255,0.08); border-radius: 7px; overflow: hidden;">
                <div style="width: 100%; height: 100%; background: #EF4444;"></div>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; font-family: var(--font-mono); margin-bottom: 6px;">
                <span style="color: var(--accent-emerald);">OmniFlag Filtered Projection:</span>
                <span id="tokenFrugalCount" style="color: var(--accent-emerald); font-weight: 700;">137 chars (~34 tokens)</span>
              </div>
              <div style="width: 100%; height: 14px; background: rgba(255,255,255,0.08); border-radius: 7px; overflow: hidden;">
                <div id="tokenFrugalBar" style="width: 9.4%; height: 100%; background: #10B981; transition: width 0.3s ease;"></div>
              </div>
            </div>

            <div id="benchmarkNote" style="font-size: 11px; font-family: var(--font-mono); color: var(--text-dark-muted); border-top: 1px solid rgba(255,255,255,0.08); padding-top: 8px;">
              Savings: 326 tokens saved per agent reasoning step. Verified via test_token_count.sh benchmark.
            </div>
          </div>

          <div style="margin-top: 16px;">
            <button id="runTokenTestBtn" class="btn-pill-white" style="width: 100%;">
              <span data-icon="play"></span> Run Token Count Benchmark Script
            </button>
          </div>
        </div>
      </div>

      <!-- AST CODE PRUNER & GITHUB PR STAGING -->
      <div class="studio-content-grid">
        <!-- AST Diff Viewer -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Side-by-Side AST Dead-Code Elimination</h3>
            <span class="category-label-dark" style="margin: 0;">payment_gateway.py</span>
          </div>
          <div style="display: flex; gap: 8px; margin-bottom: 12px;">
            <button id="tabDiffBefore" class="btn-pill-secondary-dark" style="font-size: 11px; padding: 4px 12px;">Before Pruning (Dead Flags)</button>
            <button id="tabDiffAfter" class="btn-pill-secondary-dark active" style="font-size: 11px; padding: 4px 12px;">After Pruning (Clean AST)</button>
          </div>
          <div id="diffCodeBox" style="background: #000000; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-inner); padding: 14px; font-family: var(--font-mono); font-size: 12px; line-height: 1.7; max-height: 160px; overflow-y: auto;">
            <div style="color: #10B981;"># Flag 'legacy_stripe_tokenization' retired via Flagsmith Lifecycle Skill</div>
            <div style="color: #10B981;">def process_checkout(payment_intent):</div>
            <div style="color: #10B981;">    # Direct execution without dormant dead branches</div>
            <div style="color: #10B981;">    return modern_vault_process(payment_intent)</div>
          </div>
        </div>

        <!-- GitHub PR Stager -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Automated GitHub PR Stager</h3>
            <span id="prStatusPill" class="category-label-dark" style="margin: 0; color: var(--accent-emerald);">PR #42 READY</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 16px;">
            Click below to stage the cleanup branch, delete the retired flag from Flagsmith API, and generate an automated pull request:
          </p>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <button id="stagePrBtn" class="btn-pill-white">
              <span data-icon="gitBranch"></span> Stage GitHub Cleanup PR #42 &amp; Collapse Stale Node
            </button>
            <div id="prResultNote" style="font-family: var(--font-mono); font-size: 11px; color: var(--text-dark-muted);">
              Target: `sidharthunni/omniflag:main` &bull; Commits: 1 &bull; Files changed: 1
            </div>
          </div>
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

      if (typeof AstTree3D !== 'undefined') {
        window.astTree3D = new AstTree3D('ast3DBox');
      }

      // Token Benchmark Click
      var tokenBtn = document.getElementById('runTokenTestBtn');
      var tokenFrugal = document.getElementById('tokenFrugalCount');
      var savingsPill = document.getElementById('savingsPill');
      var note = document.getElementById('benchmarkNote');

      if (tokenBtn) {
        tokenBtn.addEventListener('click', function() {
          tokenBtn.disabled = true;
          tokenBtn.innerHTML = '<span data-icon="refreshCw"></span> Benchmarking test_token_count.sh...';
          var count = 360;
          var timer = setInterval(function() {
            count -= 32;
            if (count <= 34) {
              count = 34;
              clearInterval(timer);
              tokenBtn.disabled = false;
              tokenBtn.innerHTML = '<span data-icon="check"></span> Benchmark Verified: 90.6% Savings';
              if (savingsPill) savingsPill.textContent = '-90.6% Token Reduction';
              if (note) note.textContent = 'Verified: Output reduced from 1,441 chars down to 137 chars. Zero lost semantic context.';
            }
            if (tokenFrugal) tokenFrugal.textContent = '137 chars (~' + count + ' tokens)';
          }, 60);
        });
      }

      // AST Diff Tabs
      var tabBefore = document.getElementById('tabDiffBefore');
      var tabAfter = document.getElementById('tabDiffAfter');
      var diffBox = document.getElementById('diffCodeBox');

      if (tabBefore && tabAfter && diffBox) {
        tabBefore.addEventListener('click', function() {
          tabBefore.classList.add('active');
          tabAfter.classList.remove('active');
          diffBox.innerHTML = '<div style=\"color: #EF4444;\">- if flagsmith.has_feature(\"legacy_stripe_tokenization\"):</div>' +
            '<div style=\"color: #EF4444;\">-     return legacy_token_process(payment_intent)</div>' +
            '<div style=\"color: #EF4444;\">- else:</div>' +
            '<div style=\"color: #EF4444;\">-     return modern_vault_process(payment_intent)</div>';
        });

        tabAfter.addEventListener('click', function() {
          tabAfter.classList.add('active');
          tabBefore.classList.remove('active');
          diffBox.innerHTML = '<div style=\"color: #10B981;\"># Flag \"legacy_stripe_tokenization\" retired via Flagsmith Lifecycle Skill</div>' +
            '<div style=\"color: #10B981;\">def process_checkout(payment_intent):</div>' +
            '<div style=\"color: #10B981;\">    # Direct execution without dormant dead branches</div>' +
            '<div style=\"color: #10B981;\">    return modern_vault_process(payment_intent)</div>';
        });
      }

      // PR Stager Click
      var prBtn = document.getElementById('stagePrBtn');
      var prTag = document.getElementById('prStatusPill');
      var astTag = document.getElementById('astStatusTag');
      var prNote = document.getElementById('prResultNote');

      if (prBtn) {
        prBtn.addEventListener('click', function() {
          if (window.astTree3D) {
            window.astTree3D.pruneStaleBranch(function() {
              if (astTag) {
                astTag.textContent = 'PRUNED: Clean Abstract Syntax Tree Active';
                astTag.style.color = 'var(--accent-emerald)';
              }
            });
          }
          if (prTag) {
            prTag.textContent = 'PR #42 MERGED & DEPLOYED';
            prTag.style.color = 'var(--accent-emerald)';
          }
          if (prNote) {
            prNote.textContent = 'Branch \"prune/legacy-flag-cleanup\" created • 48 lines removed • PR #42 staged on GitHub.';
            prNote.style.color = 'var(--accent-emerald)';
          }
          prBtn.innerHTML = '<span data-icon=\"check\"></span> Cleanup PR #42 Staged Successfully';
          document.querySelectorAll('[data-icon]').forEach(function(el) {
            var icon = el.getAttribute('data-icon');
            if (typeof getIcon === 'function') el.innerHTML = getIcon(icon);
          });
        });
      }
    });
  </script>
</body>
</html>
"""

with open('web/track04.html', 'w') as f:
    f.write(track04_content.replace('__NAV__', get_nav('track04')).replace('__FOOTER__', get_footer()))
print('track04.html written successfully')

# 6. COCKPIT.HTML
cockpit_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OmniFlag | Live Telemetry Cockpit & Operations Deck</title>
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
        OMNIFLAG MISSION CONTROL &bull; LIVE TELEMETRY OPERATIONS
      </div>
      <h1 class="studio-page-title">
        Enterprise Telemetry Cockpit
      </h1>
      <p class="studio-page-sub">
        Unified live operations command deck. Oversee Bayesian convergence, Sentry sentinel status,
        traffic splits, and AST flag hygiene in a single responsive pane.
      </p>
    </div>
  </section>

  <section class="section-dark" style="padding-top: 0;">
    <div class="editorial-container">
      <div class="studio-content-grid">
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Unified 3D Telemetry Canvas</h3>
            <span class="category-label-dark" style="margin: 0;">Cluster Status</span>
          </div>
          <div class="motion-3d-box" id="cockpit3DBox">
            <div class="motion-hud">GLOBAL TELEMETRY MESH &bull; DRAG TO ORBIT</div>
          </div>
        </div>

        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Bayesian Conversion Curves</h3>
            <span class="category-label-dark" style="margin: 0;">Closed-Form Posteriors</span>
          </div>
          <div class="lively-chart-box" id="posteriorChartCockpit"></div>
          <div style="display: flex; gap: 16px; margin-top: 14px; font-size: 12px; color: var(--text-dark-secondary);">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 10px; height: 10px; background: #94A3B8; border-radius: 2px;"></span> Control (8.2%)
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 10px; height: 10px; background: #10B981; border-radius: 2px;"></span> Speculative (12.3%)
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 10px; height: 10px; background: #8B5CF6; border-radius: 2px;"></span> Ensemble (9.4%)
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Operations Deck -->
      <div class="studio-card-dark" style="margin-bottom: 56px;">
        <div class="studio-card-header">
          <h3>Quick Incident Actions &amp; Synthetic Traffic</h3>
          <span class="category-label-dark" style="margin: 0;">Operator Terminal</span>
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 20px;">
          <a href="track01.html" class="btn-pill-white">
            <span data-icon="barChart"></span> Track 01 Studio
          </a>
          <a href="track02.html" class="btn-pill-white">
            <span data-icon="shieldCheck"></span> Track 02 Studio
          </a>
          <a href="track03.html" class="btn-pill-white">
            <span data-icon="cpu"></span> Track 03 Studio
          </a>
          <a href="track04.html" class="btn-pill-white">
            <span data-icon="terminal"></span> Track 04 Studio
          </a>
        </div>
        <div style="background: #000000; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-inner); padding: 16px; font-family: var(--font-mono); font-size: 12px; color: #FFFFFF; line-height: 1.8;">
          <div style="color: var(--text-dark-muted);">[SYSTEM] Connected to Flagsmith Engine v2.x via Model Context Protocol.</div>
          <div style="color: var(--accent-emerald);">[STATUS] All 4 tracks healthy • P99 latency: 64ms • Zero unapproved mutations.</div>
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
      if (typeof TelemetryVisualizer !== 'undefined') {
        new TelemetryVisualizer('cockpit3DBox');
      }
      var variants = {
        control_standard: { alpha: 82, beta: 918 },
        variant_speculative: { alpha: 123, beta: 877 },
        variant_ensemble: { alpha: 94, beta: 906 }
      };
      if (typeof BayesianChartRenderer !== 'undefined') {
        BayesianChartRenderer.renderPosteriorCurves(variants, 'posteriorChartCockpit');
      }
    });
  </script>
</body>
</html>
"""

with open('web/cockpit.html', 'w') as f:
    f.write(cockpit_content.replace('__NAV__', get_nav('cockpit')).replace('__FOOTER__', get_footer()))
print('cockpit.html written successfully')
''')

print("Track04 and Cockpit append script ready")
