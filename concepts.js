// This script is fetched only when the student opens Most Asked Concepts.
(() => {
  "use strict";

  // Multi-label rules on question text. Restrict ambiguous vocabulary to its chapter.
  const topology = "Point Set Topology";
  const sets = "Set Theory and Countability";
  const sequences = "Sequence and Series of Real Numbers";
  const calculus = "Limits Continuity and Differentiability";
  const integral = "Riemann and Improper Integration";
  const series = "Sequence and Series of Functions";
  const several = "Functions of Several Variable";
  const measure = "Measure Theory";
  const functional = "Functional Analysis";
  const complex = "Complex Analysis";
  const linear = "Linear Algebra";
  const numbers = "Number Theory";
  const group = "Group Theory";
  const rings = "Rings,Fields,Galois Theory";
  const ode = "Ordinary Differential Equations";
  const pde = "Partial Differential Equations";
  const numerical = "Numerical Analysis";
  const variations = "Integral Equations and Calculus of Variations";
  const real = [topology, sets, sequences, calculus, integral, series, several, measure, functional];
  const topics = [
    ["Compactness", /compact/i, real],
    ["Connectedness", /connected|component/i, [topology, functional, complex]],
    ["Open & closed sets", /\b(?:open|closed)\b/i, [topology, sets, functional]],
    ["Closure, boundary & interior", /closure|interior|boundary|\\overline|\\partial/i, [topology, sets, functional]],
    ["Metric spaces", /\bmetric\b|metrics|distance function/i, [topology, functional, sets, calculus]],
    ["Completeness & Cauchy sequences", /\b(?:in)?complete(?:ness)?\b|cauchy sequence|banach space/i, real],
    ["Homeomorphisms", /homeomorph/i],
    ["Topological bases & separation", /hausdorff|second.countable|first.countable|basis for|normal space|base for|separation|regular space|basis of|discrete topolog/i, topology],
    ["Dense sets & separability", /dense|density|separab/i, real],
    ["Continuity", /continuity|continuous/i, real],
    ["Uniform continuity", /uniform(?:ly)? (?:continuous|continuity)/i, real],
    ["Countability", /countab|denumerab/i, real],
    ["Cardinality", /cardinal|power set|same size|number of (?:maps|functions|elements)|card\(/i, [topology,sets]],
    ["Injections & surjections", /injectiv|surjectiv|bijectiv|one.to.one|\bonto\b/i, [...real,complex]],
    ["Equivalence relations", /equivalence|relation /i, [topology,sets]],
    ["Suprema & infima", /\\(?:sup|inf)(?![a-z])|suprem|infim|upper bound|lower bound/i, real],
    ["Subsequences & limit points", /subsequence|limit point|cluster point|accumulation point|lim.?sup|lim.?inf|upper limit|lower limit/i, real],
    ["Sequence convergence", /\bsequence|\\lim(?!its)|subsequence/i, sequences],
    ["Infinite series", /\\sum.{0,28}(?:infty|\\ge|\\gt)|series|summable|sum of the infinite/i, [sequences,calculus,series]],
    ["Absolute convergence", /absolute(?:ly)? converg|converges absolutely|conditional(?:ly)? converg/i],
    ["Recurrence relations", /[a-z]_\{n\s*\+\s*[12]\}\s*(?:=|\\le)|recurs|recurr/i, [sequences,calculus]],
    ["Limits", /\\lim\b|\blimit\b|tends to/i, [calculus, several, integral]],
    ["Derivatives & differentiability", /differentiab|derivative|[fgh]\s*(?:'|(?:\^?\{?\\prime))/i, [calculus,series,several]],
    ["Extrema & optimisation", /maxim|minim|extrem|saddle|critical point|stationary point|local max|local min/i, [calculus,several,integral]],
    ["Convexity & concavity", /convex|concav/i, real],
    ["Monotonicity", /monoton|increasing|decreasing/i, real],
    ["Functional equations", /functional equation|f\s*\([^()=]*[+*/-][^()=]*\)\s*=\s*[^$]{0,14}f\(|f\(f\(/i, calculus],
    ["Taylor expansions", /taylor|maclaurin/i],
    ["Riemann integrability", /riemann|integrable|partition|darboux/i, [integral, calculus, measure]],
    ["Improper integrals", /improper|\\int.{0,18}infty/i, [integral,calculus]],
    ["Definite integrals", /\\int(?:_|\\limits|\^)|definite integral/i, [integral, calculus]],
    ["Uniform convergence", /uniform(?:ly)? converg|converg\w* (?:pointwise (?:and|but) )?uniformly|uniform norm|uniform limit/i, [series,calculus,integral,functional,complex]],
    ["Pointwise convergence", /point.?wise|point wise/i],
    ["Power series & radius of convergence", /power series|radius of convergence|disc of convergence|circle of convergence|\\sum.{0,65}z\^/i, [series,sequences,complex,calculus]],
    ["Partial & directional derivatives", /partial|directional|gradient|\\nabla/i, several],
    ["Multiple integrals", /\\i+i+nt|\\int.*\\int|double integral|triple integral|order of integration/i, several],
    ["Vector calculus", /flux|vector field|divergence|curl|stokes|surface integral|line integral|\\nabla|\\oint/i, several],
    ["Jacobians & local inverses", /jacobian|locally invertible|inverse function|implicit function|local inverse/i, several],
    ["Measure & measurability", /measur|lebesgue|borel|almost everywhere/i, real],
    ["Lebesgue integrals", /integr|\\int|L\^/i, measure],
    ["Normed & Banach spaces", /normed|\\\||norm\b|banach/i, functional],
    ["Bounded operators & functionals", /bounded linear|linear functional|operator norm|bounded operator|unbounded|bounded inverse/i, functional],
    ["Hilbert spaces & orthogonality", /hilbert|orthog|orthonorm|inner product|\\langle|\\perp/i, functional],
    ["Duality & reflexivity", /dual|reflexiv|hahn.banach/i, functional],
    ["Contractions & fixed points", /contraction|fixed point/i],
    ["Entire functions", /entire|analytic (?:on|in) (?:the (?:whole|entire)|\$\\mathbb\{C\})/i, complex],
    ["Zeros of analytic functions", /\b(?:zero|zeros|roots|vanish\w*)\b/i, complex],
    ["Poles & singularities", /singularit|\bpoles?\b|removable/i, complex],
    ["Residues & contour integrals", /residue|\\(?:o?int)(?![a-z])|contour integral/i, complex],
    ["Conformal maps", /m[oö]bius|bilinear|conformal|biholomorph|automorphism|linear fractional|schwarz/i, complex],
    ["Complex differentiability", /cauchy.riemann|differentiable|differentiability|harmonic|\\partial|u_[xy]/i, complex],
    ["Laurent & Taylor series", /laurent|taylor|series expansion/i, complex],
    ["Eigenvalues & eigenvectors", /eigen|spectrum|spectral radius/i, [linear,numerical,variations,functional,ode]],
    ["Rank & nullity", /rank|nullity|null\s*space|\\ker\b|kernel/i, linear],
    ["Determinants", /(?:\\|\b)det(?:erminant)?\b|\bdeterminants\b/i, linear],
    ["Trace", /\btrace|\\tr\b|\{tr\}|tr\(/i, linear],
    ["Diagonalisation", /diagonali[sz]/i, linear],
    ["Characteristic & minimal polynomials", /(?:minimal|characteristic) polynomial/i, linear],
    ["Jordan form & similarity", /jordan|similar (?:matri|to)|similarity|are similar/i, linear],
    ["Linear maps", /linear (?:map|transformation|operator|functional)|endomorphism|isomorphism/i, linear],
    ["Bases & dimension", /dimension of|\\dim\b|linearly (?:in)?dependent|basis|bases|span(?:s|ned|ning)?\b/i,linear],
    ["Linear systems", /system of|linear equations|consistent|row echelon|augmented matrix|unique solution|infinitely many solutions/i,linear],
    ["Subspaces", /subspace|quotient space/i,linear],
    ["Inner products & orthogonality", /orthogon|orthonorm|inner product|\\langle|\\perp|unitary/i,linear],
    ["Symmetric & Hermitian matrices", /symmetric|hermitian|self.adjoint/i,linear],
    ["Quadratic forms & definiteness", /quadratic form|(?:semi.?)?definite/i,linear],
    ["Nilpotent matrices", /nilpotent/i,linear],
    ["Matrix inverses", /invertible|inverse|non.?singular|\\text\{GL\}|\\operatorname\{GL\}/i,linear],
    ["Congruences", /congruen|modul[ou]|\\(?:p|b)?mod|\\equiv/i,numbers],
    ["Divisibility & prime factors", /divis|divid|prime|\\mid|factor|gcd|lcm|coprime/i,numbers],
    ["Integer solutions", /(?:integer|integral|natural number) solutions?|diophantine|pairs? of .*integers/i,numbers],
    ["Cyclic groups", /cyclic|generator/i,group],
    ["Group and element orders", /\border\b|orders of|\\(?:ord|text\{ord)/i,group],
    ["Abelian groups", /abelian|commutative/i,group],
    ["Subgroups", /subgroup/i,group],
    ["Normal subgroups & quotients", /normal subgroup|is normal|quotient group|\\trianglelefteq|\\lhd/i,group],
    ["Permutations & cycles", /permutation|symmetric group|alternating group|[SA]_\{?\d+|cycle/i,group],
    ["Group actions & conjugacy", /conjuga|action of|acts on|orbit|stabiliz|centralizer/i,group],
    ["Group homomorphisms", /homomorph|automorph|kernel/i,group],
    ["Group isomorphisms", /isomorph|\\cong/i,group],
    ["Sylow subgroups", /sylow/i,group],
    ["Ideals & quotient rings", /ideal|quotient ring|factor ring/i,rings],
    ["Integral domains & factorisation", /integral domain|unique factori|principal ideal domain|\bUFD|euclidean domain|zero.divisor/i,rings],
    ["Ring & field homomorphisms", /homomorph|isomorph|automorph/i,rings],
    ["Irreducible polynomials", /reducible|irreducib|minimal polynomial/i,[rings,numbers]],
    ["Field extensions & Galois theory", /extension|splitting field|galois|algebraic over|transcendental/i,rings],
    ["Finite fields", /finite field|mathbb\{F\}_|field (?:with|of order)/i,rings],
    ["Initial value problems", /initial value|\bIVP\b|initial condition|[xyu]\(0\)\s*=/i,ode],
    ["Existence & uniqueness", /uniqu|existence|lipschitz|infinitely many solutions|no solution/i,ode],
    ["Systems of ODEs", /system|phase (?:plane|portrait)|fundamental matrix|equilibrium|critical point/i,ode],
    ["Stability", /stabl|stability|unstabl/i,ode],
    ["Series solutions & singular points", /singular point|ordinary point|frobenius|indicial|power series/i,ode],
    ["Boundary value problems", /boundary|dirichlet|neumann|\bBVP\b|sturm/i,[pde,ode]],
    ["Laplace transforms", /laplace/i,[ode,variations]],
    ["Wave equation", /wave equation|vibrat|d.alembert|u_\{tt\}.{0,12}=.{0,12}u_\{xx\}/i,pde],
    ["Heat equation", /heat|diffusion|temperature|u_t\s*=.{0,14}u_\{xx\}/i,pde],
    ["Laplace equation", /laplace|harmonic|\\(?:Delta|nabla)|u_\{xx\}\s*\+\s*u_\{yy\}/i,pde],
    ["Cauchy problems & characteristics", /cauchy|characteristic|first.order/i,pde],
    ["PDE classification", /parabolic|hyperbolic|elliptic/i,pde],
    ["Interpolation & splines", /interpol|spline|lagrange basis|divided difference/i,numerical],
    ["Numerical integration", /trapez|simpson|quadrature|integration rule|\\int/i,numerical],
    ["Root finding", /newton(?!.*interpol)|secant|bisection|regula falsi|false position/i,numerical],
    ["Numerical ODE solvers", /euler|runge|picard|initial.value/i,numerical],
    ["Iterative linear solvers", /jacobi|seidel|diagonally dominant/i,numerical],
    ["Iteration & convergence rates", /iterat|order of convergence|rate of convergence/i,numerical],
    ["Calculus of variations", /extrem|variational|functional|euler.lagrange|stationary/i,variations],
    ["Integral equations", /integral equation|fredholm|volterra|kernel|resolvent/i,variations],
    ["Area & volume", /area|volume|solid|tetrahedron/i, several],
    ["Analytic functions on discs", /(?:holomorphic|analytic|conformal).*(?:disc|disk|mathbb\{D\}|\|z\|)|(?:disc|disk|mathbb\{D\}|\|z\|).*(?:holomorphic|analytic|conformal)/i, complex],
    ["Complex numbers & geometry", /roots of unity|complex numbers|locus|roots of the complex|polygon/i,complex],
    ["Counting & combinatorics", /how many|number of|probability|random|\\binom|ways/i,[sets,numbers]],
    ["Orders & primitive roots", /primitive root|order .*modulo/i,numbers],
    ["Polynomials over fields", /polynomial|degree of|\\mathbb\{[QRFC]\}\s*\[[xt]\]/i,rings],
    ["Counting group structures", /how many|number of|up to isomorphism/i,group],
    ["Finite differences", /difference|\\Delta/i,numerical],
    ["Second-order ODEs", /second.order|d\^\{?2|''|\\prime\s*\\prime|\\ddot/i,ode],
    ["First-order ODEs", /first.order|^(?!.*(?:second.order|d\^\{?2|''|\\prime\s*\\prime|\\ddot)).*(?:dy|dx|\\dot|y'|y\^\{?\\prime)/i,ode],
    ["Separation of variables", /separation of variables|separable solution/i,pde],
    ["Second-order PDEs", /second.order|partial\s*\^\{?2|u_\{(?:xx|yy|tt|xy)\}/i,pde],
    ["First-order PDEs", /first.order|^(?!.*(?:second.order|partial\s*\^\{?2|u_\{(?:xx|yy|tt|xy)\})).*(?:u_\{?[xt]|\\partial [uz]|\\partial\}[uz])/i,pde],
    ["Real roots & zeros", /roots?|zeroes|zeros|solutions? (?:in|of|to)|real solutions/i,calculus],
    ["Products & powers of matrices", /[AB]\^\{?\s*(?:[1-9]|[kmn])|\b[AB]\s*(?:\\cdot\s*)?[AB]\b|matrix product/,linear],
    ["Convergence in complex analysis", /converg|\\sum|series of functions/i,complex],
    ["Holomorphic maps", /holomorphic|conformal|biholomorphic/i,complex],
    ["Modulus & argument", /\\arg|argument|modulus|\|z\s*[+\-]|\|z\|/i,complex],
    ["Complex exponentials & trigonometry", /\\(?:exp|cos|sin|tan|log)|\be\^/i,complex],
    ["Circulation & line integrals", /curve|path integral|counterclockwise|line integral|oriented/i,several],
    ["Topologies", /topologies|finer|coarser|topology on|trivial topology/i,topology],
    ["Sets & set operations", /\\(?:cup|cap|setminus|bigcup|bigcap|subset)|union|intersection/i,sets],
    ["Fixed point iteration", /fixed point|fixed.point method/i,numerical],
    ["Interpolation error", /error.*interpol|interpol.*error/i,numerical],
    ["Fourier series", /fourier series|fourier coefficient/i],
    ["Differential forms & exact equations", /exact differential|exact equation|integrating factor|\bdx\s*[+\-].{0,70}dy|\bdy\s*[+\-].{0,70}dx/i,ode],
    ["Initial conditions for PDEs", /initial condition|initial value|u\(x,\s*0\)|u\(0,\s*[ty]\)/i,pde],
    ["Integral operators", /integral operator|\\int.{0,100}(?:[uKf]\(|[Kf]_\{?n)/i,variations],
    ["Sequences of functions", /sequence|[fg]_\{?n/i,series],
  ];

  // Curated study links. These are problems where the result can be used,
  // including implicit applications. They are separate from text matches.
  const results = [
    ["Intermediate value theorem", "A continuous function on an interval takes every value between any two of its values.", [10,53,130,133,143,162,173,181,773,786,791,821,836,849,853,855,858,877,908,937,961,963,968,973,1161,1424,1745,1939]],
    ["Mean value theorem", "For a continuous function on a closed interval, differentiable inside, a tangent slope equals the secant slope. Cauchy’s version compares two functions.", [769,778,799,808,820,821,836,850,901,906,912,914,921,948,955,4029,4070]],
    ["Rolle’s theorem", "Equal endpoint values force a zero derivative inside the interval, assuming continuity on the closed interval and differentiability inside.", [80,399,545,768,771,821,848,874,885,886,894,919]],
    ["Taylor’s theorem", "Local polynomial approximations with a controlled remainder reveal the first term that affects a limit or extremum.", [611,772,790,804,820,896,919,960,4043,4061]],
    ["Bolzano–Weierstrass theorem", "Every bounded sequence in finite-dimensional Euclidean space has a convergent subsequence.", [489,625,783,872,889,1315,1891,1962]],
    ["Heine–Cantor theorem", "A continuous map from a compact metric space to a metric space is uniformly continuous.", [812,878,916,1164]],
    ["Uniform extension theorem", "A uniformly continuous map from a dense subset into a complete metric space has a unique continuous extension to the whole space.", [782,930,966]],
    ["Heine–Borel theorem", "A subset of Euclidean space is compact exactly when it is closed and bounded.", [32,36,50,126,153,1788,1799]],
    ["Tychonoff’s theorem", "A product of compact spaces is compact in the product topology.", [15,18,24,132,151]],
    ["Baire category theorem", "A nonempty complete metric space cannot be a countable union of nowhere dense sets.", [87,924,1424]],
    ["Weierstrass approximation theorem", "Polynomials uniformly approximate continuous functions on a closed bounded real interval.", [28,1170,1288,1797,1805,1858]],
    ["Weierstrass M-test", "Summable uniform bounds on the terms of a function series give absolute and uniform convergence.", [856,1302,1312,1320,1325,1326]],
    ["Cauchy–Schwarz inequality", "The absolute inner product is at most the product of the two norms.", [613,631,1526,1804]],
    ["Cesàro convergence theorem", "The arithmetic means of a convergent sequence tend to the same limit.", [564,592,629,833]],
    ["Root test", "For a series, a limsup of absolute nth roots below one gives absolute convergence. Above one it gives divergence.", [491,518,542,602,1271,1273,1886,1920,2035]],
    ["Ratio test", "For eventually nonzero terms, a limiting absolute ratio below one gives absolute convergence. Above one it gives divergence.", [487,515,540,542,618,1919]],
    ["Dominated convergence theorem", "Almost everywhere convergence and a common integrable majorant allow a limit to pass through an integral.", [1166,1181,1188]],
    ["Fubini & Tonelli theorems", "Interchange the order of integration for absolutely integrable functions or for nonnegative measurable functions on the usual product spaces.", [1189,1466,1743]],
    ["Arzelà–Ascoli theorem", "On a compact metric domain, uniformly bounded equicontinuous families of real continuous functions are relatively compact in the uniform norm.", [1314,1807]],
    ["Inverse function theorem", "An invertible derivative of a continuously differentiable map gives a differentiable local inverse.", [898,1393,1426,1500]],
    ["Euler’s homogeneous function theorem", "For a differentiable function homogeneous of degree k, the position vector dotted with the gradient equals k times the function.", [1407,1425,1438,1495]],
    ["Green’s theorem", "For a smooth planar field, circulation around a positively oriented simple boundary equals the integral of its scalar curl over the region.", [1460,1465,1506]],
    ["Implicit function theorem", "Near a solution of a smooth scalar equation, a nonzero partial derivative lets you solve locally for the corresponding variable as a smooth function of the others.", [1405]],
    ["Divergence theorem", "Outward flux through a closed boundary equals the volume integral of the divergence for smooth fields and regular regions.", [1441,1504,1516]],
    ["Stokes’ theorem", "Circulation around an oriented boundary equals the flux of the curl through the spanning surface.", [1430,1519]],
    ["Banach fixed point theorem", "A contraction on a nonempty complete metric space has a unique fixed point, reached by iteration.", [1794,1798,1820,4025,4029]],
    ["Closed graph theorem", "A linear map defined on all of a Banach space with Banach codomain and closed graph is bounded.", [1803,1846,1849,1857]],
    ["Riesz representation theorem", "Every continuous linear functional on a Hilbert space is represented by an inner product with a unique vector.", [1802,1818,1831,1853]],
    ["Hilbert projection theorem", "Each vector has a unique closest point in a closed linear subspace. The error is orthogonal to that subspace.", [1822,1824,1835,1845,1855]],
    ["Hahn–Banach theorem", "A bounded linear functional on a subspace extends to the whole normed space with its norm preserved.", [1818,1823,1829]],
    ["Uniform boundedness principle", "A family of bounded linear operators on a Banach space that is bounded at each vector is uniformly bounded in operator norm.", [1802]],
    ["Picard’s theorems", "A nonconstant entire function omits at most one value. Near an isolated essential singularity a holomorphic function assumes every value, with at most one exception, infinitely often.", [1933,1984]],
    ["Residue theorem", "On a positively oriented simple contour, the integral is 2πi times the sum of the enclosed residues, with no poles on the path.", [1892,1893,1896,1898,1903,1929,1935,1938,1941,1945,1948,1961,1977,1989,1995,2023,2034,2044,2059,2063,2064,2066,2071]],
    ["Liouville’s theorem", "A bounded entire function is constant. Look for a bounded reciprocal, quotient or exponential.", [1914,1928,1950,1955,1957,1960,1965,1974,1990,1993,2061,2072]],
    ["Identity theorem", "Holomorphic functions on a domain coincide if they agree on a set with a limit point in that domain.", [1927,1936,1962,1968,1976,1992,2010,2011,2013,2021,2039,2061]],
    ["Rouché’s theorem", "On a closed simple contour, a strictly smaller holomorphic perturbation in modulus preserves the enclosed zero count with multiplicity.", [1888,1913,1973,1983,1985,2003,2019,2036,2050,2055]],
    ["Schwarz lemma & Schwarz–Pick", "A holomorphic disc self-map contracts pseudohyperbolic distance. If it fixes zero, it cannot increase the modulus.", [1304,1883,1891,1894,1930,1943,1978,1998,2000,2018,2032,2060,2069]],
    ["Maximum modulus principle", "A nonconstant holomorphic function cannot attain a local maximum of its modulus inside a domain. Apply this to the reciprocal for a nonzero minimum.", [1889,1932,1939,1951,1954,1984,2001,2019,2045,2070,2078]],
    ["Cauchy’s integral formula", "A contour integral recovers a holomorphic function and its derivatives inside. Derivative estimates follow by bounding the integral.", [1903,1908,1909,1910,1947,1966,1971,1989,1999,2006,2014,2023]],
    ["Open mapping theorem (complex)", "A nonconstant holomorphic map on a domain sends open sets to open sets.", [1808,1926,1970,2012,2031]],
    ["Removable singularity theorem", "A holomorphic function bounded near an isolated singularity extends holomorphically across it.", [1897,1930,1935,1944,1950,1952,1971,1974,2047,2077]],
    ["Cauchy–Riemann equations", "For a real differentiable function with parts u and v, complex differentiability is equivalent to uₓ = vᵧ and uᵧ = −vₓ.", [1882,1895,1904,1905,1922,1931,1975,1988,2020,2024,2051,2056]],
    ["Argument principle", "Divide the integral of the logarithmic derivative around a positively oriented simple contour by 2πi to count enclosed zeros minus poles, with multiplicities. Avoid zeros and poles on the path.", [1938,1987,2034,2053,2064]],
    ["Rank–nullity theorem", "For a finite-dimensional domain, the dimensions of the kernel and image add up to the dimension of the domain.", [2196,2206,2289,2297,2300,2301,2306,2444,2448,2474,2479,2511,2607]],
    ["Spectral theorem", "A real symmetric matrix has an orthonormal basis of eigenvectors and real eigenvalues. The complex counterpart is Hermitian.", [2230,2231,2331,2371,2446,2583,2666]],
    ["Chinese remainder theorem", "A system of congruences with pairwise coprime moduli has a unique solution modulo their product.", [2964,2966,2970]],
    ["Fermat’s little theorem", "For a prime p, the pth power of an integer is congruent to the integer modulo p.", [2931,2939,2970,2977]],
    ["Lagrange’s theorem", "In a finite group, the order of every subgroup divides the order of the group. This also applies to the cyclic subgroup generated by a single element.", [3160,3166,3172,3179,3207,3216,3237,3248]],
    ["Fundamental theorem of Galois theory", "For a finite Galois extension, intermediate fields correspond to subgroups in reverse order. A field’s degree over the base equals the subgroup index.", [3422,3492,3499,3503,3544]],
    ["Sylow theorems", "For a prime p, Sylow p-subgroups are conjugate. Their number divides the group order and is congruent to one modulo p.", [3052,3067,3139,3142,3145,3155,3172,3174,3175,3204,3208,3240,3248,3262]],
    ["Class equation", "Conjugacy classes partition the group. Each class has size equal to the index of the element’s centralizer.", [3146,3157,3162,3241]],
    ["First isomorphism theorem", "A homomorphism induces an isomorphism from the quotient by its kernel to its image.", [3551,3549,3548,3573]],
    ["Picard–Lindelöf theorem", "Continuity and a local Lipschitz bound in the dependent variable ensure local existence and uniqueness. If the bound fails, test uniqueness separately.", [3709,3719,3760,3766,3787,3788,3807,3814]],
    ["D’Alembert’s formula", "For the one-dimensional wave equation on the line, combine two travelling waves with the integral of the initial velocity.", [3910,3935,3952,3964]],
    ["Polynomial interpolation theorem", "At n distinct nodes, exactly one polynomial of degree below n fits n specified values.", [4010,4011,4015,4031,4038,4039,4044,4046,4059,4064]],
    ["Euler–Lagrange equation", "A smooth extremal of a first-order integral functional with fixed endpoints satisfies the Euler–Lagrange equation. Stationarity alone does not guarantee a minimum.", [4090,4092,4114,4116,4119,4125,4139,4143,4147,4150,4151,4154,4156,4166,4168,4173,4175,4176]],
  ];

  // Each construction refutes a specific claim or option in the referenced prompt.
  // Several prompts can test the same construction.
  const examples = [
    ["A convergent series with divergent squares", [543,631], "Take $a_n=(-1)^n/\\sqrt n$. The alternating series converges, while $\\sum a_n^2=\\sum 1/n$ diverges."],
    ["Failure of continuous extension", [782], "On the dense subset $(0,1)$ of $[0,1]$, $\\sin(1/x)$ oscillates between $1$ and $-1$ arbitrarily close to zero. No continuous extension exists."],
    ["A jump at an irrational coordinate", [930], "On $\\mathbb Q^2$ set $f(x,y)=\\mathbf1_{x>\\sqrt2}$. It is locally constant, but approaching $(\\sqrt2,0)$ from either side gives different limits."],
    ["A bounded function that oscillates faster", [781,881], "Take $f(x)=\\sin(x^2)$ and $g(x)=\\cos(x^2)$. Their squares sum to one. At $\\sqrt{2\\pi n}$ and $\\sqrt{2\\pi n+\\pi/2}$ the inputs approach one another but each output changes by one. Neither is uniformly continuous."],
    ["A continuous bijection with a discontinuous inverse", [5], "Map $[0,2\\pi)$ onto the unit circle by $t\\mapsto e^{it}$. Both spaces are Hausdorff. As $t$ approaches $2\\pi$, the images approach $1$ but the parameters do not approach its inverse image $0$."],
    ["Closure of an open set", [31], "In the real line, $(0,1)$ is open. Its closure $[0,1]$ contains two endpoints with no open neighbourhood inside the closure."],
    ["A disconnected polynomial preimage", [36], "For $p(x)=x^2$, the connected singleton $\\{1\\}$ has preimage $\\{-1,1\\}$, which is disconnected."],
    ["Continuity without a fixed point", [69], "The map $f(x)=x+1$ on the real line is continuous and nonconstant. The equation $x+1=x$ has no solution."],
    ["Completeness without compactness", [72], "Take $X=\\mathbb R^3$. Every Cauchy sequence converges in $X$, yet $X$ is unbounded and cannot be compact."],
    ["Dense set with empty interior", [74], "In $\\mathbb R$, the boundary of $\\mathbb Q$ is the whole line. The set $\\mathbb Q$ has empty interior, so the boundary of its interior is empty as well."],
    ["Disjoint sets at zero distance", [86], "Take $(0,1)$ and $(1,2)$. For $n>1$, the points $1-1/n$ and $1+1/n$ have distance $2/n$, tending to zero."],
    ["Continuity does not imply openness", [93], "A constant function on $[0,1]$ maps the open interval $(0,1)$ to a singleton, which is not open in the real line."],
    ["Open and closed metric balls", [96], "Give $\\{0,1\\}$ the discrete metric. The open unit ball about zero and its closure are both $\\{0\\}$. The closed unit ball contains both points."],
    ["Uniform continuity without compactness", [185], "On $\\mathbb Z$ with usual distance, points less than one apart coincide. Every function is uniformly continuous, yet the singletons form an open cover with no finite subcover."],
    ["A nonconstant sequence reaching its supremum in the limit", [533], "For $a_n=-1/n$ both the supremum and the lower limit equal zero. The terms are distinct."],
    ["A logarithmic series at the threshold", [613], "For $a_n=1/(n\\log^2(n+1))$ the series converges by the integral test and comparison. But $\\sqrt{a_n/n}=1/(n\\log(n+1))$ has divergent sum."],
    ["Equal values at integers, nonzero slopes", [771], "Set $f(x)=1+\\sin(2\\pi x)$. At every integer its value is one and its derivative is $2\\pi$."],
    ["An injective map with constant derivative", [813], "The identity map on $\\mathbb R$ is injective on every tail. Its derivative is identically one and is injective on no tail."],
    ["A composition that hides discontinuity", [938], "On the real line let $f$ be the indicator of the rationals and let $g=0$. Then $g\\circ f$ is continuous even though $f$ is nowhere continuous."],
    ["A single point hidden by integration", [1164], "Set $f(1/2)=1$ and $f(x)=0$ elsewhere on $[0,1]$. Every integral $\\int_0^x f(t)\\,dt$ is zero, although $f$ is nonzero at one point."],
    ["A dense domain with a missing limit", [966], "Take $c=1/\\sqrt2$ and the indicator of $x>c$ on the given dense set. The set misses $c$, so the function is locally constant there. Sequences approaching $c$ from opposite sides prevent a continuous extension."],
    ["A nonvanishing denominator approaching zero", [1149], "On $[0,1]$ set $f=1$, $g(0)=1$ and $g(x)=x$ elsewhere. Both are Riemann integrable, but $f/g$ is unbounded."],
    ["Square integrability without integrability", [1160], "On $[0,\\infty)$ take $f(x)=1/(1+x)$. The integral of its square equals one and its own integral diverges logarithmically."],
    ["A discontinuous supremum of smooth functions", [1279], "On $[0,1]$ take $f_n(x)=1-x^n$. Their supremum equals one for $x<1$ and zero at $1$."],
    ["Bounded terms with an unbounded pointwise limit", [1286], "Take $f_n(x)=\\min(n,|x|)$ on the real line. Each function is bounded. The pointwise limit $|x|$ is unbounded."],
    ["A shrinking spike with fixed height", [1317], "Take $f_n(x)=\\max(0,1-n|x-1/2|)$ on $[0,1]$. The integral of its square is at most $2/n$, but $f_n(1/2)=1$."],
    ["Local uniform convergence without global convergence", [1328], "On the real line $f_n(x)=x/n$ tends uniformly to zero on each bounded interval. Yet $f_n(n)=1$ for every $n$."],
    ["A measurable square with a nonmeasurable root choice", [1744], "If measurability of $f$ is not assumed, take a nonmeasurable set $V$ in $[0,1]$ and set $f=2\\mathbf1_V-1$. Its square is one, yet $f$ is not measurable."],
    ["Closed sets whose sum is not closed", [1780], "In the real line take $A=\\{n:n\\ge2\\}$ and $B=\\{-n+1/n:n\\ge2\\}$ for integer $n$. Both are closed, but their sum contains $1/n$ and omits zero."],
    ["An incomplete metric on the real line", [1811], "For $d(x,y)=|e^x-e^y|$, the sequence $-n$ is Cauchy. A limit $x$ would require $e^x=0$."],
    ["Continuity can break a Cauchy sequence", [1816], "On $(0,1)$ the continuous function $1/x$ maps the Cauchy sequence $1/n$ for $n\\ge2$ to the unbounded sequence $n$."],
    ["A closed unbounded operator", [1857], "On the stated weighted domain, $Te_n=ne_n$ rules out boundedness. The graph is closed since convergence in $\\ell^1$ implies coordinatewise convergence, preserving $y_j=jx_j$."],
    ["A bounded continuous function with no uniform modulus", [916], "On $(0,1)$ the bounded function $\\sin(1/x)$ takes values $1$ and $-1$ at $1/(2\\pi n+\\pi/2)$ and $1/(2\\pi n+3\\pi/2)$. The inputs approach each other, so uniform continuity fails."],
    ["A zero on the unit circle", [1893], "Take the entire function $f=1$. Then $g(z)=1-1/z$ vanishes at $z=1$."],
    ["Nonunique holomorphic logarithms", [1956], "If $e^g=f$, the distinct holomorphic function $g+2\\pi i$ has the same exponential."],
    ["A bounded sine of an unbounded expression", [1960], "Take $f(z)=z$. The argument $\\Re f+\\Im f$ is real, so its sine has modulus at most one even though $f$ is nonconstant."],
    ["Infinitely many preimages without a zero", [1962], "For $f(z)=e^z$ every $1/k$ occurs at $-\\log k+2\\pi i n$ for all integers $n$, but zero never occurs."],
    ["Unit modulus on the real line", [1976], "The entire function $e^{iz}$ has modulus one for every real input and has nonzero derivative everywhere."],
    ["A product that loses diagonalisability", [2211], "Take $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$ and $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ over the reals. Both are symmetric, but $AB$ is nonzero and squares to zero."],
    ["A rotation without real eigenvalues", [2292], "Two diagonal blocks of planar quarter turns give a real orthogonal matrix of determinant one in dimension four. Its square is $-I$, so neither $1$ nor $-1$ is an eigenvalue."],
    ["Matching polynomials without similarity", [2664], "Compare nilpotent Jordan block sizes $(2,2)$ and $(2,1,1)$. Both have characteristic polynomial $t^4$ and minimal polynomial $t^2$, but their ranks are two and one."],
    ["Two involutions generating an infinite group", [3167], "The reflections $x\\mapsto -x$ and $x\\mapsto 2-x$ both have order two. Their composition translates by two and has infinite order."],
    ["A Sylow subgroup with trivial intersection", [3262], "In $S_3$ take $P=\\langle(12)\\rangle$ and $H=\\langle(13)\\rangle$. Their intersection is trivial while $H$ is its own Sylow 2-subgroup."],
    ["An injective field map that misses elements", [3444], "The substitution $t\\mapsto t^2$ on $\\mathbb Q(t)$ gives a field endomorphism. Its image contains only even rational functions, so it misses $t$."],
    ["A subring without unique factorisation", [3522], "In $\\mathbb Q[t^2,t^3]$ the elements $t^2,t^3$ are irreducible because a nonconstant factor has degree at least two. Yet $(t^2)^3=(t^3)^2$."],
    ["Different ideals with isomorphic quotients", [3551], "Over the reals the distinct maximal ideals generated by $X^2+1$ and $X^2+4$ both give quotient fields isomorphic to $\\mathbb C$."],
    ["Units that do not lift", [3573], "Reduction from $\\mathbb Z$ onto $\\mathbb Z/5\\mathbb Z$ maps units only to $\\pm1$. The class of two is also a unit but has no unit lift."],
    ["Nonuniqueness of an initial value problem", [3719], "For any $a\\ge0$, take $y(x)=0$ up to $a$ and $y(x)=(x-a)^2/4$ afterwards. Each solves $y'=\\sqrt{|y|}$ with $y(0)=0$."],
  ];

  function signature(q) {
    let n = 2166136261;
    for (const char of q.tag + q.html.replace(/\s+/g, "")) {
      n = Math.imul(n ^ char.codePointAt(0), 16777619);
    }
    return (n >>> 0).toString(36);
  }
  // Prompt fingerprints prevent curated links drifting after a bank re-export.
  const prompts = {
    5:"1103742", 10:"2gha0t", 15:"15rn69o", 18:"4mjfk6", 24:"1begc2w", 28:"14vmwsm",
    31:"nmednc", 32:"1is5j3d", 36:"174x7ah", 50:"jjgbuw", 53:"l9s6bz", 69:"qqtq03",
    72:"10nkugw", 74:"1ml1p5x", 80:"15mrynx", 86:"1ps3rkf", 87:"1wdtwx8", 93:"w0xy9n",
    96:"166oxr2", 126:"1l1jf62", 130:"18su6of", 132:"g8plk4", 133:"129kqdm", 143:"dy81qu",
    151:"144o0ig", 153:"b44kx1", 162:"151lh51", 173:"1qfkyl0", 181:"1ugrgkr", 185:"kk9zg5",
    399:"138bo2g", 487:"izee7o", 489:"e06a8b", 491:"1yagzds", 515:"zbsiwr", 518:"1d8xbtd",
    533:"1jxg3xa", 540:"li11vf", 542:"g5xff8", 543:"4jwy95", 545:"1itrin3", 564:"192g9f3",
    592:"1lo3cuc", 602:"ygan0q", 611:"1d5f5o8", 613:"11k508q", 618:"10l9hm4", 625:"f5871w",
    629:"5fmcab", 631:"kfa9xx", 768:"7jx2vl", 769:"bqj521", 771:"yymrbe", 772:"r8i1l3",
    773:"izxdic", 778:"1aosr4q", 781:"p6cpui", 782:"5ewrz9", 783:"dnw8kn", 786:"l1cg99",
    790:"1awyzqq", 791:"cn0h40", 799:"1vfulb8", 804:"1mffuq8", 808:"1mmd0et", 812:"162aoiu",
    813:"y08y92", 820:"1ulxwb", 821:"1v17djw", 833:"fzup6k", 836:"rcnj75", 848:"1mpafhx",
    849:"11y7jzi", 850:"tjqdoq", 853:"1l3k3b", 855:"1bscwi1", 856:"gns3m9", 858:"9hid40",
    872:"1b86bss", 874:"gqcdc5", 877:"ipw123", 878:"314xk8", 881:"1fiy3y8", 885:"1ewk9d2",
    886:"1cnrle6", 889:"16ti71p", 894:"1wznmij", 896:"z3hgy0", 898:"13pew4x", 901:"jc3z4n",
    906:"zbn9gd", 908:"17sffp5", 912:"1tili41", 914:"snptb", 916:"wglx1s", 919:"fjikz4",
    921:"175s800", 924:"8g7y5x", 930:"2thqss", 937:"1g70myx", 938:"1h8meni", 948:"67kwgl",
    955:"129dwca", 960:"167yqa8", 961:"1juoa4t", 963:"1059vkt", 966:"9ih3an", 968:"eh9tbt",
    973:"tlgthf", 1149:"vj4uie", 1160:"wubfc2", 1161:"12f3kpw", 1164:"45wuvq", 1166:"12g8vr3",
    1170:"je7qs8", 1181:"1xa6951", 1188:"130n0lb", 1189:"1bsl9fp", 1271:"1upko71", 1273:"1rsad0k",
    1279:"zwouk5", 1286:"kkx4dx", 1288:"1ai8ylr", 1302:"1a5h7t5", 1304:"3e1l5m", 1312:"ns186v",
    1314:"i5p88o", 1315:"4r4ap1", 1317:"qbzfw5", 1320:"1h1yfrq", 1325:"173rpyk", 1326:"1b6ymxd",
    1328:"1jlm8h6", 1393:"twh428", 1405:"liybcs", 1407:"kov3cw", 1424:"iqm9t0", 1425:"193f7u6",
    1426:"utpy6b", 1430:"150wkc5", 1438:"1qjs444", 1441:"1g8475j", 1460:"p57h06", 1465:"1mny0es",
    1466:"1qjr31s", 1495:"ntdeua", 1500:"o8caex", 1504:"1ccadt7", 1506:"1urrlzw", 1516:"e8si91",
    1519:"c6qm7o", 1526:"rh3hyo", 1743:"1c0xxft", 1744:"1b49uy7", 1745:"1oy78o0", 1780:"txvs36",
    1788:"16syoaq", 1794:"1ddl2gn", 1797:"1ubuk6z", 1798:"elaxys", 1799:"11d1yti", 1802:"1n4fuw0",
    1803:"bpubb7", 1804:"7i4gzw", 1805:"1o1oln0", 1807:"1kv7jmj", 1808:"agg28f", 1811:"mexf93",
    1816:"y0adp7", 1818:"78rv4y", 1820:"10ih94l", 1822:"pkfymc", 1823:"1k6xkxa", 1824:"1mujjry",
    1829:"yoyt9t", 1831:"mzckux", 1835:"1xhpypn", 1845:"6pad8f", 1846:"1bo04e2", 1849:"5nv2up",
    1853:"g2qqfw", 1855:"38lz0z", 1857:"1dwq906", 1858:"1gb8on9", 1882:"18kg2ka", 1883:"qppwm4",
    1886:"14jbz6y", 1888:"oa09ok", 1889:"1d2rjk2", 1891:"91dq7v", 1892:"1hpkej", 1893:"16mx29k",
    1894:"27ef5j", 1895:"7k6bus", 1896:"1yvttaa", 1897:"ak9r4n", 1898:"1ehl4vr", 1903:"16j0w16",
    1904:"z2x9bo", 1905:"cx3jy", 1908:"e96soo", 1909:"16qfo7j", 1910:"1ntgtbn", 1913:"g3gkdu",
    1914:"xvywja", 1919:"1x8vdp4", 1920:"1f6n2bi", 1922:"1r1f5ai", 1926:"oysis4", 1927:"xeqn6l",
    1928:"n6wb77", 1929:"fj5bst", 1930:"1p78tsl", 1931:"5no77e", 1932:"13ir1uw", 1933:"emukat",
    1935:"15o8bsk", 1936:"1q236rw", 1938:"1nd7vqc", 1939:"yqqkfz", 1941:"x7omwn", 1943:"no3odh",
    1944:"1ng0paw", 1945:"swlihw", 1947:"986rqb", 1948:"ogf7eq", 1950:"kc60s8", 1951:"4mcl35",
    1952:"zgj0xg", 1954:"cnh8g9", 1955:"116nekp", 1956:"1d3zmqk", 1957:"1cd9qrp", 1960:"u4kk5v",
    1961:"18qw7e6", 1962:"1t7zlhj", 1965:"1su11iu", 1966:"s3en1u", 1968:"1a7zr3v", 1970:"jofkvi",
    1971:"1bfkxro", 1973:"1xa2y0f", 1974:"185x5fd", 1975:"noxdmz", 1976:"1byewf", 1977:"6rdy0h",
    1978:"ew8ewa", 1983:"1v6wli", 1984:"12tcj3h", 1985:"186oivp", 1987:"1r7aim", 1988:"1xguyid",
    1989:"b16j3n", 1990:"142p49a", 1992:"z2juqj", 1993:"jt6ftc", 1995:"1l6owid", 1998:"1x8vbws",
    1999:"1lhmpoi", 2000:"1fb0lsn", 2001:"mjr3x9", 2003:"1jmfqjx", 2006:"9419hh", 2010:"1bj4v7w",
    2011:"1wper8j", 2012:"tke1n3", 2013:"8u2224", 2014:"1gqbeno", 2018:"1fo5cmy", 2019:"9go6mi",
    2020:"8leudn", 2021:"17baraz", 2023:"1ohimjb", 2024:"kldu69", 2031:"3zlpg8", 2032:"1td2kx3",
    2034:"17zn154", 2035:"1k5ipm1", 2036:"jcuh7h", 2039:"zyxmaa", 2044:"ysmfdf", 2045:"m2a9k1",
    2047:"1ph4jn1", 2050:"t5iqm0", 2051:"1espfn0", 2053:"1ae0wet", 2055:"17t1gpm", 2056:"1p00sxd",
    2059:"p71mlu", 2060:"1xuu1dw", 2061:"x3xx8x", 2063:"2uaf79", 2064:"cb5e6e", 2066:"1dm4nyy",
    2069:"1fzdhu2", 2070:"1afevcd", 2071:"14di4qm", 2072:"1ldk5if", 2077:"1nazfm3", 2078:"1uqo29g",
    2196:"1rzysd7", 2206:"99qaq8", 2211:"1gl1osi", 2230:"1j5ceqy", 2231:"o1trpr", 2289:"33qjbe",
    2292:"1mqe561", 2297:"1b89uk5", 2300:"1dr6vub", 2301:"1cyktur", 2306:"77tm17", 2331:"8v4ts1",
    2371:"w4n0jb", 2444:"175cuwq", 2446:"7adea7", 2448:"kshx36", 2474:"1uvqcgq", 2479:"z5yypv",
    2511:"1j256kz", 2583:"129fy4v", 2607:"1fm1m97", 2664:"trqjm2", 2666:"1kuu0os", 2931:"n2wc84",
    2939:"9ib32", 2964:"1ngkgp6", 2966:"gkm3fy", 2970:"181iwie", 2977:"epief7", 3052:"t6rao9",
    3067:"i41qtf", 3139:"a9y2ik", 3142:"80nc56", 3145:"1k7xj2h", 3146:"1x7qv26", 3155:"19o2q1p",
    3157:"cblvc2", 3160:"y1njuz", 3162:"16461ap", 3166:"1e0et8k", 3167:"12vots2", 3172:"a0xp7o",
    3174:"1s1k3qv", 3175:"19nxz6h", 3179:"qavoqg", 3204:"1o4fr2h", 3207:"1i38yvo", 3208:"1rg4qxi",
    3216:"12iw0nj", 3237:"vspbwi", 3240:"nmzr2b", 3241:"3885i7", 3248:"1e8vn0p", 3262:"4ufcsg",
    3422:"ylc70l", 3444:"f0ld9", 3492:"rj14w6", 3499:"1o73xoh", 3503:"1cqdjrz", 3522:"1un5kru",
    3544:"tjdo1b", 3548:"1qm7ggx", 3549:"1yinfj6", 3551:"2poetr", 3573:"21sx81", 3709:"gtr3z2",
    3719:"12o973x", 3760:"1jjzbbn", 3766:"16wcd2x", 3787:"68apj", 3788:"1e5ngvl", 3807:"l60ned",
    3814:"md593n", 3910:"5zkpso", 3935:"q8azn5", 3952:"8hj9hr", 3964:"19ubs5c", 4010:"16v9qnc",
    4011:"nh0ac4", 4015:"1cqde5g", 4025:"1cimk3s", 4029:"2oaaen", 4031:"1wo4qfs", 4038:"xy0bg7",
    4039:"4g4oxa", 4043:"lj777j", 4044:"1npeik4", 4046:"jbana4", 4059:"da7cd1", 4061:"af8ok6",
    4064:"1vukx1o", 4070:"5cfpsd", 4090:"bi8sju", 4092:"122iuli", 4114:"3udpg1", 4116:"yduuop",
    4119:"1up6f24", 4125:"1w48sum", 4139:"1xjlx73", 4143:"7txmgm", 4147:"1omk2t4", 4150:"1cvvhlp",
    4151:"1st40jf", 4154:"15jjden", 4156:"fme0nq", 4166:"56tpfg", 4168:"16i1n99", 4173:"1u3cyv6",
    4175:"v0y4ss", 4176:"1vl6nbp",
  };

  const root = document.getElementById("tab-concepts");
  const $ = sel => root.querySelector(sel);
  const bank = typeof PRACTICE_QUESTIONS === "undefined" ? [] : PRACTICE_QUESTIONS;
  if (!bank.length) {
    root.textContent = "The question bank could not load. Refresh to try again.";
    return;
  }
  let solutions;
  try { solutions = PRACTICE_SOLUTIONS; } catch { /* Questions remain available. */ }
  const unique = list => Array.from(new Set(list));
  const fmt = n => n.toLocaleString("en-IN");
  function percent(n, total) {
    if (!total) return "—";
    const value = 100*n/total;
    return Number(value.toFixed(value < 0.1 ? 2 : 1)) + "%";
  }
  function searchKey(value) {
    return value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"").replace(/[–-]/g," ");
  }
  const escape = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  // Preserve the exporter’s list markup and escape comparisons like $a<b$ before HTML parsing.
  const formatBody = html => html.replace(/<(?!\/?(?:strong|em|br|div|ul|li|span|ol)(?: class="[\w.\- ]*")?\s*\/?>)/gi, "&lt;");
  const latest = bank.reduce((max, q) => /^\d{4}$/.test(q.year) ? Math.max(max, Number(q.year)) : max, 0);
  if (!latest) {
    root.textContent = "No dated questions are available.";
    return;
  }
  const years = Array.from({length:7}, (_, i) => String(latest - 6 + i));
  const windowLabel = years[0] + "–" + latest;
  const dated = bank.filter(q => years.includes(String(q.year)));
  const seen = new Set();
  const rows = [];
  const notes = new Map();
  const links = new Map();
  function link(name, note, ids, kind) {
    notes.set(name, note);
    for (const id of ids) {
      // IDs in the catalogue identify the original prompts. Join on content so
      // inserting a new question ahead of them does not shift student links.
      const key = prompts[id];
      if (!links.has(key)) links.set(key, {theorems:[], examples:[]});
      links.get(key)[kind].push(name);
    }
  }
  results.forEach(([name, note, ids]) => link(name, note, ids, "theorems"));
  examples.forEach(([name, ids, note]) => link(name, note, ids, "examples"));
  const chapterName = name => ({
    [rings]:"Rings, Fields & Galois Theory", [several]:"Functions of Several Variables",
    [calculus]:"Limits, Continuity & Differentiability"
  })[name] || name;
  for (const q of dated) {
    const key = q.tag + "|" + q.html.replace(/\s+/g,"");
    if (seen.has(key)) continue;
    seen.add(key);
    const body = q.html.replace(/<\/?(?:div|ul|li|ol|span|br|em|strong)\b[^>]*>/gi, " ").replace(/\s+/g, " ");
    const concepts = topics.filter(([,pattern,chapters]) =>
      (!chapters || (Array.isArray(chapters) ? chapters.includes(q.chapter) : chapters === q.chapter)) && pattern.test(body)
    ).map(([name]) => name);
    const ref = links.get(signature(q));
    rows.push({q, year:String(q.year), exam:q.exam, chapter:chapterName(q.chapter),
      paper:q.tag.replace(/\s+\d{4}$/,""), concepts, chapters:[chapterName(q.chapter)],
      theorems:ref?.theorems || [], examples:ref?.examples || []});
  }
  rows.sort((a,b) => b.year-a.year || a.q.id-b.q.id);
  const exams = unique(rows.map(r => r.exam)).sort();
  const chapters = unique(rows.map(r => r.chapter)).sort();
  const papers = unique(rows.filter(r => ["SET","ISI"].includes(r.exam) && !exams.includes(r.paper)).map(r => r.paper)).sort();
  const modes = {
    concepts:["Concepts", "Matched by question wording, including answer choices. A question can cover several concepts."],
    chapters:["Chapters", "Share shows each chapter’s weightage across all selected questions. Choose a chapter to explore its concepts."],
    theorems:["Theorems", "Selected links to results useful for solving these questions, even when the paper does not name them."],
    examples:["Counterexamples", "Selected constructions that disprove a claim or option in a past question. Read the source for the exact wording."]
  };
  let mode = "concepts", selected = "", compare = false, limit = 8, page = 0;
  let ranked, cohort, active;
  const options = list => list.map(x => `<option>${escape(x)}</option>`).join("");
  const arrow = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
  root.innerHTML = `
    <div class="mc-heading">
      <div>
        <div class="mc-kicker"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" stroke-width="3"><path d="M3 17V9M10 17V3M17 17V6"/></svg>Exam analytics &nbsp; / &nbsp; ${windowLabel}</div>
        <h2>Most Asked Concepts</h2>
        <p>Compare question counts and shares across exams. Select a topic to see the original questions.</p>
      </div>
      <button class="mc-help" id="mc-method">ⓘ &nbsp;How we count</button>
    </div>
    <div class="mc-filter mc-surface">
      <label>Exam<select id="mc-exam"><option value="">All exams</option>${options(exams)}
        ${papers.length ? `<optgroup label="Individual ISI &amp; SET exams">${options(papers)}</optgroup>` : ""}</select></label>
      <label>Chapter<select id="mc-chapter"><option value="">All chapters</option>${options(chapters)}</select></label>
      <label>Year<select id="mc-year"><option value="">${windowLabel} · All</option>${options(years.slice().reverse())}</select></label>
      <button id="mc-reset" class="mc-help">↺ &nbsp;Reset</button>
    </div>
    <div class="mc-modes" role="group" aria-label="Rank by">
      ${Object.entries(modes).map(([id,[label]]) => `<button data-mode="${id}">${label}</button>`).join("")}
    </div>
    <div class="mc-layout">
      <div class="mc-surface mc-rank">
        <div class="mc-topline">
          <div><h3 id="mc-title"></h3><div id="mc-sample" role="status"></div></div>
          <label class="mc-search">
            <svg width="17" height="17" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="8" cy="8" r="6"/><path d="m12 12 6 6"/></svg>
            <input id="mc-search" type="search" autocomplete="off" aria-label="Search rankings" placeholder="Search rankings">
          </label>
        </div>
        <div id="mc-caption"></div>
        <div id="mc-list"></div>
        <button id="mc-more" class="mc-help" hidden></button>
      </div>
      <aside class="mc-surface mc-insight" id="mc-detail" tabindex="-1"></aside>
    </div>
    <dialog class="mc-surface" id="mc-dialog" aria-labelledby="mc-dialog-title">
      <div class="mc-topline"><h3 id="mc-dialog-title"></h3><button class="mc-close" aria-label="Close dialog">×</button></div>
      <div id="mc-content"></div>
    </dialog>`;

  const exam = $("#mc-exam"), chapter = $("#mc-chapter"), year = $("#mc-year"), search = $("#mc-search");
  const matchesExam = r => !exam.value || exam.value === r.exam || exam.value === r.paper;
  const matchesChapter = r => !chapter.value || chapter.value === r.chapter;
  const matchesYear = r => !year.value || year.value === r.year;
  const dialog = $("#mc-dialog");
  function refresh() {
    cohort = rows.filter(r => matchesExam(r) && matchesChapter(r) && matchesYear(r));
    const groups = new Map();
    let tagged = 0;
    for (const row of cohort) {
      if (row[mode].length) tagged++;
      for (const key of row[mode]) {
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(row);
      }
    }
    ranked = [...groups].map(([name, items]) => ({name,items,n:items.length}))
      .sort((a,b) => b.n-a.n || (mode === "examples" ? b.items[0].year-a.items[0].year : 0) || a.name.localeCompare(b.name));
    root.querySelectorAll("[data-mode]").forEach(btn => btn.setAttribute("aria-pressed", btn.dataset.mode === mode));
    $("#mc-title").textContent = mode === "examples" ? "Counterexamples" :
      mode === "theorems" ? "Theorems by linked questions" : modes[mode][0] + " by frequency";
    const scope = year.value || unique(cohort.map(r=>r.year)).length + " of 7 years represented";
    $("#mc-sample").textContent = fmt(cohort.length) + (cohort.length === 1 ? " question" : " questions") + " · " + scope;
    $("#mc-caption").textContent = modes[mode][1] + (mode !== "chapters" && cohort.length ? ` ${fmt(tagged)} of ${fmt(cohort.length)} questions linked.` : "");
    search.placeholder = "Find " + modes[mode][0].toLowerCase();
    const pos = matchesSearch().findIndex(g => g.name === selected);
    limit = Math.max(8, pos+1);
    rank();
  }

  function matchesSearch() {
    const term = searchKey(search.value);
    return ranked.filter(g => searchKey(g.name).includes(term));
  }

  function rank() {
    const filtered = matchesSearch();
    const visible = filtered.slice(0,limit);
    active = visible.find(g => g.name === selected) || visible[0];
    selected = active?.name || "";
    const more = $("#mc-more");
    more.hidden = filtered.length <= 8;
    more.textContent = filtered.length > limit ? `Show more (${filtered.length-limit} remaining) ↓` : "Show fewer ↑";
    const list = $("#mc-list");
    if (!active) {
      list.innerHTML = `<div class="mc-empty">${!cohort.length ? "No questions in this selection. Try another year or exam." :
        !ranked.length ? "No links in this selection yet. Try a broader filter or switch to Chapters." :
        "No match. Try a shorter search or another filter."}</div>`;
      $("#mc-detail").innerHTML = '<div class="mc-empty">Select a ranking to see its breakdown.</div>';
      return;
    }
    list.innerHTML = `<div class="mc-line mc-label"><span>#</span><span>${mode === "examples" ? "Construction" : modes[mode][0]}</span><span>Count</span><span>Share</span></div>` +
      visible.map(g => {
        const i = ranked.indexOf(g);
        const position = mode === "examples" ? i+1 : ranked.findIndex(item => item.n === g.n) + 1;
        const source = mode === "examples" ? unique(g.items.map(row => row.q.tag)).join(" · ") : "";
        return `<button class="mc-line" data-i="${i}" aria-pressed="${active===g}">
          <span>${position}</span><span>${escape(g.name)}
            ${source ? `<small>${escape(source)}</small>` : ""}
            <span class="mc-track"><i style="width:${100*g.n/ranked[0].n}%"></i></span></span>
          <strong>${g.n}</strong><span>${percent(g.n,cohort.length)}</span>
        </button>`;
      }).join("");
    detail();
  }

  function breakdown() {
    // Hold the other filters fixed while comparing along the chosen axis.
    const base = rows.filter(r => matchesChapter(r) && (compare ? matchesYear(r) : matchesExam(r)));
    const groups = (compare ? exams : years).map(label => {
      const subset = base.filter(r => (compare ? r.exam : r.year) === label);
      const n = subset.filter(r => r[mode].includes(selected)).length;
      return {label, n, total:subset.length, share:subset.length?n/subset.length:0};
    });
    if (compare) groups.sort((a,b) => b.share-a.share || b.total-a.total);
    const max = Math.max(...groups.map(g => compare?g.share:g.n), 0.00001);
    const chart = $("#mc-chart");
    if (compare) {
      chart.innerHTML = `<p>Share by exam · ${year.value || windowLabel}</p>` + groups.map(g => `
        <div class="mc-examrow"><span>${escape(g.label)}</span><span class="mc-track"><i style="width:${100*g.share/max}%"></i></span>
        <span>${g.total ? g.n + "/" + g.total : "—"}</span><b>${percent(g.n,g.total)}</b></div>`).join("");
    } else {
      chart.innerHTML = `<p>Questions by year · ${escape(exam.value || "All exams")}</p><div class="mc-plot">` +
        groups.map(g => `<div class="mc-column" title="${g.label} · ${g.n} of ${g.total} questions">
          <span>${g.total ? g.n : "—"}</span><i style="height:${100*g.n/max}px"></i><small>${g.label}</small>
        </div>`).join("") + "</div>";
    }
    if (groups.some(g => !g.total)) chart.innerHTML += "<small>— No questions in the bank for this selection</small>";
    root.querySelectorAll("[data-axis]").forEach(b => b.setAttribute("aria-pressed", (b.dataset.axis==="exam")===compare));
  }

  function detail() {
    const panel = $("#mc-detail");
    const count = active.n;
    const source = mode === "examples" ? unique(active.items.map(r=>r.q.tag)).join(" · ") : "";
    panel.innerHTML = `
      <div class="mc-kicker">${mode==="examples"?"Counterexample":mode==="theorems"?"Theorem review":"Selected "+mode.slice(0,-1)}</div>
      <h3>${escape(selected)}</h3>
      ${mode==="examples" ? `<p class="mc-source">${escape(source)}</p>` : ""}
      ${notes.has(selected) ? `<div class="mc-note">${escape(notes.get(selected))}</div>` : ""}
      <div class="mc-stat"><strong>${percent(count,cohort.length)}</strong> <span>${count} of ${fmt(cohort.length)} ${cohort.length===1?"question":"questions"}</span></div>
      <div class="mc-switch" role="group" aria-label="Compare across">
        <button data-axis="year">By year</button><button data-axis="exam">By exam</button>
      </div>
      <div id="mc-chart"></div>
      <button class="mc-go" id="mc-open">View ${count===1?"question":count+" questions"} ${arrow}</button>
      ${mode==="chapters"?'<button class="mc-help" id="mc-drill">Explore concepts in this chapter →</button>':""}
      <button id="mc-back" class="mc-help">↑ Back to rankings</button>`;
    if (mode==="examples") renderMathIn($(".mc-note"));
    breakdown();
  }

  function openDialog(title, html) {
    $("#mc-dialog-title").textContent = title;
    $("#mc-content").innerHTML = html;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    $(".mc-close").focus({preventScroll:true});
  }

  function questionPage() {
    const start = page*5, end = Math.min(start+5,active.n);
    const cards = active.items.slice(start,end).map(({q,chapter}) => {
      const solution = matchedSolution(q,solutions);
      return `<article>
        <div class="mc-source">Q${Number(q.id)} &nbsp;·&nbsp; ${escape(q.tag)} &nbsp;·&nbsp; ${escape(chapter)}</div>
        <div class="mc-body">${formatBody(solution?.questionHtml ?? q.html)}</div>
        ${solution?`<details><summary>Show solution</summary>
        <ol>${solution.steps.map(s => `<li>${formatBody(s)}</li>`).join("")}</ol><strong>Answer &nbsp; ${formatBody(solution.answer)}</strong></details>`:""}
      </article>`;
    }).join("");
    openDialog(selected, `<div class="mc-pages"><span>Questions ${start+1}–${end} of ${active.n}</span>
      ${active.n>5?`<button data-step="-1" ${page?"":"disabled"}>Previous</button><button data-step="1" ${end<active.n?"":"disabled"}>Next</button>`:""}</div>${cards}`);
    renderMathIn($("#mc-content"));
  }

  function choose(nextMode) {
    mode = nextMode;
    if (mode === "chapters") chapter.value = "";
    chapter.options[0].textContent = mode === "chapters" ? "All chapters · choose to explore" : "All chapters";
    search.value = "";
    selected = "";
    refresh();
  }
  root.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    if (data.mode) choose(data.mode);
    if (data.i !== undefined) {
      active = ranked[Number(data.i)];
      selected = active.name;
      root.querySelectorAll("[data-i]").forEach(b => b.setAttribute("aria-pressed", b === button));
      detail();
      if (matchMedia("(max-width: 820px)").matches) {
        $("#mc-detail").focus({preventScroll:true});
        $("#mc-detail").scrollIntoView({block:"start"});
      }
    }
    if (data.axis) {
      compare = data.axis==="exam";
      breakdown();
    }
    if (button.id==="mc-more") {
      limit = limit >= matchesSearch().length ? 8 : limit+10;
      rank();
      if (limit === 8) $("#mc-title").scrollIntoView({block:"center"});
    }
    if (button.id==="mc-back") {
      const current = $('[data-i][aria-pressed="true"]');
      current.focus();
      current.scrollIntoView({block:"center"});
    }
    if (button.id==="mc-reset") {
      exam.value = chapter.value = year.value = "";
      compare = false;
      choose("concepts");
    }
    if (button.id==="mc-open") {
      page = 0;
      questionPage();
    }
    if (data.step) {
      page += Number(data.step);
      questionPage();
    }
    if (button.classList.contains("mc-close")) dialog.close();
    if (button.id==="mc-drill") {
      chapter.value = selected;
      choose("concepts");
      chapter.focus();
      chapter.scrollIntoView({block:"center"});
    }
    if (button.id==="mc-method") openDialog("How we count", `
      <div class="mc-guide">
        <h4>What is included?</h4>
        <p>We use the latest seven exam years in this bank (${windowLabel}). Of ${fmt(dated.length)} entries, ${fmt(rows.length)} remain after counting identical prompts with the same paper tag once, ignoring spacing. We keep the first chapter listed for each duplicate. Different sessions count separately. Reworded duplicates can remain.</p>
        <h4>How is weightage calculated?</h4>
        <p>Share (question weightage) is the number of matching questions divided by all questions in the selected exam, chapter and year filters. Each question counts once per row. The search box filters row names and keeps the same denominator. Tags overlap, so percentages can add up to more than 100%. Tied counts share a rank. Counterexamples are numbered for browsing, with more frequent and then more recent examples first. Bars scale to the highest value in each chart.</p>
        <p>These are historical question frequencies. Papers may be partial. Marks and future probabilities cannot be inferred. A dash means no data. A zero means there are questions in the bank but none linked to this row.</p>
        <h4>How are topics assigned?</h4>
        <p>Chapter names come from the question bank. Concept tags use wording and mathematical notation in the prompt and options. A match can reflect a hypothesis or distractor. Implicit concepts can be missed.</p>
        <p>Theorems and counterexamples are selected study links. Counts measure linked questions, including cases where a theorem’s hypotheses fail. The theorem may be one of several ways to solve the question. A counterexample refutes a statement in the question, even when the exam did not ask for a construction. Coverage varies by chapter and is incomplete.</p>
        <h4>How do the comparisons work?</h4>
        <p>By year shows the full seven years for the selected exam and chapter. By exam compares all exam groups for the selected year and chapter, combining ISI programmes and state SET papers within their groups. Select an individual exam in the filter for a closer look.</p>
      </div>`);
  });
  for (const control of [exam,chapter,year]) control.addEventListener("change", () => {
    if (control === chapter) {
      if (mode === "chapters") return choose("concepts");
      selected = "";
      search.value = "";
    }
    refresh();
  });
  search.addEventListener("input", () => {
    limit = 8;
    selected = "";
    rank();
  });
  refresh();
})();
