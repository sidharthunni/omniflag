import os

def get_nav(active_page):
    links = [
        ('index.html', 'overview', 'Overview'),
        ('track01.html', 'track01', 'Track 01 • Bayesian'),
        ('track02.html', 'track02', 'Track 02 • Sentry MCP'),
        ('track03.html', 'track03', 'Track 03 • Self-Hosted'),
        ('track04.html', 'track04', 'Track 04 • Agent Skill'),
        ('cockpit.html', 'cockpit', 'Live Cockpit')
    ]
    links_html = ''.join([
        f'<li class="nav-link-item"><a href="{href}" class="{"active" if code == active_page else ""}">{label}</a></li>'
        for href, code, label in links
    ])
    return f'''
  <div class="nav-wrapper">
    <header class="editorial-nav">
      <a href="index.html" class="nav-brand">
        <div class="nav-brand-badge" data-icon="activity"></div>
        <span class="nav-brand-name">OmniFlag</span>
      </a>
      <nav>
        <ul class="nav-links">
          {links_html}
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="https://github.com/sidharthunni/omniflag" target="_blank" rel="noopener noreferrer" class="btn-pill-secondary-light">
          <span data-icon="code"></span> GitHub ↗
        </a>
        <a href="cockpit.html" class="btn-pill-primary">
          <span data-icon="play"></span> Cockpit
        </a>
      </div>
    </header>
  </div>
'''

def get_footer():
    return '''
  <footer class="editorial-footer">
    <div class="editorial-container">
      <div class="footer-top-grid">
        <div class="footer-brand-col">
          <h4>OmniFlag</h4>
          <p>The autonomous feature flag reliability, Bayesian experimentation, and self-hosted infrastructure suite built for Flagsmith.</p>
        </div>
        <div class="footer-links-col">
          <h5>Tracks</h5>
          <ul>
            <li><a href="track01.html">Track 01: Bayesian Inference</a></li>
            <li><a href="track02.html">Track 02: AI Sentry & MCP</a></li>
            <li><a href="track03.html">Track 03: Self-Hosted Engine</a></li>
            <li><a href="track04.html">Track 04: Agent Skill & AST</a></li>
          </ul>
        </div>
        <div class="footer-links-col">
          <h5>Platform</h5>
          <ul>
            <li><a href="cockpit.html">Mission Control Cockpit</a></li>
            <li><a href="https://github.com/sidharthunni/omniflag" target="_blank" rel="noopener noreferrer">Source Code Repository</a></li>
            <li><a href="https://sidharthunni.github.io/omniflag/" target="_blank" rel="noopener noreferrer">Live GitHub Pages</a></li>
            <li><a href="https://www.wemakedevs.org/hackathons/flagsmith" target="_blank" rel="noopener noreferrer">WeMakeDevs Hackathon</a></li>
          </ul>
        </div>
        <div class="footer-links-col">
          <h5>Standards</h5>
          <p style="font-size: 13px; line-height: 1.6; color: var(--text-dark-muted);">
            Conjugate Beta Posteriors &bull; JSON-RPC 2.0 MCP &bull; Docker Compose &bull; Zero Emojis
          </p>
        </div>
      </div>
      <div class="footer-bottom-row">
        <div>&copy; 2026 OmniFlag Open-Source Project &bull; Built for Toggle Wars Hackathon</div>
        <div class="footer-founders">
          <span>Co-Founder: <strong>Sidharth Unni</strong></span>
          <span>&bull;</span>
          <span>Co-Founder: <strong>Karthikeya Chowdary Mannam</strong></span>
          <span>&bull;</span>
          <span>Co-Founder: <strong>Kashinadh Nair</strong></span>
        </div>
      </div>
    </div>
  </footer>
'''

# 1. WRITE INDEX.HTML
index_html = f'''<!DOCTYPE html>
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
  {get_nav('overview')}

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
          <span class="device-hint">Drag to rotate</span>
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

  <!-- HOW IT WORKS: 4 TRACKS SHOWCASE (Pitch Black • Screenshot 10) -->
  <section id="tracksSection" class="section-dark">
    <div class="editorial-container">
      <div class="category-label-dark">ENGINEERING PILLARS</div>
      <h2 style="font-size: clamp(32px, 4.5vw, 52px); font-weight: 800; color: #FFFFFF; margin-bottom: 12px;">
        Built to conquer every track of Toggle Wars.
      </h2>
      <p style="color: var(--text-dark-secondary); font-size: 16px; max-width: 600px;">
        Four dedicated specialized studios designed to satisfy every dimension of the Flagsmith hackathon scorecard.
      </p>

      <div class="tracks-list">
        <!-- Track 01 -->
        <a href="track01.html" class="track-row-card">
          <div class="track-col-tag">
            <span class="tag-track">TRACK 01 &bull; $2,000</span>
            <span class="tag-prize">Test Something Real</span>
          </div>
          <div class="track-col-main">
            <h3>Multivariate Bayesian Experimentation Engine</h3>
            <p>Conjugate Beta-Binomial probability density curves, Monte Carlo win probability (98.4%), and a 5,000-user synthetic persona generator.</p>
          </div>
          <div class="track-col-action">
            <span class="btn-pill-secondary-dark" style="padding: 8px 18px; font-size: 12px;">Open Studio &rarr;</span>
          </div>
        </a>

        <!-- Track 02 -->
        <a href="track02.html" class="track-row-card">
          <div class="track-col-tag">
            <span class="tag-track">TRACK 02 &bull; $1,000</span>
            <span class="tag-prize">AI Agents &amp; Flags</span>
          </div>
          <div class="track-col-main">
            <h3>Autonomous Sentry &amp; Model Context Protocol (MCP)</h3>
            <p>Sub-300ms SLO breach circuit breaker, Human-in-the-Loop operator approval gate, and live JSON-RPC 2.0 tool execution.</p>
          </div>
          <div class="track-col-action">
            <span class="btn-pill-secondary-dark" style="padding: 8px 18px; font-size: 12px;">Open Studio &rarr;</span>
          </div>
        </a>

        <!-- Track 03 -->
        <a href="track03.html" class="track-row-card">
          <div class="track-col-tag">
            <span class="tag-track">TRACK 03 &bull; PS5 BUNDLE</span>
            <span class="tag-prize">Open-Source Flagsmith</span>
          </div>
          <div class="track-col-main">
            <h3>Self-Hosted Flagsmith Infrastructure Stack</h3>
            <p>1-command production-ready Docker Compose orchestration running Flagsmith v2.x, PostgreSQL 15, and interactive 3D WebGL mesh.</p>
          </div>
          <div class="track-col-action">
            <span class="btn-pill-secondary-dark" style="padding: 8px 18px; font-size: 12px;">Open Studio &rarr;</span>
          </div>
        </a>

        <!-- Track 04 -->
        <a href="track04.html" class="track-row-card">
          <div class="track-col-tag">
            <span class="tag-track">TRACK 04 &bull; $500</span>
            <span class="tag-prize">Agent Skills Spec</span>
          </div>
          <div class="track-col-main">
            <h3>Flagsmith Lifecycle Skill &amp; AST Code Pruner</h3>
            <p>Token-frugal CLI pipelines reducing LLM context by 90.6%, combined with automated AST dead-code elimination and GitHub PR staging.</p>
          </div>
          <div class="track-col-action">
            <span class="btn-pill-secondary-dark" style="padding: 8px 18px; font-size: 12px;">Open Studio &rarr;</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <!-- DEPLOYMENT MODEL SECTION (Pure Alabaster White • Screenshot 11) -->
  <section class="section-light">
    <div class="editorial-container">
      <div class="deployment-grid">
        <div>
          <div class="category-label-light">DEPLOYMENT MODEL</div>
          <h2 style="font-size: clamp(32px, 4.5vw, 50px); font-weight: 800; color: #000000; line-height: 1.1; margin-bottom: 20px;">
            Self-hosted sovereignty. Full coverage.
          </h2>
          <p style="color: var(--text-light-secondary); font-size: 15px; line-height: 1.7; margin-bottom: 28px;">
            Zero vendor lock-in. OmniFlag deploys on your private cloud or on-premise hardware with automated database migration and pre-seeded multivariate experiments.
          </p>
          <div style="font-family: var(--font-mono); font-size: 13px; color: #000000; background: var(--bg-light-surface); padding: 16px 20px; border-radius: var(--radius-inner); border: 1px solid var(--border-light-subtle);">
            $ git clone https://github.com/sidharthunni/omniflag && cd omniflag && docker compose up -d
          </div>
        </div>

        <div class="deployment-stat-cluster">
          <div class="stat-giant">
            <span class="stat-giant-num">98.4%</span>
            <span class="stat-giant-caption">Bayesian posterior win probability over control baseline</span>
          </div>
          <div class="stat-giant">
            <span class="stat-giant-num">&lt; 300ms</span>
            <span class="stat-giant-caption">Autonomous canary rollback circuit-breaker response</span>
          </div>
          <div class="stat-giant">
            <span class="stat-giant-num">-90.6%</span>
            <span class="stat-giant-caption">Token overhead reduction during automated flag retirement</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- READY FOR THE FIELD / FINAL CTA (Pitch Black • Screenshot 12) -->
  <section class="section-dark cta-editorial-section">
    <div class="editorial-container-narrow">
      <div class="category-label-dark">READY FOR PRODUCTION</div>
      <h2 class="cta-editorial-title">
        Serious experimentation, quiet by design.
      </h2>
      <p class="cta-editorial-sub">
        Deploy OmniFlag alongside Flagsmith and bring autonomous mathematical precision to your engineering deployments.
      </p>
      <a href="cockpit.html" class="btn-pill-white">
        <span data-icon="play"></span> Launch Telemetry Cockpit
      </a>
    </div>
  </section>

  {get_footer()}

  <script src="icons.js"></script>
  <script src="three_mesh.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      document.querySelectorAll('[data-icon]').forEach(function(el) {
        var icon = el.getAttribute('data-icon');
        if (typeof getIcon === 'function') el.innerHTML = getIcon(icon);
      });
      if (typeof HeroGateway3D !== 'undefined') {
        new HeroGateway3D('heroGatewayCanvas');
      }
    });
  </script>
</body>
</html>
'''

with open('web/index.html', 'w') as f:
    f.write(index_html)
print('index.html written')
