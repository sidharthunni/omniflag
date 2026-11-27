"""
OmniFlag Synthetic Persona Traffic Generator
Generates realistic, deterministic simulated user journeys, assigns users to
Flagsmith feature flag variants based on identity trait hashing, and records
conversion events, response latencies, and error anomalies.
"""

from dataclasses import dataclass, asdict
from typing import Dict, List, Optional, Generator
import hashlib
import json
import random
import time


@dataclass
class UserPersona:
    user_id: str
    archetype: str
    country: str
    device: str
    network_tier: str
    base_conversion_propensity: float
    latency_sensitivity: float


@dataclass
class TelemetryEvent:
    event_id: str
    user_id: str
    timestamp: float
    feature_flag: str
    assigned_variant: str
    latency_ms: float
    status_code: int
    converted: bool
    event_type: str
    persona: str


class SyntheticTrafficSimulator:
    ARCHETYPES = {
        "enterprise_lead": {"weight": 0.20, "base_cvr": 0.18, "lat_sens": 0.9},
        "growth_developer": {"weight": 0.40, "base_cvr": 0.11, "lat_sens": 0.6},
        "self_serve_pro": {"weight": 0.30, "base_cvr": 0.08, "lat_sens": 0.4},
        "curious_visitor": {"weight": 0.10, "base_cvr": 0.02, "lat_sens": 0.1},
    }

    COUNTRIES = ["US", "DE", "GB", "IN", "JP", "FR", "CA", "SG"]
    DEVICES = ["desktop_chrome", "desktop_macos", "mobile_ios", "mobile_android"]

    def __init__(
        self,
        flag_key: str = "ai_routing_engine",
        variants: Optional[Dict[str, Dict]] = None,
        seed: int = 42,
    ):
        self.flag_key = flag_key
        self.rng = random.Random(seed)
        # Default variants with inherent conversion uplifts and latency characteristics
        self.variants = variants or {
            "control_standard": {
                "weight": 33.33,
                "uplift_factor": 1.0,
                "base_latency": 140.0,
                "error_rate": 0.005,
            },
            "variant_speculative": {
                "weight": 33.33,
                "uplift_factor": 1.35,  # 35% relative uplift
                "base_latency": 65.0,
                "error_rate": 0.002,
            },
            "variant_ensemble": {
                "weight": 33.34,
                "uplift_factor": 1.12,  # 12% relative uplift
                "base_latency": 220.0,
                "error_rate": 0.012,
            },
        }

    def generate_persona(self, user_index: int) -> UserPersona:
        user_id = f"usr_{hashlib.sha256(f'omni_user_{user_index}'.encode()).hexdigest()[:12]}"
        arch_keys = list(self.ARCHETYPES.keys())
        arch_weights = [self.ARCHETYPES[k]["weight"] for k in arch_keys]
        archetype = self.rng.choices(arch_keys, weights=arch_weights, k=1)[0]
        arch_info = self.ARCHETYPES[archetype]

        return UserPersona(
            user_id=user_id,
            archetype=archetype,
            country=self.rng.choice(self.COUNTRIES),
            device=self.rng.choice(self.DEVICES),
            network_tier=self.rng.choice(["broadband_fiber", "5g_cellular", "4g_mobile"]),
            base_conversion_propensity=arch_info["base_cvr"],
            latency_sensitivity=arch_info["lat_sens"],
        )

    def assign_variant(self, user_id: str) -> str:
        """Deterministic hashing assignment matching Flagsmith identity bucketing."""
        hash_val = int(hashlib.md5(f"{self.flag_key}:{user_id}".encode()).hexdigest(), 16)
        bucket = (hash_val % 10000) / 100.0  # 0.00 to 99.99

        cumulative = 0.0
        for v_key, v_cfg in self.variants.items():
            cumulative += v_cfg["weight"]
            if bucket <= cumulative:
                return v_key
        return list(self.variants.keys())[-1]

    def simulate_session(
        self, user_index: int, error_override_variant: Optional[str] = None, error_rate_spike: float = 0.0
    ) -> TelemetryEvent:
        persona = self.generate_persona(user_index)
        assigned = self.assign_variant(persona.user_id)
        v_cfg = self.variants[assigned]

        # Calculate latency with jitter
        jitter = self.rng.gauss(0, 15.0)
        latency = max(10.0, v_cfg["base_latency"] + jitter)

        # Check for errors
        error_prob = v_cfg["error_rate"]
        if error_override_variant and assigned == error_override_variant:
            error_prob += error_rate_spike

        is_error = self.rng.random() < error_prob
        status_code = 500 if is_error else 200

        # Calculate conversion probability
        converted = False
        if not is_error:
            # Latency penalty on conversion
            latency_penalty = max(0.0, (latency - 100.0) / 500.0) * persona.latency_sensitivity
            eff_prob = max(0.005, (persona.base_conversion_propensity * v_cfg["uplift_factor"]) - latency_penalty)
            converted = self.rng.random() < eff_prob

        return TelemetryEvent(
            event_id=f"evt_{hashlib.sha256(f'{user_index}:{time.time()}'.encode()).hexdigest()[:10]}",
            user_id=persona.user_id,
            timestamp=time.time(),
            feature_flag=self.flag_key,
            assigned_variant=assigned,
            latency_ms=round(latency, 2),
            status_code=status_code,
            converted=converted,
            event_type="conversion_completed" if converted else "page_impression",
            persona=persona.archetype,
        )

    def run_simulation(
        self,
        total_users: int = 5000,
        error_override_variant: Optional[str] = None,
        error_rate_spike: float = 0.0,
    ) -> List[TelemetryEvent]:
        events = []
        for i in range(total_users):
            event = self.simulate_session(
                user_index=i,
                error_override_variant=error_override_variant,
                error_rate_spike=error_rate_spike,
            )
            events.append(event)
        return events


if __name__ == "__main__":
    sim = SyntheticTrafficSimulator()
    print("Generating sample 100 events...")
    sample_events = sim.run_simulation(100)
    print(f"Generated {len(sample_events)} events. Sample:")
    print(json.dumps(asdict(sample_events[0]), indent=2))
