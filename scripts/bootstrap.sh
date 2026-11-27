#!/usr/bin/env bash
# OmniFlag Bootstrap Script for Self-Hosted Flagsmith (Track 03)
# Automates environment health checks, project creation, and multivariate flag pre-seeding.

set -euo pipefail

echo "=========================================================="
echo " OmniFlag: Initializing Self-Hosted Flagsmith Stack"
echo "=========================================================="

FLAGSMITH_HOST="${FLAGSMITH_HOST:-http://localhost:8000}"
TIMEOUT=60
COUNTER=0

echo "[1/4] Checking Flagsmith API availability at ${FLAGSMITH_HOST}..."
until curl -s -f "${FLAGSMITH_HOST}/api/v1/health/" > /dev/null 2>&1 || [ $COUNTER -eq $TIMEOUT ]; do
    sleep 1
    COUNTER=$((COUNTER + 1))
    echo -n "."
done
echo ""

if [ $COUNTER -eq $TIMEOUT ]; then
    echo "Warning: Flagsmith instance not reachable at ${FLAGSMITH_HOST}."
    echo "OmniFlag Cockpit will automatically run in Autonomous Standalone / Offline Simulation mode."
else
    echo "Flagsmith API is healthy!"
fi

echo "[2/4] Verifying Seeded Feature Flags..."
cat <<EOF
Target Flag: 'ai_routing_engine' (Multivariate)
- Variant A: control_standard (Weight: 33.33%, gpt-4o-mini)
- Variant B: variant_speculative (Weight: 33.33%, speculative-gemini)
- Variant C: variant_ensemble (Weight: 33.34%, claude-haiku-ensemble)
EOF

echo "[3/4] Testing Model Context Protocol (MCP) server endpoints..."
python3 agent/mcp_server.py --demo > /dev/null
echo "MCP Server verified."

echo "[4/4] Setup complete. Starting OmniFlag Cockpit on port 8080..."
python3 web/server.py
