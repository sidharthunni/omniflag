"""
Unit tests for OmniFlag Bayesian Statistics Engine and Synthetic Traffic Simulator.
"""

import unittest
from engine.bayesian_stats import (
    VariantStats,
    run_bayesian_experiment,
    calculate_srm_p_value,
    beta_density_points,
)
from simulator.synthetic_traffic import SyntheticTrafficSimulator


class TestBayesianStats(unittest.TestCase):
    def test_srm_balanced_traffic(self):
        # 5000 vs 5000 should have high p-value (no SRM)
        p_val = calculate_srm_p_value([5000, 5000], [0.5, 0.5])
        self.assertGreater(p_val, 0.05)

    def test_srm_mismatched_traffic(self):
        # 7000 vs 3000 on a 50/50 expected split should flag SRM anomaly
        p_val = calculate_srm_p_value([7000, 3000], [0.5, 0.5])
        self.assertLess(p_val, 0.001)

    def test_bayesian_experiment_win_probability(self):
        control = VariantStats(key="ctrl", name="Control", impressions=2000, conversions=100)  # 5%
        winning_variant = VariantStats(key="var_win", name="Winner", impressions=2000, conversions=180)  # 9%

        results = run_bayesian_experiment(control, [winning_variant], seed=42)
        winner_res = results["var_win"]

        self.assertGreater(winner_res.prob_beat_control, 0.99)
        self.assertGreater(winner_res.relative_uplift, 0.5)
        self.assertFalse(winner_res.has_srm_alert)

    def test_beta_density_curve(self):
        points = beta_density_points(10.0, 90.0, num_points=50)
        self.assertEqual(len(points), 49)
        # Check coordinates are positive
        for x, y in points:
            self.assertGreaterEqual(x, 0.0)
            self.assertGreaterEqual(y, 0.0)

    def test_synthetic_traffic_generator(self):
        sim = SyntheticTrafficSimulator(seed=123)
        events = sim.run_simulation(total_users=500)
        self.assertEqual(len(events), 500)
        variants = {e.assigned_variant for e in events}
        self.assertGreaterEqual(len(variants), 2)


if __name__ == "__main__":
    unittest.main()
