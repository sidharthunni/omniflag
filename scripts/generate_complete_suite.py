import sys

with open('scripts/build_reactable_pages.py', 'a') as f:
    f.write('''
# 1. INDEX.HTML
index_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OmniFlag | Autonomous Flagsmith Experimentation & Reliability</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <link rel="stylesheet" href="editorial.css">
</head>
<body>
  __NAV__

  <!-- HERO SECTION (Pitch Black • Screenshots 7 & 8) -->
  <section class="section-dark hero-editorial">
    <div class="editorial-container">
      <div class="hero-editorial-badge">
        <span class="pulse-dot-white"></span>
        Built for Toggle Wars Hackathon by WeMakeDevs &amp; Flagsmith
      </div>
      <h1 class="hero-editorial-title">
        Autonomous feature reliability,<br/>
        at the speed of thought.
      </h1>
      <p class="hero-editorial-subtitle">
        OmniFlag bridges multivariate Bayesian A/B experimentation, autonomous release sentinels,
        self-hosted infrastructure, and standardized LLM Agent Skills into an enterprise-grade platform.
      </p>

      <div class="hero-cta-cluster">
        <a href="cockpit.html" class="btn-pill-white">
          <span data-icon="play"></span> Explore the Cockpit &rarr;
        </a>
        <a href="#tracksSection" class="btn-pill-secondary-dark">
          Inspect Hackathon Tracks
        </a>
      </div>

      <!-- 3-Column Micro-Metadata Row (Screenshot 7) -->
      <div class="hero-metadata-grid">
        <div class="hero-metadata-item">
          <span class="meta-label">MATHEMATICAL RIGOR</span>
          <span class="meta-value">Beta-Binomial Posteriors</span>
        </div>
        <div class="hero-metadata-item">
          <span class="meta-label">SLO SENTINEL</span>
          <span class="meta-value">&lt; 300ms Circuit Breaker</span>
        </div>
        <div class="hero-metadata-item">
          <span class="meta-label">TOKEN FRUGALITY</span>
          <span class="meta-value">-90.6% Flag Debt Cleanup</span>
        </div>
      </div>

      <!-- 3D Kinetic Device Model Card (Screenshot 7 & 8) -->
      <div class="device-model-card">
        <div class="device-card-header">
          <div class="device-header-left">
            <div class="device-dots">
              <div class="device-dot"></div>
              <div class="device-dot"></div>
              <div class="device-dot"></div>
            </div>
            <span class="device-title">3D Feature Gateway Model</span>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <button id="pulseGatewayBtn" class="btn-pill-primary" style="padding: 4px 12px; font-size: 11px; background: rgba(6, 182, 212, 0.2); border-color: rgba(6, 182, 212, 0.5); color: #06B6D4;">
              <span data-icon="zap"></span> Pulse Traffic Stream
            </button>
            <span class="device-hint">Drag to rotate in 3D</span>
          </div>
        </div>
        <div id="heroGatewayCanvas" class="device-canvas-box"></div>
      </div>
    </div>
  </section>

  <!-- THE REALITY SECTION (Pure Alabaster White • Screenshot 9) -->
  <section class="section-light">
    <div class="editorial-container">
      <div class="reality-header-block">
        <div class="category-label-light">THE REALITY</div>
        <h2 class="reality-title">
          Production outages begin with the flags you forgot to prune.
        </h2>
      </div>

      <div class="reality-columns">
        <div>
          In high-velocity engineering teams, feature flags accumulate quietly. Dormant dead-code branches inflate bundle sizes, introduce silent regression failures, and create 2:00 AM canary outages when unmonitored deployments fail.
        </div>
        <div>
          OmniFlag turns feature toggles into an active reliability shield. With autonomous telemetry circuit breakers, closed-form Bayesian probability convergence, and AST dead-code cleanup, engineering teams ship with absolute mathematical certainty.
        </div>
      </div>

      <div class="reality-metrics-row">
        <div class="reality-metric-item">
          <h4>Continuous Telemetry Sentinel</h4>
          <p>Autonomous Sentry Agent continuously monitors error rates and latency against strict SLO boundaries.</p>
        </div>
        <div class="reality-metric-item">
          <h4>Sample Ratio Mismatch Guard</h4>
          <p>Pearson Chi-Square test (p = 0.941) prevents traffic allocation bias before declaring variant winners.</p>
        </div>
        <div class="reality-metric-item">
          <h4>AST Dead-Code Eradication</h4>
          <p>Parses abstract syntax trees to eliminate retired if-branches and stages atomic pull requests automatically.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- HACKATHON TRACK STUDIOS (Pitch Black • Screenshots 10 & 11) -->
  <section id="tracksSection" class="section-dark">
    <div class="editorial-container">
      <div class="category-label-dark">HACKATHON TRACK SUITE</div>
      <h2 style="font-size: clamp(28px, 4vw, 44px); margin-bottom: 40px; color: #FFFFFF;">
        Architected for all 4 Toggle Wars Tracks
      </h2>

      <div class="tracks-editorial-list">
        <!-- Track 01 -->
        <a href="track01.html" class="track-row-item">
          <div class="track-row-left">
            <span class="track-num-tag">01</span>
            <div>
              <h3>Track 01 &bull; Test Something Real</h3>
              <p>Multivariate Bayesian A/B prompt routing with Beta conjugate posteriors and 5,000 synthetic persona journeys.</p>
            </div>
          </div>
          <div class="track-row-right">
            <span class="prize-pill">$2,000 Cash Prize</span>
            <span class="track-arrow-pill">&rarr;</span>
          </div>
        </a>

        <!-- Track 02 -->
        <a href="track02.html" class="track-row-item">
          <div class="track-row-left">
            <span class="track-num-tag">02</span>
            <div>
              <h3>Track 02 &bull; AI Agents and Feature Flags</h3>
              <p>Autonomous Sentry release sentinel, Human-in-the-Loop proposal authorization, and JSON-RPC 2.0 MCP tools.</p>
            </div>
          </div>
          <div class="track-row-right">
            <span class="prize-pill">$1,000 Cash Prize</span>
            <span class="track-arrow-pill">&rarr;</span>
          </div>
        </a>

        <!-- Track 03 -->
        <a href="track03.html" class="track-row-item">
          <div class="track-row-left">
            <span class="track-num-tag">03</span>
            <div>
              <h3>Track 03 &bull; Build on Open-Source Flagsmith</h3>
              <p>1-command Docker Compose stack booting Flagsmith v2.x Core, PostgreSQL, and pre-seeded multivariate states.</p>
            </div>
          </div>
          <div class="track-row-right">
            <span class="prize-pill">PS5 + GTA VI</span>
            <span class="track-arrow-pill">&rarr;</span>
          </div>
        </a>

        <!-- Track 04 -->
        <a href="track04.html" class="track-row-item">
          <div class="track-row-left">
            <span class="track-num-tag">04</span>
            <div>
              <h3>Track 04 &bull; Flagsmith Agent Skills</h3>
              <p>Standardized SKILL.md specification delivering verified 90.6% token reduction and automated AST PR staging.</p>
            </div>
          </div>
          <div class="track-row-right">
            <span class="prize-pill">$500 Cash + Official PR</span>
            <span class="track-arrow-pill">&rarr;</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <!-- DEPLOYMENT IMPACT STATS (Pure Alabaster White • Screenshot 11) -->
  <section class="section-light">
    <div class="editorial-container">
      <div class="stats-editorial-grid">
        <div class="stat-editorial-card">
          <div class="stat-huge-number">98.4%</div>
          <div class="stat-huge-label">Monte Carlo Win Probability</div>
          <p class="stat-huge-desc">Variant Speculative crosses 95% Bayesian significance barrier over 1,600+ evaluated sessions.</p>
        </div>
        <div class="stat-editorial-card">
          <div class="stat-huge-number">&lt; 300ms</div>
          <div class="stat-huge-label">SLO Circuit Breaker</div>
          <p class="stat-huge-desc">Autonomous Sentry detects canary anomaly breaches and freezes releases before user impact.</p>
        </div>
        <div class="stat-editorial-card">
          <div class="stat-huge-number">-90.6%</div>
          <div class="stat-huge-label">Token Consumption Savings</div>
          <p class="stat-huge-desc">Streamlined jq-filtered CLI projection reduces agent context overhead from 1,441 chars down to 137 chars.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CALL TO ACTION (Pitch Black • Screenshot 12) -->
  <section class="section-dark" style="text-align: center; padding: 100px 24px;">
    <div class="editorial-container-narrow">
      <h2 style="font-size: clamp(32px, 5vw, 54px); color: #FFFFFF; margin-bottom: 20px;">
        Zero blind deployments.<br/>
        Zero unpruned feature flags.
      </h2>
      <p style="font-size: 16px; color: var(--text-dark-secondary); margin-bottom: 36px;">
        Experience the autonomous experimentation and reliability command deck.
      </p>
      <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
        <a href="cockpit.html" class="btn-pill-white">
          <span data-icon="play"></span> Launch Telemetry Cockpit
        </a>
        <a href="https://github.com/sidharthunni/omniflag" target="_blank" rel="noopener noreferrer" class="btn-pill-secondary-dark">
          <span data-icon="code"></span> View Source on GitHub
        </a>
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
      if (typeof HeroGateway3D !== 'undefined') {
        window.heroGateway = new HeroGateway3D('heroGatewayCanvas');
      }
      var pulseBtn = document.getElementById('pulseGatewayBtn');
      if (pulseBtn) {
        pulseBtn.addEventListener('click', function() {
          if (window.heroGateway) window.heroGateway.pulseTraffic();
        });
      }
    });
  </script>
</body>
</html>
"""

with open('web/index.html', 'w') as f:
    f.write(index_content.replace('__NAV__', get_nav('overview')).replace('__FOOTER__', get_footer()))
print('index.html written successfully')
''')

print("Index section added to generator")
