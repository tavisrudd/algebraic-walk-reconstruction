#!/usr/bin/env python3
"""Exact and high-precision verification of the three collision witnesses in Proposition 2.1."""
import math
from decimal import Decimal, getcontext

getcontext().prec = 60


def bessel_tilde_real(nu: int, x: Decimal) -> Decimal:
    """Normalized Bessel function J_tilde_nu(x) = Gamma(nu+1) (x/2)^(-nu) J_nu(x)
    = sum_{m>=0} (-1)^m (x^2/4)^m / (m! * (nu+1)_m)."""
    x2_4 = (x * x) / Decimal(4)
    total = Decimal(0)
    term = Decimal(1)
    for m in range(1, 120):
        total += term
        term = -term * x2_4 / (Decimal(m) * Decimal(nu + m))
        if abs(term) < Decimal("1e-58"):
            break
    return total


def bessel_tilde_complex(nu: int, z: complex) -> complex:
    z2_4 = (z * z) / 4.0
    total = 0j
    term = 1.0 + 0j
    for m in range(1, 120):
        total += term
        term = -term * z2_4 / (m * (nu + m))
        if abs(term) < 1e-18:
            break
    return total


def check_t_equals_i():
    # Planar noisy walk at t = i:
    # Walk A: a = [], (lam1, lam2) = (4, 0)
    # Walk B: b = [1], (mu1, mu2) = (2, 2)
    t = 1j
    phi_A = complex(math.e) ** (-(4 + 0) * t * t / 4.0) * bessel_tilde_complex(0, 1j * (4 - 0) * t * t / 4.0)
    phi_B = complex(math.e) ** (-(2 + 2) * t * t / 4.0) * bessel_tilde_complex(0, 0j) * bessel_tilde_complex(0, 1.0 * t)
    diff = abs(phi_A - phi_B)
    assert diff < 1e-15, f"t=i mismatch: {diff}"
    print(f"[PASS] t=i collision: Phi_A(i) = {phi_A.real:.15f}, diff = {diff:.2e}")


def check_d3_mixture_collision():
    # Exact algebraic check in the ring Q[X, X^{-1}] where X = e^{i}:
    # Phi_a^{(3)}(1) = prod_{a_j in a} sin(a_j)/a_j = prod (X^{a_j} - X^{-a_j}) / (2i a_j)
    # Verify exact Laurent-polynomial identity:
    # (48/62) Phi_{1,2,3} + (12/62) Phi_{6} + (2/62) Phi_{8}
    # == (48/62) Phi_{2,4,6} + (3/62) Phi_{12} + (7/62) Phi_{4} + (4/62) Phi_{2}
    from fractions import Fraction

    def laurent_phi3(lengths):
        # Returns dict exp -> Fraction multiplying (2i)^{-len} * (prod lengths)^{-1}
        # Note: for odd len, (2i)^{-len} has a factor of (2i)^{-1} which is common to all odd len!
        # Here all walks have len 1 or 3: (2i)^{-3} = -(1/4)*(2i)^{-1}.
        poly = {0: Fraction(1)}
        for a in lengths:
            nxt = {}
            for e, c in poly.items():
                nxt[e + a] = nxt.get(e + a, Fraction(0)) + c
                nxt[e - a] = nxt.get(e - a, Fraction(0)) - c
            poly = {e: c for e, c in nxt.items() if c != 0}
        # Factor out common (2i)^{-1}: remaining factor is (-1/4)^{(len-1)//2} / prod(lengths)
        prod_a = Fraction(1)
        for a in lengths:
            prod_a *= a
        scale = Fraction(-1, 4) ** ((len(lengths) - 1) // 2) / prod_a
        return {e: c * scale for e, c in poly.items()}

    lhs_terms = [(Fraction(48, 62), [1, 2, 3]), (Fraction(12, 62), [6]), (Fraction(2, 62), [8])]
    rhs_terms = [(Fraction(48, 62), [2, 4, 6]), (Fraction(3, 62), [12]), (Fraction(7, 62), [4]), (Fraction(4, 62), [2])]

    assert sum(w for w, _ in lhs_terms) == 1
    assert sum(w for w, _ in rhs_terms) == 1

    diff_poly = {}
    for w, L in lhs_terms:
        for e, c in laurent_phi3(L).items():
            diff_poly[e] = diff_poly.get(e, Fraction(0)) + w * c
    for w, L in rhs_terms:
        for e, c in laurent_phi3(L).items():
            diff_poly[e] = diff_poly.get(e, Fraction(0)) - w * c
    diff_poly = {e: c for e, c in diff_poly.items() if c != 0}
    assert diff_poly == {}, f"d=3 Laurent identity failed: {diff_poly}"

    # Numerical check at t = 1:
    def phi3_num(L):
        v = 1.0
        for a in L:
            v *= math.sin(a) / a
        return v

    lhs_v = sum(float(w) * phi3_num(L) for w, L in lhs_terms)
    rhs_v = sum(float(w) * phi3_num(L) for w, L in rhs_terms)
    assert abs(lhs_v - rhs_v) < 1e-15
    print(f"[PASS] d=3 positive-weight mixture collision: exact Laurent diff = 0, val(t=1) = {lhs_v:.15f}")


def check_cross_dim_even_collision():
    # At w = 2*sqrt(2):
    # (4/5) J_tilde_1(w) + (1/5) J_tilde_3(w) == (1/5) J_tilde_0(w) + (4/5) J_tilde_2(w)
    w = Decimal(2) * Decimal(2).sqrt()
    j0 = bessel_tilde_real(0, w)
    j1 = bessel_tilde_real(1, w)
    j2 = bessel_tilde_real(2, w)
    j3 = bessel_tilde_real(3, w)
    lhs = (Decimal(4) * j1 + j3) / Decimal(5)
    rhs = (j0 + Decimal(4) * j2) / Decimal(5)
    diff = abs(lhs - rhs)
    assert diff < Decimal("1e-55"), f"Cross-dim mismatch: {diff}"
    print(f"[PASS] 4D+8D vs 2D+6D collision at w=2*sqrt(2): val = {lhs:.20f}, diff = {diff:.2e}")


if __name__ == "__main__":
    check_t_equals_i()
    check_d3_mixture_collision()
    check_cross_dim_even_collision()
