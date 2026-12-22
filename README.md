# Single-Observation Algebraic Reconstruction of Random Walks and Its Finite-Precision Limits

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25545952-blue.svg)](https://doi.org/10.5281/zenodo.25545952) · Originally published 2026-12-22 ([10.5281/zenodo.25545953](https://doi.org/10.5281/zenodo.25545953))

**Tavis Rudd** · December 2026 · [Read the paper (PDF)](https://tavisrudd.github.io/algebraic-walk-reconstruction/main.pdf)

## Overview

We prove that restricting the unknown parameters of Pearson's isotropic random
walk in $\mathbf{R}^d$ ($d \ge 2$) to algebraic numbers collapses exact
observation complexity to one: a single exact evaluation of the radial
characteristic function at any nonzero real algebraic frequency uniquely
determines the finite multiset of positive algebraic step lengths, together
with isotropic Gaussian noise. In the plane ($d = 2$), one evaluation at any
algebraic frequency outside the imaginary axis is injective on all finitely
supported $\overline{\mathbf{Q}}$-valued measures over noisy planar walks,
simultaneously identifying all mixture weights, step-length multisets,
covariance traces, and eigenvalue gaps, as well as independent discrete
algebraic step-length laws. The exclusion of purely imaginary frequencies is
sharp, and mixture identifiability exhibits a complete dimensional parity
dichotomy: in every even dimension $d \ge 2$, arbitrary finite real mixtures
(with isotropic Gaussian noise) are globally identifiable from their radial
distribution, and restricting to algebraic parameters collapses identification
to one nonzero algebraic frequency; whereas in every odd dimension $d \ge 3$,
even the entire radial distribution fails to identify finite rational
probability mixtures, witnessed by an explicit $d = 3$ collision and a general
dimension-counting proof for all odd $d$. In contrast, finite-precision
separation, single-frequency empirical characteristic-function sample
complexity, uniform computable inversion, and computational decoding complexity
do not collapse: we prove that uniform reconstruction from an
arbitrary-precision oracle is nowhere continuous and hence noncomputable over
unrestricted algebraic (or rational) inputs, and pair effective $E$-function
algebraic independence bounds with direct pigeonhole upper bounds on
fixed-length slices, single-frequency variance scaling, fixed-dimension
integer-programming decoding, and an explicit Subset Sum NP-hardness reduction
for rational libraries.

## Contents

- `main.tex` / `main.pdf`: Complete manuscript (Sections 1–7, verification appendix, bibliography).
- `verification/verify_collisions.py` and `verification/README.md`: Exact and 60-digit verification of the three collision witnesses in Section 2.
- `.zenodo.json`: Archival metadata.

## Build and Verification

```bash
make pdf
make verify
```

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *Single-Observation Algebraic Reconstruction of Random Walks and Its Finite-Precision Limits*, December 2026. DOI: [10.5281/zenodo.25545952](https://doi.org/10.5281/zenodo.25545952).

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
