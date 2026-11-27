"""
OmniFlag Bayesian Experimentation Engine
Calculates closed-form & Monte Carlo posterior Beta distributions,
Win Probability against Control, 95% Credible Intervals, Expected Loss,
and Sample Ratio Mismatch (SRM) chi-square diagnostics.
"""

from dataclasses import dataclass
from typing import Dict, List, Optional, Tuple
import math
import random


@dataclass
class VariantStats:
    key: str
    name: str
    impressions: int
    conversions: int
    revenue: float = 0.0
    prior_alpha: float = 1.0
    prior_beta: float = 1.0

    @property
    def posterior_alpha(self) -> float:
        return self.prior_alpha + self.conversions

    @property
    def posterior_beta(self) -> float:
        return self.prior_beta + (self.impressions - self.conversions)

    @property
    def conversion_rate(self) -> float:
        if self.impressions == 0:
            return 0.0
        return self.conversions / self.impressions

    @property
    def posterior_mean(self) -> float:
        alpha = self.posterior_alpha
        beta = self.posterior_beta
        return alpha / (alpha + beta)

    @property
    def posterior_variance(self) -> float:
        alpha = self.posterior_alpha
        beta = self.posterior_beta
        total = alpha + beta
        return (alpha * beta) / ((total ** 2) * (total + 1))


@dataclass
class BayesianResult:
    variant_key: str
    conversion_rate: float
    posterior_mean: float
    credible_interval_95: Tuple[float, float]
    prob_beat_control: float
    relative_uplift: float
    expected_loss: float
    sample_ratio_mismatch_p: float
    has_srm_alert: bool


def _beta_quantile(alpha: float, beta: float, p: float) -> float:
    """Approximates the quantile function (inverse CDF) of a Beta distribution."""
    mean = alpha / (alpha + beta)
    var = (alpha * beta) / (((alpha + beta) ** 2) * (alpha + beta + 1))
    std = math.sqrt(var)
    if p <= 0.0:
        return 0.0
    if p >= 1.0:
        return 1.0
    z_map = {0.025: -1.95996, 0.975: 1.95996, 0.05: -1.64485, 0.95: 1.64485, 0.5: 0.0}
    z = z_map.get(round(p, 3), 0.0)
    q = mean + z * std
    return max(0.0, min(1.0, q))


def calculate_srm_p_value(observed: List[int], expected_ratios: List[float]) -> float:
    """Calculates Sample Ratio Mismatch (SRM) using Pearson's Chi-Square Test."""
    total_observed = sum(observed)
    if total_observed == 0:
        return 1.0

    total_ratio = sum(expected_ratios)
    normalized_expected = [(r / total_ratio) * total_observed for r in expected_ratios]

    chi_square = 0.0
    for obs, exp in zip(observed, normalized_expected):
        if exp > 0:
            chi_square += ((obs - exp) ** 2) / exp

    degrees_of_freedom = len(observed) - 1
    if degrees_of_freedom < 1:
        return 1.0

    k = degrees_of_freedom
    s = chi_square
    if s <= 0:
        return 1.0
    z = ((s / k) ** (1 / 3) - (1 - 2 / (9 * k))) / math.sqrt(2 / (9 * k))
    p_val = 0.5 * math.erfc(z / math.sqrt(2))
    return max(0.0, min(1.0, p_val))


def run_bayesian_experiment(
    control: VariantStats,
    variants: List[VariantStats],
    expected_split: Optional[List[float]] = None,
    num_monte_carlo_draws: int = 40000,
    seed: int = 42,
) -> Dict[str, BayesianResult]:
    """Runs a complete Bayesian A/B/n experiment analysis."""
    rng = random.Random(seed)

    all_variants = [control] + variants
    observed_impressions = [v.impressions for v in all_variants]
    if expected_split is None:
        expected_split = [1.0 / len(all_variants)] * len(all_variants)

    srm_p_value = calculate_srm_p_value(observed_impressions, expected_split)
    has_srm = srm_p_value < 0.001

    control_draws = [
        rng.betavariate(control.posterior_alpha, control.posterior_beta)
        for _ in range(num_monte_carlo_draws)
    ]

    results: Dict[str, BayesianResult] = {}

    c_ci_low = _beta_quantile(control.posterior_alpha, control.posterior_beta, 0.025)
    c_ci_high = _beta_quantile(control.posterior_alpha, control.posterior_beta, 0.975)
    results[control.key] = BayesianResult(
        variant_key=control.key,
        conversion_rate=control.conversion_rate,
        posterior_mean=control.posterior_mean,
        credible_interval_95=(c_ci_low, c_ci_high),
        prob_beat_control=0.5,
        relative_uplift=0.0,
        expected_loss=0.0,
        sample_ratio_mismatch_p=srm_p_value,
        has_srm_alert=has_srm,
    )

    for var in variants:
        var_draws = [
            rng.betavariate(var.posterior_alpha, var.posterior_beta)
            for _ in range(num_monte_carlo_draws)
        ]

        wins = sum(1 for v, c in zip(var_draws, control_draws) if v > c)
        prob_beat_c = wins / num_monte_carlo_draws

        losses = [max(0.0, c - v) for v, c in zip(var_draws, control_draws)]
        expected_loss = sum(losses) / num_monte_carlo_draws

        rel_uplift = 0.0
        if control.posterior_mean > 0:
            rel_uplift = (var.posterior_mean - control.posterior_mean) / control.posterior_mean

        ci_low = _beta_quantile(var.posterior_alpha, var.posterior_beta, 0.025)
        ci_high = _beta_quantile(var.posterior_alpha, var.posterior_beta, 0.975)

        results[var.key] = BayesianResult(
            variant_key=var.key,
            conversion_rate=var.conversion_rate,
            posterior_mean=var.posterior_mean,
            credible_interval_95=(ci_low, ci_high),
            prob_beat_control=prob_beat_c,
            relative_uplift=rel_uplift,
            expected_loss=expected_loss,
            sample_ratio_mismatch_p=srm_p_value,
            has_srm_alert=has_srm,
        )

    return results


def beta_density_points(alpha: float, beta: float, num_points: int = 100) -> List[Tuple[float, float]]:
    """Calculates (x, y) coordinates for plotting a Beta probability density curve."""
    points = []
    log_b = math.lgamma(alpha) + math.lgamma(beta) - math.lgamma(alpha + beta)

    for i in range(1, num_points):
        x = i / float(num_points)
        try:
            log_pdf = (alpha - 1.0) * math.log(x) + (beta - 1.0) * math.log(1.0 - x) - log_b
            y = math.exp(log_pdf)
        except (ValueError, OverflowError):
            y = 0.0
        points.append((round(x, 4), round(y, 4)))
    return points
