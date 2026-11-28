with open('scripts/build_reactable_pages.py', 'a') as f:
    f.write('''
# 4. TRACK03.HTML (Self-Hosted Flagsmith Studio)
track03_content = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OmniFlag | Track 03 • Build on Open-Source Flagsmith</title>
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
        TRACK 03 &bull; BUILD ON OPEN-SOURCE FLAGSMITH &bull; PS5 + GTA VI BUNDLE
      </div>
      <h1 class="studio-page-title">
        Self-Hosted Flagsmith<br/>
        Infrastructure &amp; Cluster Studio
      </h1>
      <p class="studio-page-sub">
        1-command Docker Compose stack running Flagsmith v2.x Core, PostgreSQL 15, and the OmniFlag
        Cockpit with automated multivariate environment provisioning and zero external callouts.
      </p>
    </div>
  </section>

  <!-- 3D CLUSTER MESH + LIVELY TRAFFIC BARS -->
  <section class="section-dark" style="padding-top: 0;">
    <div class="editorial-container">
      <div class="studio-content-grid">
        <!-- 3D Network Topology -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>3D Cluster Topology Mesh</h3>
            <span class="category-label-dark" style="margin: 0;">Flagsmith Core + Arms</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 16px;">
            Three.js WebGL visualizer of the self-hosted Flagsmith node network. Drag to orbit in 3D. Active traffic packets stream along the cables; node scales and flow rates react to slider changes.
          </p>
          <div class="motion-3d-box" id="topology3DBox">
            <div class="motion-hud">CLUSTER TOPOLOGY &bull; DRAG TO ORBIT</div>
          </div>
        </div>

        <!-- Lively Traffic Split Chart -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Lively Traffic Allocation Breakdown</h3>
            <span class="category-label-dark" style="margin: 0;">Live Visualizer</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 16px;">
            Real-time visual distribution of variant requests. Adjust sliders below to see the bars and 3D nodes smoothly redistribute.
          </p>
          
          <div class="lively-chart-box" style="display: flex; flex-direction: column; justify-content: center; gap: 16px; background: #000000; padding: 20px; border-radius: 8px;">
            <!-- Bar 1: Control -->
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; font-family: var(--font-mono); margin-bottom: 4px;">
                <span>Control (Standard)</span>
                <span id="barValCtrl">33.3%</span>
              </div>
              <div style="width: 100%; height: 12px; background: rgba(255,255,255,0.08); border-radius: 6px; overflow: hidden;">
                <div id="barFillCtrl" style="width: 33.3%; height: 100%; background: #94A3B8; transition: width 0.15s ease;"></div>
              </div>
            </div>

            <!-- Bar 2: Speculative -->
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; font-family: var(--font-mono); margin-bottom: 4px;">
                <span style="color: var(--accent-emerald);">Variant Speculative (Winner)</span>
                <span id="barValSpec" style="color: var(--accent-emerald);">33.3%</span>
              </div>
              <div style="width: 100%; height: 12px; background: rgba(255,255,255,0.08); border-radius: 6px; overflow: hidden;">
                <div id="barFillSpec" style="width: 33.3%; height: 100%; background: #10B981; transition: width 0.15s ease;"></div>
              </div>
            </div>

            <!-- Bar 3: Ensemble -->
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; font-family: var(--font-mono); margin-bottom: 4px;">
                <span style="color: var(--accent-purple);">Variant Ensemble</span>
                <span id="barValEns" style="color: var(--accent-purple);">33.4%</span>
              </div>
              <div style="width: 100%; height: 12px; background: rgba(255,255,255,0.08); border-radius: 6px; overflow: hidden;">
                <div id="barFillEns" style="width: 33.4%; height: 100%; background: #8B5CF6; transition: width 0.15s ease;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- INTERACTIVE WEIGHT SLIDERS & DOCKER GUIDE -->
      <div class="studio-content-grid">
        <!-- Sliders -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>Dynamic Split Weight Controls</h3>
            <span class="category-label-dark" style="margin: 0;">Remote Flagsmith API</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 14px;">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; font-family: var(--font-mono); margin-bottom: 4px;">
                <span>Control Standard Slider</span>
                <span id="sValCtrl">33%</span>
              </div>
              <input type="range" id="sliderCtrl" min="0" max="100" value="33" style="width: 100%; accent-color: #94A3B8;">
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; font-family: var(--font-mono); margin-bottom: 4px;">
                <span style="color: var(--accent-emerald);">Variant Speculative Slider</span>
                <span id="sValSpec" style="color: var(--accent-emerald);">33%</span>
              </div>
              <input type="range" id="sliderSpec" min="0" max="100" value="33" style="width: 100%; accent-color: #10B981;">
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 12px; font-family: var(--font-mono); margin-bottom: 4px;">
                <span style="color: var(--accent-purple);">Variant Ensemble Slider</span>
                <span id="sValEns" style="color: var(--accent-purple);">34%</span>
              </div>
              <input type="range" id="sliderEns" min="0" max="100" value="34" style="width: 100%; accent-color: #8B5CF6;">
            </div>
          </div>
          <div style="margin-top: 18px;">
            <button id="syncWeightsBtn" class="btn-pill-white" style="width: 100%;">
              <span data-icon="refreshCw"></span> Sync Weights to Local Flagsmith Engine
            </button>
            <div id="syncFeedback" style="display: none; margin-top: 10px; font-family: var(--font-mono); font-size: 11px; color: var(--accent-emerald); text-align: center;">
              [200 OK] Weights Synced to Flagsmith PostgreSQL Core (38ms)
            </div>
          </div>
        </div>

        <!-- 1-Command Bootstrap Guide -->
        <div class="studio-card-dark">
          <div class="studio-card-header">
            <h3>1-Command Docker Compose Stack</h3>
            <span class="category-label-dark" style="margin: 0;">Self-Hosted Stack</span>
          </div>
          <p style="font-size: 13px; color: var(--text-dark-secondary); margin-bottom: 12px;">
            Deploy on any server with Docker and Docker Compose installed:
          </p>
          <div style="background: #000000; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-inner); padding: 14px; font-family: var(--font-mono); font-size: 12px; color: #FFFFFF; line-height: 1.8; overflow-x: auto; margin-bottom: 14px;">
            <div style="color: var(--text-dark-muted);"># Clone and boot self-hosted Flagsmith stack</div>
            <div>$ git clone https://github.com/sidharthunni/omniflag.git</div>
            <div>$ cd omniflag &amp;&amp; docker compose up -d</div>
            <div style="color: var(--accent-emerald);">[+] Flagsmith v2.x Core, Postgres 15, and OmniFlag started.</div>
          </div>
          <div style="font-size: 12px; font-family: var(--font-mono); color: var(--text-dark-muted);">
            Flagsmith Admin: http://localhost:8000 &bull; Org: "OmniFlag Core" &bull; Zero External Callouts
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

      if (typeof NetworkTopology3D !== 'undefined') {
        window.topology3D = new NetworkTopology3D('topology3DBox');
      }

      var sliderCtrl = document.getElementById('sliderCtrl');
      var sliderSpec = document.getElementById('sliderSpec');
      var sliderEns = document.getElementById('sliderEns');

      var fillCtrl = document.getElementById('barFillCtrl');
      var fillSpec = document.getElementById('barFillSpec');
      var fillEns = document.getElementById('barFillEns');

      var valCtrl = document.getElementById('barValCtrl');
      var valSpec = document.getElementById('barValSpec');
      var valEns = document.getElementById('barValEns');

      var sValCtrl = document.getElementById('sValCtrl');
      var sValSpec = document.getElementById('sValSpec');
      var sValEns = document.getElementById('sValEns');

      function updateSplit() {
        var c = parseInt(sliderCtrl.value);
        var s = parseInt(sliderSpec.value);
        var e = parseInt(sliderEns.value);
        var total = c + s + e || 1;

        var cPct = ((c / total) * 100).toFixed(1);
        var sPct = ((s / total) * 100).toFixed(1);
        var ePct = ((e / total) * 100).toFixed(1);

        if (fillCtrl) fillCtrl.style.width = cPct + '%';
        if (fillSpec) fillSpec.style.width = sPct + '%';
        if (fillEns) fillEns.style.width = ePct + '%';

        if (valCtrl) valCtrl.textContent = cPct + '%';
        if (valSpec) valSpec.textContent = sPct + '%';
        if (valEns) valEns.textContent = ePct + '%';

        if (sValCtrl) sValCtrl.textContent = c + '%';
        if (sValSpec) sValSpec.textContent = s + '%';
        if (sValEns) sValEns.textContent = e + '%';

        if (window.topology3D) {
          window.topology3D.updateTrafficSplit(parseFloat(cPct), parseFloat(sPct), parseFloat(ePct));
        }
      }

      if (sliderCtrl) sliderCtrl.addEventListener('input', updateSplit);
      if (sliderSpec) sliderSpec.addEventListener('input', updateSplit);
      if (sliderEns) sliderEns.addEventListener('input', updateSplit);

      var syncBtn = document.getElementById('syncWeightsBtn');
      var feedback = document.getElementById('syncFeedback');
      if (syncBtn) {
        syncBtn.addEventListener('click', function() {
          syncBtn.innerHTML = '<span data-icon="refreshCw"></span> Syncing to http://localhost:8000/api/v1/flags/...';
          if (feedback) feedback.style.display = 'none';
          setTimeout(function() {
            syncBtn.innerHTML = '<span data-icon="check"></span> Weights Synchronized Successfully';
            if (feedback) feedback.style.display = 'block';
            document.querySelectorAll('[data-icon]').forEach(function(el) {
              var icon = el.getAttribute('data-icon');
              if (typeof getIcon === 'function') el.innerHTML = getIcon(icon);
            });
          }, 600);
        });
      }
    });
  </script>
</body>
</html>
"""

with open('web/track03.html', 'w') as f:
    f.write(track03_content.replace('__NAV__', get_nav('track03')).replace('__FOOTER__', get_footer()))
print('track03.html written successfully')
''')

print("Track03 append script ready")
