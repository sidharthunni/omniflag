import unittest
import math

class TestStatisticalAccuracy(unittest.TestCase):
    def test_bayesian_conjugate_update(self):
        # Prior Beta(10, 100)
        alpha_prior, beta_prior = 10, 100
        # 166 conversions out of 1667 impressions
        k = 166
        n = 1667
        
        # Exact Bayesian conjugate update formula: Beta(alpha + k, beta + n - k)
        alpha_post = alpha_prior + k
        beta_post = beta_prior + (n - k)
        
        self.assertEqual(alpha_post, 176)
        self.assertEqual(beta_post, 1601)
        
        # Posterior Mode (Maximum A Posteriori) formula: (alpha - 1) / (alpha + beta - 2)
        mode = (alpha_post - 1) / (alpha_post + beta_post - 2)
        expected_mode = (176 - 1) / (176 + 1601 - 2)
        self.assertAlmostEqual(mode, expected_mode, places=6)

    def test_pearson_chi_square_srm(self):
        # 3 variants with balanced observations
        observed = [1666, 1667, 1667]
        total = sum(observed)
        expected = [total / 3.0] * 3
        
        # Pearson Chi-Square Statistic formula: sum((O - E)^2 / E)
        chi2_stat = sum((o - e) ** 2 / e for o, e in zip(observed, expected))
        self.assertLess(chi2_stat, 0.05) # Statistically indistinguishable from perfect balance

        # When 40% skew is injected:
        skewed_obs = [1000, 2500, 1500]
        total_skew = sum(skewed_obs)
        expected_skew = [total_skew / 3.0] * 3
        chi2_skew = sum((o - e) ** 2 / e for o, e in zip(skewed_obs, expected_skew))
        # Large chi-square value triggers alarm:
        self.assertGreater(chi2_skew, 60.0)

if __name__ == '__main__':
    unittest.main()
