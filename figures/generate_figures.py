"""Generate publication-quality, grayscale-legible vector PDF figures for
'Single-Observation Algebraic Reconstruction of Random Walks and Its Finite-Precision Limits'.

All curves are computed directly from exact Bessel evaluations (scipy.special.j0, i0)
and exact sinc products. Colours strictly follow the house print palette.
"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from scipy.special import j0, i0
from scipy.optimize import brentq

OUT_DIR = os.path.dirname(os.path.abspath(__file__))

plt.rcParams.update({
    "font.family": "serif",
    "mathtext.fontset": "stix",
    "font.size": 9.0,
    "axes.titlesize": 9.3,
    "axes.labelsize": 8.9,
    "legend.fontsize": 7.5,
    "xtick.labelsize": 8.0,
    "ytick.labelsize": 8.0,
    "axes.linewidth": 0.75,
    "lines.linewidth": 1.25,
    "pdf.fonttype": 42,
    "ps.fonttype": 42,
})

INK = "#282820"
BLUE = "#254c87"
RUST = "#ad3d28"
OCHRE = "#94712b"
MUTED = "#514f45"


def style_axes(ax):
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.spines["left"].set_color(INK)
    ax.spines["bottom"].set_color(INK)
    ax.tick_params(colors=INK, which="both")
    ax.xaxis.label.set_color(INK)
    ax.yaxis.label.set_color(INK)
    ax.title.set_color(INK)


def fig1_sharpness_parity():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(6.35, 2.55), constrained_layout=True)

    # Panel (a): Sharpness of t not in iR
    u_real = np.linspace(0.0, 2.2, 400)
    diff_real = np.exp(-u_real**2) * (i0(u_real**2) - j0(u_real))

    u_imag = np.linspace(0.0, 1.095, 300)
    diff_imag = np.exp(u_imag**2) * (i0(u_imag**2) - i0(u_imag))

    ax1.axhline(0.0, color=MUTED, linewidth=0.65, linestyle=":")
    ax1.plot(u_real, diff_real, color=BLUE, label=r"Real $t = u$ (strictly $>0$)")
    ax1.plot(u_imag, diff_imag, color=RUST, linestyle="--", label=r"Imaginary $t = iu$")
    ax1.scatter([1.0], [0.0], color=RUST, edgecolor=INK, linewidth=0.75, s=30, zorder=5)
    ax1.annotate(
        r"Collision $t = i$" + "\n" + r"($e I_0(1) \approx 3.442$)",
        xy=(1.0, 0.0),
        xytext=(1.18, -0.46),
        fontsize=7.6,
        color=INK,
        arrowprops=dict(arrowstyle="->", color=INK, lw=0.7, shrinkA=0, shrinkB=4),
    )
    ax1.set_xlim(0.0, 2.2)
    ax1.set_ylim(-0.62, 0.68)
    ax1.set_xlabel(r"Frequency magnitude $u = |t|$")
    ax1.set_ylabel(r"$\Phi_A(t) - \Phi_B(t)$")
    ax1.set_title(r"(a) Sharpness of $t \notin i\mathbf{R}$")
    ax1.legend(frameon=False, loc="upper right")
    style_axes(ax1)

    # Panel (b): Dimensional parity of positive-weight mixtures (d=3 collision at t=1 vs d=2 separation)
    t = np.linspace(0.0, 3.2, 500)

    def sinc_rad(x):
        out = np.ones_like(x, dtype=float)
        nz = np.abs(x) >= 1e-12
        out[nz] = np.sin(x[nz]) / x[nz]
        return out

    def mix_val(weights, fn, t_arr):
        out = np.zeros_like(t_arr, dtype=float)
        for w, lengths in weights:
            prod = np.ones_like(t_arr, dtype=float)
            for a in lengths:
                prod = prod * fn(a * t_arr)
            out = out + w * prod
        return out

    m_plus = [(48 / 62, (1, 2, 3)), (12 / 62, (6,)), (2 / 62, (8,))]
    m_minus = [(48 / 62, (2, 4, 6)), (3 / 62, (12,)), (7 / 62, (4,)), (4 / 62, (2,))]

    diff_d2 = mix_val(m_plus, j0, t) - mix_val(m_minus, j0, t)
    diff_d3 = mix_val(m_plus, sinc_rad, t) - mix_val(m_minus, sinc_rad, t)

    ax2.axhline(0.0, color=MUTED, linewidth=0.65, linestyle=":")
    ax2.plot(t, diff_d2, color=BLUE, label=r"$d = 2$ (separated, $\mathrm{SL}_2$)")
    ax2.plot(t, diff_d3, color=RUST, linestyle="--", linewidth=1.35, label=r"$d = 3$ (collides at $t=1$, $\mathbb{G}_m$)")

    t_mark = 1.0
    v_d2 = float(mix_val(m_plus, j0, np.array([t_mark]))[0] - mix_val(m_minus, j0, np.array([t_mark]))[0])
    v_d3 = float(mix_val(m_plus, sinc_rad, np.array([t_mark]))[0] - mix_val(m_minus, sinc_rad, np.array([t_mark]))[0])
    assert abs(v_d3) < 1e-15, f"Expected exact d=3 collision at t=1, got {v_d3}"

    ax2.scatter([t_mark], [v_d2], color=BLUE, edgecolor=INK, linewidth=0.7, s=28, zorder=6)
    ax2.scatter([t_mark], [0.0], color=RUST, edgecolor=INK, linewidth=0.7, s=28, zorder=6)
    ax2.annotate(
        rf"$t=1$: $\Delta\Phi^{{(2)}} \approx {v_d2:.3f}$",
        xy=(t_mark, v_d2),
        xytext=(1.32, 0.22),
        fontsize=7.5,
        color=INK,
        arrowprops=dict(arrowstyle="->", color=INK, lw=0.7, shrinkA=0, shrinkB=4),
    )
    ax2.annotate(
        r"$t=1$: $\Delta\Phi^{(3)} = 0$",
        xy=(t_mark, 0.0),
        xytext=(1.52, -0.14),
        fontsize=7.5,
        color=RUST,
        arrowprops=dict(arrowstyle="->", color=RUST, lw=0.7, shrinkA=0, shrinkB=4),
    )
    ax2.set_xlim(0.0, 3.2)
    ax2.set_ylim(-0.18, 0.37)
    ax2.set_xlabel(r"Frequency $t$")
    ax2.set_ylabel(r"$\Phi_{M_+}^{(d)}(t) - \Phi_{M_-}^{(d)}(t)$")
    ax2.set_title(r"(b) Mixture witness: $d=2$ vs. $d=3$")
    ax2.legend(frameon=False, loc="upper right")
    style_axes(ax2)

    out_pdf = os.path.join(OUT_DIR, "fig1_sharpness_parity.pdf")
    fig.savefig(out_pdf)
    plt.close(fig)
    print(f"Wrote {out_pdf} (v_d2={v_d2:.6f}, v_d3={v_d3:.2e})")


def fig2_noncomputable_separation():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(6.35, 2.55), constrained_layout=True)

    # Panel (a): Level curve J_0(a_1) J_0(a_2) = J_0(1) J_0(1.5) in (0, 2.25)^2
    c_val = float(j0(1.0) * j0(1.5))
    g1 = np.linspace(0.05, 2.25, 300)
    g2 = np.linspace(0.05, 2.25, 300)
    A1, A2 = np.meshgrid(g1, g2)
    Z = j0(A1) * j0(A2)

    ax1.contour(A1, A2, Z, levels=[0.15, 0.55, 0.75], colors=[MUTED], linewidths=0.55, linestyles=":")
    ax1.contour(A1, A2, Z, levels=[c_val], colors=[BLUE], linewidths=1.5)

    # Mark algebraic point a = (1.0, 1.5)
    ax1.scatter([1.0], [1.5], color=BLUE, edgecolor=INK, linewidth=0.8, s=36, zorder=6)
    ax1.annotate(
        r"$a = (1,\,3/2)$",
        xy=(1.0, 1.5),
        xytext=(0.15, 1.18),
        fontsize=7.6,
        color=INK,
        arrowprops=dict(arrowstyle="->", color=INK, lw=0.7, shrinkA=0, shrinkB=4),
    )

    # Distinct real point b on same level curve at a1 = 1.65
    b1 = 1.65
    b2 = brentq(lambda y: j0(b1) * j0(y) - c_val, 0.05, 2.2)
    ax1.scatter([b1], [b2], facecolors="#ffffff", edgecolors=RUST, linewidth=1.25, s=44, zorder=6)
    ax1.annotate(
        r"$b \neq a$ ($\Phi_b = \Phi_a$)",
        xy=(b1, b2),
        xytext=(0.72, 0.24),
        fontsize=7.5,
        color=INK,
        arrowprops=dict(arrowstyle="->", color=INK, lw=0.7, shrinkA=0, shrinkB=4),
    )

    # Rational sequence b_m -> b converging cleanly from the right
    rats = [
        (round(b1 + 0.36, 2), round(b2 + 0.30, 2)),
        (round(b1 + 0.24, 2), round(b2 + 0.18, 2)),
        (round(b1 + 0.14, 2), round(b2 + 0.10, 2)),
        (round(b1 + 0.07, 2), round(b2 + 0.04, 2)),
    ]
    rx = [p[0] for p in rats]
    ry = [p[1] for p in rats]
    ax1.scatter(rx, ry, color=RUST, s=18, zorder=5)
    ax1.annotate(
        r"$b_m \in \mathbf{Q}_{>0}^2 \to b$",
        xy=(rx[0], ry[0]),
        xytext=(1.52, 1.25),
        fontsize=7.4,
        color=RUST,
        arrowprops=dict(arrowstyle="->", color=RUST, lw=0.7, shrinkA=0, shrinkB=4),
    )

    ax1.set_xlim(0.05, 2.25)
    ax1.set_ylim(0.05, 2.25)
    ax1.set_xlabel(r"Step length $a_1$")
    ax1.set_ylabel(r"Step length $a_2$")
    ax1.set_title(r"(a) Level set $J_0(a_1)J_0(a_2)=c$")
    style_axes(ax1)

    # Panel (b): Exponential decay of min separation on slice u_1 + u_2 = D for library {1, 2} at t = 1
    j1 = float(j0(1.0))
    j2 = float(j0(2.0))
    c_max = max(abs(j1), abs(j2))
    Ds = np.arange(1, 25)
    min_gaps = []
    dirichlet_ub = []
    for D in Ds:
        vals = sorted((j1**u1) * (j2**(D - u1)) for u1 in range(D + 1))
        gap = min(vals[i + 1] - vals[i] for i in range(len(vals) - 1))
        min_gaps.append(gap)
        dirichlet_ub.append(2.0 * (c_max**D) / D)

    ax2.semilogy(Ds, dirichlet_ub, color=RUST, linestyle="--", label=r"Dirichlet bound $2 c^D / D$")
    ax2.semilogy(Ds, min_gaps, color=BLUE, marker="o", markersize=3.2, linewidth=1.1, label=r"Exact min gap on $\Delta_D$")
    ax2.set_xlim(1, 24)
    ax2.set_xlabel(r"Total steps $D = u_1 + u_2$")
    ax2.set_ylabel(r"Separation $|\Phi_u(1) - \Phi_v(1)|$")
    ax2.set_title(r"(b) Exponential decay ($\{1,2\}$, $t=1$)")
    ax2.legend(frameon=False, loc="lower left")
    style_axes(ax2)

    out_pdf = os.path.join(OUT_DIR, "fig2_noncomputable_separation.pdf")
    fig.savefig(out_pdf)
    plt.close(fig)
    print(f"Wrote {out_pdf} (b=({b1:.2f}, {b2:.4f}))")


if __name__ == "__main__":
    fig1_sharpness_parity()
    fig2_noncomputable_separation()
