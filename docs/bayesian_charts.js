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
    const padding = { top: 30, right: 30, bottom: 40, left: 45 };

    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;

    // Define X domain from 0.04 (4%) to 0.16 (16%) conversion rate
    const minX = 0.04;
    const maxX = 0.16;

    // Helper: calculate Beta PDF: f(x; a, b)
    function betaPdf(x, a, b) {
      if (x <= 0 || x >= 1) return 0;
      function logGamma(z) {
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

    // Series definitions
    const seriesConfig = [
      { key: 'control_standard', name: 'Control (Standard)', color: '#94a3b8', fill: 'rgba(148, 163, 184, 0.2)' },
      { key: 'variant_speculative', name: 'Variant Speculative (Winner)', color: '#10b981', fill: 'rgba(16, 185, 129, 0.3)' },
      { key: 'variant_ensemble', name: 'Variant Ensemble', color: '#8b5cf6', fill: 'rgba(139, 92, 246, 0.2)' }
    ];

    let maxPdf = 0;
    const seriesPoints = [];

    seriesConfig.forEach(s => {
      const vData = variantsData[s.key] || { alpha: 100, beta: 1100 };
      const a = vData.alpha;
      const b = vData.beta;
      const points = [];
      let peakPt = { x: 0, y: 0 };

      for (let i = 0; i <= 100; i++) {
        const xVal = minX + (i / 100) * (maxX - minX);
        const yVal = betaPdf(xVal, a, b);
        if (yVal > maxPdf) maxPdf = yVal;
        if (yVal > peakPt.y) peakPt = { x: xVal, y: yVal };
        points.push({ x: xVal, y: yVal });
      }
      seriesPoints.push({ ...s, points, peakPt });
    });

    if (maxPdf === 0) maxPdf = 50;

    // Build SVG paths & peak markers
    let svgPaths = '';
    let peakMarkers = '';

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
      svgPaths += `<path d="${pathD}" fill="none" stroke="${s.color}" stroke-width="3" stroke-linecap="round" />`;

      // Peak label marker
      const pX = padding.left + ((s.peakPt.x - minX) / (maxX - minX)) * chartW;
      const pY = padding.top + chartH - (s.peakPt.y / maxPdf) * chartH;
      peakMarkers += `
        <circle cx="${pX.toFixed(1)}" cy="${pY.toFixed(1)}" r="4" fill="${s.color}" stroke="#080C14" stroke-width="2" />
        <text x="${pX.toFixed(1)}" y="${(pY - 8).toFixed(1)}" fill="${s.color}" font-size="10" font-weight="600" text-anchor="middle" font-family="JetBrains Mono, monospace">${(s.peakPt.x * 100).toFixed(1)}%</text>
      `;
    });

    // Render X axis ticks
    let xTicks = '';
    for (let t = 4; t <= 16; t += 2) {
      const tVal = t / 100;
      const tX = padding.left + ((tVal - minX) / (maxX - minX)) * chartW;
      xTicks += `
        <line x1="${tX}" y1="${padding.top + chartH}" x2="${tX}" y2="${padding.top + chartH + 5}" stroke="rgba(255,255,255,0.2)" />
        <text x="${tX}" y="${padding.top + chartH + 18}" fill="#94a3b8" font-size="11" text-anchor="middle" font-family="JetBrains Mono, monospace">${t}%</text>
      `;
    }

    const svg = `
      <svg viewBox="0 0 ${width} ${height}" class="bayesian-svg-chart" xmlns="http://www.w3.org/2000/svg">
        <!-- Background Gridlines -->
        <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left + chartW}" y2="${padding.top}" stroke="rgba(255,255,255,0.06)" />
        <line x1="${padding.left}" y1="${padding.top + chartH * 0.5}" x2="${padding.left + chartW}" y2="${padding.top + chartH * 0.5}" stroke="rgba(255,255,255,0.06)" />
        <line x1="${padding.left}" y1="${padding.top + chartH}" x2="${padding.left + chartW}" y2="${padding.top + chartH}" stroke="rgba(255,255,255,0.2)" />
        
        <!-- Axes -->
        ${xTicks}

        <!-- Curves & Peaks -->
        ${svgPaths}
        ${peakMarkers}

        <!-- Axis Labels -->
        <text x="${padding.left + chartW / 2}" y="${height - 6}" fill="#64748b" font-size="11" text-anchor="middle" font-family="JetBrains Mono, monospace">Conversion Rate (%)</text>
      </svg>
    `;

    container.innerHTML = svg;
  }
}
