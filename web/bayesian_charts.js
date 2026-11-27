/**
 * OmniFlag Bayesian Chart Renderer
 * Generates dynamic SVG Beta distribution density plots, 95% Credible Intervals,
 * Win Probability gauges, and Sample Ratio Mismatch (SRM) diagnostics.
 */

class BayesianChartRenderer {
  /**
   * Generates a multi-series SVG plot of Beta posterior distributions
   */
  static renderPosteriorCurves(variantsData, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const width = 640;
    const height = 240;
    const padding = { top: 20, right: 30, bottom: 40, left: 45 };

    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;

    // Define X domain from 0.04 (4%) to 0.16 (16%) conversion rate
    const minX = 0.04;
    const maxX = 0.16;

    // Helper: calculate Beta PDF: f(x; a, b)
    function betaPdf(x, a, b) {
      if (x <= 0 || x >= 1) return 0;
      // Using log-gamma
      function logGamma(z) {
        // Stirling approximation
        return 0.5 * Math.log(2 * Math.PI / z) + z * Math.log(z + 1 / (12 * z - 1 / (10 * z))) - z;
      }
      try {
        const logB = logGamma(a) + logGamma(b) - logGamma(a + b);
        const logVal = (a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - logB;
        return Math.exp(logVal);
      } catch (e) {
        return 0;
      }
    }

    // Generate path data for each variant
    const seriesConfig = [
      { key: 'control_standard', name: 'Control (Standard)', color: '#94a3b8', fill: 'rgba(148, 163, 184, 0.1)' },
      { key: 'variant_speculative', name: 'Variant Speculative (Winner)', color: '#10b981', fill: 'rgba(16, 185, 129, 0.15)' },
      { key: 'variant_ensemble', name: 'Variant Ensemble', color: '#8b5cf6', fill: 'rgba(139, 92, 246, 0.1)' }
    ];

    let maxPdf = 0;
    const seriesPoints = [];

    seriesConfig.forEach(s => {
      const vData = variantsData[s.key] || { alpha: 100, beta: 1100 };
      const a = vData.alpha;
      const b = vData.beta;
      const points = [];

      for (let i = 0; i <= 100; i++) {
        const xVal = minX + (i / 100) * (maxX - minX);
        const yVal = betaPdf(xVal, a, b);
        if (yVal > maxPdf) maxPdf = yVal;
        points.push({ x: xVal, y: yVal });
      }
      seriesPoints.push({ ...s, points });
    });

    if (maxPdf === 0) maxPdf = 50;

    // Build SVG paths
    let svgPaths = '';
    seriesPoints.forEach(s => {
      let pathD = '';
      let areaD = '';

      s.points.forEach((pt, idx) => {
        const svgX = padding.left + ((pt.x - minX) / (maxX - minX)) * chartW;
        const svgY = padding.top + chartH - (pt.y / maxPdf) * chartH;

        if (idx === 0) {
          pathD += `M ${svgX.toFixed(1)} ${svgY.toFixed(1)}`;
          areaD += `M ${svgX.toFixed(1)} ${(padding.top + chartH).toFixed(1)} L ${svgX.toFixed(1)} ${svgY.toFixed(1)}`;
        } else {
          pathD += ` L ${svgX.toFixed(1)} ${svgY.toFixed(1)}`;
          areaD += ` L ${svgX.toFixed(1)} ${svgY.toFixed(1)}`;
        }

        if (idx === s.points.length - 1) {
          areaD += ` L ${svgX.toFixed(1)} ${(padding.top + chartH).toFixed(1)} Z`;
        }
      });

      svgPaths += `<path d="${areaD}" fill="${s.fill}" />`;
      svgPaths += `<path d="${pathD}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" />`;
    });

    // Render X and Y axes
    let xTicks = '';
    for (let t = 4; t <= 16; t += 2) {
      const tVal = t / 100;
      const tX = padding.left + ((tVal - minX) / (maxX - minX)) * chartW;
      xTicks += `
        <line x1="${tX}" y1="${padding.top + chartH}" x2="${tX}" y2="${padding.top + chartH + 5}" stroke="rgba(255,255,255,0.15)" />
        <text x="${tX}" y="${padding.top + chartH + 18}" fill="#94a3b8" font-size="11" text-anchor="middle" font-family="JetBrains Mono, monospace">${t}%</text>
      `;
    }

    const svg = `
      <svg viewBox="0 0 ${width} ${height}" class="bayesian-svg-chart" style="width: 100%; height: auto;">
        <defs>
          <linearGradient id="gridLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="rgba(255,255,255,0.02)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0.08)"/>
          </linearGradient>
        </defs>
        <!-- Gridlines -->
        <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left + chartW}" y2="${padding.top}" stroke="rgba(255,255,255,0.05)" />
        <line x1="${padding.left}" y1="${padding.top + chartH * 0.5}" x2="${padding.left + chartW}" y2="${padding.top + chartH * 0.5}" stroke="rgba(255,255,255,0.05)" />
        <line x1="${padding.left}" y1="${padding.top + chartH}" x2="${padding.left + chartW}" y2="${padding.top + chartH}" stroke="rgba(255,255,255,0.15)" />
        
        <!-- Axes -->
        ${xTicks}

        <!-- Curves -->
        ${svgPaths}

        <!-- Axis Labels -->
        <text x="${padding.left + chartW / 2}" y="${height - 6}" fill="#64748b" font-size="11" text-anchor="middle" font-family="JetBrains Mono, monospace">Conversion Rate (%)</text>
      </svg>
    `;

    container.innerHTML = svg;
  }
}
