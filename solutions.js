// Match the prompt as well as the ID in case an Overleaf export renumbers questions.
const PRACTICE_SOLUTIONS = {
  387: {
    match: "f(n+k) = f(n)",
    answer: "(C)",
    steps: [
      String.raw`<strong>Find one period.</strong> For any integer $n$, division by $k$ gives $n=qk+r$ with $0\le r<k$. The identity $f(n+k)=f(n)$ works in both directions, so $f(n)=f(r)$ even for negative $n$.`,
      String.raw`<strong>Record the choices.</strong> Each function is determined by the tuple $(f(0),\ldots,f(k-1))$. Conversely, every tuple in $\mathbb N^k$ defines a valid function by repeating these values. The period need not be the smallest possible one.`,
      String.raw`<strong>Count the tuples.</strong> Group them by their largest entry. Each group is finite, and there are countably many groups. There are infinitely many distinct constant functions, so $S_k$ is countably infinite.`
    ]
  },
  388: {
    match: String.raw`\binom{2026}{k} (2026 - k)^{2026}`,
    answer: "$2026!$",
    steps: [
      String.raw`<strong>Interpret the power.</strong> Imagine assigning $2026$ distinct students to $2026$ labelled seats, initially allowing students to share. If we forbid $k$ particular seats, each student has $2026-k$ choices. This gives $(2026-k)^{2026}$ assignments.`,
      String.raw`<strong>Exclude empty seats.</strong> There are $\binom{2026}{k}$ ways to choose the forbidden seats. Subtract assignments missing one specified seat, add back those missing two, and continue. By inclusion–exclusion, the given sum counts assignments in which every seat is occupied.`,
      String.raw`<strong>Count directly.</strong> With equally many seats and students, every occupied seat must hold exactly one student. The first student has $2026$ choices, the next has $2025$, and so on. The product is $2026!$.`
    ]
  },
  389: {
    match: "Which of the following statements is necessarily true?",
    answer: "(2)",
    steps: [
      String.raw`<strong>Use injectivity.</strong> Restrict $f$ to $S$. Every point of $f(S)$ has exactly one preimage in $S$, so this restriction is a bijection. Thus (2) holds even without continuity.`,
      String.raw`<strong>Check (1).</strong> Every finite subset of $\mathbb Z$ lies in some $[-n,n]$. For each $n$ there are only $2^{2n+1}$ subsets of the integers in that interval. Their countable union is countable.`,
      String.raw`<strong>Test (3) and (4).</strong> Take the continuous function $f(x)=0$. Every image has at most one point, while $f^{-1}(\{0\})=\mathbb R$. This refutes both statements.`
    ]
  },
  390: {
    match: "Let $S$ be a subset of the open interval $(0,1)$ that consists of all the real numbers $\\alpha \\in (",
    answer: "(2)",
    steps: [
      String.raw`<strong>Encode a real number.</strong> Write $x\in(0,1)$ in binary as $0.b_1b_2\ldots$, choosing the expansion ending in zeros when there are two. Replace each binary digit $b_i$ by the decimal digit $2b_i$.`,
      String.raw`<strong>Recover the input.</strong> The resulting decimal belongs to $S$ because at least one digit is nonzero. Distinct strings of zeros and twos give distinct decimals, since none ends in repeating nines. Reading the digits back and halving each recovers $x$.`,
      String.raw`<strong>Conclude.</strong> This injection from $(0,1)$ into $S$, together with the inclusion in the other direction, gives a bijection by Cantor–Bernstein. Hence (2) holds and $S$ is uncountable. Its complement contains $(1/2,1)$ since every allowed decimal is at most $0.444\ldots=4/9$.`
    ]
  },
  391: {
    match: "Which of the following sets is countably infinite?",
    answer: "(B)",
    steps: [
      String.raw`<strong>Encode finite sets.</strong> Send each finite $F\subseteq\mathbb N$ to $\sum_{j\in F}2^j$. Its binary digits identify the members of $F$, so this is injective. The infinitely many singletons show that (B) is countably infinite.`,
      String.raw`<strong>Compare ternary sums.</strong> In (A), a first difference at position $k$ contributes $3^{-k}$, while the entire remaining difference is at most $\sum_{n>k}3^{-n}=3^{-k}/2$. Thus distinct sequences give distinct sums. The two choices at each position yield uncountably many sequences by diagonalization.`,
      String.raw`<strong>Evaluate the intersections.</strong> In (C) the intervals shrink to $\{0\}$, and removing the rationals leaves the empty set. In (D) the sets increase from $\{1\}$, so their intersection is $\{1\}$.`
    ]
  },
  392: {
    match: "Let $(S, \\leqslant)$ be a poset. A subset $T$ of $S$ possesses",
    answer: "(A)",
    steps: [
      String.raw`<strong>Compare upper bounds.</strong> If $u$ and $v$ are both least upper bounds, then $u\le v$ because $v$ is an upper bound. Reversing the roles gives $v\le u$. Antisymmetry gives $u=v$.`,
      String.raw`<strong>Compare lower bounds.</strong> If $a$ and $b$ are greatest lower bounds, each is at least the other. Hence $a=b$.`,
      String.raw`<strong>Check existence.</strong> Take $S=T=\mathbb Z$ with its usual order. There is no upper or lower bound in $S$. Only (A) allows both bounds to be absent.`
    ]
  },
  393: {
    match: "Let \n\\begin{align*}\nA &= \\left\\{ \\frac{p}{q} \\in (0,1) : p \\in \\mathbb{N}, q = 2^n \\text{ for some }",
    answer: "(4)",
    steps: [
      String.raw`<strong>Start with a terminating decimal.</strong> Write it as $r/10^k$. In lowest terms the denominator divides $10^k=2^k5^k$, so its only possible prime factors are $2$ and $5$. Thus $C\subseteq B$.`,
      String.raw`<strong>Reverse the argument.</strong> For $q=2^n5^m$, choose $k=\max(n,m)$. Then $q$ divides $10^k$, so $p/q$ can be written with denominator $10^k$. Hence $B=C$.`,
      String.raw`<strong>Check strict inclusion.</strong> Taking $m=0$ gives $A\subseteq B$. The fraction $1/5$ belongs to $B$ and its reduced denominator is not a power of two. Therefore $A\subsetneq B=C$.`
    ]
  },
  394: {
    match: "Let $A, B$ be non-empty subsets of $\\mathbb{N}$ with cardinality $|A| \\ge 2$. Let\n\\[ S_1 = \\{f : A \\",
    answer: "(3)",
    steps: [
      String.raw`<strong>Build the required injection.</strong> Write $A=\{a_1,\ldots,a_r\}$ and $B=\mathbb N$. For each $n\in\mathbb N$, set $f_n(a_i)=n+i$. Each $f_n$ is injective, and $f_n(a_1)$ distinguishes different $n$. Hence $n\mapsto f_n$ proves (3).`,
      String.raw`<strong>Test (1) by counting.</strong> Take $A=\{1,2\}$ and $B=\{1,2,3,4\}$. There are $4\cdot3=12$ injections but $2^4-2=14$ surjections, since only the two constant maps miss a value. No injection from $S_2$ to $S_1$ exists here.`,
      String.raw`<strong>Test (2) and (4).</strong> Keep $A=\{1,2\}$ and take $B=\mathbb N$. Fix $g(1)=1$ and $g(2)=2$. Each remaining input independently takes either value. These binary choices give uncountably many surjections, ruling out both claims.`
    ]
  },
  395: {
    match: "The number of real cubic polynomials of the form $x^3 + ax + b$, each of whose complex roots lies on",
    answer: "(B)",
    steps: [
      String.raw`<strong>Find a real root.</strong> A real cubic has a real root $r$. Since $|r|=1$, we have $r=\pm1$. The three roots sum to zero because the quadratic coefficient vanishes. Three numbers from $\{-1,1\}$ cannot sum to zero.`,
      String.raw`<strong>Use conjugacy.</strong> The other roots must form a nonreal conjugate pair $z,\bar z$. Their product is $1$ and their sum is $-r$. Their quadratic factor is therefore $x^2+rx+1$.`,
      String.raw`<strong>Verify both candidates.</strong> Multiplying gives $(x-r)(x^2+rx+1)=x^3-r$ since $r^2=1$. Every root satisfies $|x|^3=1$. Both $x^3-1$ and $x^3+1$ work, giving exactly two polynomials.`
    ]
  },
  396: {
    match: "There exists a linear polynomial $p(x) \\in \\mathbb{R}[x]$, for which there exist exactly two subsets",
    answer: "False",
    steps: [
      String.raw`<strong>List the possibilities.</strong> Let $p(x)=ax+b$. If $p$ maps a pair $\{u,v\}$ with $u\ne v$ onto itself, it either fixes both points or swaps them.`,
      String.raw`<strong>Fix both points.</strong> The polynomial $p(x)-x$ has degree at most one and vanishes at two distinct points. Hence it is identically zero, and every pair works.`,
      String.raw`<strong>Swap the points.</strong> Subtracting $p(u)=v$ and $p(v)=u$ gives $a(u-v)=v-u$, so $a=-1$. Then $p(x)=b-x$ swaps $b/2-t$ and $b/2+t$ for every $t>0$. Even one invariant pair forces infinitely many, so exactly two is impossible.`
    ]
  },
  397: {
    match: "There are uncountably many continuous functions $\\mathbb{Q} \\to \\{0, 1\\}$. (T/F)",
    answer: "True",
    steps: [
      String.raw`<strong>Choose an irrational cut.</strong> For each irrational $\alpha$, define $f_\alpha(q)=0$ for $q<\alpha$ and $f_\alpha(q)=1$ for $q>\alpha$. This covers every rational $q$.`,
      String.raw`<strong>Check continuity.</strong> At any rational $q$, choose $\delta=|q-\alpha|/2>0$. All rationals within $\delta$ of $q$ lie on the same side of the cut. Thus the function is locally constant and continuous.`,
      String.raw`<strong>Distinguish the functions.</strong> For irrationals $\alpha<\beta$, choose a rational $q$ between them. Then $f_\alpha(q)=1$ and $f_\beta(q)=0$. The uncountably many irrational cuts therefore give uncountably many different continuous functions.`
    ]
  },
  398: {
    match: "Let $f : [0, 1] \\to [0, 1]$ be defined as follows. For $x \\in [0, 1]$,\n$$f(x) = \\begin{cases} \\frac{",
    answer: "(C)",
    steps: [
      String.raw`<strong>Separate the branches.</strong> Rational inputs give values in $[0,1/2]$. Irrational inputs are strictly between zero and one, so their outputs lie in $(1/2,1)$. The ranges are disjoint.`,
      String.raw`<strong>Check injectivity.</strong> Each formula has slope $1/2$, so equal outputs within a branch force equal inputs. The disjoint ranges rule out collisions across branches.`,
      String.raw`<strong>Find a missing value.</strong> Neither range contains $1$. In particular, $x=1$ is rational and gives $f(1)=1/2$. Thus $f$ is injective but fails to be surjective.`
    ]
  },
  399: {
    match: "Let $n$ be a positive integer, and let\n$$ S = \\{g \\in \\mathbb{R}[x] \\mid g \\text{ is a polynomial of",
    answer: "(b)",
    steps: [
      String.raw`<strong>Attain the minimum.</strong> Take $g(x)=-1$. Since $e^x>0$ for every real $x$, there are no intersections. Thus $m=0$.`,
      String.raw`<strong>Bound the maximum.</strong> Set $h(x)=e^x-g(x)$. If $h$ had $n+2$ distinct zeros, applying Rolle’s theorem $n+1$ times would give a zero of $h^{(n+1)}$. But $g^{(n+1)}=0$, so $h^{(n+1)}(x)=e^x>0$.`,
      String.raw`<strong>Attain the bound.</strong> Interpolate the $n+1$ points $(j,e^j)$ for $j=0,\ldots,n$. Lagrange interpolation gives a real polynomial of degree at most $n$ through all these points. It has exactly $n+1$ intersections by the bound above. Hence $M=n+1$.`
    ]
  },
  400: {
    match: "Let $f : \\mathbb{R} \\to [0, \\infty)$ be a function such that for any finite set $E \\subset \\mathbb{R",
    answer: "(d)",
    steps: [
      String.raw`<strong>Group positive values.</strong> For each integer $n\ge1$, put $E_n=\{x:f(x)\ge 1/n\}$. If $E_n$ contained $n+1$ distinct points, their sum of function values would be at least $(n+1)/n>1$, contradicting the hypothesis.`,
      String.raw`<strong>Recover the support.</strong> Every $x$ with $f(x)>0$ belongs to some $E_n$ by taking $n\ge1/f(x)$. Thus $C_f=\bigcup_{n=1}^\infty E_n$. Each $E_n$ has at most $n$ points, so this union is countable.`,
      String.raw`<strong>Rule out stronger claims.</strong> Enumerate the rationals without repetition as $q_1,q_2,\ldots$. Set $f(q_j)=2^{-j}$ and let $f$ vanish elsewhere. Every finite sum is bounded by $\sum_{j=1}^\infty 2^{-j}=1$, yet $C_f=\mathbb Q$ is infinite, unbounded and has every real number as a limit point.`
    ]
  }
};
