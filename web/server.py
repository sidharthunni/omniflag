"""
OmniFlag Cockpit HTTP Server & Telemetry API
Zero external dependencies required. Runs on Python standard library http.server.
Serves static dashboard assets and provides JSON API endpoints for simulation and Sentry.
"""

import http.server
import socketserver
import json
import os
import sys
from urllib.parse import urlparse, parse_qs

# Ensure root directory is on PYTHONPATH
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(CURRENT_DIR, ".."))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from engine.bayesian_stats import VariantStats, run_bayesian_experiment
from simulator.synthetic_traffic import SyntheticTrafficSimulator
from agent.sentry import FlagsmithSentryAgent


class OmniFlagRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=CURRENT_DIR, **kwargs)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "healthy", "service": "omniflag_cockpit"}).encode())
            return

        elif parsed.path == "/api/experiment/status":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()

            control = VariantStats(key="control_standard", name="Control", impressions=1618, conversions=133)
            var_spec = VariantStats(key="variant_speculative", name="Speculative", impressions=1616, conversions=198)
            var_ens = VariantStats(key="variant_ensemble", name="Ensemble", impressions=1616, conversions=152)

            results = run_bayesian_experiment(control, [var_spec, var_ens], seed=42)
            out = {k: v.__dict__ for k, v in results.items()}
            self.wfile.write(json.dumps(out, default=str).encode())
            return

        # Serve static file from web directory
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/experiment/simulate":
            sim = SyntheticTrafficSimulator()
            events = sim.run_simulation(total_users=100)
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "success", "events_generated": len(events)}).encode())
            return

        self.send_response(404)
        self.end_headers()


def run_server(port: int = 8080):
    handler = OmniFlagRequestHandler
    # Allow port reuse
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", port), handler) as httpd:
        print(f"OmniFlag Cockpit serving on http://localhost:{port}")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8080))
    run_server(port)
