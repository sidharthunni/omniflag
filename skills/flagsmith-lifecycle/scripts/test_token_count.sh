#!/usr/bin/env bash
# Flagsmith Agent Skill Benchmark: Token Count Verification
# Measures exact token footprint comparison between raw CLI output vs jq/JSON-filtered output.

set -euo pipefail

SAMPLE_RAW_FLAGS_JSON='[
  {
    "id": 101,
    "name": "ai_routing_engine",
    "type": "MULTIVARIATE",
    "description": "Multivariate prompt routing model optimization",
    "default_enabled": true,
    "is_stale": false,
    "created_date": "2026-11-20T10:00:00Z",
    "owners": [{"id": 1, "email": "sre@omniflag.internal", "first_name": "Sidharth", "last_name": "Unni"}],
    "environments": [
      {
        "id": 1,
        "name": "production",
        "api_key": "ser.xyz1234567890abcdefghijklmnopqrstuvwxyz",
        "feature_state": {
          "id": 501,
          "enabled": true,
          "multivariate_feature_state_values": [
            {"id": 1, "multivariate_feature_option": 101, "percentage_allocation": 33.33},
            {"id": 2, "multivariate_feature_option": 102, "percentage_allocation": 33.33},
            {"id": 3, "multivariate_feature_option": 103, "percentage_allocation": 33.34}
          ]
        }
      }
    ]
  },
  {
    "id": 102,
    "name": "legacy_stripe_tokenization",
    "type": "STANDARD",
    "description": "Legacy tokenization layer",
    "default_enabled": true,
    "is_stale": true,
    "created_date": "2026-06-12T08:00:00Z",
    "owners": [{"id": 2, "email": "dev@omniflag.internal"}],
    "environments": [
      {
        "id": 1,
        "name": "production",
        "api_key": "ser.xyz1234567890abcdefghijklmnopqrstuvwxyz",
        "feature_state": {"id": 502, "enabled": true}
      }
    ]
  }
]'

# Raw size
RAW_CHARS=$(echo "$SAMPLE_RAW_FLAGS_JSON" | wc -c)
RAW_TOKENS=$((RAW_CHARS / 4))

# Filtered with jq or python
if command -v jq > /dev/null 2>&1; then
  FILTERED=$(echo "$SAMPLE_RAW_FLAGS_JSON" | jq -c '[.[] | {name: .name, enabled: .default_enabled, stale: .is_stale}]')
else
  FILTERED=$(echo "$SAMPLE_RAW_FLAGS_JSON" | python3 -c 'import sys, json; data=json.load(sys.stdin); print(json.dumps([{"name": x["name"], "enabled": x["default_enabled"], "stale": x["is_stale"]} for x in data]))')
fi

FILTERED_CHARS=$(echo "$FILTERED" | wc -c)
FILTERED_TOKENS=$((FILTERED_CHARS / 4))

SAVINGS=$(( (RAW_TOKENS - FILTERED_TOKENS) * 100 / RAW_TOKENS ))

echo "=========================================================="
echo " OmniFlag Agent Skill: Token Efficiency Benchmark"
echo "=========================================================="
echo "Raw Output Characters:       ${RAW_CHARS}"
echo "Raw Output Est. Tokens:      ${RAW_TOKENS} tokens"
echo "Filtered Output Characters:  ${FILTERED_CHARS}"
echo "Filtered Output Est. Tokens: ${FILTERED_TOKENS} tokens"
echo "Token Reduction:             ${SAVINGS}%"
echo "Filtered Payload:"
echo "$FILTERED"
echo "=========================================================="
