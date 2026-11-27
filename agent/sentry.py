"""
OmniFlag Sentry: Autonomous Reliability & Release Agent
Monitors live experiment telemetry, detects statistical convergence and SLO breaches,
and executes rollback/promotion actions with strict Human-in-the-Loop approval gates.
"""

from dataclasses import dataclass, asdict
from enum import Enum
from typing import Dict, List, Optional, Tuple
import json
import time


class IncidentSeverity(Enum):
    INFO = "INFO"
    WARNING = "WARNING"
    CRITICAL = "CRITICAL"


class ActionType(Enum):
    PROMOTE_WINNER = "PROMOTE_WINNER"
    EMERGENCY_ROLLBACK = "EMERGENCY_ROLLBACK"
    ADJUST_TRAFFIC_SPLIT = "ADJUST_TRAFFIC_SPLIT"
    NO_ACTION = "NO_ACTION"


@dataclass
class Proposal:
    proposal_id: str
    action_type: ActionType
    severity: IncidentSeverity
    flag_key: str
    target_variant: str
    rationale: str
    projected_impact: str
    requires_human_approval: bool
    status: str  # "PENDING_APPROVAL", "APPROVED", "REJECTED", "EXECUTED"
    created_at: float


class FlagsmithSentryAgent:
    def __init__(
        self,
        api_key: Optional[str] = None,
        base_url: str = "http://localhost:8000/api/v1/",
        error_rate_threshold: float = 0.02,  # 2% error rate triggers emergency circuit breaker
        latency_p99_threshold_ms: float = 400.0,
        min_win_probability: float = 0.95,  # 95% Bayesian confidence
        min_impressions: int = 800,
    ):
        self.api_key = api_key
        self.base_url = base_url
        self.error_rate_threshold = error_rate_threshold
        self.latency_p99_threshold_ms = latency_p99_threshold_ms
        self.min_win_probability = min_win_probability
        self.min_impressions = min_impressions
        self.audit_log: List[Dict] = []
        self.proposals: Dict[str, Proposal] = {}

    def analyze_telemetry(
        self,
        flag_key: str,
        variant_stats: Dict[str, Dict],
        bayesian_results: Dict[str, Dict],
    ) -> List[Proposal]:
        """Evaluates health and experimentation significance across all variants."""
        generated_proposals = []

        # 1. Check for Emergency Circuit-Breaker conditions (SLO breaches)
        for var_key, stats in variant_stats.items():
            err_rate = stats.get("error_rate", 0.0)
            latency = stats.get("p99_latency_ms", 0.0)

            if err_rate > self.error_rate_threshold:
                proposal_id = f"prop_err_{int(time.time())}_{var_key}"
                proposal = Proposal(
                    proposal_id=proposal_id,
                    action_type=ActionType.EMERGENCY_ROLLBACK,
                    severity=IncidentSeverity.CRITICAL,
                    flag_key=flag_key,
                    target_variant=var_key,
                    rationale=f"Error rate for variant '{var_key}' spiked to {err_rate*100:.2f}% (SLO threshold: {self.error_rate_threshold*100:.1f}%).",
                    projected_impact=f"Immediately reverts traffic from '{var_key}' to stable control. Prevents user-facing outages.",
                    requires_human_approval=True,  # Human approves change, or auto-applies if zero-downtime policy
                    status="PENDING_APPROVAL",
                    created_at=time.time(),
                )
                self.proposals[proposal_id] = proposal
                generated_proposals.append(proposal)

            elif latency > self.latency_p99_threshold_ms:
                proposal_id = f"prop_lat_{int(time.time())}_{var_key}"
                proposal = Proposal(
                    proposal_id=proposal_id,
                    action_type=ActionType.ADJUST_TRAFFIC_SPLIT,
                    severity=IncidentSeverity.WARNING,
                    flag_key=flag_key,
                    target_variant=var_key,
                    rationale=f"P99 latency degraded to {latency:.1f}ms for '{var_key}' (threshold: {self.latency_p99_threshold_ms:.1f}ms).",
                    projected_impact=f"Throttles variant allocation down to 5% to isolate latency impact.",
                    requires_human_approval=True,
                    status="PENDING_APPROVAL",
                    created_at=time.time(),
                )
                self.proposals[proposal_id] = proposal
                generated_proposals.append(proposal)

        # 2. Check for Experimentation Winner (Statistical Convergence)
        for var_key, b_res in bayesian_results.items():
            if var_key == "control_standard":
                continue

            impressions = variant_stats.get(var_key, {}).get("impressions", 0)
            prob_beat_c = b_res.get("prob_beat_control", 0.0)
            has_srm = b_res.get("has_srm_alert", False)
            uplift = b_res.get("relative_uplift", 0.0)

            if impressions >= self.min_impressions and prob_beat_c >= self.min_win_probability and not has_srm:
                proposal_id = f"prop_win_{int(time.time())}_{var_key}"
                proposal = Proposal(
                    proposal_id=proposal_id,
                    action_type=ActionType.PROMOTE_WINNER,
                    severity=IncidentSeverity.INFO,
                    flag_key=flag_key,
                    target_variant=var_key,
                    rationale=f"Variant '{var_key}' has achieved {prob_beat_c*100:.1f}% Win Probability with +{uplift*100:.1f}% relative uplift over control with {impressions} observed visits.",
                    projected_impact=f"Rolls out '{var_key}' to 100% of all users as the permanent default. Concludes experiment with positive expected return.",
                    requires_human_approval=True,
                    status="PENDING_APPROVAL",
                    created_at=time.time(),
                )
                self.proposals[proposal_id] = proposal
                generated_proposals.append(proposal)

        return generated_proposals

    def approve_proposal(self, proposal_id: str, operator_name: str = "Lead SRE") -> Dict:
        """Executes a proposal once confirmed by a human operator."""
        if proposal_id not in self.proposals:
            raise ValueError(f"Proposal '{proposal_id}' not found.")

        proposal = self.proposals[proposal_id]
        if proposal.status != "PENDING_APPROVAL":
            return {"status": proposal.status, "message": "Proposal is already processed."}

        proposal.status = "APPROVED"

        # Execute change via Flagsmith (or simulated state)
        execution_result = self._apply_flag_change(proposal)
        proposal.status = "EXECUTED"

        audit_entry = {
            "proposal_id": proposal.proposal_id,
            "action_type": proposal.action_type.value,
            "flag_key": proposal.flag_key,
            "target_variant": proposal.target_variant,
            "approved_by": operator_name,
            "executed_at": time.time(),
            "result": execution_result,
        }
        self.audit_log.append(audit_entry)
        return audit_entry

    def _apply_flag_change(self, proposal: Proposal) -> str:
        """Simulates or calls Flagsmith API to modify the feature flag weights."""
        if proposal.action_type == ActionType.EMERGENCY_ROLLBACK:
            return f"Flagsmith feature '{proposal.flag_key}' updated: variant '{proposal.target_variant}' disabled. Traffic reset to control."
        elif proposal.action_type == ActionType.PROMOTE_WINNER:
            return f"Flagsmith feature '{proposal.flag_key}' updated: variant '{proposal.target_variant}' promoted to 100% default weight."
        elif proposal.action_type == ActionType.ADJUST_TRAFFIC_SPLIT:
            return f"Flagsmith feature '{proposal.flag_key}' updated: allocation for '{proposal.target_variant}' throttled to 5%."
        return "No action taken."


if __name__ == "__main__":
    agent = FlagsmithSentryAgent()
    # Test proposal generation
    proposals = agent.analyze_telemetry(
        flag_key="ai_routing_engine",
        variant_stats={
            "control_standard": {"impressions": 1500, "error_rate": 0.003, "p99_latency_ms": 130.0},
            "variant_speculative": {"impressions": 1500, "error_rate": 0.001, "p99_latency_ms": 60.0},
        },
        bayesian_results={
            "variant_speculative": {"prob_beat_control": 0.985, "relative_uplift": 0.32, "has_srm_alert": False}
        },
    )
    print(f"Generated {len(proposals)} proposals.")
    for p in proposals:
        print(f"[{p.action_type.value}] {p.rationale}")
        res = agent.approve_proposal(p.proposal_id, operator_name="Human Reviewer")
        print("Execution Result:", res["result"])
