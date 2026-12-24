# EMAT writer notes: REE Mathematics

*Written 2026-12-24.* Untagged formulas are standard mathematics, written from general knowledge and not checked against a source in this research. **[W] memory** marks a value or convention to verify before an item depends on it. Item counts are official (Annex A). Bloom mix 30/50/20.

## Conventions for every item

- State the angle unit. `j = √−1` (electrical), say "where j² = −1" in pure-math items too, or use `i` consistently in one item.
- State sample vs population, and give z, t, χ² or F values in the stem.
- Printed answers to 3 or 4 significant figures; say when to round only at the end.
- Items must be solvable with a non-programmable calculator. No item should be trivial on a calculator that does complex numbers, equations or integrals: ask for the set-up, a parameter, or an interpretation.

## Algebra and complex numbers (5)

- Test: quadratics and polynomial roots, logs, progressions, binomial term, partial fractions, variation, work and mixture problems, complex arithmetic, De Moivre, roots of unity.
- Sum of roots −b/a, product c/a (cubic: −b/a, c/a, −d/a). Remainder of f(x)/(x−r) is f(r). AP: aₙ = a₁+(n−1)d, S = n(a₁+aₙ)/2. GP: S = a(1−rⁿ)/(1−r); infinite a/(1−r), |r|<1. (r+1)th term of (a+b)ⁿ: C(n,r)aⁿ⁻ʳbʳ.
- Complex: z = a+jb = r∠θ, r = √(a²+b²); multiply magnitudes and add angles; zⁿ = rⁿ∠nθ; n roots at θ/n + 360k/n degrees; e^{jθ} = cos θ + j sin θ; ln z = ln r + jθ (radians).
- Wrong paths: arctan without quadrant check; (a+jb)² without j² = −1; only the principal root; term number off by one.

## Trigonometry (5)

- Test: identities, equations, oblique triangles, elevation and bearing problems, spherical trigonometry basics.
- a/sin A = b/sin B = c/sin C = 2R; c² = a²+b²−2ab cos C; area ½ab sin C or Heron. Double and half angle, sum formulas.
- Spherical right triangle (Napier's rules); spherical excess E = A+B+C−180°; area = πR²E/180°. Nautical mile = 1 arcminute of great circle, 1.852 km.
- Wrong paths: ambiguous SSA case ignored; bearing taken from the wrong reference; degrees and radians mixed. Figure: `plot` or none.

## Analytic geometry (5)

- Test: lines, circle, parabola, ellipse, hyperbola, polar form, distances, 3D planes and lines.
- Distance point to line |Ax₀+By₀+C|/√(A²+B²). Parabola x² = 4py (focus p, latus rectum 4p). Ellipse c² = a²−b², e = c/a. Hyperbola c² = a²+b², asymptotes ±(b/a)x. B² − 4AC < 0 ellipse, = 0 parabola, > 0 hyperbola. Plane Ax+By+Cz = D has normal (A,B,C).
- Wrong paths: c² relation swapped between ellipse and hyperbola; a² taken under the wrong axis; sign errors completing the square.

## Probability and statistics (5)

- Test: counting, conditional probability, Bayes, mean/median/mode, variance.
- P(A∪B) = P(A)+P(B)−P(A∩B); P(A|B) = P(A∩B)/P(B); Bayes; nPr = n!/(n−r)!; nCr. Sample variance divides by n−1.
- Wrong paths: adding instead of multiplying independent events; with vs without replacement; "at least one" without the complement.

## Differential calculus (15)

- Test: limits, L'Hôpital, derivative rules, implicit and parametric, tangent and normal, maxima and minima, related rates, partial derivatives, series.
- Curvature κ = |y''|/(1+y'²)^{3/2}; radius 1/κ. Taylor series; total differential dz = z_x dx + z_y dy.
- Classic set-ups: max area or volume, shortest ladder, ladder sliding, filling a cone, max power transfer as a derivative.
- Wrong paths: chain rule dropped; product differentiated term by term; L'Hôpital on a form that is not 0/0 or ∞/∞; second-derivative sign read backwards.

## Integral calculus (15)

- Test: techniques, definite and improper integrals, area, volume of revolution, arc length, centroid, moment of inertia, work, fluid force, average and rms value, double and triple integrals.
- Disk π∫y²dx; shell 2π∫xy dx; washer π∫(R²−r²)dx; Pappus V = 2πȳA. Arc ∫√(1+y'²)dx. **RMS** = √((1/T)∫f²dt); average over a full or half period must be stated.
- Wrong paths: limits not changed after substitution; π(R−r)² for a washer; missing ½ in polar area ½∫r²dθ; average used for rms.

## Engineering data analysis (20)

- Test: discrete and continuous distributions, expected value, joint distributions, sampling, confidence intervals, hypothesis tests, correlation and regression, design of experiments.
- Binomial: mean np, variance np(1−p). Poisson: mean = variance = λ. Hypergeometric for no replacement. Exponential: P(T>t) = e^{−λt}, mean 1/λ. Normal z = (x−μ)/σ; mean of n samples has σ/√n.
- CI: x̄ ± z σ/√n (σ known), x̄ ± t s/√n (unknown, df n−1). Sample size n = (zσ/E)², round up.
- Test statistics: z, t, χ² = (n−1)s²/σ² or Σ(O−E)²/E, F = s₁²/s₂². Type I rejects a true H₀ (probability α); Type II accepts a false one (β).
- Regression b = Sxy/Sxx, a = ȳ − b x̄, r = Sxy/√(Sxx Syy), r² = explained share. ANOVA F = MS_between/MS_within.
- Wrong paths: σ for σ/√n; one-tail value for two-tail; variance for standard deviation; correlation read as causation.
- Standard z values (1.645, 1.96, 2.576) are [W] memory: print them in the stem.

## Differential equations (15)

- Test: classify; separable, homogeneous, exact, linear first order; second-order linear with constant coefficients; undetermined coefficients; Laplace; applications (mixing, cooling, growth, RL/RC/RLC, springs).
- Linear y' + Py = Q: μ = e^{∫P dx}. Exact when ∂M/∂y = ∂N/∂x. Characteristic roots: real distinct, repeated (C₁+C₂x)e^{rx}, complex e^{αx}(C₁cos βx + C₂ sin βx). Resonant forcing needs an extra factor of x.
- Laplace: L{1} = 1/s, L{e^{at}} = 1/(s−a), L{sin ωt} = ω/(s²+ω²), L{cos ωt} = s/(s²+ω²), L{tⁿ} = n!/s^{n+1}, L{y'} = sY − y(0), L{y''} = s²Y − sy(0) − y'(0), shifting theorem. Final value lim sY(s) only if all poles of sY are in the left half plane.
- Fourier: even function has no sine terms, odd no cosine terms; half-wave symmetry gives odd harmonics only. Square wave ±V: (4V/π)Σ sin(nωt)/n, n odd.
- Wrong paths: integrating factor not applied to Q; initial conditions applied to the homogeneous part only; degree vs order.

## Numerical methods and analysis (15)

- Test: errors, root finding, linear systems, interpolation, numerical differentiation and integration, ODE solvers, matrices and determinants.
- Relative error |x−x̂|/|x|. Bisection: after n steps the interval is (b−a)/2ⁿ. Newton xₙ₊₁ = xₙ − f/f'. Secant. Regula falsi. Gauss-Seidel uses new values at once (Jacobi does not); strict diagonal dominance is sufficient, not necessary.
- Trapezoid h/2(y₀+2Σ+yₙ); Simpson 1/3 h/3(1,4,2,…,4,1), n even; 3/8 rule 3h/8(1,3,3,2,…,1), n multiple of 3. Lagrange and Newton divided differences. Central difference error O(h²).
- Euler yₙ₊₁ = yₙ + h f; Heun; RK4 with (k₁+2k₂+2k₃+k₄)/6.
- Matrices: det of product, inverse = adj/det, eigenvalues from det(A−λI) = 0, trace = sum, det = product.
- Wrong paths: 4 and 2 swapped in Simpson; degrees inside a numerical method on trig functions; iteration counted from the wrong start; old values used in Gauss-Seidel.

## Figures

`plot` (curves, areas, data), `phasor` (complex numbers). Most items need none.
