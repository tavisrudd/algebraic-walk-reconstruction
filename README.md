# Single-Observation Algebraic Reconstruction of Random Walks and Its Finite-Precision Limits

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25545952-blue.svg)](https://doi.org/10.5281/zenodo.25545952) · Originally published 2026-12-22 ([10.5281/zenodo.25545953](https://doi.org/10.5281/zenodo.25545953))

**Tavis Rudd** · December 2026 · [Read the paper (PDF)](https://tavisrudd.github.io/algebraic-walk-reconstruction/main.pdf)

## Overview

Restricting the unknown parameters of Pearson's isotropic random walk in
$\mathbf{R}^d$ ($d \ge 2$) to algebraic numbers collapses exact observation
complexity to one, while leaving uniform computability, finite-precision
stability, and decoding complexity intact. First, for every $d \ge 2$, a single
exact evaluation of the radial characteristic function at any nonzero real
algebraic frequency uniquely determines the finite multiset of positive
algebraic step lengths together with isotropic Gaussian noise. In the plane
($d = 2$), one evaluation at any algebraic frequency outside $i\mathbf{R}$ (a
sharp exclusion) is injective on all finitely supported
$\overline{\mathbf{Q}}$-valued measures over anisotropic noisy walks,
simultaneously identifying all mixture weights, step-length multisets,
covariance traces, and eigenvalue gaps, as well as independent discrete
algebraic step-length laws. Second, mixture identifiability exhibits a complete
dimensional parity dichotomy: in every even dimension $d \ge 2$, arbitrary
finite real mixtures (with isotropic Gaussian noise) are globally identifiable
from their radial distribution, and algebraic parameters collapse
identification to a single nonzero algebraic frequency; in every odd dimension
$d \ge 3$, even the entire radial distribution fails to identify finite
rational probability mixtures, witnessed by an explicit $d = 3$ collision and a
general dimension-counting proof for all odd $d$. Third, none of the practical
reconstruction barriers collapse: uniform inversion from an arbitrary-precision
oracle is nowhere continuous and hence noncomputable over unrestricted
algebraic (or rational) inputs; on fixed finite libraries, effective
$E$-function separation bounds face exponential Dirichlet pigeonhole upper
bounds and non-collapsing single-frequency empirical sample complexity; and
decoding rational libraries is NP-hard via Subset Sum (with fixed-library
decoding reducing to fixed-dimension integer programming). Finally, on the dual
sunset-period ($G$-function) side of the two-fold Laplace transform,
Chudnovsky's $G$-function theorem yields unconditional single-reading Stieltjes
identification on any fixed finite library of multi-step walks ($n_a \ge 2$)
with rational squared lengths at all sufficiently large integer parameters
$S \ge S_0(\mathcal{L})$, sharpening the contrast with the uniform fixed-frequency rigidity on the
$E$-function side.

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
