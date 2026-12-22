# Verification guide

All theorems in *Single-Observation Algebraic Reconstruction of Random Walks and Its Finite-Precision Limits* are proved analytically in `main.tex`. The script `verify_collisions.py` provides an independent exact and high-precision check of the three collision witnesses in Section 2:

1. The $t = i$ planar anisotropic-noise collision between $(a = \emptyset, \lambda = (4, 0))$ and $(b = \{1\}, \mu = (2, 2))$.
2. The $d = 3$ 62-denominator positive-weight rational probability-mixture collision at $t = 1$, verified both as an exact Laurent polynomial identity in $\mathbb{Q}[X, X^{-1}]$ (`fractions.Fraction`) and numerically.
3. The cross-dimension even mixture collision between 4D+8D and 2D+6D at $w = 2\sqrt{2}$, verified to 60 decimal digits (`decimal.Decimal`).

## Replay

From the paper root directory:

```bash
python3 verification/verify_collisions.py
```

No external packages are required (Python 3 standard library only).
