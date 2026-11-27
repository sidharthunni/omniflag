"""
OmniFlag Model Context Protocol (MCP) Server
Exposes standardized Flagsmith feature flag and experimentation operations to LLM agents.
Supports both standard stdio JSON-RPC and CLI command execution.
"""

from typing import Any, Dict, List, Optional
import json
import sys
try:
    from agent.sentry import FlagsmithSentryAgent, ActionType
except ImportError:
    from sentry import FlagsmithSentryAgent, ActionType


class FlagsmithMCPServer:
    def __init__(self):
        self.sentry = FlagsmithSentryAgent()
        self.mock_flags = {
            "ai_routing_engine": {
                "id": 101,
                "name": "ai_routing_engine",
                "description": "Multivariate prompt routing model optimization",
                "enabled": True,
                "type": "MULTIVARIATE",
                "variants": [
                    {"key": "control_standard", "weight": 33.33, "value": "gpt-4o-mini"},
                    {"key": "variant_speculative", "weight": 33.33, "value": "speculative-gemini"},
                    {"key": "variant_ensemble", "weight": 33.34, "value": "claude-haiku-ensemble"},
                ],
            },
            "smart_checkout_v2": {
                "id": 102,
                "name": "smart_checkout_v2",
                "description": "Single-step accordion checkout vs multi-step wizard",
                "enabled": True,
                "type": "STANDARD",
                "value": "enabled",
            },
            "legacy_stripe_tokenization": {
                "id": 103,
                "name": "legacy_stripe_tokenization",
                "description": "Stale flag pending retirement (100% rollout for >90 days)",
                "enabled": True,
                "type": "STANDARD",
                "is_stale": True,
            },
        }

    def list_flags(self, environment: str = "production") -> List[Dict[str, Any]]:
        """Returns all feature flags in the specified environment."""
        return list(self.mock_flags.values())

    def get_experiment_status(self, flag_key: str) -> Dict[str, Any]:
        """Fetches the live Bayesian experimentation metrics for a multivariate flag."""
        if flag_key not in self.mock_flags:
            return {"error": f"Flag '{flag_key}' not found."}

        flag = self.mock_flags[flag_key]
        if flag.get("type") != "MULTIVARIATE":
            return {"error": f"Flag '{flag_key}' is not an active multivariate experiment."}

        # Return structured stats
        return {
            "flag_key": flag_key,
            "status": "RUNNING",
            "total_impressions": 4850,
            "sample_ratio_mismatch_detected": False,
            "variants": [
                {
                    "key": "control_standard",
                    "impressions": 1620,
                    "conversions": 134,
                    "conversion_rate": 0.0827,
                    "win_probability": 0.02,
                },
                {
                    "key": "variant_speculative",
                    "impressions": 1615,
                    "conversions": 198,
                    "conversion_rate": 0.1226,
                    "win_probability": 0.984,
                    "relative_uplift": 0.482,
                },
                {
                    "key": "variant_ensemble",
                    "impressions": 1615,
                    "conversions": 151,
                    "conversion_rate": 0.0935,
                    "win_probability": 0.14,
                    "relative_uplift": 0.13,
                },
            ],
            "recommendation": "Variant 'variant_speculative' has crossed 95% Bayesian significance with +48.2% uplift.",
        }

    def explain_flag_for_identity(self, flag_key: str, identity_identifier: str) -> Dict[str, Any]:
        """Explains why a given user identity receives a specific flag variant."""
        import hashlib

        hash_val = int(hashlib.md5(f"{flag_key}:{identity_identifier}".encode()).hexdigest(), 16)
        bucket = (hash_val % 10000) / 100.0

        if flag_key == "ai_routing_engine":
            if bucket < 33.33:
                assigned = "control_standard"
            elif bucket < 66.66:
                assigned = "variant_speculative"
            else:
                assigned = "variant_ensemble"

            return {
                "identity": identity_identifier,
                "flag_key": flag_key,
                "evaluated_bucket": round(bucket, 2),
                "assigned_variant": assigned,
                "reason": f"Identity hashed to bucket {bucket:.2f}%, matching segment allocation rule.",
            }

        return {"identity": identity_identifier, "flag_key": flag_key, "value": "enabled"}

    def handle_rpc_request(self, request_json: str) -> str:
        """Processes a JSON-RPC 2.0 MCP request."""
        try:
            req = json.loads(request_json)
            req_id = req.get("id")
            method = req.get("method")
            params = req.get("params", {})

            if method == "tools/list":
                result = {
                    "tools": [
                        {
                            "name": "flagsmith_list_flags",
                            "description": "Lists all feature flags in an environment",
                            "inputSchema": {"type": "object", "properties": {"environment": {"type": "string"}}},
                        },
                        {
                            "name": "flagsmith_get_experiment_status",
                            "description": "Retrieves Bayesian conversion stats and win probability for an experiment",
                            "inputSchema": {
                                "type": "object",
                                "properties": {"flag_key": {"type": "string"}},
                                "required": ["flag_key"],
                            },
                        },
                        {
                            "name": "flagsmith_explain_flag_for_identity",
                            "description": "Explains which flag variant a specific user sees and why",
                            "inputSchema": {
                                "type": "object",
                                "properties": {
                                    "flag_key": {"type": "string"},
                                    "identity_identifier": {"type": "string"},
                                },
                                "required": ["flag_key", "identity_identifier"],
                            },
                        },
                    ]
                }
            elif method == "tools/call":
                tool_name = params.get("name")
                args = params.get("arguments", {})

                if tool_name == "flagsmith_list_flags":
                    res_content = self.list_flags(args.get("environment", "production"))
                elif tool_name == "flagsmith_get_experiment_status":
                    res_content = self.get_experiment_status(args.get("flag_key", ""))
                elif tool_name == "flagsmith_explain_flag_for_identity":
                    res_content = self.explain_flag_for_identity(
                        args.get("flag_key", ""), args.get("identity_identifier", "")
                    )
                else:
                    return json.dumps({"jsonrpc": "2.0", "id": req_id, "error": {"code": -32601, "message": "Method not found"}})

                result = {"content": [{"type": "text", "text": json.dumps(res_content, indent=2)}]}
            else:
                return json.dumps({"jsonrpc": "2.0", "id": req_id, "error": {"code": -32601, "message": "Unsupported method"}})

            return json.dumps({"jsonrpc": "2.0", "id": req_id, "result": result})

        except Exception as e:
            return json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32000, "message": str(e)}})


if __name__ == "__main__":
    server = FlagsmithMCPServer()
    if len(sys.argv) > 1 and sys.argv[1] == "--demo":
        print("MCP Tools Listing:")
        print(server.handle_rpc_request(json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/list"})))
        print("\nMCP Tool Call (flagsmith_get_experiment_status):")
        print(
            server.handle_rpc_request(
                json.dumps(
                    {
                        "jsonrpc": "2.0",
                        "id": 2,
                        "method": "tools/call",
                        "params": {"name": "flagsmith_get_experiment_status", "arguments": {"flag_key": "ai_routing_engine"}},
                    }
                )
            )
        )
